import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'

import AshDeposition from './pages/AshDeposition'
import ComponentDashboard from './pages/ComponentDashboard'
import ComponentDetails from './pages/ComponentDetails'
import Problem from './pages/Problem'


function Home() {
  return (
    <div className="home-page">

      {/* ================================
          NAVBAR
      ================================= */}

      <header className="home-navbar">

        <div className="home-logo">
          <span className="logo-mark">∿</span>
          <span>NeuSpaarX</span>
        </div>


        <nav className="home-nav">

          <Link to="/" className="active">
            Home
          </Link>

          <Link to="/problem">
            Problem
          </Link>

          <Link to="/dashboard">
            Dashboard
          </Link>

          <Link to="/">
            Solution
          </Link>

        </nav>

      </header>


      {/* ================================
          HERO
      ================================= */}

      <section className="hero">

        <div className="hero-overlay"></div>

        <div className="hero-content">

          <h1>
            Predict Ash Fouling and{' '}
            <span>Steam Leakage</span>
            <br />
            Before They Impact
            <br />
            Production
          </h1>


          <p>
            AI-based predictive monitoring platform for industrial
            boilers to reduce downtime, improve efficiency, and
            maximize savings with precision engineering.
          </p>


          <div className="hero-buttons">

            <Link
              to="/dashboard"
              className="primary-button"
            >
              Explore Dashboard
            </Link>


            <button className="secondary-button">
              Know about Boiler
            </button>

          </div>


          <div className="hero-features">

            <div>
              <span>♧</span>
              AI POWERED
            </div>

            <div>
              <span>▰</span>
              PREDICTIVE MAINTENANCE
            </div>

            <div>
              <span>▣</span>
              INDUSTRY 4.0
            </div>

            <div>
              <span>♢</span>
              ENTERPRISE READY
            </div>

          </div>

        </div>

      </section>


      {/* ================================
          CHALLENGES
      ================================= */}

      <section className="challenges">

        <h2>
          Critical Challenges in Industrial Boilers
        </h2>

        <div className="section-line"></div>


        <div className="challenge-grid">

          {/* Ash Deposition */}

          <div className="challenge-card featured">

            <div className="challenge-icon">
              ♨
            </div>

            <h3>
              Ash Deposition
            </h3>

            <p>
              Ash / slag build-up on heat transfer surfaces
              reduces heat transfer, increases fuel consumption
              and causes unplanned shutdowns.
            </p>

            <Link to="/ash-deposition">
              View Analytics
            </Link>

          </div>


          {/* Steam Leakage */}

          <div className="challenge-card">

            <div className="challenge-icon light">
              ≋
            </div>

            <h3>
              Steam Leakage
            </h3>

            <p>
              Tube degradation and leaks lead to pressure loss,
              reduced efficiency and high maintenance cost
              across the thermal cycle.
            </p>

            <Link to="/dashboard">
              Leakage Reports
            </Link>

          </div>


          {/* Financial Impact */}

          <div className="challenge-card">

            <div className="challenge-icon light">
              ▣
            </div>

            <h3>
              Financial Impact
            </h3>

            <strong className="financial-value">
              ₹5–8 Cr
            </strong>

            <p>
              Annual financial exposure per plant.
              Mitigate risks through real-time AI
              and predictive alerts.
            </p>

            <small>
              Data source
              <br />
              Bureau of Energy Efficiency (BEE)
            </small>

          </div>

        </div>

      </section>


      {/* ================================
          FOOTER
      ================================= */}

      <footer className="home-footer">

        <div className="footer-brand">

          <h2>
            NeuSpaarX
          </h2>

          <p>
            Engineering the future of industrial
            efficiency through high-precision AI
            and predictive monitoring technologies.
          </p>

          <div className="social-icons">
            <span>↗</span>
            <span>◎</span>
          </div>

        </div>


        <div className="footer-column">

          <h3>Product</h3>

          <span>Predictive Analytics</span>
          <span>Boiler HMI</span>
          <span>Risk Assessment</span>
          <span>Maintenance Scheduler</span>

        </div>


        <div className="footer-column">

          <h3>Company</h3>

          <span>About Us</span>
          <span>SLA Agreement</span>
          <span>Security Architecture</span>
          <span>Contact Support</span>

        </div>


        <div className="footer-column">

          <h3>Legal</h3>

          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Ethics Guidelines</span>

        </div>


        <div className="footer-bottom">
          © 2026 NeuSpaarX. Advanced Industrial Intelligence for Global Enterprise.
        </div>

      </footer>

    </div>
  )
}


function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/ash-deposition"
          element={<AshDeposition />}
        />

        <Route
          path="/dashboard"
          element={<ComponentDashboard />}
        />

        <Route
          path="/problem"
          element={<Problem />}
        />

        <Route
          path="/component/:component"
          element={<ComponentDetails />}
        />

      </Routes>

    </BrowserRouter>
  )
}


export default App