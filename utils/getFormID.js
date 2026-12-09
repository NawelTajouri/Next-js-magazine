// queries/getFormID.js (ou lib/gravityForms/getFormID.js)

const DEFAULT_FORM_ID = 1;
const ACF_FIELD_NAME = "form_id"; // Remplace par le "Field Name" exact dans ACF

/**
 * Extrait l'ID du formulaire Gravity Forms depuis un bloc ACF Gutenberg.
 * Supporte plusieurs structures possibles selon ton sérialiseur / WPGraphQL.
 */
export function getFormID(block, fallbackId = DEFAULT_FORM_ID) {
  if (!block) {
    return fallbackId;
  }

  const attrs = block.attributes || {};
  const acfData = attrs.data || block.acf || block.fields || {};

  // 1. Cas standard d'un bloc ACF : attributes.data.form_id
  // 2. Cas où ACF expose directement attributes.form_id ou attributes.formId
  const rawId =
    acfData[ACF_FIELD_NAME] ??
    acfData[`_${ACF_FIELD_NAME}`] ??
    attrs[ACF_FIELD_NAME] ??
    attrs.formId ??
    attrs.form_id;

  if (rawId === undefined || rawId === null || rawId === "") {
    return fallbackId;
  }

  // Si ACF renvoie un objet (ex: { ID: 2 } ou { id: 2 })
  const value =
    typeof rawId === "object" ? (rawId.ID ?? rawId.id ?? rawId.value) : rawId;

  const parsedId = Number(value);

  if (!Number.isInteger(parsedId) || parsedId <= 0) {
    return fallbackId;
  }

  return parsedId;
}