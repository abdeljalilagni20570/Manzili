// Champ de formulaire réutilisable (input ou textarea) avec icône et message d'erreur
export default function Field({ label, icon: Icon, right, as: Tag = "input", error, ...props }) {
  return (
    <label className={`field ${error ? "field--error" : ""}`}>
      <span className="field__label">{label}</span>
      <span className={`field__box ${Tag === "textarea" ? "field__box--area" : ""}`}>
        {Icon && <Icon size={16} />}
        <Tag {...props} />
        {right}
      </span>
      {error && <span className="field__error">{error}</span>}
    </label>
  );
}
