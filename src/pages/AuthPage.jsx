import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import Logo from "../components/Logo.jsx";
import Field from "../components/Field.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const empty = { nom: "", prenom: "", email: "", password: "" };

export default function AuthPage() {
  const { login, signup } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState("login"); // "login" ou "signup"
  const [form, setForm] = useState(empty);
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const isLogin = mode === "login";

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const switchMode = (m) => {
    setMode(m);
    setError("");
    setInfo("");
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setInfo("");
    const data = { ...form, nom: form.nom.trim(), prenom: form.prenom.trim(), email: form.email.trim().toLowerCase() };

    if (!isLogin && (!data.nom || !data.prenom)) return setError("Veuillez renseigner votre nom et votre prénom.");
    if (!/^\S+@\S+\.\S+$/.test(data.email)) return setError("Adresse email invalide.");
    if (data.password.length < 6) return setError("Le mot de passe doit contenir au moins 6 caractères.");

    const err = isLogin ? login(data) : signup(data);
    if (err) return setError(err);
    navigate("/");
  };

  return (
    <main className="auth">
      <header className="auth__head">
        <Logo size={34} />
        <p>Vos services à domicile en un clic</p>
      </header>

      <div className="tabs" role="tablist">
        <button type="button" className={isLogin ? "is-active" : ""} onClick={() => switchMode("login")}>Se connecter</button>
        <button type="button" className={!isLogin ? "is-active" : ""} onClick={() => switchMode("signup")}>S’inscrire</button>
      </div>

      <form className="form" onSubmit={onSubmit} noValidate>
        {!isLogin && (
          <>
            <Field label="Nom" icon={User} name="nom" placeholder="Votre nom" value={form.nom} onChange={onChange} />
            <Field label="Prénom" icon={User} name="prenom" placeholder="Votre prénom" value={form.prenom} onChange={onChange} />
          </>
        )}
        <Field label="Adresse Email" icon={Mail} type="email" name="email" placeholder="exemple@email.com" value={form.email} onChange={onChange} />
        <Field
          label="Mot de passe" icon={Lock} name="password" placeholder="••••••••"
          type={showPwd ? "text" : "password"} value={form.password} onChange={onChange}
          right={
            <button type="button" className="eye" onClick={() => setShowPwd(!showPwd)} aria-label="Afficher le mot de passe">
              {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          }
        />

        {isLogin && (
          <button type="button" className="link link--right" onClick={() => setInfo("La réinitialisation n’est pas disponible dans cette version de démonstration.")}>
            Mot de passe oublié ?
          </button>
        )}

        {error && <div className="alert alert--error">{error}</div>}
        {info && <div className="alert alert--ok">{info}</div>}

        <button type="submit" className="btn">
          {isLogin ? "Se connecter" : "Créer mon compte"} <ArrowRight size={16} />
        </button>
      </form>

      <p className="auth__switch">
        {isLogin ? "Pas encore de compte ?" : "Déjà un compte ?"}{" "}
        <button type="button" className="link" onClick={() => switchMode(isLogin ? "signup" : "login")}>
          {isLogin ? "S’inscrire" : "Se connecter"}
        </button>
      </p>
    </main>
  );
}
