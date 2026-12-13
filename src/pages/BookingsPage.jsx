import { Link, useLocation } from "react-router-dom";
import { CalendarDays, MapPin } from "lucide-react";
import Avatar from "../components/Avatar.jsx";
import BottomNav from "../components/BottomNav.jsx";
import { providers } from "../data/providers.js";
import { useBookings } from "../context/BookingsContext.jsx";

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });

export default function BookingsPage() {
  const { bookings, cancelBooking } = useBookings();
  const { state } = useLocation();

  return (
    <div className="container">
      <h1 className="title">Mes réservations</h1>
      {state?.success && <div className="alert alert--ok">Votre demande a bien été envoyée. Le prestataire vous contactera pour la confirmer.</div>}

      {bookings.length === 0 ? (
        <div className="empty">
          <p>Vous n’avez aucune réservation pour le moment.</p>
          <Link to="/" className="link">Trouver un professionnel</Link>
        </div>
      ) : (
        <div className="list">
          {bookings.map((b) => {
            const p = providers.find((x) => x.id === b.prestataireId);
            return (
              <article className="card booking" key={b.id}>
                <div className="summary">
                  <Avatar nom={p.nom} photo={p.photo} size={44} radius={12} />
                  <div className="grow">
                    <b>{p.nom}</b>
                    <div className="pcard__meta">{p.metier}</div>
                  </div>
                  <span className={`status ${b.statut === "Annulée" ? "status--cancel" : "status--wait"}`}>{b.statut}</span>
                </div>
                <p className="booking__line"><CalendarDays size={14} /> {formatDate(b.date)} à {b.heure}</p>
                <p className="booking__line"><MapPin size={14} /> {b.adresse}</p>
                <p className="muted">{b.description}</p>
                {b.statut === "En attente" && (
                  <button className="btn btn--ghost" onClick={() => cancelBooking(b.id)}>Annuler la réservation</button>
                )}
              </article>
            );
          })}
        </div>
      )}
      <BottomNav />
    </div>
  );
}
