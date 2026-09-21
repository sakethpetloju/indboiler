import { useParams } from 'react-router-dom'
import './ComponentDetails.css'

function ComponentDetails() {
  const { component } = useParams()

  const name = component
    ? component.replace('-', ' ')
    : 'Component'

  return (
    <div className="component-details">

      <header className="details-header">
        <div>
          <span>COMPONENT ANALYSIS</span>
          <h1>{name}</h1>
          <p>Detailed component health and performance analysis</p>
        </div>

        <div className="details-status">
          <strong>Plant 01</strong>
          <span>● Running</span>
        </div>
      </header>

      <main className="details-main">

        <section className="details-cards">

          <div className="detail-card">
            <span>HEALTH SCORE</span>
            <strong>82</strong>
          </div>

          <div className="detail-card">
            <span>RISK CATEGORY</span>
            <strong>Medium</strong>
          </div>

          <div className="detail-card">
            <span>EFFICIENCY</span>
            <strong>91%</strong>
          </div>

          <div className="detail-card">
            <span>LEAKAGE PROBABILITY</span>
            <strong>8%</strong>
          </div>

        </section>

        <section className="detail-section">
          <h2>Performance Analysis</h2>

          <div className="detail-placeholder">
            Detailed component graphs will appear here.
          </div>
        </section>

      </main>

    </div>
  )
}

export default ComponentDetails