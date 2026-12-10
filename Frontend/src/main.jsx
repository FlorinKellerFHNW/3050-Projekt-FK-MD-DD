// main.jsx –> Einstiegspunkt: bindet die App in das HTML-Element mit der id "root" ein
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// App rendern, StrictMode hilft während der Entwicklung, Fehler früh zu erkennen
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
