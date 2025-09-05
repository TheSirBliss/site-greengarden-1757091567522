```javascript
import React from 'react';
import styles from '../styles/TestimonialCarousel.module.css';

const testimonials = [
  {"author": "Mario Rossi", "quote": "Servizio eccellente e professionale!"},
  {"author": "Anna Bianchi", "quote": "Il mio giardino non è mai stato così bello."}
];

export default function TestimonialCarousel() {
  return (
    <div className={styles.carousel}>
      {testimonials.map((testimonial, index) => (
        <div key={index} className={styles.slide}>
          <p className={styles.quote}>{testimonial.quote}</p>
          <p className={styles.author}>— {testimonial.author}</p>
        </div>
      ))}
    </div>
  );
}