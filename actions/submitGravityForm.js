"use server";

// function getGraphqlEndpoint() {
//   return (
//     process.env.WORDPRESS_GRAPHQL_URL ||
//     process.env.NEXT_PUBLIC_WORDPRESS_API_URL ||
//     process.env.NEXT_PUBLIC_WORDPRESS_GRAPHQL_URL
//   );
// }

function getNumericFieldId(field) {
  const raw = field?.databaseId ?? field?.id;
  const num = Number(raw);
  return Number.isNaN(num) ? null : num;
}

function getSubInputNumericId(subInputId, fieldId) {
  if (subInputId === undefined || subInputId === null) return null;
  const str = String(subInputId);
  if (str.includes(".")) {
    const parts = str.split(".");
    const num = Number(parts[1]);
    return Number.isNaN(num) ? null : num;
  }
  const prefix = `${fieldId}_`;
  const clean = str.startsWith(prefix) ? str.slice(prefix.length) : str;
  const num = Number(clean);
  return Number.isNaN(num) ? null : num;
}

/**
 * Construit le tableau fieldValues attendu par submitGfForm :
 * - NAME     -> { id, nameValues: { prefix, first, middle, last, suffix } }
 * - EMAIL    -> { id, emailValues: { value, confirmationValue } }
 * - CHECKBOX -> { id, checkboxValues: [{ inputId, value }] }
 * - Autres   -> { id, value }
 */
function buildFieldValues(values = {}, fields = []) {
  const fieldValues = [];
  const fieldById = new Map();

  for (const field of fields || []) {
    const numId = getNumericFieldId(field);
    if (numId !== null) {
      fieldById.set(numId, field);
    }
  }

  const grouped = new Map();

  for (const [key, rawValue] of Object.entries(values)) {
    if (!key.startsWith("input_")) continue;
    if (rawValue === undefined || rawValue === null) continue;

    const value = String(rawValue);
    if (value === "") continue;

    const cleanKey = key.replace(/^input_/, "");
    const parts = cleanKey.split("_");
    const fieldId = Number(parts[0]);

    if (Number.isNaN(fieldId)) continue;

    const subPart = parts.length > 1 ? parts.slice(1).join("_") : null;
    const fieldMeta = fieldById.get(fieldId);
    const fieldType = (fieldMeta?.type || "").toUpperCase();

    if (!grouped.has(fieldId)) {
      grouped.set(fieldId, {
        type: fieldType,
        fieldMeta,
        subEntries: [],
        singleValue: null,
      });
    }

    const entry = grouped.get(fieldId);

    if (subPart !== null) {
      entry.subEntries.push({ subPart, value });
    } else {
      entry.singleValue = value;
    }
  }

  for (const [fieldId, data] of grouped.entries()) {
    let resolvedType = data.type;

    if (!resolvedType) {
      const subKeys = data.subEntries.map((s) => s.subPart);
      if (subKeys.some((k) => ["3", "4", "6", "8"].includes(k))) {
        resolvedType = "NAME";
      } else if (
        subKeys.includes("1") ||
        (subKeys.includes("2") && data.singleValue !== null)
      ) {
        resolvedType = "EMAIL";
      }
    }

    if (resolvedType === "NAME") {
      const nameValues = {};
      for (const { subPart, value } of data.subEntries) {
        if (subPart === "2") nameValues.prefix = value;
        else if (subPart === "3") nameValues.first = value;
        else if (subPart === "4") nameValues.middle = value;
        else if (subPart === "6") nameValues.last = value;
        else if (subPart === "8") nameValues.suffix = value;
      }
      if (Object.keys(nameValues).length > 0) {
        fieldValues.push({ id: fieldId, nameValues });
      }
      continue;
    }

    if (resolvedType === "EMAIL") {
      const emailValues = {};

      if (data.singleValue !== null) {
        emailValues.value = data.singleValue;
      }

      for (const { subPart, value } of data.subEntries) {
        if (subPart === "1" && !emailValues.value) {
          emailValues.value = value;
        } else if (subPart === "2") {
          emailValues.confirmationValue = value;
        } else if (!emailValues.value) {
          emailValues.value = value;
        } else if (!emailValues.confirmationValue) {
          emailValues.confirmationValue = value;
        }
      }

      if (Object.keys(emailValues).length > 0) {
        fieldValues.push({ id: fieldId, emailValues });
      }
      continue;
    }

    if (resolvedType === "CHECKBOX") {
  const checkboxValues = [];

  for (const { subPart, value } of data.subEntries) {
    // input_4_2 -> fieldId = 4, subPart = "2" -> inputId = 4.2
    const inputId = Number(`${fieldId}.${subPart}`);

    if (!Number.isNaN(inputId)) {
      checkboxValues.push({ inputId, value });
    }
  }

  if (checkboxValues.length > 0) {
    fieldValues.push({ id: fieldId, checkboxValues });
  }
  continue;
}

    if (data.singleValue !== null) {
      fieldValues.push({ id: fieldId, value: data.singleValue });
    }
  }

  return fieldValues;
}

export async function submitGravityForm({ formId, values, fields = [] }) {
  const endpoint = process.env.NEXT_PUBLIC_WORDPRESS_API_URL;

  if (!endpoint) {
    return {
      error: "Aucune URL GraphQL WordPress configurée (WORDPRESS_GRAPHQL_URL).",
    };
  }

  const numericFormId = Number(formId);
  if (!numericFormId) {
    return { error: "ID de formulaire Gravity Forms invalide." };
  }

  const fieldValues = buildFieldValues(values, fields);

  const mutation = `
    mutation SubmitGravityForm($formId: ID!, $fieldValues: [FormFieldValuesInput]!) {
      submitGfForm(
        input: {
          id: $formId
          fieldValues: $fieldValues
        }
      ) {
        confirmation {
          message
        }
        errors {
          id
          message
        }
        entry {
          id
        }
      }
    }
  `;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: mutation,
        variables: {
          formId: String(numericFormId),
          fieldValues,
        },
      }),
      cache: "no-store",
    });

    const json = await response.json();

    if (!response.ok || json?.errors?.length) {
      const gqlError =
        json?.errors?.[0]?.message ||
        "Erreur lors de la communication avec WordPress GraphQL.";
      return { error: gqlError };
    }

    const result = json?.data?.submitGfForm;

    if (result?.errors?.length) {
      const fieldError = result.errors
        .map((err) => err.message)
        .filter(Boolean)
        .join(" | ");
      return {
        error: fieldError || "Veuillez vérifier les champs du formulaire.",
      };
    }

    return {
      ok: true,
      entryId: result?.entry?.id || null,
      confirmationMessage: result?.confirmation?.message || null,
    };
  } catch (err) {
    console.error("Erreur submitGravityForm:", err);
    return {
      error: "Impossible de contacter le serveur pour envoyer le formulaire.",
    };
  }
}