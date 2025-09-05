```javascript
import Link from 'next/link';
import Head from 'next/head';
import styles from '../styles/ChiSono.module.css';

export default function ChiSono() {
  return (
    <>
      <Head>
        <title>GreenGarden - Chi Siamo</title>
      </Head>
      <nav className={styles.navbar}>
        {/* Navbar -  riutilizzare la navbar dalla home, o creare un componente separato */}
        <Link href="/">Home</Link> | <Link href="/contatti">Contatti</Link>
      </nav>
      <main className={styles.main}>
        <h1 className={styles.title}>Chi Siamo</h1>
        <p className={styles.paragraph}>
          GreenGarden nasce dalla passione per la natura e la convinzione che un giardino ben curato possa migliorare la qualità della vita.  Ci dedichiamo con impegno e professionalità alla progettazione e alla manutenzione di giardini, offrendo soluzioni personalizzate per ogni esigenza. La nostra filosofia si basa sulla sostenibilità ambientale e sul rispetto dell'ecosistema, utilizzando tecniche e prodotti eco-compatibili.  Crediamo in un approccio olistico, che tenga conto non solo dell'aspetto estetico, ma anche della funzionalità e del benessere del giardino.  Il nostro obiettivo è creare spazi verdi unici e armoniosi, che siano fonte di ispirazione e relax per i nostri clienti.
        </p>
      </main>
    </>
  )
}