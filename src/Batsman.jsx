import { useState } from "react";

export default function Batsman() {
  const [runs, setRuns] = useState(0);
  const [sixes, setSixes] = useState(0);
  const handleSingles = () => {
    const updateRuns = runs + 1;
    setRuns(updateRuns);
  };
  const handleFour = () => {
    const updateRuns = runs + 4;
    setRuns(updateRuns);
  };
  const handleSix = () => {
    const updateRuns = runs + 6;
    const updateSixes = sixes + 1;
    setSixes(updateSixes);
    setRuns(updateRuns);
  };
  return (
    <div>
      <h2>Player: Bangla Batsman</h2>
      <p>
        <small>Six: {sixes}</small>
      </p>
      {runs > 50 && <p>Your Score: 50</p>}
      <h1>Score: {runs}</h1>
      <button onClick={handleSingles}>singles</button>
      <button onClick={handleFour}>four</button>
      <button onClick={handleSix}>six</button>
    </div>
  );
}
