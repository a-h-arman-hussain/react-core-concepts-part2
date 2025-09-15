import "./App.css";
import Baller from "./baller";
import Batsman from "./Batsman";
import Counter from "./counter";

function App() {
  function handleClick() {
    alert("I am clicked.");
  }
  const handleClick3 = () => {
    alert("clicked 3");
  };

  const handleClick5 = (num) => {
    const newNum = num + 5;
    alert(newNum);
  };

  return (
    <>
      <Baller></Baller>
      <Batsman></Batsman>
      <Counter></Counter>
      <h3>Vite + React</h3>

      <button onClick={handleClick}>Click Me</button>
      <button
        onClick={function handleClick2() {
          alert("clicked 2");
        }}
      >
        Click Me2
      </button>
      <button onClick={handleClick3}>Click Me3</button>
      <button
        onClick={() => {
          alert("clicked 4");
        }}
      >
        Click Me4
      </button>
      <button onClick={() => handleClick5(5)}>click me5</button>
    </>
  );
}

export default App;
