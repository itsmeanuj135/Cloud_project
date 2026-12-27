import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Activity, Cloud, IndianRupee, Server } from 'lucide-react'
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import StatCard from '../components/StatCard'
import api from '../services/api'

const sampleTraffic = [20,18,15,12,10,18,35,55,70,90,110,125,130,120,105,95,85,75,65,55,45,35,28,22]
const chartData = sampleTraffic.map((requests, hour) => ({ hour: `${hour}:00`, requests }))

export default function Dashboard() {
  const [health, setHealth] = useState('Not checked')
  async function checkHealth() {
    try {
      const { data } = await api.get('/health')
      setHealth(data.status === 'ok' ? 'API is healthy' : 'Unexpected response')
    } catch {
      setHealth('API unavailable — start the backend')
    }
  }
  return <main className="page">
    <header className="topbar">
      <div className="brand"><span className="brand-mark"><Cloud size={22}/></span><span>CloudWise<small> CLOUD COST ADVISOR</small></span></div>
      <span className="status"><i/> Hackathon workspace</span>
    </header>
    <section className="hero">
      <div><p className="eyebrow">CLOUD INTELLIGENCE PLATFORM</p><h1>Make smarter cloud decisions.</h1>
      <p className="hero-copy">Model your workload, compare cloud costs and understand how elastic scaling responds to traffic.</p>
      <Link className="primary-btn" to="/workload">Create workload estimate <span>→</span></Link></div>
      <div className="hero-icon"><Cloud size={76}/><span>☁</span></div>
    </section>
    <section className="stats">
      <StatCard label="SERVICE MODELS" value="3" hint="IaaS · PaaS · SaaS"/>
      <StatCard label="COST OPTIONS" value="5" hint="Cloud and on-premise"/>
      <StatCard label="SIMULATION WINDOW" value="24h" hint="Hourly traffic analysis"/>
      <StatCard label="TARGET UTILISATION" value="70%" hint="Fixed hackathon parameter"/>
    </section>
    <section className="content-grid">
      <article className="panel chart-panel">
        <div className="panel-heading"><div><p className="eyebrow">SAMPLE WORKLOAD</p><h2>24-hour traffic profile</h2></div><Activity/></div>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={chartData}><defs><linearGradient id="trafficFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#55a6ff" stopOpacity={0.35}/><stop offset="100%" stopColor="#55a6ff" stopOpacity={0.02}/></linearGradient></defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#26364b"/><XAxis dataKey="hour" stroke="#8190a5" tick={{fontSize:11}} interval={3}/><YAxis stroke="#8190a5" tick={{fontSize:11}}/><Tooltip contentStyle={{background:'#111d2e',border:'1px solid #30445f',borderRadius:10}}/><Area type="monotone" dataKey="requests" stroke="#55a6ff" fill="url(#trafficFill)" strokeWidth={2}/></AreaChart>
        </ResponsiveContainer>
        <p className="muted note">Illustrative traffic only. Your estimate will use the workload values you submit.</p>
      </article>
      <article className="panel quick-panel">
        <p className="eyebrow">GET STARTED</p><h2>Build your first scenario</h2>
        <div className="quick-item"><Server/><div><b>Configure workload</b><p className="muted">Users, storage and traffic</p></div></div>
        <div className="quick-item"><IndianRupee/><div><b>Compare monthly costs</b><p className="muted">Five pricing approaches</p></div></div>
        <button className="secondary-btn" onClick={checkHealth}>Check backend connection</button>
        <p className="muted health-text">{health}</p>
      </article>
    </section>
    <footer>CloudWise · ABES Cloud Hackathon 2026 · Problem 2</footer>
  </main>
}
