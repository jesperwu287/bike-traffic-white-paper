import React, {useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

function Slide({slide, active}) {
  const src = useBaseUrl(slide.src);
  return (
    <div className={styles.slide} hidden={!active}>
      <img src={src} alt={slide.alt} loading="lazy" />
      {slide.caption && <p className={styles.slideCaption}>{slide.caption}</p>}
    </div>
  );
}

export default function Carousel({slides, label, caption}) {
  const [index, setIndex] = useState(0);
  const count = slides.length;
  const go = (step) => setIndex((index + step + count) % count);

  return (
    <figure className={`paper-figure ${styles.carousel}`}>
      <div
        className={styles.viewport}
        role="group"
        aria-roledescription="carousel"
        aria-label={caption}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') go(-1);
          if (e.key === 'ArrowRight') go(1);
        }}>
        {slides.map((slide, i) => (
          <Slide key={slide.src} slide={slide} active={i === index} />
        ))}
        <button
          type="button"
          className={`${styles.arrow} ${styles.prev}`}
          aria-label="Previous image"
          onClick={() => go(-1)}>
          ‹
        </button>
        <button
          type="button"
          className={`${styles.arrow} ${styles.next}`}
          aria-label="Next image"
          onClick={() => go(1)}>
          ›
        </button>
      </div>
      <div className={styles.dots}>
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            className={i === index ? `${styles.dot} ${styles.dotActive}` : styles.dot}
            aria-label={`Show image ${i + 1} of ${count}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
      <figcaption>
        <strong>{label}</strong> {caption}
      </figcaption>
    </figure>
  );
}
