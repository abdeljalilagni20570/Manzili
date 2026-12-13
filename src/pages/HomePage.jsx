import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Bell, ChevronDown, MapPin, Search, SlidersHorizontal } from "lucide-react";
import Logo from "../components/Logo.jsx";
import Avatar from "../components/Avatar.jsx";
import Hero from "../components/Hero.jsx";
import FilterSelect from "../components/FilterSelect.jsx";
import ProviderCard from "../components/ProviderCard.jsx";
import BottomNav from "../components/BottomNav.jsx";
import { categories, providers } from "../data/providers.js";
import { useAuth } from "../context/AuthContext.jsx";

const noFilters = { categorie: "", prix: "", date: "", note: "" };
// Retire les accents pour que « electricien » trouve « Électricien »
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export default function HomePage() {
  const { user } = useAuth();
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState(noFilters);

  const setFilter = (name) => (value) => setFilters((f) => ({ ...f, [name]: value }));
  const reset = () => {
    setQuery("");
    setFilters(noFilters);
  };

  const list = useMemo(() => {
    const q = norm(query.trim());
    let res = providers.filter(
      (p) =>
        (!q || norm(`${p.nom} ${p.metier} ${p.categorie}`).includes(q)) &&
        (!filters.categorie || p.categorie === filters.categorie) &&
        (!filters.note || p.note >= Number(filters.note)) &&
        (filters.date !== "today" || p.dispo === "today") &&
        (filters.prix !== "150" || p.prix <= 150)
    );
    if (filters.prix === "asc") res = [...res].sort((a, b) => a.prix - b.prix);
    if (filters.prix === "desc") res = [...res].sort((a, b) => b.prix - a.prix);
    return res;
  }, [query, filters]);

  return (
    <div className="container">
      <header className="topbar">
        <Logo size={22} />
        <span className="spacer" />
        <span className="pill"><MapPin size={13} /> Laayoune <ChevronDown size={13} /></span>
        <button className="icon-btn bell" aria-label="Notifications"><Bell size={17} /><i /></button>
        <Link to="/profil" aria-label="Mon profil">
          <Avatar nom={`${user.prenom} ${user.nom}`} size={38} radius="50%" />
        </Link>
      </header>

      <div className="search">
        <Search size={17} color="#2563eb" />
        <input placeholder="Rechercher un service..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <button className="search__filter" onClick={reset} aria-label="Réinitialiser les filtres" title="Réinitialiser les filtres">
          <SlidersHorizontal size={15} />
        </button>
      </div>

      <Hero />

      <div className="section-head">
        <h3>Catégories</h3>
        <button className="link" onClick={() => setFilter("categorie")("")}>Tout voir</button>
      </div>
      <div className="cats">
        {categories.map(({ id, icon: Icon, bg, color }) => (
          <button
            key={id}
            className={`cat ${filters.categorie === id ? "is-active" : ""}`}
            onClick={() => setFilter("categorie")(filters.categorie === id ? "" : id)}
          >
            <span className="cat__icon" style={{ background: bg, color }}><Icon size={20} /></span>
            {id}
          </button>
        ))}
      </div>

      <div className="section-head">
        <h3>Pros près de chez vous</h3>
        <button className="link" onClick={reset}>Tout voir</button>
      </div>
      <div className="filters">
        <FilterSelect label="Catégorie" value={filters.categorie} onChange={setFilter("categorie")}
          options={categories.map((c) => ({ value: c.id, label: c.id }))} />
        <FilterSelect label="Prix" value={filters.prix} onChange={setFilter("prix")}
          options={[
            { value: "asc", label: "Prix croissant" },
            { value: "desc", label: "Prix décroissant" },
            { value: "150", label: "Jusqu’à 150 DH" },
          ]} />
        <FilterSelect label="Date" value={filters.date} onChange={setFilter("date")}
          options={[{ value: "today", label: "Disponible aujourd’hui" }]} />
        <FilterSelect label="Note" value={filters.note} onChange={setFilter("note")}
          options={[
            { value: "4.7", label: "4,7 et plus" },
            { value: "4.9", label: "4,9 et plus" },
          ]} />
      </div>

      <div className="list">
        {list.map((p) => <ProviderCard key={p.id} provider={p} />)}
        {list.length === 0 && (
          <div className="empty">
            <p>Aucun professionnel ne correspond à votre recherche.</p>
            <button className="link" onClick={reset}>Effacer les filtres</button>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
