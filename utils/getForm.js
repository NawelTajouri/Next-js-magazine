const FORM_QUERY = `
  query GetForm($id: ID!) {
    gfForm(id: $id, idType: DATABASE_ID) {
      databaseId
      submitButton { text }
      formFields(first: 100) {
        nodes {
          databaseId
          type
          ... on NameField {
            label
            isRequired
            inputs { id label customLabel isHidden }
          }
          ... on EmailField { label isRequired hasEmailConfirmation }
          ... on TextField { label isRequired }
          ... on TextAreaField { label isRequired }
          ... on WebsiteField { label isRequired }
          ... on PhoneField { label isRequired }
          ... on NumberField { label isRequired }
          ... on DateField { label isRequired }
          ... on SelectField { label isRequired choices { text value isSelected } }
          ... on RadioField { label isRequired choices { text value isSelected } }
          ... on MultiSelectField { label isRequired choices { text value isSelected } }
          ... on ConsentField { label isRequired checkboxLabel }
          ... on SectionField { label }
          ... on CheckboxField {
            label
            isRequired
            choices { text value isSelected }
            inputs { id }
          }
        }
      }
    }
  }
`;

export async function wpFetch(query, variables) {
  const response = await fetch(process.env.WP_GRAPHQL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    cache: "no-store",
  });

  if (!response.ok) throw new Error(`WordPress a répondu ${response.status}`);

  const { data, errors } = await response.json();
  if (errors) throw new Error(errors.map((e) => e.message).join(", "));
  return data;
}

export async function getForm(id) {
  const { gfForm } = await wpFetch(FORM_QUERY, { id });
  if (!gfForm) throw new Error(`Formulaire ${id} introuvable`);

  const { formFields, ...form } = gfForm;
  return { ...form, fields: formFields.nodes };
}