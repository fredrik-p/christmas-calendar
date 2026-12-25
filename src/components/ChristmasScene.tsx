import { Dachshund } from './Dachshund';
import styles from './ChristmasScene.module.css';

const trees = [
  { x: 90, y: 690, scale: 1.5 },
  { x: 250, y: 660, scale: 1 },
  { x: 390, y: 640, scale: 0.7 },
  { x: 1180, y: 635, scale: 0.7 },
  { x: 1330, y: 655, scale: 1.1 },
  { x: 1510, y: 690, scale: 1.6 },
];

export const ChristmasScene = () => (
  <div className={styles.scene} aria-hidden="true">
    <div className={styles.stars} />
    <svg className={styles.landscape} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">
      <circle cx="1290" cy="150" r="58" fill="#fbeecb" />
      <path fill="#37647f" d="M0 610Q220 470 470 570T900 540t380 10 320-30v380H0z" />
      <path fill="#a9c8d8" d="M0 670Q330 570 800 640t800-10v270H0z" />
      {trees.map(({ x, y, scale }) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${scale})`}>
          <path fill="#533a2e" d="M-9-8H9v28H-9z" />
          <path fill="#17473e" d="M0-190 38-125H22l38 60H36L74 0H-74l38-65h-24l38-60h-16z" />
          <path fill="#eef5f8" d="m0-190 21 36q-12 8-21-1-10 9-21 1zM-60-65l16-25q18 14 44 6 26 8 44-6l16 25q-28 12-60 4-32 8-60-4z" />
        </g>
      ))}
      <path fill="#eaf2f6" d="M0 720Q400 640 820 700t780-20v220H0z" />
    </svg>
    <Dachshund />
    <div className={styles.snowFar} />
    <div className={styles.snowNear} />
  </div>
);
