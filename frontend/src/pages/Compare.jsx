import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function money(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(value || 0)
}

function Compare() {
  const [scenarios, setScenarios] = useState([])
  const [first, setFirst] = useState('')
  const [second, setSecond] = useState('')

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem('cloudwise-scenarios') || '[]'
    )

    setScenarios(saved)

    if (saved.length >= 2) {
      setFirst(saved[0].id)
      setSecond(saved[1].id)
    }
  }, [])

  const a = scenarios.find(item => item.id === first)
  const b = scenarios.find(item => item.id === second)

  function getCosts(item) {
    return item?.result?.costs || item?.result?.costComparison || {}
  }

  function getTotal(item, key) {
    const costs = getCosts(item)
    const option = costs[key]

    return typeof option === 'number'
      ? option
      : option?.total ?? 0
  }

  const options = [
    { key: 'onDemandIaaS', label: 'On-demand IaaS' },
    { key: 'reservedIaaS', label: 'Reserved IaaS' },
    { key: 'paas', label: 'PaaS' },
    { key: 'saas', label: 'SaaS' },
    { key: 'onPremise', label: 'On-premise' }
  ]

  return (
    <div className="page">
      <div className="topbar">
        <Link to="/" className="back-link">
          ← Dashboard
        </Link>

        <Link to="/saved" className="primary-btn">
          Saved Scenarios
        </Link>
      </div>

      <div className="hero-copy">
        <p className="eyebrow">CLOUDWISE / ANALYSIS</p>
        <h1>Compare Scenarios</h1>
        <p className="muted">
          Compare two workloads and their estimated monthly costs.
        </p>
      </div>

      {scenarios.length < 2 ? (
        <div className="panel">
          <h2>Two scenarios required</h2>
          <p className="muted">
            Save at least two scenarios before comparing them.
          </p>
          <Link to="/workload" className="primary-btn">
            Create Estimate
          </Link>
        </div>
      ) : (
        <>
          <div className="panel form-grid">
            <div>
              <label>First scenario</label>
              <select
                value={first}
                onChange={e => setFirst(e.target.value)}
              >
                {scenarios.map(item => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>Second scenario</label>
              <select
                value={second}
                onChange={e => setSecond(e.target.value)}
              >
                {scenarios.map(item => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {a && b && first !== second && (
            <div className="panel">
              <div className="stats">
                <div className="stat-card">
                  <p className="muted">First workload</p>
                  <h2>{a.name}</h2>
                  <p>{a.workload.users} users</p>
                </div>

                <div className="stat-card">
                  <p className="muted">Second workload</p>
                  <h2>{b.name}</h2>
                  <p>{b.workload.users} users</p>
                </div>
              </div>

              <h2>Monthly Cost Comparison</h2>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Pricing Model</th>
                      <th>{a.name}</th>
                      <th>{b.name}</th>
                    </tr>
                  </thead>

                  <tbody>
                    {options.map(option => (
                      <tr key={option.key}>
                        <td>{option.label}</td>
                        <td>{money(getTotal(a, option.key))}</td>
                        <td>{money(getTotal(b, option.key))}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2>Recommendation Comparison</h2>

              <div className="stats">
                <div className="stat-card">
                  <h3>{a.result.recommendation?.serviceModel || 'N/A'}</h3>
                  <p>{a.result.recommendation?.deploymentModel || 'N/A'}</p>
                </div>

                <div className="stat-card">
                  <h3>{b.result.recommendation?.serviceModel || 'N/A'}</h3>
                  <p>{b.result.recommendation?.deploymentModel || 'N/A'}</p>
                </div>
              </div>
            </div>
          )}

          {first === second && (
            <p className="error">
              Please select two different scenarios.
            </p>
          )}
        </>
      )}
    </div>
  )
}

export default Compare