const NAME_KEYS = { 2: "prefix", 3: "first", 4: "middle", 6: "last", 8: "suffix" };
const INPUT_CLASS = "mt-2 block w-full rounded border border-slate-400 px-3 py-2";

function Input({ label, ...props }) {
  return (
    <label className="block flex-1 text-gray-500">
      {label}
      <input className={INPUT_CLASS} {...props} />
    </label>
  );
}

export default function FormField({ field, error }) {
  const { type, label, isRequired } = field;
  const name = `field_${field.databaseId}`;
  let control;

  const SIMPLE = { TEXT: "text", WEBSITE: "url", PHONE: "tel", NUMBER: "text", DATE: "date" };

  if (type === "SECTION") return <h3 className="text-lg font-semibold">{label}</h3>;

  if (SIMPLE[type]) {
    control = (
      <input className={INPUT_CLASS} type={SIMPLE[type]} name={name} required={isRequired} aria-label={label} />
    );
  } else if (type === "SELECT" || type === "MULTISELECT") {
    const multiple = type === "MULTISELECT";
    const selected = field.choices.filter((c) => c.isSelected).map((c) => c.value);
    control = (
      <select
        className={INPUT_CLASS}
        name={name}
        multiple={multiple}
        required={isRequired}
        aria-label={label}
        defaultValue={multiple ? selected : selected[0] ?? ""}
      >
        {!multiple && <option value="">Choisir…</option>}
        {field.choices.map((c) => (
          <option key={c.value} value={c.value}>{c.text}</option>
        ))}
      </select>
    );
  } else if (type === "RADIO") {
    control = (
      <div className="flex flex-col gap-2">
        {field.choices.map((c) => (
          <label key={c.value} className="flex items-center gap-3">
            <input type="radio" name={name} value={c.value} defaultChecked={c.isSelected} required={isRequired} />
            {c.text}
          </label>
        ))}
      </div>
    );
  } else if (type === "CONSENT") {
    control = (
      <label className="flex items-center gap-3">
        <input type="checkbox" name={name} value="1" required={isRequired} />
        {field.checkboxLabel}
      </label>
    );
  } else if (type === "NAME") {
    control = field.inputs
      .filter((input) => !input.isHidden)
      .map((input) => {
        const key = NAME_KEYS[String(input.id).split(".")[1]];
        return (
          <Input
            key={key}
            label={input.customLabel || input.label}
            name={`${name}_${key}`}
            required={isRequired && (key === "first" || key === "last")}
          />
        );
      });
  } else if (type === "EMAIL") {
    control = (
      <>
        <Input label="Adresse email" type="email" name={name} required={isRequired} />
        {field.hasEmailConfirmation && (
          <Input label="Confirmation email" type="email" name={`${name}_confirm`} required={isRequired} />
        )}
      </>
    );
  } else if (type === "TEXTAREA") {
    control = <textarea className={INPUT_CLASS} name={name} rows={8} required={isRequired} aria-label={label} />;
  } else if (type === "CHECKBOX") {
    control = (
      <div className="flex flex-col gap-2">
        {field.choices.map((choice) => (
          <label key={choice.value} className="flex items-center gap-3">
            <input
              type="checkbox"
              className="h-5 w-5"
              name={name}
              value={choice.value}
              defaultChecked={choice.isSelected}
            />
            {choice.text}
          </label>
        ))}
      </div>
    );
  } else {
    console.warn(`Type de champ non géré : ${type}`);
    return null;
  }

  return (
    <fieldset>
      <legend className="mb-2 font-medium">
        {label}
        {isRequired && <span className="ml-2 text-xs text-red-700">(Nécessaire)</span>}
      </legend>
      <div className="flex flex-col gap-3 md:flex-row">{control}</div>
      {error && <p role="alert" className="mt-1 text-sm text-red-700">{error}</p>}
    </fieldset>
  );
}
