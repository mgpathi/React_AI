import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Component1 from './pages/Component1'
import Component2 from './pages/Component2'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <nav className="navbar">
          <h1 className="app-title">React Dashboard</h1>
          <ul className="nav-links">
            <li><Link to="/">Dashboard</Link></li>
            <li><Link to="/component1">Component 1</Link></li>
            <li><Link to="/component2">Component 2</Link></li>
          </ul>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/component1" element={<Component1 />} />
            <Route path="/component2" element={<Component2 />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
