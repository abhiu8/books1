import { createContext, useState } from "react";

export const Themecontext = createContext();

function ThemeProvider(props) {
  const [theme, setTheme] = useState("light");

  return (
    <Themecontext.Provider value={{ theme, setTheme }}>
      {props.children}
    </Themecontext.Provider>
  );
}

export default ThemeProvider;