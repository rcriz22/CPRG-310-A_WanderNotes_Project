import { useState, useEffect } from "react";
import '../css/themesetting.css';

const ThemeSetting = () => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  return (
    <div className="theme-settings">
      <h2>Choose Dashboard Theme</h2>
      <button
        onClick={() => handleThemeChange("light")}
        disabled={theme === "light"}
      >
        Light Theme
      </button>
      <button
        onClick={() => handleThemeChange("dark")}
        disabled={theme === "dark"}
      >
        Dark Theme
      </button>
    </div>
  );
};

export default ThemeSetting;
