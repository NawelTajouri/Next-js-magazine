"use server";

import { getForm, wpFetch } from "utils/getForm";

const SUBMIT_MUTATION = `
  mutation SubmitForm($id: ID!, $fieldValues: [FormFieldValuesInput]!) {
    submitGfForm(input: { id: $id, fieldValues: $fieldValues }) {
      errors { id message }
      confirmation { message url }
    }
  }
`;

function toFieldValue(field, formData) {
  const id = field.databaseId;
  const name = `field_${id}`;
  const get = (key) => String(formData.get(key) ?? "");

  switch (field.type) {
    case "NAME":
      return {
        id,
        nameValues: {
          prefix: get(`${name}_prefix`),
          first: get(`${name}_first`),
          middle: get(`${name}_middle`),
          last: get(`${name}_last`),
          suffix: get(`${name}_suffix`),
        },
      };
    case "EMAIL": {
      const emailValues = { value: get(name) };
      if (field.hasEmailConfirmation) {
        emailValues.confirmationValue = get(`${name}_confirm`);
      }
      return { id, emailValues };
    }
    case "CHECKBOX": {
      const checked = formData.getAll(name);
      const checkboxValues = field.choices
        .map((choice, i) => ({ inputId: field.inputs[i].id, value: choice.value }))
        .filter((item) => checked.includes(item.value));
      return { id, checkboxValues };
    }
    case "MULTISELECT":
      return { id, values: formData.getAll(name).map(String) };
    default:
      return { id, value: get(name) };
  }
}

export async function submitForm(formId, formData) {
  try {
    const form = await getForm(formId);
    const fieldValues = form.fields
      .filter((field) => field.type !== "SECTION")
      .map((field) => toFieldValue(field, formData));
    const { submitGfForm } = await wpFetch(SUBMIT_MUTATION, { id: formId, fieldValues });
    const { errors, confirmation } = submitGfForm;

    if (errors?.length) {
      return { errors: Object.fromEntries(errors.map((e) => [e.id, e.message])) };
    }
    return { success: true, confirmation };
  } catch (error) {
    console.error(error);
    return { message: "L’envoi a échoué! Veuillez réessayer." };
  }
}
