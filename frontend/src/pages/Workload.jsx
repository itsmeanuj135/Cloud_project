
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from 'recharts'
import api from '../services/api'

const initial = {
  name: 'College ERP',
  users: 800,
  peakRps: 250,
  storageGb: 100,
  dataOutGb: 200,
  needsOsControl: false,
  dataMustStayOnCampus: false,
  traffic: [
    20,18,15,12,10,18,35,55,70,90,110,125,
    130,120,105,95,85,75,65,55,45,35,28,22
  ]
}

function money(value) {
  return `₹${Number(value).toLocaleString('en-IN', {
    maximumFractionDigits: 2
  })}`
}

function Stat({ label, value, hint }) {
  return (
    <div className="stat-card">
      <p>{label}</p>
      <h2>{value}</h2>
      <small className="muted">{hint}</small>
    </div>
  )
}

export default function Workload() {
  const [form, setForm] = useState(initial)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [savedMessage, setSavedMessage] = useState('')

  const update = (key, value) => {
    setForm(old => ({ ...old, [key]: value }))
  }

  async function submit(e) {
    e.preventDefault()
    setError('')
    setResult(null)

    if (form.traffic.length !== 24) {
      setError('Please enter exactly 24 hourly traffic values.')
      return
    }

    setLoading(true)

    try {
      const payload = {
        ...form,
        users: Number(form.users),
        peakRps: Number(form.peakRps),
        storageGb: Number(form.storageGb),
        dataOutGb: Number(form.dataOutGb)
      }

      const { data } = await api.post('/api/estimate', payload)
      setResult(data)
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Could not reach the backend. Check whether port 5000 is running.'
      )
    } finally {
      setLoading(false)
    }
  }

  const chartData = result?.scaling.hours.map(item => ({
    hour: `${item.hour}:00`,
    required: item.requiredInstances,
    served: item.servedInstances,
    fixed: item.fixedInstances,
    breach: item.slaBreach
  })) || []
  function saveScenario() {
  if (!result) {
    return
  }

  const saved = JSON.parse(
    localStorage.getItem('cloudwise-scenarios') || '[]'
  )

  const scenario = {
    id: Date.now().toString(),
    name: form.name,
    workload: form,
    result: result,
    savedAt: new Date().toISOString()
  }

  saved.push(scenario)

  localStorage.setItem(
    'cloudwise-scenarios',
    JSON.stringify(saved)
  )

  setSavedMessage('Scenario saved successfully!')
}

  return (
    <main className="page narrow">

      <header className="topbar">
        <Link className="back-link" to="/">← CloudWise</Link>
        <span className="status"><i /> Workload workspace</span>
      </header>

      <p className="eyebrow">CLOUD COST INTELLIGENCE</p>
      <h1>Workload estimator</h1>

      <p className="hero-copy">
        Configure your startup workload and discover the best cloud
        service model, deployment model and estimated monthly cost.
      </p>

      <form className="panel form-panel" onSubmit={submit}>

        <p className="eyebrow">01 · WORKLOAD DETAILS</p>

        <label>
          Scenario name
          <input
            value={form.name}
            onChange={e => update('name', e.target.value)}
            required
          />
        </label>

        <div className="form-grid">

          <label>
            Number of users
            <input type="number" min="0" value={form.users}
              onChange={e => update('users', e.target.value)} />
          </label>

          <label>
            Peak traffic (requests/sec)
            <input type="number" min="0" value={form.peakRps}
              onChange={e => update('peakRps', e.target.value)} />
          </label>

          <label>
            Storage (GB)
            <input type="number" min="0" value={form.storageGb}
              onChange={e => update('storageGb', e.target.value)} />
          </label>

          <label>
            Data transfer out (GB/month)
            <input type="number" min="0" value={form.dataOutGb}
              onChange={e => update('dataOutGb', e.target.value)} />
          </label>

        </div>

        <p className="eyebrow">02 · CLOUD REQUIREMENTS</p>

        <label className="check-row">
          <input type="checkbox"
            checked={form.needsOsControl}
            onChange={e => update('needsOsControl', e.target.checked)}
          />
          OS-level control is required
        </label>

        <label className="check-row">
          <input type="checkbox"
            checked={form.dataMustStayOnCampus}
            onChange={e => update('dataMustStayOnCampus', e.target.checked)}
          />
          Data must stay on campus
        </label>

        <p className="eyebrow">03 · TRAFFIC PROFILE</p>

        <label>
          24-hour traffic curve (requests/sec)
          <textarea
            rows="4"
            value={form.traffic.join(', ')}
            onChange={e =>
              update(
                'traffic',
                e.target.value.split(',').map(v => Number(v.trim()) || 0)
              )
            }
          />
          <small className="muted">
            Enter exactly 24 comma-separated hourly values.
          </small>
        </label>

        <button className="primary-btn full" type="submit" disabled={loading}>
          {loading ? 'Calculating...' : 'Calculate cloud estimate →'}
        </button>

        {error && <p className="error">{error}</p>}

      </form>

      {result && (
        <div className="dashboard-results">

          <p className="eyebrow">ESTIMATION REPORT</p>
          <h1>{result.workload.name}</h1>
          <div style={{ marginTop: '16px' }}>
  <button
    className="primary-btn"
    onClick={saveScenario}
  >
    Save this scenario
  </button>

  {savedMessage && (
    <p className="muted">{savedMessage}</p>
  )}
</div>

          <section className="content-grid">

            <article className="panel">
              <p className="eyebrow">RECOMMENDED SERVICE MODEL</p>
              <h2>{result.recommendation.serviceModel}</h2>
              <p>{result.recommendation.serviceReason}</p>
            </article>

            <article className="panel">
              <p className="eyebrow">RECOMMENDED DEPLOYMENT</p>
              <h2>{result.recommendation.deploymentModel}</h2>
              <p>{result.recommendation.deploymentReason}</p>
            </article>

          </section>

          <h2>Monthly cost comparison</h2>

          <div className="content-grid">
            {result.costs.map(item => (
              <article className="panel" key={item.model}>
                <p className="eyebrow">{item.model}</p>
                <h2>{money(item.total)}</h2>
                <p className="muted">
                  Compute: {money(item.compute)}
                </p>
                <p className="muted">
                  Storage: {money(item.storage)}
                </p>
                <p className="muted">
                  Transfer: {money(item.transfer)}
                </p>
              </article>
            ))}
          </div>

          <h2>Elasticity simulation</h2>

          <section className="stats">
            <Stat
              label="PEAK INSTANCES"
              value={result.scaling.peakInstances}
              hint="Maximum required instances"
            />

            <Stat
              label="WASTE"
              value={`${result.scaling.overProvisioningWastePercent}%`}
              hint="Fixed provisioning waste"
            />

            <Stat
              label="SLA BREACH HOURS"
              value={result.scaling.slaBreachHours.length}
              hint="Hours affected by scaling delay"
            />

            <Stat
              label="ESTIMATED SAVING"
              value={money(result.scaling.moneySaved)}
              hint="Daily scaling savings"
            />
          </section>

          <section className="panel chart-panel">
            <p className="eyebrow">24-HOUR PERFORMANCE</p>
            <h2>Required vs provisioned instances</h2>

            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#26364b" />
                <XAxis dataKey="hour" stroke="#8190a5" />
                <YAxis allowDecimals={false} stroke="#8190a5" />
                <Tooltip
                  contentStyle={{
                    background: '#111d2e',
                    border: '1px solid #30445f',
                    borderRadius: 10
                  }}
                />
                <Legend />
                <Line
                  type="stepAfter"
                  dataKey="required"
                  name="Required instances"
                  stroke="#55a6ff"
                  strokeWidth={2}
                />
                <Line
                  type="stepAfter"
                  dataKey="served"
                  name="Actually served"
                  stroke="#43d6a0"
                  strokeWidth={2}
                />
                <Line
                  type="stepAfter"
                  dataKey="fixed"
                  name="Fixed provisioning"
                  stroke="#f5ad55"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                />
              </LineChart>
            </ResponsiveContainer>

            <p className="muted note">
              The simulation uses the configured one-hour scale-up delay.
            </p>
          </section>

          <section className="panel result-panel">
            <p className="eyebrow">HOURLY BREAKDOWN</p>
            <h2>Scaling details</h2>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Hour</th>
                    <th>Traffic</th>
                    <th>Required</th>
                    <th>Served</th>
                    <th>Fixed</th>
                    <th>SLA status</th>
                  </tr>
                </thead>

                <tbody>
                  {result.scaling.hours.map(item => (
                    <tr key={item.hour}>
                      <td>{item.hour}:00</td>
                      <td>{item.requestsPerSecond}</td>
                      <td>{item.requiredInstances}</td>
                      <td>{item.servedInstances}</td>
                      <td>{item.fixedInstances}</td>
                      <td>
                        {item.slaBreach ? (
                          <span className="error">Breach</span>
                        ) : (
                          <span>Normal</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

        </div>
      )}

      <footer>CloudWise · ABES Cloud Hackathon 2026 · Problem 2</footer>

    </main>
  )
}
