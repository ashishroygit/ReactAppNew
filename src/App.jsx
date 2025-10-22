import Concepts from "../src/components/coreconcepts/concepts.jsx";
import Header from "./components/header/header.jsx";
import Example from "./components/example.jsx";

function App() {
  return (
    <div>
      <Header />
      <main>
        <Concepts />
        <Example />
      </main>
    </div>
  );
}

export default App;
