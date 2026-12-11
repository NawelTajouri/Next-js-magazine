import FormGravity from "components/FormGravity/FormGravity";
import { getForm } from "utils/getForm";

export default async function ContactFormSection({ formId }) {
  if (!formId) return null;

  const form = await getForm(formId);

  return (
    <section className="container mx-auto my-10 px-4">
      <FormGravity form={form} />
    </section>
  );
}