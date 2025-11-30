import styles from "../styles/forecast.module.css";

export default function ForecastCard({ forecast = {}, dark }) {
  if (!forecast.hourly || !forecast.daily) return null;

  return (
    <div className={styles.wrapper}>

      <h3 className={styles.title}>Hourly Forecast</h3>
      <div className={styles.row}>
        {forecast.hourly.map((item, idx) => (
          <div key={idx} className={`${styles.card} ${dark ? styles.dark : ""}`}>
            <p>{item.dt_txt.slice(11, 16)}</p>
            <img
              src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
              alt="icon"
              className={styles.icon}
            />
            <p>{Math.round(item.main.temp)}°C</p>
          </div>
        ))}
      </div>


      <h3 className={styles.title}>Weekly Forecast</h3>
      <div className={styles.row}>
        {forecast.daily.map((item, idx) => (
          <div key={idx} className={`${styles.card} ${dark ? styles.dark : ""}`}>
            <p>{item.dt_txt.slice(0, 10)}</p>
            <img
              src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
              alt="icon"
              className={styles.icon}
            />
            <p>{Math.round(item.main.temp)}°C</p>
          </div>
        ))}
      </div>
    </div>
  );
}
