import { NavLink } from "react-router-dom";
import { CalendarDays, Home, User } from "lucide-react";

const items = [
  { to: "/", label: "Accueil", icon: Home, end: true },
  { to: "/reservations", label: "Réservations", icon: CalendarDays },
  { to: "/profil", label: "Profil", icon: User },
];

export default function BottomNav() {
  return (
    <nav className="nav">
      <div className="nav__in">
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end}>
            <span><Icon size={18} /></span>
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
