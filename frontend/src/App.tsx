import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import AshDeposition from './pages/AshDeposition'
import ComponentDashboard from './pages/ComponentDashboard'

function Home() {
  return (
    <div className="app">

      <header className="header">
        <div className="logo">
          <h2>INDBOILER</h2>
          <span>Industrial Boiler Intelligence</span>
        </div>

        <div className="header-right">
          <span>Plant 01</span>
          <span className="status">● Running</span>
        </div>
      </header>

      <main className="main">

        <section className="hero-section">
          <p className="eyebrow">BOILER INTELLIGENCE PLATFORM</p>

          <h1>
            Understand Your Boiler.
            <br />
            Prevent Problems Before They Happen.
          </h1>

          <p className="description">
            Monitor boiler health, identify root causes, detect risks,
            and take proactive action using intelligent analytics.
          </p>
        </section>

        <section className="problems">

          <div className="problem-card">
            <div className="icon">🔥</div>
            <h3>Ash Deposition</h3>
            <p>
              Monitor ash accumulation and understand its impact
              on heat transfer and boiler efficiency.
            </p>
          </div>

          <div className="problem-card">
            <div className="icon">⚠️</div>
            <h3>Tube Leakage</h3>
            <p>
              Identify leakage risks and detect potential failures
              before they affect boiler operations.
            </p>
          </div>

          <div className="problem-card">
            <div className="icon">📉</div>
            <h3>Efficiency Loss</h3>
            <p>
              Track boiler and component efficiency and identify
              areas requiring attention.
            </p>
          </div>

        </section>

        <section className="actions">

          <Link to="/ash-deposition" className="action-button">
            <span>📊</span>
            <div>
              <strong>View Analytics</strong>
              <small>Ash Deposition Analysis</small>
            </div>
          </Link>

          <button>
            <span>💧</span>
            <div>
              <strong>Leakage Reports</strong>
              <small>Tube Leakage Analysis</small>
            </div>
          </button>

          <Link to="/dashboard" className="action-button">
  <span>📈</span>
  <div>
    <strong>Explore Dashboard</strong>
    <small>Component-wise Analysis</small>
  </div>
</Link>

          <button>
            <span>🏭</span>
            <div>
              <strong>Know Boiler</strong>
              <small>Boiler Quick Introduction</small>
            </div>
          </button>

        </section>

      </main>

    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/ash-deposition"
          element={<AshDeposition />}
        />

        <Route
          path="/dashboard"
          element={<ComponentDashboard />}
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App