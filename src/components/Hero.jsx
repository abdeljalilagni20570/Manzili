import { MapPin } from "lucide-react";

// Illustration simple : remplacez-la par l'image exportée de Figma si vous l'avez
function Worker() {
  return (
    <svg viewBox="0 0 170 140" aria-hidden="true">
      <path d="M130 14l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#f59e0b" />
      <path d="M40 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#7da2ee" />
      <rect x="42" y="64" width="62" height="76" rx="16" fill="#5b8def" />
      <rect x="58" y="92" width="30" height="22" rx="5" fill="#4676d6" />
      <circle cx="73" cy="42" r="23" fill="#f2c7a5" />
      <path d="M50 38a23 22 0 0 1 46 0c-8-9-38-9-46 0z" fill="#1f2a5c" />
      <circle cx="65" cy="45" r="2" fill="#1f2a5c" />
      <circle cx="82" cy="45" r="2" fill="#1f2a5c" />
      <path d="M66 54q7 6 14 0" stroke="#1f2a5c" strokeWidth="2" fill="none" strokeLinecap="round" />
      <rect x="104" y="100" width="44" height="32" rx="6" fill="#d98e1f" />
      <rect x="116" y="94" width="20" height="8" rx="3" fill="none" stroke="#b97614" strokeWidth="3" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="hero">
      <div>
        <span className="hero__tag"><MapPin size={10} /> À LAAYOUNE</span>
        <h2>Un coup de main,<br />tout près de chez vous.</h2>
        <p>Réparation, entretien et petits travaux.</p>
      </div>
      <Worker />
    </section>
  );
}
