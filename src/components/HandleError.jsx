import styles from "../styles/weathercard.module.css";

export default function HandleError({ dark }) {
  return (
    <p
      className={styles.fade}
      style={{
        fontSize: "18px",
        color: dark ? "#ff6b6b" : "#d9534f",
      }}
    >
      Kota tidak ditemukan 😞
    </p>
  );
}
