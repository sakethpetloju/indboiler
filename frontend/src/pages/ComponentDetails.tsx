import { useParams, Link } from 'react-router-dom'
import './ComponentDetails.css'

const componentData: Record<string, any> = {
  'water-wall': {
    name: 'Water Walls',
    health: 38,
    risk: 'Critical',
    sootBlowing: 'ON',
    ash: 12,
    leakage: 20,
    efficiency: 73.7,
    depositType: 'Sintered Ash',
    lastMaintenance: '12 Sep 2026',
    nextMaintenance: '28 Sep 2026',
  },

  superheater: {
    name: 'Superheater',
    health: 72,
    risk: 'Warning',
    sootBlowing: 'ON',
    ash: 8,
    leakage: 12,
    efficiency: 86.4,
    depositType: 'Loose Ash',
    lastMaintenance: '10 Sep 2026',
    nextMaintenance: '25 Sep 2026',
  },

  reheater: {
    name: 'Reheater',
    health: 81,
    risk: 'Normal',
    sootBlowing: 'ON',
    ash: 5,
    leakage: 7,
    efficiency: 91.2,
    depositType: 'Normal',
    lastMaintenance: '08 Sep 2026',
    nextMaintenance: '30 Sep 2026',
  },

  'air-preheater': {
    name: 'Air Preheater',
    health: 76,
    risk: 'Warning',
    sootBlowing: 'OFF',
    ash: 7,
    leakage: 9,
    efficiency: 88.1,
    depositType: 'Loose Ash',
    lastMaintenance: '05 Sep 2026',
    nextMaintenance: '24 Sep 2026',
  },

  economizer: {
    name: 'Economizer',
    health: 82,
    risk: 'Medium',
    sootBlowing: 'ON',
    ash: 4,
    leakage: 8,
    efficiency: 91,
    depositType: 'Normal',
    lastMaintenance: '14 Sep 2026',
    nextMaintenance: '02 Oct 2026',
  },
}

function ComponentDetails() {
  const { component } = useParams()

  const data = componentData[component || 'economizer'] || componentData.economizer

  return (
    <div className="component-details">

      {/* NAVBAR */}
      <header className="details-navbar">

        <div className="details-logo">
          <span>∿</span>
          NeuSpaarX
        </div>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/problem">Problem</Link>
          <Link to="/dashboard" className="active">
            Dashboard
          </Link>
          <Link to="/">Solution</Link>
        </nav>

      </header>

      <main className="details-main">

        {/* HEADER */}
        <section className="details-title">

          <div>
            <span className="details-label">
              COMPONENT ANALYSIS
            </span>

            <h1>{data.name}</h1>

            <p>
              Detailed component health and performance analysis
            </p>
          </div>

          <div className="plant-status">
            <strong>Plant 01</strong>
            <span>● Running</span>
          </div>

        </section>

        {/* COMPONENT TABS */}
        <section className="component-tabs">

          <Link
            to="/component/water-wall"
            className={component === 'water-wall' ? 'selected' : ''}
          >
            Water Walls
          </Link>

          <Link
            to="/component/superheater"
            className={component === 'superheater' ? 'selected' : ''}
          >
            Superheater
          </Link>

          <Link
            to="/component/reheater"
            className={component === 'reheater' ? 'selected' : ''}
          >
            Reheater
          </Link>

          <Link
            to="/component/air-preheater"
            className={component === 'air-preheater' ? 'selected' : ''}
          >
            Air Preheater
          </Link>

          <Link
            to="/component/economizer"
            className={component === 'economizer' ? 'selected' : ''}
          >
            Economizer
          </Link>

        </section>

        {/* SUMMARY CARDS */}
        <section className="details-cards">

          <div className="detail-card health-card">
            <span>HEALTH SCORE</span>
            <strong>{data.health}</strong>
            <small>{data.risk}</small>
          </div>

          <div className="detail-card">
            <span>RISK CATEGORY</span>
            <strong>{data.risk}</strong>
          </div>

          <div className="detail-card">
            <span>SOOT BLOWING</span>
            <strong>{data.sootBlowing}</strong>
          </div>

          <div className="detail-card">
            <span>ASH DEPOSITION</span>
            <strong>{data.ash}%</strong>
          </div>

          <div className="detail-card">
            <span>LEAKAGE PROBABILITY</span>
            <strong>{data.leakage}%</strong>
          </div>

          <div className="detail-card">
            <span>EFFICIENCY</span>
            <strong>{data.efficiency}%</strong>
          </div>

        </section>

        {/* MAINTENANCE */}
        <section className="maintenance-row">

          <div>
            <span>DEPOSIT TYPE</span>
            <strong>{data.depositType}</strong>
          </div>

          <div>
            <span>LAST MAINTENANCE</span>
            <strong>{data.lastMaintenance}</strong>
          </div>

          <div>
            <span>NEXT MAINTENANCE</span>
            <strong>{data.nextMaintenance}</strong>
          </div>

        </section>

        {/* GRAPHS */}
        <section className="graphs-section">

          <h2>Performance Analysis</h2>

          <div className="graph-grid">

            <div className="graph-card">
              <h3>Failure Risk Trend</h3>

              <div className="fake-chart">
                <div className="chart-line line-one"></div>
                <div className="chart-line line-two"></div>

                <span className="chart-point p1"></span>
                <span className="chart-point p2"></span>
                <span className="chart-point p3"></span>
                <span className="chart-point p4"></span>
                <span className="chart-point p5"></span>
              </div>

              <div className="chart-legend">
                <span>● Leakage Probability</span>
                <span>● Health Score</span>
              </div>
            </div>

            <div className="graph-card">
              <h3>Ash Deposition vs Heat Flux Loss</h3>

              <div className="fake-chart bars-chart">
                <div className="bar bar1"></div>
                <div className="bar bar2"></div>
                <div className="bar bar3"></div>
                <div className="bar bar4"></div>
                <div className="bar bar5"></div>
                <div className="bar bar6"></div>
              </div>

              <div className="chart-legend">
                <span>● Ash Deposition</span>
                <span>● Heat Flux Loss</span>
              </div>
            </div>

            <div className="graph-card">
              <h3>Daily Efficiency Loss</h3>

              <div className="fake-chart">
                <div className="chart-line line-three"></div>

                <span className="chart-point p6"></span>
                <span className="chart-point p7"></span>
                <span className="chart-point p8"></span>
                <span className="chart-point p9"></span>
              </div>

              <div className="chart-legend">
                <span>● Efficiency Loss</span>
                <span>● Acceptable Threshold</span>
              </div>
            </div>

          </div>

        </section>

        {/* SENSOR TABLE */}
        <section className="sensor-section">

          <div className="section-heading">
            <div>
              <h2>Last 10 Sensor Readings</h2>
              <p>Latest component sensor measurements</p>
            </div>

            <span className="live-badge">LIVE</span>
          </div>

          <div className="sensor-table-wrapper">

            <table>

              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Tube Metal Temp.</th>
                  <th>Heat Flux Loss</th>
                  <th>Efficiency</th>
                  <th>Ash Deposition</th>
                  <th>Leakage Probability</th>
                  <th>Health Score</th>
                  <th>Risk</th>
                </tr>
              </thead>

              <tbody>

                <tr>
                  <td>21 Sep 10:15</td>
                  <td>548°C</td>
                  <td>8.2%</td>
                  <td>73.7%</td>
                  <td>12%</td>
                  <td>20%</td>
                  <td>38</td>
                  <td>Critical</td>
                </tr>

                <tr>
                  <td>21 Sep 09:45</td>
                  <td>544°C</td>
                  <td>7.8%</td>
                  <td>74.1%</td>
                  <td>11.8%</td>
                  <td>19%</td>
                  <td>40</td>
                  <td>Critical</td>
                </tr>

                <tr>
                  <td>21 Sep 09:15</td>
                  <td>541°C</td>
                  <td>7.5%</td>
                  <td>74.8%</td>
                  <td>11.5%</td>
                  <td>18%</td>
                  <td>43</td>
                  <td>Warning</td>
                </tr>

                <tr>
                  <td>21 Sep 08:45</td>
                  <td>538°C</td>
                  <td>7.1%</td>
                  <td>75.2%</td>
                  <td>11.1%</td>
                  <td>17%</td>
                  <td>45</td>
                  <td>Warning</td>
                </tr>

              </tbody>

            </table>

          </div>

        </section>

        {/* NAVIGATION */}
        <div className="details-navigation">

          <Link to="/dashboard">← Dashboard</Link>

          <div>
            <Link to="/component/water-wall">‹</Link>
            <Link to="/component/economizer">›</Link>
          </div>

        </div>

      </main>

    </div>
  )
}

export default ComponentDetails