import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Heart, MapPin, ShieldCheck, Star, Wrench } from "lucide-react";
import Avatar from "../components/Avatar.jsx";
import NotFound from "../components/NotFound.jsx";
import useLocalStorage from "../hooks/useLocalStorage.js";
import { providers } from "../data/providers.js";

const Stars = ({ n }) => (
  <span className="stars">
    {Array.from({ length: n }, (_, i) => <Star key={i} size={11} fill="#f59e0b" stroke="#f59e0b" />)}
  </span>
);

export default function ProviderPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [favs, setFavs] = useLocalStorage("anzili_favs", []);
  const [showAll, setShowAll] = useState(false);
  const p = providers.find((x) => x.id === Number(id));
  if (!p) return <NotFound />;

  const isFav = favs.includes(p.id);
  const toggleFav = () => setFavs(isFav ? favs.filter((f) => f !== p.id) : [...favs, p.id]);
  const reviews = showAll ? p.reviews : p.reviews.slice(0, 2);

  return (
    <div className="container">
      <header className="page-head">
        <button className="icon-btn" onClick={() => navigate(-1)} aria-label="Retour"><ArrowLeft size={17} /></button>
        <h1>Profil du prestataire</h1>
        <button className="icon-btn" onClick={toggleFav} aria-label="Ajouter aux favoris">
          <Heart size={17} color="#2563eb" fill={isFav ? "#2563eb" : "none"} />
        </button>
      </header>

      <div className="banner" />
      <div className="pro__avatar"><Avatar nom={p.nom} photo={p.photo} size={62} radius={14} /></div>

      <div className="pro__row">
        <div>
          <h2>{p.nom}</h2>
          <p className="pro__meta">{p.metier} · <MapPin size={12} /> Laayoune</p>
        </div>
        {p.verifie && <span className="badge"><ShieldCheck size={12} /> Vérifié</span>}
      </div>

      <div className="chips">
        <span className="chip"><Star size={13} fill="#f59e0b" stroke="#f59e0b" /> {String(p.note).replace(".", ",")} · {p.avis} avis</span>
        <span className="chip"><Wrench size={13} color="#2563eb" /> {p.experience} ans d’expérience</span>
      </div>

      <section className="card block">
        <h3>À propos</h3>
        <p className="muted">{p.apropos}</p>
      </section>

      <section className="card block">
        <h3>Services proposés</h3>
        {p.services.map((s) => (
          <div className="row" key={s.nom}><span>{s.nom}</span><b>Dès {s.prix} DH</b></div>
        ))}
      </section>

      <section className="card block">
        <div className="row row--head">
          <h3>Avis clients</h3>
          <button className="link" onClick={() => setShowAll(!showAll)}>
            {showAll ? "Réduire" : `Voir les ${p.avis} avis`}
          </button>
        </div>
        {reviews.map((r) => (
          <div className="review" key={r.auteur}>
            <div className="review__top"><span>{r.auteur}</span><Stars n={r.note} /></div>
            <p>« {r.texte} »</p>
          </div>
        ))}
      </section>

      <div className="cta">
        <div className="cta__in">
          <div><small>À partir de</small><strong>{p.prix} DH</strong></div>
          <Link to={`/reserver/${p.id}`} className="btn">Réserver <ArrowRight size={16} /></Link>
        </div>
      </div>
    </div>
  );
}
