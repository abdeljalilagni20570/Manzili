import { Link } from "react-router-dom";
import { ChevronRight, ShieldCheck, Star } from "lucide-react";
import Avatar from "./Avatar.jsx";

export default function ProviderCard({ provider: p }) {
  return (
    <Link to={`/prestataire/${p.id}`} className="pcard">
      <Avatar nom={p.nom} photo={p.photo} size={48} />
      <div className="pcard__body">
        <div className="pcard__name">
          {p.nom}
          {p.verifie && <ShieldCheck size={14} color="#2563eb" />}
        </div>
        <div className="pcard__meta">{p.metier}</div>
        <div className="rating">
          <Star size={12} fill="#f59e0b" stroke="#f59e0b" /> {String(p.note).replace(".", ",")} ({p.avis} avis)
        </div>
      </div>
      <div className="price">
        <small>Dès</small>
        <strong>{p.prix} DH</strong>
      </div>
      <ChevronRight size={16} color="#2563eb" />
    </Link>
  );
}
