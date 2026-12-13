import { LogOut, Mail } from "lucide-react";
import Avatar from "../components/Avatar.jsx";
import BottomNav from "../components/BottomNav.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  return (
    <div className="container">
      <h1 className="title">Mon profil</h1>
      <div className="card profile">
        <Avatar nom={`${user.prenom} ${user.nom}`} size={84} radius="50%" />
        <h2>{user.prenom} {user.nom}</h2>
        <p className="muted"><Mail size={13} /> {user.email}</p>
        <button className="btn btn--ghost" onClick={logout}><LogOut size={16} /> Se déconnecter</button>
      </div>
      <BottomNav />
    </div>
  );
}
