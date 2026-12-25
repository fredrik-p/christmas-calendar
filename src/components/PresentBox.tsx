'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Present } from '@/data/presents';
import styles from './PresentBox.module.css';

type PresentBoxProps = {
  present: Present;
  number: number;
};

export const PresentBox = ({ present, number }: PresentBoxProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const contentId = `${present.id}-content`;

  return (
    <div className={`${styles.present} ${styles[present.variant]} ${isOpen ? styles.open : ''}`}>
      <div className={styles.mound} />
      <button
        type="button"
        className={styles.button}
        aria-expanded={isOpen}
        aria-controls={contentId}
        aria-label={`Present ${number}`}
        onClick={() => setIsOpen((open) => !open)}
      >
        <svg className={styles.box} viewBox="0 0 200 200" aria-hidden="true">
          <path className={styles.paper} d="M20 84h160v108q0 4-4 4H24q-4 0-4-4z" />
          <path className={styles.shade} d="M20 84h160v12H20z" />
          <path className={styles.ribbon} d="M86 84h28v112H86z" />
          <g className={styles.lid}>
            <rect className={styles.paper} x="10" y="54" width="180" height="34" rx="4" />
            <path className={styles.ribbon} d="M86 54h28v34H86z" />
            <path className={styles.ribbon} d="M100 54Q52 62 42 34 40 6 70 14q22 8 30 40 8-32 30-40 30-8 28 20-10 28-58 20z" />
            <path className={styles.shade} d="M94 48Q64 50 58 34q0-12 12-8 16 6 24 22zm12 0q30 2 36-14 0-12-12-8-16 6-24 22z" />
            <circle className={styles.ribbon} cx="100" cy="50" r="11" />
          </g>
        </svg>
      </button>
      <div id={contentId} className={styles.content}>
        <Image
          className={`${styles.image} ${styles[present.imageFit]}`}
          src={present.image}
          alt={present.imageAlt}
          width={400}
          height={300}
          loading="eager"
        />
        <p className={styles.text}>{present.text}</p>
      </div>
    </div>
  );
};
