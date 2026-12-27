import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Workload from './pages/Workload'
import SavedScenarios from './pages/SavedScenarios'
import Compare from './pages/Compare'
import Scenario from './pages/Scenario'
export default function App() {
 return <Routes><Route path="/" element={<Dashboard/>}/>
 <Route path="/workload" element={<Workload/>}/>
 <Route path="/scenarios" element={<SavedScenarios/>}/>
 <Route path="/compare" element={<Compare/>}/>
 <Route path="/scenario/:id" element={<Scenario />} />
 <Route path="/" element={<Dashboard/>}/></Routes>
 
}
