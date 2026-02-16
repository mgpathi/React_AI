import '../App.css'

function Dashboard() {
  return (
    <div className="page-container">
      <h2 className="page-title">Dashboard</h2>
      <div className="page-content">
        <p>Welcome to the React Dashboard! This is your main dashboard page.</p>
        <p>Use the navigation menu above to explore the different components:</p>
        <ul>
          <li><strong>Component 1:</strong> First sample component with features</li>
          <li><strong>Component 2:</strong> Second sample component with different functionality</li>
        </ul>
        <p>This application demonstrates basic React Router setup with multiple pages and navigation.</p>
      </div>
    </div>
  )
}

export default Dashboard
