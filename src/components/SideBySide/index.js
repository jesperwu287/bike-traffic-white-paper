import React, {useEffect, useRef, useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

function Panel({image}) {
  const src = useBaseUrl(image.src);
  const ref = useRef(null);
  const [ratio, setRatio] = useState(1);

  const measure = () => {
    const img = ref.current;
    if (img && img.naturalWidth && img.naturalHeight) {
      setRatio(img.naturalWidth / img.naturalHeight);
    }
  };

  useEffect(() => {
    if (ref.current && ref.current.complete) measure();
  }, []);

  return (
    <div className={styles.panel} style={{flexGrow: ratio}}>
      <img ref={ref} src={src} alt={image.alt} onLoad={measure} />
      {image.caption && <p className={styles.panelCaption}>{image.caption}</p>}
    </div>
  );
}

export default function SideBySide({images, label, caption}) {
  return (
    <figure className="paper-figure">
      <div className={styles.row}>
        {images.map((image) => (
          <Panel key={image.src} image={image} />
        ))}
      </div>
      <figcaption>
        <strong>{label}</strong> {caption}
      </figcaption>
    </figure>
  );
}
