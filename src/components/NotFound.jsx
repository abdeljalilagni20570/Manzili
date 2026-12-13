import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container empty">
      <p>Ce prestataire est introuvable.</p>
      <Link to="/" className="link">Retour à l’accueil</Link>
    </div>
  );
}
