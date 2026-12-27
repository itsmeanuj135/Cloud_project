
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

function Scenario() {
  const { id } = useParams()
  const [scenario, setScenario] = useState(null)
  const [shareUrl, setShareUrl] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem('cloudwise-scenarios') || '[]'
    )

    const found = saved.find(item => item.id === id)

    setScenario(found || null)
    setShareUrl(window.location.href)
  }, [id])

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setMessage('Link copied!')
    } catch {
      setMessage('Copy the URL from the field above.')
    }
  }

  if (!scenario) {
    return (
      <div className="page">
        <Link to="/saved" className="back-link">
          ← Saved Scenarios
        </Link>
        <div className="panel">
          <h1>Scenario not found</h1>
          <p className="muted">
            This scenario may have been deleted or is not saved
            in this browser.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="topbar">
        <Link to="/saved" className="back-link">
          ← Saved Scenarios
        </Link>
        <Link to="/compare" className="primary-btn">
          Compare Scenarios
        </Link>
      </div>

      <div className="hero-copy">
        <p className="eyebrow">CLOUDWISE / SCENARIO DETAILS</p>
        <h1>{scenario.name}</h1>
        <p className="muted">
          Saved on {new Date(scenario.savedAt).toLocaleString()}
        </p>
      </div>

      <div className="panel">
        <h2>Share Scenario</h2>
        <p className="muted">
          Copy this URL to reopen this scenario in the same browser.
        </p>

        <input
          value={shareUrl}
          readOnly
          style={{ width: '100%', padding: '12px' }}
        />

        <button
          className="primary-btn"
          onClick={copyLink}
          style={{ marginTop: '12px' }}
        >
          Copy Share Link
        </button>

        {message && <p className="muted">{message}</p>}
      </div>

      <div className="panel">
        <h2>Workload Details</h2>

        <div className="stats">
          <div className="stat-card">
            <p className="muted">Users</p>
            <h3>{scenario.workload.users}</h3>
          </div>

          <div className="stat-card">
            <p className="muted">Peak Requests/sec</p>
            <h3>{scenario.workload.peakRps}</h3>
          </div>

          <div className="stat-card">
            <p className="muted">Storage</p>
            <h3>{scenario.workload.storageGb} GB</h3>
          </div>

          <div className="stat-card">
            <p className="muted">Data Transfer</p>
            <h3>{scenario.workload.dataOutGb} GB</h3>
          </div>
        </div>
      </div>

      <div className="panel">
        <h2>Complete Estimate Result</h2>
        <pre style={{
          whiteSpace: 'pre-wrap',
          overflowX: 'auto',
          fontSize: '13px'
        }}>
          {JSON.stringify(scenario.result, null, 2)}
        </pre>
      </div>
    </div>
  )
}

export default Scenario
