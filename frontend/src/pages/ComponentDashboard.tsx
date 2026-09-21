import './ComponentDashboard.css'

function ComponentDashboard() {
  return (
    <div className="dashboard">

      {/* ================================
          NAVBAR
      ================================= */}

      <header className="dashboard-navbar">

        <div className="dashboard-logo">
          <span className="dashboard-logo-mark">∿</span>
          <span>NeuSpaarX</span>
        </div>

        <nav>
          <a href="/">Home</a>
          <a href="/">Problem</a>
          <a href="/dashboard" className="active">
            Dashboard
          </a>
          <a href="/">Solution</a>
        </nav>

      </header>


      <main className="dashboard-content">

        {/* ================================
            BOILER OVERVIEW
        ================================= */}

        <section className="boiler-overview">

          <div className="boiler-name">

            <span>PLANT 01</span>

            <h1>Coal &amp; Biomass Boiler</h1>

            <p>200 TPH</p>

            <small>RUNNING</small>

          </div>


          <div className="efficiency-main">

            <span>EFFICIENCY</span>

            <strong>71.1%</strong>

          </div>


          <div className="small-stat">

            <span>STEAM<br />PRESSURE</span>

            <strong>
              108.61
              <br />
              bar
            </strong>

          </div>


          <div className="small-stat">

            <span>STEAM<br />TEMPERATURE</span>

            <strong>493 °C</strong>

          </div>


          <div className="small-stat">

            <span>FEED WATER<br />PH</span>

            <strong>9.15</strong>

          </div>

        </section>


        {/* ================================
            BOILER COMPONENT MAP
        ================================= */}

        <section className="boiler-map">

          {/* FURNACE */}

          <div className="boiler-zone">

            <h2>FURNACE</h2>


            {/* SUPERHEATER */}

            <button
              className="boiler-component superheater"
              onClick={() =>
                window.location.href =
                  '/component/superheater'
              }
            >

              <div>

                <strong>SH</strong>

                <span>SUPERHEATER</span>

              </div>

              <b>49</b>

            </button>


            {/* WATER WALL */}

            <button
              className="water-wall-component"
              onClick={() =>
                window.location.href =
                  '/component/water-wall'
              }
            >

              <div className="water-wall-label">

                <strong>WW</strong>

                <span>WATER WALL</span>

              </div>


              <div className="fire-icon">
                ♨
              </div>

            </button>

          </div>


          {/* CONVECTIVE BACK-PASS */}

          <div className="boiler-zone back-pass">

            <h2>CONVECTIVE BACK-PASS</h2>


            {/* REHEATER */}

            <button
              className="back-pass-component"
              onClick={() =>
                window.location.href =
                  '/component/reheater'
              }
            >

              <strong>RH</strong>

              <b>74</b>

            </button>


            {/* ECONOMIZER */}

            <button
              className="back-pass-component"
              onClick={() =>
                window.location.href =
                  '/component/economizer'
              }
            >

              <strong>ECO</strong>

              <b>72</b>

            </button>


            {/* AIR PREHEATER */}

            <button
              className="back-pass-component"
              onClick={() =>
                window.location.href =
                  '/component/air-preheater'
              }
            >

              <strong>APH</strong>

              <span className="plus-icon">＋</span>

              <b>79</b>

            </button>


            <div className="flue-exit">
              FLUE EXIT
            </div>

          </div>

        </section>


        {/* ================================
            PROJECTED TIME TO CRITICAL
        ================================= */}

        <section className="critical-section">

          <div className="section-title">

            <h2>
              Projected Time to Critical Threshold
            </h2>

            <p>
              Based on current degradation rate, assuming no maintenance
            </p>

          </div>


          <div className="critical-cards">

            {/* WATER WALL */}

            <div className="critical-card urgent">

              <div className="critical-card-title">

                <span>●</span>

                <strong>Water Walls</strong>

                <small>URGENT</small>

              </div>

              <label>DAYS → CRITICAL</label>

              <strong className="days">
                9
              </strong>

              <label>DAYS → TUBE LEAK</label>

              <strong className="tube-days">
                246
              </strong>

              <div className="card-footer">
                <span>Projected: 10 Jul 2026</span>
                <span>0.195 mm/day</span>
              </div>

            </div>


            {/* SUPERHEATER */}

            <div className="critical-card">

              <div className="critical-card-title">

                <span>●</span>

                <strong>Superheater</strong>

              </div>

              <label>DAYS → CRITICAL</label>

              <strong className="days">
                27
              </strong>

              <label>DAYS → TUBE LEAK</label>

              <strong className="tube-days">
                553
              </strong>

              <div className="card-footer">
                <span>Projected: 10 Jul 2026</span>
                <span>0.195 mm/day</span>
              </div>

            </div>


            {/* REHEATER */}

            <div className="critical-card">

              <div className="critical-card-title">

                <span>●</span>

                <strong>Reheater</strong>

              </div>

              <label>DAYS → CRITICAL</label>

              <strong className="days">
                54
              </strong>

              <label>DAYS → TUBE LEAK</label>

              <strong className="tube-days">
                921
              </strong>

              <div className="card-footer">
                <span>Projected: 10 Jul 2026</span>
                <span>0.185 mm/day</span>
              </div>

            </div>


            {/* AIR PREHEATER */}

            <div className="critical-card">

              <div className="critical-card-title">

                <span>●</span>

                <strong>Air Preheater</strong>

              </div>

              <label>DAYS → CRITICAL</label>

              <strong className="days">
                73
              </strong>

              <label>DAYS → TUBE LEAK</label>

              <strong className="tube-days">
                157
              </strong>

              <div className="card-footer">
                <span>Projected: 10 Jul 2026</span>
                <span>0.185 mm/day</span>
              </div>

            </div>


            {/* ECONOMIZER */}

            <div className="critical-card">

              <div className="critical-card-title">

                <span>●</span>

                <strong>Economizer</strong>

              </div>

              <label>DAYS → CRITICAL</label>

              <strong className="days">
                73
              </strong>

              <label>DAYS → TUBE LEAK</label>

              <strong className="tube-days">
                111
              </strong>

              <div className="card-footer">
                <span>Projected: 10 Jul 2026</span>
                <span>0.195 mm/day</span>
              </div>

            </div>

          </div>

        </section>


        {/* ================================
            COMBINED RISK TIMELINE
        ================================= */}

        <section className="risk-section">

          <div className="risk-heading">
            COMBINED RISK TIMELINE – 90-DAY HORIZON
          </div>


          <div className="risk-chart">

            <div className="risk-labels">

              <span>Water Walls</span>
              <span>Superheater</span>
              <span>Reheater</span>
              <span>Air Preheater</span>
              <span>Economizer</span>

            </div>


            <div className="risk-bars">

              <div
                className="risk-bar"
                style={{ width: '20%' }}
              />

              <div
                className="risk-bar"
                style={{ width: '45%' }}
              />

              <div
                className="risk-bar"
                style={{ width: '64%' }}
              />

              <div
                className="risk-bar"
                style={{ width: '88%' }}
              />

              <div
                className="risk-bar"
                style={{ width: '88%' }}
              />

            </div>

          </div>


          <div className="risk-axis">

            <span>0</span>
            <span>25</span>
            <span>50</span>
            <span>75</span>
            <span>90</span>

          </div>


          <div className="axis-title">
            Days from today
          </div>

        </section>


        {/* ================================
            BOTTOM ANALYSIS
        ================================= */}

        <section className="bottom-analysis">


          {/* BOILER EFFICIENCY */}

          <div className="analysis-card">

            <h2>
              Boiler Efficiency – 30 days
            </h2>

            <p>
              Maintenance events marked as vertical guides
            </p>


            <div className="efficiency-chart">

              <div className="chart-grid"></div>

              <svg
                viewBox="0 0 500 180"
                preserveAspectRatio="none"
              >

                <polyline
                  points="
                    0,100
                    50,98
                    100,101
                    150,99
                    200,106
                    250,108
                    300,101
                    350,92
                    400,97
                    450,101
                    500,98
                  "
                  fill="none"
                  stroke="#2454a6"
                  strokeWidth="3"
                />


                <polyline
                  points="
                    300,101
                    350,92
                    400,97
                    450,101
                    500,98
                  "
                  fill="none"
                  stroke="#2454a6"
                  strokeWidth="3"
                  strokeDasharray="7 7"
                />

              </svg>

            </div>


            <div className="chart-dates">

              <span>06-01</span>
              <span>06-10</span>
              <span>06-17</span>
              <span>06-24</span>
              <span>07-01</span>

            </div>

          </div>


          {/* FINANCIAL EXPOSURE */}

          <div className="analysis-card financial-card">

            <span className="financial-heading">
              FINANCIAL EXPOSURE – ANNUAL
            </span>

            <p>
              Derived from cumulative efficiency loss
            </p>


            <div className="financial-row">

              <span>Water Walls</span>

              <strong>-1.5%</strong>

            </div>


            <div className="financial-row">

              <span>Superheater</span>

              <strong>-1.2%</strong>

            </div>


            <div className="financial-row">

              <span>Reheater</span>

              <strong>-0.7%</strong>

            </div>


            <div className="financial-row">

              <span>Air Preheater</span>

              <strong>-1%</strong>

            </div>

          </div>

        </section>


        {/* ================================
            BOTTOM NAVIGATION
        ================================= */}

        <div className="dashboard-arrows">

          <button
            onClick={() =>
              window.location.href = '/'
            }
          >
            ‹
          </button>

          <button>
            ›
          </button>

        </div>

      </main>

    </div>
  )
}

export default ComponentDashboard