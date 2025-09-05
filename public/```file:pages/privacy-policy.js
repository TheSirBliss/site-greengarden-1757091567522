```javascript
import Head from 'next/head';
import Footer from '../components/Footer';

export default function PrivacyPolicy() {
  return (
    <>
      <Head>
        <title>GreenGarden - Privacy Policy</title>
        <meta name="description" content="GreenGarden Privacy Policy" />
      </Head>
      <h1>Privacy Policy</h1>
      <p>Placeholder per la Privacy Policy.  Inserire qui il testo completo della policy.</p>
      <Footer />
    </>
  );
}