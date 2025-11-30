"use client";
import { useState, useEffect } from "react";
import styles from "../styles/home.module.css";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import ForecastCard from "../components/ForecastCard";
import DarkModeToggle from "../components/DarkModeToggle";

export default function Home() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [dark, setDark] = useState(false);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const API_KEY = "b31529924924e1423964ef9517446c14";

  
  useEffect(() => {
    const lastWeather = localStorage.getItem("lastWeather");
    const savedHistory = localStorage.getItem("weatherHistory");

    if (lastWeather) {
      setWeather(JSON.parse(lastWeather));
      setSearched(true);
    }

    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  
  const saveHistory = (data) => {
    if (!data || typeof data !== "object") return;

    let newHistory = [...history];

    
    newHistory.push(data);

    
    setHistory(newHistory);
    localStorage.setItem("weatherHistory", JSON.stringify(newHistory));
  };

  const getForecast = async (city) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();

      if (parseInt(data.cod) !== 200) {
        setForecast(null);
        return;
      }

      const hourly = data.list.slice(0, 5);
      const daily = data.list.filter((_, index) => index % 8 === 0);

      setForecast({ hourly, daily });
    } catch {
      setForecast(null);
    }
  };

  const getWeather = async (city) => {
    if (!city) return;

    setSearched(true);
    setLoading(true);
    setForecast(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();

      if (parseInt(data.cod) !== 200) {
        setWeather(null);
        setForecast(null);
      } else {
        const weatherData = {
          name: data.name,
          temp: data.main.temp,
          description: data.weather[0].description,
          icon: data.weather[0].icon,
        };

        setWeather(weatherData);
        localStorage.setItem("lastWeather", JSON.stringify(weatherData));

        
        saveHistory(weatherData);

        await getForecast(city);
      }
    } catch {
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={styles.container}
      style={{
        background: dark
          ? "linear-gradient(135deg, #0f0f0f, #1c1c1c)"
          : "linear-gradient(135deg, #e0e7ff, #eef2ff)",
        transition: "0.3s ease",
      }}
    >
      <div className={`${styles.card} ${dark ? styles.dark : ""}`}>
        <DarkModeToggle dark={dark} setDark={setDark} />

        <h1 className={styles.title}>Weather App 🌤</h1>

        <SearchBar onSearch={getWeather} dark={dark} />

        <WeatherCard
          weather={weather}
          dark={dark}
          loading={loading}
          searched={searched}
        />

        {!loading && forecast && (
          <ForecastCard forecast={forecast} dark={dark} />
        )}
      </div>
    </div>
  );
}
