import { useState } from "react";
import "./App.css";
import { StatusBadge, ThermoContext } from "./use-context";

function App() {
  const [accentColor, setAccentColor] = useState("green");
  return (
    <ThermoContext value={{ accentColor }}>
      <div className="">
        <button onClick={() => setAccentColor("blue")}>Red</button>
        <button onClick={() => setAccentColor("Yellow")}>Yellow</button>
        <StatusBadge label={"Hello"} isCustomTheme={true} />
      </div>
    </ThermoContext>
  );
}

export default App;
