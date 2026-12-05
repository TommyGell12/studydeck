import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

export default function App() {
  const [cards, setCards] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/api/cards?course=aws&limit=5`)
      .then((res) => {
        if (!res.ok) {
          return res.json().then((data) => {
            throw new Error(data.detail);
          });
        }
        return res.json();
      })
      .then((data) => {
        setCards(data);
      })
      .catch((err) => setError(err.message));
  }, []);

  return (
    <main>
      <h1>StudyDeck</h1>
      {error && <p>{error}</p>}
      {cards.map((card) => (
        <div key={card.front}>
          <h2>{card.topic}</h2>
          <p>{card.front}</p>
          <p>{card.back}</p>
        </div>
      ))}
    </main>
  );
}