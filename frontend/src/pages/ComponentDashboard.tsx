import './ComponentDashboard.css'
function ComponentDashboard() {
    return (
      <div className="dashboard">
  
        {/* Dashboard Header */}
        <header className="dashboard-header">
  
          <div>
            <h1>Component-wise Analysis Dashboard</h1>
            <p>Overall boiler performance and component health</p>
          </div>
  
          <div className="plant-info">
            <strong>Plant 01</strong>
            <span>● Running</span>
          </div>
  
        </header>
  
        {/* Boiler Parameters */}
        <main className="dashboard-main">
  
          <section className="parameter-grid">
  
            <div className="parameter-card">
              <span>Main Steam Pressure</span>
              <strong>82.4 bar</strong>
            </div>
  
            <div className="parameter-card">
              <span>Main Steam Temperature</span>
              <strong>512 °C</strong>
            </div>
  
            <div className="parameter-card">
              <span>Boiler Efficiency</span>
              <strong>91.6%</strong>
            </div>
  
            <div className="parameter-card">
              <span>Overall Health</span>
              <strong>84.2</strong>
            </div>
  
          </section>
          <section className="dashboard-section">

  <h2>Component Health</h2>

  <p>
    Current condition of the five major boiler components
  </p>

  <div className="component-grid">

    <div className="component-card">
      <h3>Water Wall</h3>
      <p>Health Score: 82</p>
      <p>Efficiency: 91%</p>
      <p>Ash Deposition: 12%</p>
      <p>Leakage Probability: 8%</p>
      <button className="analysis-button">
  View Full Analysis
</button>
    </div>

    <div className="component-card">
      <h3>Superheater</h3>
      <p>Health Score: 76</p>
      <p>Efficiency: 88%</p>
      <p>Ash Deposition: 18%</p>
      <p>Leakage Probability: 14%</p>
      <button className="analysis-button">
  View Full Analysis
</button>
    </div>

    <div className="component-card">
      <h3>Air Preheater</h3>
      <p>Health Score: 91</p>
      <p>Efficiency: 94%</p>
      <p>Ash Deposition: 7%</p>
      <p>Leakage Probability: 4%</p>
      <button className="analysis-button">
  View Full Analysis
</button>
    </div>

    <div className="component-card">
      <h3>Economizer</h3>
      <p>Health Score: 82.5</p>
      <p>Efficiency: 89%</p>
      <p>Ash Deposition: 15%</p>
      <p>Leakage Probability: 11%</p>
      <button className="analysis-button">
  View Full Analysis
</button>
    </div>

    <div className="component-card">
      <h3>Reheater</h3>
      <p>Health Score: 88</p>
      <p>Efficiency: 92%</p>
      <p>Ash Deposition: 10%</p>
      <p>Leakage Probability: 6%</p>
      <button className="analysis-button">
  View Full Analysis
</button>
    </div>

  </div>

</section>
<section className="charts-grid">

  <div className="chart-card">
    <h2>Boiler Performance – 30 Days</h2>

    <p>
      Actual previous 15 days + predicted upcoming 15 days
    </p>

    <div className="chart-placeholder">
      Boiler Efficiency Graph
    </div>
  </div>


  <div className="chart-card">
    <h2>Component Efficiency</h2>

    <p>
      Historical and predicted component efficiency
    </p>

    <div className="chart-placeholder">
      Component Efficiency Graph
    </div>
  </div>

</section>
<section className="dashboard-section">

  <h2>Combined Risk Timeline</h2>

  <p>
    Components ordered by projected time to critical threshold
  </p>

  <div className="risk-list">

    <div className="risk-row">
      <strong>1. Superheater</strong>
      <span>14 days</span>
    </div>

    <div className="risk-row">
      <strong>2. Economizer</strong>
      <span>22 days</span>
    </div>

    <div className="risk-row">
      <strong>3. Water Wall</strong>
      <span>30 days</span>
    </div>

    <div className="risk-row">
      <strong>4. Reheater</strong>
      <span>45 days</span>
    </div>

    <div className="risk-row">
      <strong>5. Air Preheater</strong>
      <span>60 days</span>
    </div>

  </div>

</section>
<section className="dashboard-section">

  <h2>Component-wise Efficiency Loss</h2>

  <table className="efficiency-table">

    <thead>
      <tr>
        <th>Component</th>
        <th>Efficiency</th>
        <th>Efficiency Loss</th>
        <th>Health Score</th>
        <th>Risk</th>
      </tr>
    </thead>

    <tbody>

      <tr>
        <td>Water Wall</td>
        <td>91%</td>
        <td>9%</td>
        <td>82</td>
        <td>Medium</td>
      </tr>

      <tr>
        <td>Superheater</td>
        <td>88%</td>
        <td>12%</td>
        <td>76</td>
        <td>Medium</td>
      </tr>

      <tr>
        <td>Air Preheater</td>
        <td>94%</td>
        <td>6%</td>
        <td>91</td>
        <td>Low</td>
      </tr>

      <tr>
        <td>Economizer</td>
        <td>89%</td>
        <td>11%</td>
        <td>82.5</td>
        <td>Medium</td>
      </tr>

      <tr>
        <td>Reheater</td>
        <td>92%</td>
        <td>8%</td>
        <td>88</td>
        <td>Low</td>
      </tr>

    </tbody>

  </table>

</section>
  
        </main>
  
      </div>
    )
  }
  
  export default ComponentDashboard