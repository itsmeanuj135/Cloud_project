import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function money(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(value || 0)
}

function SavedScenarios() {
  const [scenarios, setScenarios] = useState([])

  function loadScenarios() {
    const saved = JSON.parse(
      localStorage.getItem('cloudwise-scenarios') || '[]'
    )

    setScenarios(saved)
  }

  useEffect(() => {
    loadScenarios()
  }, [])

  function deleteScenario(id) {
    const updated = scenarios.filter(item => item.id !== id)

    localStorage.setItem(
      'cloudwise-scenarios',
      JSON.stringify(updated)
    )

    setScenarios(updated)
  }

  return (
    <div className="page">
      <div className="topbar">
        <Link to="/" className="back-link">
          ← Dashboard
        </Link>

        <Link to="/workload" className="primary-btn">
          + New Estimate
        </Link>
      </div>

      <div className="hero-copy">
        <p className="eyebrow">CLOUDWISE / WORKSPACE</p>
        <h1>Saved Scenarios</h1>
        <p className="muted">
          View and manage your previously saved workload estimates.
        </p>
      </div>

      {scenarios.length === 0 ? (
        <div className="panel">
          <h2>No saved scenarios yet</h2>
          <p className="muted">
            Calculate and save an estimate to see it here.
          </p>
          <Link to="/workload" className="primary-btn">
            Create Scenario
          </Link>
        </div>
      ) : (
        <div className="content-grid">
          {scenarios.map(item => (
            <div className="panel" key={item.id}>
              <p className="eyebrow">SAVED WORKLOAD</p>

              <h2>{item.name}</h2>

              <p className="muted">
                {item.workload.users} users ·{' '}
                {item.workload.storageGb} GB storage
              </p>

              <div className="stats">
                <div className="stat-card">
                  <p className="muted">Recommended service</p>
                  <h3>
                    {item.result.recommendation?.serviceModel || 'N/A'}
                  </h3>
                </div>

                <div className="stat-card">
                  <p className="muted">Deployment model</p>
                  <h3>
                    {item.result.recommendation?.deploymentModel || 'N/A'}
                  </h3>
                </div>
              </div>

              <p className="muted">
                Saved: {new Date(item.savedAt).toLocaleString()}
              </p>
              <Link
  to={`/scenario/${item.id}`}
  className="primary-btn"
>
  View Scenario
</Link>
              <button
                className="primary-btn"
                onClick={() => deleteScenario(item.id)}
              >
                Delete Scenario
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default SavedScenarios