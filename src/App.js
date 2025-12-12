import React, { useState } from "react";

function App() {
  const [scoreX, setScoreX] = useState(0);
  const [scoreO, setScoreO] = useState(0);
  const [draws, setDraws] = useState(0);

  const restartRound = () => {};
  const resetAll = () => {
    setScoreX(0);
    setScoreO(0);
    setDraws(0);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Tic-Tac-Toe</h1>

      <div style={{ marginBottom: "20px" }}>
        <p>X: {scoreX}</p>
        <p>Draws: {draws}</p>
        <p>O: {scoreO}</p>
      </div>

      <button onClick={restartRound}>Restart Round</button>
      <button onClick={resetAll} style={{ marginLeft: "10px" }}>
        Reset All
      </button>
    </div>
  );
}

export default App;
