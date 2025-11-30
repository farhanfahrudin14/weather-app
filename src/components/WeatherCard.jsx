import styles from "../styles/weathercard.module.css";
import HandleLoading from "./HandleLoading";
import HandleError from "./HandleError";

export default function WeatherCard({ weather, dark, searched, loading }) {
  if (!searched) return null;

  return (
    <div
      className={`${styles.card} ${styles.fadeUp} ${dark ? styles.dark : ""}`}
    >
      {loading ? (
        <HandleLoading />
      ) : weather ? (
        <>
          <h2 className={styles.fade} style={{ marginBottom: "10px", fontSize: "24px" }}>
            {weather.name}
          </h2>

          <img
            className={`${styles.icon} ${styles.bounce}`}
            src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
            alt="Weather icon"
          />

          <h1 className={`${styles.temp} ${dark ? styles.dark : ""} ${styles.fade}`}>
            {weather.temp}°C
          </h1>

          <p className={styles.fade} style={{ fontSize: "18px", textTransform: "capitalize" }}>
            {weather.description}
          </p>
        </>
      ) : (
        <HandleError dark={dark} />
      )}
    </div>
  );
}
