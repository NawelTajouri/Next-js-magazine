"use client";

import { useState } from "react";
import { submitForm } from "actions/submitForm";
import FormField from "components/FormField/FormField";

export default function FormGravity({ form }) {
  const [state, setState] = useState({});
  const [pending, setPending] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setPending(true);

    try {
      setState(await submitForm(form.databaseId, formData));
    } catch (error) {
      console.error(error);
      setState({ message: "L’envoi a échoué. Veuillez réessayer." });
    } finally {
      setPending(false);
    }
  };

  if (state.success) {
    const { message, url } = state.confirmation;
    if (url) return <p>Message envoyé. <a href={url}>Continuer</a></p>;
    return <div role="status" dangerouslySetInnerHTML={{ __html: message }} />;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-10">
      {form.fields.map((field) => (
        <FormField
          key={field.databaseId}
          field={field}
          error={state.errors?.[field.databaseId]}
        />
      ))}
      {state.message && <p role="alert" className="text-red-700">{state.message}</p>}
      <button type="submit" disabled={pending} className="self-start rounded border px-4 py-2 shadow-sm">
        {pending ? "Envoi…" : form.submitButton?.text || "Envoyer"}
      </button>
    </form>
  );
}
