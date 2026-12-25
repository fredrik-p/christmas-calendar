import { ChristmasScene } from '@/components/ChristmasScene';
import { PresentBox } from '@/components/PresentBox';
import { presents } from '@/data/presents';
import styles from './page.module.css';

export default function Home() {
  return (
    <>
      <ChristmasScene />
      <main className={styles.main}>
        <header className={styles.header}>
          <h1 className={styles.title}>God Jul Betty!</h1>
          <h2 className={styles.subtitle}>Hedda och Husse kunde inte bestämma sig, så här får du tre val</h2>
          <p className={styles.intro}>Klicka på en present för att öppna den</p>
        </header>
        <ul className={styles.presents}>
          {presents.map((present, index) => (
            <li key={present.id}>
              <PresentBox present={present} number={index + 1} />
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
