import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import styles from "./PurchaseChart.module.css";

const purchaseData = [
  { month: "Jan", price: 1240 },
  { month: "Feb", price: 1540 },
  { month: "Mar", price: 1390 },
  { month: "Apr", price: 1860 },
  { month: "May", price: 1720 },
  { month: "Jun", price: 2100 },
  { month: "Jul", price: 1950 },
  { month: "Aug", price: 2420 },
  { month: "Sep", price: 2210 },
  { month: "Oct", price: 2680 },
  { month: "Nov", price: 2490 },
  { month: "Dec", price: 3150 },
];

const PurchaseChart = () => {
  return (
    <section className={styles.section} aria-labelledby="purchase-title">
      <div className={styles.container}>
        <div className={styles.heading}>
          <div>
            <div className={styles.eyebrow}>
              PURCHASE ANALYTICS
            </div>

            <h2 id="purchase-title" className={styles.title}>
              Monthly purchase <span>prices.</span>
            </h2>

            <p className={styles.description}>
              A clear view of purchase prices throughout the year.
            </p>
          </div>

          <div className={styles.headingBadge}>12-MONTH OVERVIEW</div>
        </div>

        <div className={styles.chartCard}>
          <div className={styles.cardHeader}>
            <div>
              <span className={styles.cardOverline}>PRICE ACTIVITY</span>
              <h3>Purchase overview</h3>
            </div>

            <span className={styles.currencyBadge}>USD ($)</span>
          </div>

          <div
            className={styles.chartViewport}
            aria-label="Monthly purchase prices from January to December"
          >
            <BarChart
              responsive
              className={styles.chart}
              data={purchaseData}
              margin={{ top: 18, right: 16, left: -8, bottom: 6 }}
            >
              <defs>
                <linearGradient
                  id="purchasePriceGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#FFB26B" />
                  <stop offset="45%" stopColor="#FF842F" />
                  <stop offset="100%" stopColor="#F45B18" />
                </linearGradient>
              </defs>

              <CartesianGrid
                vertical={false}
                stroke="#34363D"
                strokeDasharray="4 6"
              />

              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#A5A8B1", fontSize: 12 }}
                tickMargin={14}
              />

              <YAxis
                width={56}
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#868A95", fontSize: 12 }}
                tickMargin={10}
                domain={[0, 3500]}
              />

              <Tooltip
                cursor={{ fill: "rgba(255, 255, 255, 0.045)" }}
                separator=": $"
                contentStyle={{
                  backgroundColor: "#22242A",
                  border: "1px solid #3A3D45",
                  borderRadius: "12px",
                  boxShadow: "0 16px 40px rgba(0, 0, 0, 0.35)",
                  padding: "10px 14px",
                }}
                labelStyle={{
                  color: "#FFFFFF",
                  fontWeight: 700,
                  marginBottom: "6px",
                }}
                itemStyle={{ color: "#FF9145" }}
              />

              <Legend
                verticalAlign="top"
                align="right"
                iconType="circle"
                height={44}
                wrapperStyle={{
                  color: "#D5D6DA",
                  fontSize: "12px",
                }}
              />

              <Bar
                dataKey="price"
                name="Purchase price"
                fill="url(#purchasePriceGradient)"
                radius={[9, 9, 0, 0]}
                maxBarSize={48}
              />
            </BarChart>
          </div>

          <div className={styles.chartFooter}>
            <span>Monthly purchase price · USD</span>
            <span className={styles.swipeHint}>Swipe to explore →</span>
          </div>
        </div>

        <div className={styles.summary}>
          <div className={styles.summaryCard}>
            <div className={styles.summaryIconHigh}>↗</div>
            <div>
              <span className={styles.summaryLabel}>HIGHEST PRICE</span>
              <strong>$3,150</strong>
              <span className={styles.summaryMonth}>December</span>
            </div>
          </div>

          <div className={styles.summaryCard}>
            <div className={styles.summaryIconLow}>↘</div>
            <div>
              <span className={styles.summaryLabel}>LOWEST PRICE</span>
              <strong>$1,240</strong>
              <span className={styles.summaryMonth}>January</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PurchaseChart;
