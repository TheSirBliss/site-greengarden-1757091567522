```javascript
import Head from 'next/head';
import Footer from '../components/Footer';

export default function CookiePolicy() {
  return (
    <>
      <Head>
        <title>GreenGarden - Cookie Policy</title>
        <meta name="description" content="GreenGarden Cookie Policy" />
      </Head>
      <h1>Cookie Policy</h1>
      <p>Placeholder per la Cookie Policy. Inserire qui il testo completo della policy.</p>
      <Footer />
    </>
  );
}