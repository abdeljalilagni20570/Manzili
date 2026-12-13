import { useState } from "react";

// Affiche la photo ; si elle est absente ou introuvable, affiche les initiales
export default function Avatar({ nom, photo, size = 56, radius = 14 }) {
  const [failed, setFailed] = useState(false);
  const initiales = nom.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  const style = { width: size, height: size, borderRadius: radius, fontSize: size * 0.36 };

  if (photo && !failed) {
    return <img className="avatar" style={style} src={photo} alt={nom} onError={() => setFailed(true)} />;
  }
  return <div className="avatar avatar--initials" style={style}>{initiales}</div>;
}
