import {
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  createHorizontalChart,
} from 'recharts';
import styles from './SaleChart.module.css';


const Typed = createHorizontalChart()({
  XAxis,
  YAxis,
  Tooltip,
  Line,
});


const monthlySalesData = [
  { month: 'Janury', highest: 78, lowest: 24 },
  { month: 'February', highest: 85, lowest: 31 },
  { month: 'March', highest: 82, lowest: 28 },
  { month: 'April', highest: 96, lowest: 42 },
  { month: 'May', highest: 104, lowest: 48 },
  { month: 'June', highest: 92, lowest: 40 },
  { month: 'July', highest: 114, lowest: 55 },
  { month: 'August', highest: 108, lowest: 50 },
  { month: 'September', highest: 122, lowest: 62 },
  { month: 'October', highest: 118, lowest: 58 },
  { month: 'November', highest: 138, lowest: 72 },
  { month: 'December', highest: 130, lowest: 68 },
];

const SaleChart = () => {
  return (
    <section className={styles.sectionWrapper}>
      <div className={styles.container}>

        <div className={styles.chartHeader}>
          <div className={styles.headerInfo}>
            <div className={styles.badge}>
              <span className={styles.badgePulse}></span>
              ANALYTICS REPORT
            </div>
            <h2 className={styles.title}>
              Monthly Sales <span>Performance</span>
            </h2>
            <p className={styles.subtitle}>
              Comparative overview of peak vs minimum sales volume across the year
            </p>
          </div>

          <div className={styles.periodTag}>
            <span>YEAR TO DATE</span>
          </div>
        </div>


        <div className={styles.chartCard}>
          <div className={styles.chartContainer}>
            <Typed.LineChart
              responsive
              data={monthlySalesData}
              className={styles.chartCanvas}
              margin={{
                top: 24,
                right: 20,
                left: -10,
                bottom: 10,
              }}
            >
  
              <CartesianGrid
                stroke="#2a2d35"
                strokeDasharray="4 4"
                vertical={false}
              />

       
              <Typed.XAxis
                dataKey="month"
                stroke="#636875"
                tick={{ fill: '#8f95a5', fontSize: 12, fontWeight: 500 }}
                axisLine={{ stroke: '#2e323b' }}
                tickLine={false}
                dy={10}
              />

     
              <Typed.YAxis
                width="auto"
                stroke="#636875"
                tick={{ fill: '#8f95a5', fontSize: 12, fontWeight: 500 }}
                axisLine={false}
                tickLine={false}
                unit="k"
                dx={-4}
              />

         
              <Tooltip
                contentStyle={{
                  backgroundColor: '#18191f',
                  border: '1px solid #32353e',
                  borderRadius: '12px',
                  boxShadow: '0 12px 30px rgba(0, 0, 0, 0.6)',
                  color: '#ffffff',
                  fontSize: '13px',
                  padding: '10px 14px',
                }}
                labelStyle={{
                  color: '#9ba1b0',
                  fontWeight: 600,
                  marginBottom: '6px',
                  borderBottom: '1px solid #282b33',
                  paddingBottom: '4px',
                }}
                itemStyle={{ padding: '2px 0' }}
                formatter={(value) => [`$${value},000`, '']}
              />

              <Legend
                verticalAlign="top"
                align="right"
                wrapperStyle={{
                  paddingBottom: '20px',
                  fontSize: '13px',
                  color: '#c2c6d0',
                }}
              />

          
              <Typed.Line
                type="monotone"
                name="Highest Sale"
                dataKey="highest"
                stroke="#ff6b00"
                strokeWidth={3}
                dot={{ fill: '#141518', stroke: '#ff6b00', strokeWidth: 2, r: 4 }}
                activeDot={{ fill: '#ff6b00', stroke: '#ffffff', strokeWidth: 2, r: 7 }}
              />

                        <Typed.Line
                type="monotone"
                name="Lowest Sale"
                dataKey="lowest"
                stroke="#8c919e"
                strokeWidth={2.5}
                strokeDasharray="3 3"
                dot={{ fill: '#141518', stroke: '#8c919e', strokeWidth: 2, r: 3.5 }}
                activeDot={{ fill: '#8c919e', stroke: '#ffffff', strokeWidth: 2, r: 6 }}
              />
            </Typed.LineChart>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SaleChart;
