import Link from "next/link";
import styles from "./service-detail.module.css";

export default function ServiceNotFound() {
  return (
    <section className={styles.missing}>
      <h1>Service not found</h1>
      <Link className={styles.cta} href="/services">Browse services</Link>
    </section>
  );
}
