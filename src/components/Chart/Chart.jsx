import SaleChart from './elements/SaleChart/SaleChart';
import PurchaseChart from './elements/PurchaseChart/PurchaseChart';
import styles from './Chart.module.css';

const Chart = () => {
  return (
    <main className={styles.chartsWrapper}>
      <div className={styles.container}>

        <section className={styles.sectionIntro}>
          <div className={styles.tag}>
            FINANCIAL INTELLIGENCE
          </div>
          <h1 className={styles.mainTitle}>
            Business <span>Metrics</span> & Trends
          </h1>
          <p className={styles.description}>
            Comprehensive analytics breakdown covering monthly sales velocity and purchase price dynamics.
          </p>
        </section>


        <div className={styles.chartsGrid}>
          <div className={styles.chartSlot}>
            <SaleChart />
          </div>

          <div className={styles.chartSlot}>
            <PurchaseChart />
          </div>
        </div>
      </div>
    </main>
  );
};

export default Chart;
