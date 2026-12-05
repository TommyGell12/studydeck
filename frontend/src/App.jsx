import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

export default function App() {
  const [cards, setCards] = useState([]);
  const [error, setError] = useState("");
  const [index, setIndex] = useState(0);       // which card is showing
const [flipped, setFlipped] = useState(false); // front or back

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
      {cards.length > 0 && (
        <>
          <button onClick={() => setFlipped((value) => !value)}>
            <h2>{cards[index].topic}</h2>
            <p>{flipped ? cards[index].back : cards[index].front}</p>
          </button>
          <button
            onClick={() => {
              setIndex((value) => (value + 1) % cards.length);
              setFlipped(false);
            }}
          >
            Next
          </button>
        </>
      )}
    </main>
  );
}