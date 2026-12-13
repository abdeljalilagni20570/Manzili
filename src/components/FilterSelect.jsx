import { ChevronDown } from "lucide-react";

export default function FilterSelect({ label, value, onChange, options }) {
  return (
    <div className="filter">
      <select value={value} onChange={(e) => onChange(e.target.value)} className={value ? "is-active" : ""} aria-label={label}>
        <option value="">{label}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <ChevronDown size={14} />
    </div>
  );
}
