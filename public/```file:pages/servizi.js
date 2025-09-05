```javascript
import Link from 'next/link';
import Head from 'next/head';
import styles from '../styles/Servizi.module.css';

const servicesData = [
  {"name": "Manutenzione giardini", "description": "Cura periodica del verde e potature."},
  {"name": "Progettazione", "description": "Creazione di spazi verdi personalizzati."}
];

export default function Servizi() {
  return (
    <>
      <Head>
        <title>GreenGarden - Servizi</title>
      </Head>
      <nav className={styles.navbar}>
        {/* Navbar -  riutilizzare la navbar dalla home, o creare un componente separato */}
        <Link href="/">Home</Link>
      </nav>
      <main className={styles.main}>
        <h1 className={styles.title}>I Nostri Servizi</h1>
        <div className={styles.servicesGrid}>
          {servicesData.map((service, index) => (
            <div key={index} className={styles.serviceCard}>
              <h2>{service.name}</h2>
              <p>{service.description}</p>
              <button className={styles.button}>Prenota</button>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}