import styles from './Dachshund.module.css';

export const Dachshund = () => (
  <div className={styles.walker}>
    <svg className={styles.dog} viewBox="0 0 240 120">
      <g className={styles.farCoat}>
        <path className={styles.legA} d="M66 76h16v32h6q5 0 5 6H66z" />
        <path className={styles.legB} d="M156 76h16v32h6q5 0 5 6h-27z" />
      </g>
      <g className={styles.body}>
        <path className={styles.tail} d="M50 62Q24 58 10 34q-2-6 4-4 18 20 42 20z" />
        <path
          className={styles.coat}
          d="M62 46Q110 54 150 44q14-6 20-22 8-14 26-12 12 2 17 12l20 9q6 4 2 10-6 6-22 6l-18 1q-5 10-9 24-6 26-30 26-46-6-86 0-30 0-30-28 0-24 22-26z"
        />
        <path className={styles.collar} d="m160 38 34 12-4 10-36-13z" />
        <path className={styles.ear} d="M182 14q-16 2-18 24-1 20 10 20 12-2 14-20 2-16-6-24z" />
        <circle className={styles.dark} cx="204" cy="23" r="3.2" />
        <ellipse className={styles.dark} cx="234" cy="33" rx="5" ry="4.5" />
        <path className={styles.mouth} d="M230 42q-8 2-17-1" />
      </g>
      <g className={styles.coat}>
        <path className={styles.legB} d="M48 76h18v32h6q5 0 5 6H48z" />
        <path className={styles.legA} d="M142 76h17v32h6q5 0 5 6h-28z" />
      </g>
    </svg>
  </div>
);
