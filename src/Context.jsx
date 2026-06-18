import { createContext, useContext, useState } from "react";

export const ThemeContext = createContext();
export const ThemeProvide = ({ children }) => {
  const [theme, setTheme] = useState(false);
  const toggletheme = () => {
    setTheme((prev) => !prev);
  };
  return (
    <ThemeContext.Provider value={{ theme, toggletheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
export const useTheme = () => useContext(ThemeContext);
