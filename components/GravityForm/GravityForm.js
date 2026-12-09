"use client";

import { useState } from "react";

function getNumericFieldId(field) {
  const raw = field?.databaseId ?? field?.id;
  const num = Number(raw);
  return Number.isNaN(num) ? field?.id : num;
}

function getInputName(fieldId, subInputId) {
  if (
    subInputId === undefined ||
    subInputId === null ||
    subInputId === "" ||
    String(subInputId) === String(fieldId)
  ) {
    return `input_${fieldId}`;
  }

  const rawSub = String(subInputId);
  if (rawSub.includes(".")) {
    return `input_${rawSub.replaceAll(".", "_")}`;
  }

  if (rawSub.startsWith(`${fieldId}_`)) {
    return `input_${rawSub}`;
  }

  return `input_${fieldId}_${rawSub}`;
}

function FieldDescription({ html }) {
  if (!html) return null;
  return (
    <p
      className="field-description text-sm text-gray-500 mt-1"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function FormField({ field }) {
  if (!field || field.visibility === "HIDDEN") {
    return null;
  }

  const fieldId = getNumericFieldId(field);
  const baseName = `input_${fieldId}`;
  const isRequired = Boolean(field.isRequired);
  const label = field.label || "";
  const fieldType = (field.type || "TEXT").toUpperCase();

  switch (fieldType) {
    case "NAME": {
      const visibleInputs = (field.inputs || []).filter(
        (input) => !input.isHidden
      );

      return (
        <fieldset className="form-field form-field--name">
          {label && <legend className="font-medium mb-2">{label}</legend>}

          <div className="name-fields grid gap-3 sm:grid-cols-2">
            {visibleInputs.map((input, index) => {
              const inputName = getInputName(fieldId, input.id ?? index + 1);
              return (
                <div key={input.id ?? index} className="name-field-item">
                  {input.label && (
                    <label htmlFor={inputName} className="block text-sm mb-1">
                      {input.label}
                      {isRequired && <span aria-hidden="true"> *</span>}
                    </label>
                  )}
                  <input
                    id={inputName}
                    name={inputName}
                    type="text"
                    placeholder={input.placeholder || ""}
                    defaultValue={input.defaultValue || ""}
                    required={isRequired}
                    className="w-full border rounded px-3 py-2"
                  />
                </div>
              );
            })}
          </div>

          <FieldDescription html={field.description} />
        </fieldset>
      );
    }

    case "EMAIL": {
      const primaryInput = field.inputs?.[0];
      const confirmInput = field.inputs?.[1];

      const primaryName = primaryInput?.id
        ? getInputName(fieldId, primaryInput.id)
        : baseName;

      const confirmName = confirmInput?.id
        ? getInputName(fieldId, confirmInput.id)
        : `${baseName}_2`;

      return (
        <div className="form-field form-field--email space-y-3">
          <div>
            {label && (
              <label
                htmlFor={primaryName}
                className="block text-sm font-medium mb-1"
              >
                {label}
                {isRequired && <span aria-hidden="true"> *</span>}
              </label>
            )}
            <input
              id={primaryName}
              name={primaryName}
              type="email"
              placeholder={field.placeholder || primaryInput?.placeholder || ""}
              defaultValue={field.defaultValue || ""}
              required={isRequired}
              className="w-full border rounded px-3 py-2"
            />
          </div>

          {field.hasEmailConfirmation && (
            <div className="email-confirmation">
              <label
                htmlFor={confirmName}
                className="block text-sm font-medium mb-1"
              >
                {confirmInput?.label || `Confirmer ${label.toLowerCase()}`}
                {isRequired && <span aria-hidden="true"> *</span>}
              </label>
              <input
                id={confirmName}
                name={confirmName}
                type="email"
                placeholder={confirmInput?.placeholder || ""}
                required={isRequired}
                className="w-full border rounded px-3 py-2"
              />
            </div>
          )}

          <FieldDescription html={field.description} />
        </div>
      );
    }

    case "TEXTAREA": {
      return (
        <div className="form-field form-field--textarea">
          {label && (
            <label
              htmlFor={baseName}
              className="block text-sm font-medium mb-1"
            >
              {label}
              {isRequired && <span aria-hidden="true"> *</span>}
            </label>
          )}
          <textarea
            id={baseName}
            name={baseName}
            rows={field.rows || 6}
            maxLength={field.maxLength || undefined}
            placeholder={field.placeholder || ""}
            defaultValue={field.defaultValue || ""}
            required={isRequired}
            className="w-full border rounded px-3 py-2"
          />
          <FieldDescription html={field.description} />
        </div>
      );
    }

    case "SELECT": {
      const choices = field.choices || [];
      return (
        <div className="form-field form-field--select">
          {label && (
            <label
              htmlFor={baseName}
              className="block text-sm font-medium mb-1"
            >
              {label}
              {isRequired && <span aria-hidden="true"> *</span>}
            </label>
          )}
          <select
            id={baseName}
            name={baseName}
            defaultValue={field.defaultValue || ""}
            required={isRequired}
            className="w-full border rounded px-3 py-2 bg-white"
          >
            {field.placeholder && (
              <option value="" disabled>
                {field.placeholder}
              </option>
            )}
            {choices.map((choice, idx) => {
              const optionValue = choice.value ?? choice.text ?? "";
              return (
                <option key={`${optionValue}-${idx}`} value={optionValue}>
                  {choice.text}
                </option>
              );
            })}
          </select>
          <FieldDescription html={field.description} />
        </div>
      );
    }

    case "RADIO": {
      const choices = field.choices || [];
      return (
        <fieldset className="form-field form-field--radio">
          {label && (
            <legend className="text-sm font-medium mb-2">
              {label}
              {isRequired && <span aria-hidden="true"> *</span>}
            </legend>
          )}
          <div className="space-y-2">
            {choices.map((choice, idx) => {
              const optionId = `${baseName}_${idx}`;
              const optionValue = choice.value ?? choice.text ?? "";
              return (
                <div
                  key={`${optionValue}-${idx}`}
                  className="flex items-center gap-2"
                >
                  <input
                    id={optionId}
                    name={baseName}
                    type="radio"
                    value={optionValue}
                    defaultChecked={Boolean(choice.isSelected)}
                    required={isRequired && idx === 0}
                  />
                  <label htmlFor={optionId} className="text-sm">
                    {choice.text}
                  </label>
                </div>
              );
            })}
          </div>
          <FieldDescription html={field.description} />
        </fieldset>
      );
    }

    case "CHECKBOX": {
      const visibleInputs = (field.inputs || []).filter(
        (input) => !input.isHidden
      );
      const choices = field.choices || [];
      const items = visibleInputs.length > 0 ? visibleInputs : choices;

      return (
        <fieldset className="form-field form-field--checkbox">
          {label && (
            <legend className="text-sm font-medium mb-2">
              {label}
              {isRequired && <span aria-hidden="true"> *</span>}
            </legend>
          )}
          <div className="space-y-2">
            {items.map((item, idx) => {
              const inputName = item.id
                ? getInputName(fieldId, item.id)
                : `${baseName}_${idx + 1}`;
              const choiceValue =
                choices[idx]?.value ??
                item.value ??
                item.text ??
                item.label ??
                "1";
              const optionLabel =
                item.label || item.text || choices[idx]?.text || "";

              return (
                <div key={inputName} className="flex items-center gap-2">
                  <input
                    id={inputName}
                    name={inputName}
                    type="checkbox"
                    value={choiceValue}
                    defaultChecked={Boolean(
                      item.isSelected || item.defaultValue
                    )}
                    required={isRequired && items.length === 1}
                  />
                  <label htmlFor={inputName} className="text-sm">
                    {optionLabel}
                  </label>
                </div>
              );
            })}
          </div>
          <FieldDescription html={field.description} />
        </fieldset>
      );
    }

    case "PHONE":
    case "NUMBER":
    case "WEBSITE":
    case "TEXT":
    default: {
      const htmlTypeByField = {
        PHONE: "tel",
        NUMBER: "number",
        WEBSITE: "url",
        TEXT: "text",
      };
      const inputType = htmlTypeByField[fieldType] || "text";

      return (
        <div className={`form-field form-field--${fieldType.toLowerCase()}`}>
          {label && (
            <label
              htmlFor={baseName}
              className="block text-sm font-medium mb-1"
            >
              {label}
              {isRequired && <span aria-hidden="true"> *</span>}
            </label>
          )}
          <input
            id={baseName}
            name={baseName}
            type={inputType}
            maxLength={field.maxLength || undefined}
            placeholder={field.placeholder || ""}
            defaultValue={field.defaultValue || ""}
            required={isRequired}
            className="w-full border rounded px-3 py-2"
          />
          <FieldDescription html={field.description} />
        </div>
      );
    }
  }
}

export default function GravityForm({ form, onSubmitAction }) {
  const [status, setStatus] = useState("idle"); // "idle" | "submitting" | "success" | "error"
  const [errorMessage, setErrorMessage] = useState("");
  const [serverConfirmation, setServerConfirmation] = useState("");

  const gfForm = form?.gfForm;
  const fields = gfForm?.formFields?.nodes || [];
  const formId = gfForm?.databaseId || gfForm?.id;
  const submitLabel = gfForm?.submitButton?.text || "Envoyer";
  const defaultConfirmation =
    gfForm?.confirmations?.[0]?.message || "Votre message a bien été envoyé.";
  const finalConfirmationMessage = serverConfirmation || defaultConfirmation;

  if (!fields.length) {
    return null;
  }

  async function handleSubmit(event) {
  event.preventDefault();
  setErrorMessage("");

  if (!onSubmitAction) {
    setErrorMessage("Action de soumission non configurée.");
    setStatus("error");
    return;
  }

  const formElement = event.currentTarget; // ✅ on le garde avant le await
  setStatus("submitting");

  const formData = new FormData(formElement);
  const values = Object.fromEntries(formData.entries());

  try {
    const result = await onSubmitAction({ formId, values, fields });

    if (!result || result.error) {
      setStatus("error");
      setErrorMessage(
        result?.error || "Une erreur est survenue lors de l'envoi."
      );
      return;
    }

    if (result.confirmationMessage) {
      setServerConfirmation(result.confirmationMessage);
    }

    formElement.reset();
    setStatus("success");
  } catch (err) {
    console.error("Erreur handleSubmit:", err); // ✅ pour voir la vraie erreur
    setStatus("error");
    setErrorMessage("Une erreur est survenue lors de l'envoi du formulaire.");
  }
}

  if (status === "success") {
    return (
      <div
        className="gravity-form-confirmation p-4 rounded border bg-green-50 text-green-900"
        dangerouslySetInnerHTML={{ __html: finalConfirmationMessage }}
      />
    );
  }

  return (
    <div className="container mx-auto py-5">
    <form
      onSubmit={handleSubmit}
      className="gravity-form space-y-5"
      data-form-id={formId}
    >
      {fields.map((field) => (
        <FormField key={getNumericFieldId(field)} field={field} />
      ))}

      {status === "error" && (
        <p className="text-sm text-red-600" role="alert">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="px-6 py-2.5 rounded bg-black text-white disabled:opacity-50"
      >
        {status === "submitting" ? "Envoi en cours..." : submitLabel}
      </button>
    </form>
    </div>
  );
}