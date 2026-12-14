import { useState } from "react";
import "./App.css";

function App() {
  const [titre, setTitre] = useState("");
  const [description, setDescription] = useState("");
  const [duree, setDuree] = useState("");
  const [formateur, setFormateur] = useState("");

  const [formations, setFormations] = useState([]);

  const ajouterFormation = (e) => {
    e.preventDefault();

    const nouvelleFormation = {
      id: Date.now(),
      titre,
      description,
      duree,
      formateur,
    };

    setFormations([...formations, nouvelleFormation]);

    setTitre("");
    setDescription("");
    setDuree("");
    setFormateur("");
  };
  const supprimerFormation = (id) => {
    setFormations(formations.filter((f) => f.id !== id));
  };

  return (
    <div className="container">
      <h2>Ajouter une formation</h2>

      <form onSubmit={ajouterFormation}>
        <input
          type="text"
          placeholder="Titre"
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
          required
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Durée en heures"
          value={duree}
          onChange={(e) => setDuree(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Nom du formateur"
          value={formateur}
          onChange={(e) => setFormateur(e.target.value)}
          required
        />

        <button type="submit">Ajouter</button>
        <button onClick={() => supprimerFormation(f.id)}>Supprimer</button>
      </form>

      <h3>Liste des formations</h3>

      {formations.map((f) => (
        <div key={f.id}>
          <h4>{f.titre}</h4>
          <p>{f.description}</p>
          <p>Durée : {f.duree} heures</p>
          <p>Formateur : {f.formateur}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
