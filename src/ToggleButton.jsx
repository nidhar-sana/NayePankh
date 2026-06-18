import { useContext } from "react";
import { ThemeContext, useTheme } from "./Context";

const ToggleButton = () => {
  const { theme, toggletheme } = useTheme();
  return (
    <div className="switch">
      <input
        type="checkbox"
        onChange={() => toggletheme()}
        checked={theme}
        role="switch"
        aria-checked={theme}
      />
      <span className="slider"></span>
    </div>
  );
};
export default ToggleButton;
