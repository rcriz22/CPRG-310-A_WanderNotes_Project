import React, { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts";

import "../css/travelstats.css";

const TravelStats = () => {
  const [countries, setCountries] = useState([]);
  const [error, setError] = useState(null);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const theme = document.documentElement.getAttribute("data-theme");
    setIsDark(theme === "dark");

    fetch("https://restcountries.com/v3.1/all?fields=name,population")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) throw new Error("Data is not an array");
        const sorted = data.sort((a, b) => b.population - a.population);
        const top10 = sorted.slice(0, 10);
        setCountries(top10);
      })
      .catch((err) => {
        console.error("Error fetching countries:", err);
        setError(err.message);
      });
  }, []);

  if (error) {
    return <p className={isDark ? "dark-theme" : "light-theme"}>Error: {error}</p>;
  }

  if (countries.length === 0) {
    return <p className={isDark ? "dark-theme" : "light-theme"}>Loading data...</p>;
  }

  return (
    <div className={`travelstats-container ${isDark ? "dark-theme" : "light-theme"}`}>
      <h2 className="travelstats-title">Top 10 Countries by Population</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={countries}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid
            stroke={isDark ? "var(--grid-color-dark)" : "var(--grid-color-light)"}
            strokeDasharray="3 3"
          />
          <XAxis
            dataKey="name.common"
            stroke={isDark ? "var(--text-color-dark, #5e3926)" : "var(--text-color-light, #223944)"}
          />
          <YAxis
            stroke={isDark ? "var(--text-color-dark, #5e3926)" : "var(--text-color-light, #223944)"}
          />
          <Tooltip
            formatter={(value) => value.toLocaleString()}
            contentStyle={{
              backgroundColor: isDark ? "#0b0d0f" : "#f0f2f4",
              borderRadius: "5px",
              borderColor: isDark ? "#555" : "#ddd",
            }}
            itemStyle={{ color: isDark ? "#5e3926" : "#223944" }}
            labelStyle={{ color: isDark ? "#5e3926" : "#223944" }}
          />
          <Bar
            dataKey="population"
            fill={isDark ? "var(--bar-color-dark)" : "var(--bar-color-light)"}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TravelStats;
