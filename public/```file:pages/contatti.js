```javascript
import Link from 'next/link';
import Head from 'next/head';
import styles from '../styles/Contatti.module.css';

export default function Contatti() {
  const contactInfo = {
    address: "Via Roma 10, Milano",
    phone: "+39 345 678 9012",
    email: "info@greengarden.it"
  };

  return (
    <>
      <Head>
        <title>GreenGarden - Contatti</title>
      </Head>
      <nav className={styles.navbar}>
        {/* Navbar -  riutilizzare la navbar dalla home, o creare un componente separato */}
        <Link href="/">Home</Link> | <Link href="/chi-sono">Chi Siamo</Link>
      </nav>
      <main className={styles.main}>
        <h1 className={styles.title}>Contatti</h1>
        <div className={styles.contactInfo}>
          <p><strong>Indirizzo:</strong> {contactInfo.address}</p>
          <p><strong>Telefono:</strong> <a href={`tel:${contactInfo.phone}`}>{contactInfo.phone}</a></p>
          <p><strong>Email:</strong> <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a></p>
        </div>
      </main>
    </>
  )
}