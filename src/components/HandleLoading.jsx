import styles from "../styles/weathercard.module.css";

export default function HandleLoading() {
  return (
    <p className={styles.fade} style={{ fontSize: "18px" }}>
      Memuat data cuaca...
    </p>
  );
}
