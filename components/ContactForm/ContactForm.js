import { submitGravityForm } from "actions/submitGravityForm";
import GravityForm from "components/GravityForm/GravityForm";
import { getGravityForm } from "next-gravity-forms/server";

export default async function ContactForm({ formId = 1 }) {
  const resolvedFormId = Number(formId) || 1;
  const form = await getGravityForm(resolvedFormId);

  if (!form?.gfForm) {
    return null;
  }

  return <GravityForm form={form} onSubmitAction={submitGravityForm} />;
}