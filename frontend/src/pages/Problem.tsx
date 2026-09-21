import './Problem.css'

function Problem() {
  return (
    <div className="problem-page">

      {/* NAVBAR */}
      <header className="problem-navbar">

        <div className="problem-logo">
          <span>∿</span>
          NeuSpaarX
        </div>

        <nav>
          <a href="/">Home</a>

          <a href="/problem" className="active">
            Problem
          </a>

          <a href="/dashboard">
            Dashboard
          </a>

          <a href="/">
            Solution
          </a>
        </nav>

      </header>


      <main className="problem-content">

        {/* HERO */}
        <section className="problem-hero">

          <div className="problem-hero-text">

            <h1>
              What's <span>Hurting</span>
              <br />
              Your Boiler?
            </h1>

            <div className="problem-tabs">

              <button className="selected">
                Problem Overview
              </button>

              <button>
                Cause Analysis
              </button>

              <button>
                Financial Impact
              </button>

              <button>
                Why &amp; How
              </button>

            </div>

          </div>


          {/* HERO BOILER IMAGE */}
          <div className="problem-hero-image">

            <img
              src="/boiler.png"
              alt="Industrial Boiler"
            />

          </div>

        </section>


        {/* CAUSES */}
        <section className="causes-section">

          <h2>
            What Causes Ash Deposition &amp; Leakage in Boilers?
          </h2>

          <p className="section-description">
            Multiple operational and fuel-related factors contribute
            to degradation over time.
          </p>


          <div className="cause-grid">

            <div className="cause-card selected-card">

              <h3>
                Poor Fuel Quality
              </h3>

              <p>
                High ash, high moisture,
                low calorific value fuels
                leave more unwanted particles.
              </p>

              <strong>
                High impact
              </strong>

            </div>


            <div className="cause-card">

              <h3>
                High Furnace Temperature
              </h3>

              <p>
                Excess heat causes ash
                to melt and stick to
                boiler surfaces.
              </p>

              <strong>
                High impact
              </strong>

            </div>


            <div className="cause-card">

              <h3>
                Improper Air-Fuel Ratio
              </h3>

              <p>
                Low oxygen or poor
                mixing leads to incomplete
                combustion.
              </p>

              <strong>
                Medium impact
              </strong>

            </div>


            <div className="cause-card">

              <h3>
                Infrequent Soot Blowing
              </h3>

              <p>
                Ash accumulation on
                tubes reduces heat transfer
                and efficiency.
              </p>

              <strong>
                High impact
              </strong>

            </div>


            <div className="cause-card">

              <h3>
                Corrosion &amp; Erosion
              </h3>

              <p>
                Chemical action and
                high velocity flue gas
                weakens tube surfaces.
              </p>

              <strong>
                High impact
              </strong>

            </div>


            <div className="cause-card">

              <h3>
                Operational Instability
              </h3>

              <p>
                Frequent load changes
                and poor control create
                unstable operation.
              </p>

              <strong>
                Medium impact
              </strong>

            </div>

          </div>


          {/* IMPACT BOX */}
          <div className="impact-box">

            <div>

              <h3>
                ♨ High Furnace Temperature
              </h3>

              <p>
                When furnace temperature exceeds the ash
                fusion temperature, ash particles soften
                and adhere to tube surfaces, forming a
                hard deposit layer.
              </p>

            </div>


            <div className="impact-list">

              <span>
                Impact on Boiler
              </span>

              <p>
                ↗ Reduces heat absorption
              </p>

              <p>
                ↗ Increases metal temperature
              </p>

              <p>
                ↗ Leads to tube failure
              </p>

              <p>
                ⚠ Increases risk of leakage
              </p>

            </div>

          </div>

        </section>


        {/* FINANCIAL IMPACT */}
        <section className="financial-problem">

          <h2>
            How Much Is It Costing You?
          </h2>

          <p>
            Ash deposition and leakage lead to significant
            financial exposure every year.
          </p>


          <div className="financial-problem-grid">

            <div>

              <span>
                ANNUAL LOSS FROM
              </span>

              <strong>
                ₹5 – 8 Cr
              </strong>

              <small>
                Per 200 TPH boiler
              </small>

            </div>


            <div>

              <span>
                EFFICIENCY LOSS
              </span>

              <strong>
                3 – 5%
              </strong>

              <small>
                Due to fouling &amp; deposits
              </small>

            </div>


            <div>

              <span>
                UNPLANNED SHUTDOWN
              </span>

              <strong>
                6 – 12
              </strong>

              <small>
                Hours per year
              </small>

            </div>


            <div>

              <span>
                PRODUCTION LOSS
              </span>

              <strong>
                ₹1.5 Cr / hr
              </strong>

              <small>
                During shutdown
              </small>

            </div>


            <div>

              <span>
                MAINTENANCE COST
              </span>

              <strong>
                ₹1 – 2 Cr
              </strong>

              <small>
                Per year
              </small>

            </div>

          </div>

        </section>


        {/* WHY & HOW */}
        <section className="why-section">

          <h2>
            Why &amp; How Does It Happen?
          </h2>

          <p>
            Understanding the root mechanism helps in taking
            the right action at the right time.
          </p>


          <div className="why-box">

            <div className="why-text">

              <h3>
                Why Does It Occur?
              </h3>

              <p>
                • High ash content &amp; fusibility in fuel
                cause ash to stick to tubes.
              </p>

              <p>
                • High temperature promotes incomplete
                combustion.
              </p>

              <p>
                • Ash builds up over time due to insufficient
                soot cleaning.
              </p>

              <p>
                • Deposits act as an insulator, increasing
                metal temperature.
              </p>

              <p>
                • High temperature weakens tubes, leading
                to cracks and leaks.
              </p>

            </div>


            {/* WHY & HOW BOILER IMAGE */}
            <div className="why-image">

              <img
                src="/boiler.png"
                alt="Industrial Boiler"
              />

            </div>

          </div>


          {/* PROCESS */}
          <div className="process-box">

            <h3>
              How Does It Occur?
            </h3>

            <div className="process-flow">

              <div>

                <strong>
                  Fuel Burns
                </strong>

                <span>
                  Ash particles generated in furnace
                </span>

              </div>


              <div>

                <strong>
                  Particles Carry Over
                </strong>

                <span>
                  Ash moves with flue gas flow
                </span>

              </div>


              <div>

                <strong>
                  Deposit Formation
                </strong>

                <span>
                  Particles stick to tube surface
                </span>

              </div>


              <div>

                <strong>
                  Heat Transfer Degrades
                </strong>

                <span>
                  Deposit acts as insulation
                </span>

              </div>


              <div>

                <strong>
                  Overheating &amp; Leakage
                </strong>

                <span>
                  Tube metal overheats and weakens
                </span>

              </div>

            </div>

          </div>

        </section>


        {/* BOTTOM MESSAGE */}
        <div className="problem-message">

          <strong>
            🛡 Ash deposition and leakage don't happen overnight.
          </strong>

          <span>
            But when they do, the damage is sudden and expensive.
          </span>

          <button>
            See How We Solve It →
          </button>

        </div>


        {/* ARROWS */}
        <div className="problem-arrows">

          <button>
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

export default Problem