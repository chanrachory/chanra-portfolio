import { useState } from "react";
import Hero from "./Hero";
import Projects from "./Projects";
import Contact from "./Contact";

function App() {
  const [dark, setDark] = useState(true);

  return (
    <div className={dark ? "dark bg-gray-900 text-white" : "bg-white text-black"}>
      <button
        onClick={() => setDark(!dark)}
        className="fixed top-5 right-5 px-4 py-2 bg-green-500 rounded"
      >
        Toggle Mode
      </button>

      <Hero />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;