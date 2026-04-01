import Dashboard from './components/Finalpage'
import { AppProvider } from './contexts/AppContext'

function App() {
  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  )
}

export default App
