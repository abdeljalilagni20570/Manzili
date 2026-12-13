import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calendar, Camera, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import Avatar from "../components/Avatar.jsx";
import Field from "../components/Field.jsx";
import NotFound from "../components/NotFound.jsx";
import { providers } from "../data/providers.js";
import { useBookings } from "../context/BookingsContext.jsx";

export default function BookingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addBooking } = useBookings();
  const [form, setForm] = useState({ date: "", heure: "", adresse: "", tel: "", description: "" });
  const [photos, setPhotos] = useState([]);
  const [errors, setErrors] = useState({});
  const previews = useMemo(() => photos.map((f) => URL.createObjectURL(f)), [photos]);

  const p = providers.find((x) => x.id === Number(id));
  if (!p) return <NotFound />;

  const today = new Date().toISOString().slice(0, 10);
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.date) e.date = "Choisissez une date.";
    else if (form.date < today) e.date = "La date doit être aujourd’hui ou plus tard.";
    if (!form.heure) e.heure = "Choisissez une heure.";
    if (!form.adresse.trim()) e.adresse = "Indiquez l’adresse d’intervention.";
    if (!/^(\+212|0)[5-7]\d{8}$/.test(form.tel.replace(/\s/g, ""))) e.tel = "Numéro invalide (ex. +212 6 12 34 56 78).";
    if (form.description.trim().length < 10) e.description = "Décrivez le problème en quelques mots (10 caractères minimum).";
    return e;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    addBooking({ prestataireId: p.id, ...form, photos: photos.length });
    navigate("/reservations", { state: { success: true } });
  };

  return (
    <div className="container">
      <header className="page-head page-head--left">
        <button className="icon-btn" onClick={() => navigate(-1)} aria-label="Retour"><ArrowLeft size={17} /></button>
        <div>
          <h1>Demande de réservation</h1>
          <small>Planifiez votre intervention</small>
        </div>
      </header>

      <div className="card summary">
        <Avatar nom={p.nom} photo={p.photo} size={44} radius={12} />
        <div className="grow">
          <b>{p.nom}</b>
          <div className="pcard__meta">{p.categorie} · Laayoune</div>
        </div>
        <div className="price"><small>À partir de</small><strong>{p.prix} DH</strong></div>
      </div>

      <form onSubmit={onSubmit} noValidate>
        <h2 className="step"><i>01</i> Quand ?</h2>
        <div className="grid-2">
          <Field label="Date souhaitée" icon={Calendar} type="date" name="date" min={today} value={form.date} onChange={onChange} error={errors.date} />
          <Field label="Heure" icon={Clock} type="time" name="heure" value={form.heure} onChange={onChange} error={errors.heure} />
        </div>

        <h2 className="step"><i>02</i> Où intervenir ?</h2>
        <div className="form">
          <Field label="Adresse d’intervention" icon={MapPin} name="adresse" placeholder="Quartier, rue et numéro" value={form.adresse} onChange={onChange} error={errors.adresse} />
          <Field label="Numéro de téléphone" icon={Phone} type="tel" name="tel" placeholder="+212 6 XX XX XX XX" value={form.tel} onChange={onChange} error={errors.tel} />
        </div>

        <h2 className="step"><i>03</i> Quel est le problème ?</h2>
        <Field as="textarea" label="Description" name="description" placeholder="Description du problème..." value={form.description} onChange={onChange} error={errors.description} />

        <label className="upload">
          <Camera size={15} /> Ajouter des photos (optionnel)
          <input type="file" accept="image/*" multiple hidden onChange={(e) => setPhotos([...e.target.files])} />
        </label>
        {previews.length > 0 && (
          <div className="thumbs">{previews.map((src) => <img key={src} src={src} alt="Aperçu" />)}</div>
        )}
        <p className="hint"><MessageCircle size={12} /> Indiquez où se situe le problème et depuis quand.</p>

        <div className="cta">
          <div className="cta__in">
            <button type="submit" className="btn">Confirmer la réservation <ArrowRight size={16} /></button>
          </div>
        </div>
      </form>
    </div>
  );
}
