import "./card.css"

function Card({ groupe, horaire, children }) {
  return (
    <div className="card">
      <h4>{groupe}</h4>
      <p>{horaire}</p>
      {children}
    </div>
  );
}

export default Card;
