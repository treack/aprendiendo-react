import ReactDOM from 'react-dom/client'
import {App} from './App.jsx'
import {ErrorBoundary} from './ErrorBoundary.jsx'
import './index.css'

const container = document.getElementById('root')

if (!container) {
    throw new Error('No se ha encontrado el elemento #root en index.html')
}

const root = ReactDOM.createRoot(container)

root.render(
 <ErrorBoundary>
  <App />
 </ErrorBoundary>
)
