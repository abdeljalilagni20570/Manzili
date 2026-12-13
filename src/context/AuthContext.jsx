import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";

const AuthContext = createContext(null);

// Simulation uniquement (pas de back-end) : ne jamais stocker un mot de passe ainsi en vrai projet.
const DEMO = { nom: "Agni", prenom: "Abdeljalil", email: "demo@Manzili.ma", password: "12345678" };

export function AuthProvider({ children }) {
  const [users, setUsers] = useLocalStorage("anzili_users", [DEMO]);
  const [user, setUser] = useLocalStorage("anzili_user", null);

  // Chaque fonction renvoie un message d'erreur, ou null si tout va bien
  const signup = ({ nom, prenom, email, password }) => {
    if (users.some((u) => u.email === email)) return "Cet email est déjà utilisé.";
    setUsers([...users, { nom, prenom, email, password }]);
    setUser({ nom, prenom, email });
    return null;
  };

  const login = ({ email, password }) => {
    const u = users.find((x) => x.email === email && x.password === password);
    if (!u) return "Email ou mot de passe incorrect.";
    setUser({ nom: u.nom, prenom: u.prenom, email: u.email });
    return null;
  };

  const logout = () => setUser(null);

  return <AuthContext.Provider value={{ user, signup, login, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
