"use client";
import { useEffect } from "react";
import styles from "../styles/home.module.css";

export default function DarkModeToggle({ dark, setDark }) {

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <button
      className={`${styles.toggle} ${dark ? styles.dark : ""}`}
      onClick={() => setDark(!dark)}
    >
      {dark ? "Light Mode" : "Dark Mode"}
    </button>
  );
}
