import { useState } from "react";

import { concerts } from "./data.js";
import Button from "./components/button.jsx";
import ButtonGroup from "./components/buttonGroup.jsx";
import Card from "./components/card.jsx";

function App() {
  const [jour, setJour] = useState("samedi");
  const [selection, setSelection] = useState([]);
  const [page, setPage] = useState("favoris");

  const concertsDuJour = concerts.filter((c) => c.jour === jour);
  const list = page === "favoris"
  ? concertsDuJour
  : concerts.filter((c) => selection.includes(c.id));

function toggle(id) {
  if (selection.includes(id)) {
    setSelection(selection.filter((x) => x !== id));
  } else {
    setSelection([...selection, id]);
  }
}
 
  return (
    <>
      <h1>Nom du festival</h1>

      <Button label="Programme" onClick={() => setPage("favoris")} />
      <Button label={"Ma sélection (" + selection.length + ")"} onClick={() => setPage("selection")} />


      <ButtonGroup
        options={["samedi", "dimanche"]}
        value={jour}
        onChange={setJour}
      />

      {list.map((concert) => (
        <Card
          key={concert.id}
          groupe={concert.artiste}
          horaire={concert.debut + " - " + concert.fin + " · " + concert.scene + " · " + concert.style}
        >
          <Button 
              label={selection.includes(concert.id) ? "✓ Ajouté" : "+ Ajouter"}
              onClick={() => toggle(concert.id)}
          />
        </Card>
      ))}
    </>
  );
}

export default App;