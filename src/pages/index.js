import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';
import Admonition from '@theme/Admonition';

const PAPER_URL = '/paper/bike-safety';

const takeaways = [
  'UCSB enrollment has more than tripled since most of its bike paths were built, and bike accidents on campus are heavily underreported.',
  'In our survey of 47 students, the ILP/Library crossing and the SRB roundabout were where students felt least safe.',
  'Convex mirrors, sensor-activated bicycle signals, and improved pedestrian islands can target the most dangerous intersections at low cost.',
];

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description={siteConfig.tagline}>
      <main className={styles.page}>
        <Link to={PAPER_URL} className={styles.titleLink}>
          <h1 className={styles.title}>
            Decreasing Bike Accidents at UCSB and Isla Vista
          </h1>
        </Link>

        <div className="byline">
          <span><strong>Jesper Wu</strong><br/>IV Solutions</span>
          <span><strong>Branden Tang</strong><br/>IV Solutions</span>
          <span><strong>Zane Yoshikawa-Heilpern</strong><br/>IV Solutions</span>
          <span><strong>Miles Grohs</strong><br/>IV Solutions</span>
        </div><br />
        <Admonition type="note" title="Key Takeaways">
          <ul>
            {takeaways.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </Admonition>

        <Link to={PAPER_URL} className={styles.readMore}>
          Read the full working paper →
        </Link>
      </main>
    </Layout>
  );
}
