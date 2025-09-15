import { useState } from "react";

export default function Baller() {
  const [ball, setBall] = useState(0);
  const handleBall = () => {
    const updateBall = ball + 1;
    setBall(updateBall);
  };
  const [wait, setWait] = useState(0);
  const handleWait = () => {
    const updateWait = wait + 1;
    setWait(updateWait);
  };

  return (
    <div>
      <h2>Baller: Bangla Baller</h2>
      <p>
        <small>Wait: {wait}</small>
      </p>
      <h1>Ball: {ball <= 6 ? ball : "Over"}</h1>
      <button onClick={handleBall}>Ball</button>
      <button onClick={handleWait}>Wait</button>
    </div>
  );
}
