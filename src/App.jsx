import { useContext, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";

import "./Component.css";
import Component from "./Component";
import { ThemeContext } from "./Context";

function App() {
  const [count, setCount] = useState(0);
  const { theme } = useContext(ThemeContext);
  const themeStyle = {
    backgroundColor: theme ? "#333" : "#fff",
    color: theme ? "#fff" : "#000",
    // minHeight: "100vh",
  };
  return (
    <div style={themeStyle}>
      <Component />
    </div>
  );
}

export default App;
