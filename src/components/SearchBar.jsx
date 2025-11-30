import { useState } from "react";
import styles from "../styles/searchbar.module.css";

export default function SearchBar({ onSearch, dark }) {
  const [city, setCity] = useState("");

  return (
    <div className={styles.wrapper}>
      <input
        type="text"
        placeholder="Cari kota..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch(city)}
        className={`${styles.input} ${dark ? styles.dark : ""}`}
      />

      <button
        className={styles.button}
        onClick={() => onSearch(city)}
      >
        Go
      </button>
    </div>
  );
}
