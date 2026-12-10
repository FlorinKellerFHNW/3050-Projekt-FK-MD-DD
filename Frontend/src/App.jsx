// Hauptkomponente: lädt die Metadaten vom Backend, verwaltet die Auswahl (Standorte, Jahr, Monat) und verteilt sie an Sidebar und MainArea
import { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import { MainArea } from './MainArea'
import './App.css'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { API } from './konstante.js'

// Standardwerte für Jahr und Monat.
const STANDARD_JAHR = 2024
const STANDARD_MONAT = 1

// Hauptkomponente: hält den gemeinsamen Zustand und gibt ihn an Sidebar und MainArea weiter
export function App() {
  const [standorte, setStandorte] = useState([])
  const [farben, setFarben] = useState({})
  const [verfuegbar, setVerfuegbar] = useState([])
  const [ausgewaehlteStandorte, setAusgewaehlteStandorte] = useState([])
  const [jahr, setJahr] = useState(STANDARD_JAHR)
  const [monat, setMonat] = useState(STANDARD_MONAT)
  const [resetZaehler, setResetZaehler] = useState(0)

// Metadaten (Standorte, Farben, verfügbare Monate) einmalig beim Start vom Backend laden
  useEffect(() => {
    fetch(`${API}/meta`)
      .then((res) => {
        if (!res.ok) throw new Error(`Fehler ${res.status}`)
        return res.json()
      })
      .then((daten) => {
        setStandorte(daten.standorte)
        setAusgewaehlteStandorte(daten.standorte)
        setFarben(daten.farben)
        setVerfuegbar(daten.verfuegbar)
      })
      .catch((err) => console.error(`Meta konnte nicht geladen werden:`, err))
  }, [])


 // Standort an- oder abwählen (Checkboxen und Karte), ohne das alte Array zu verändern
  const umschalten = (name) => {
    if (ausgewaehlteStandorte.includes(name)) {
      setAusgewaehlteStandorte(ausgewaehlteStandorte.filter((n) => n !== name))
    } else {
      setAusgewaehlteStandorte([...ausgewaehlteStandorte, name])
    }
  }
// Wechselt das Jahr
  const aendereJahr = (neuesJahr) => {
    setJahr(neuesJahr)
    const monate = verfuegbar.filter((v) => v.jahr === neuesJahr).map((v) => v.monat)
    if (!monate.includes(monat)) setMonat(monate[0])
  }
// Auf Standardwerte zurücksetzen
  const zuruecksetzen = () => {
    setAusgewaehlteStandorte(standorte)
    setJahr(STANDARD_JAHR)
    setMonat(STANDARD_MONAT)
    setResetZaehler(resetZaehler + 1)
  }
// Layout: Header, Sidebar, MainArea, Footer
  return (
    <div className="app">
      <Header />
      <Sidebar
        standorte={standorte}
        farben={farben}
        ausgewaehlteStandorte={ausgewaehlteStandorte}
        umschalten={umschalten}
        jahr={jahr}
        monat={monat}
        verfuegbar={verfuegbar}
        aendereJahr={aendereJahr}
        setMonat={setMonat}
        zuruecksetzen={zuruecksetzen}
        resetZaehler={resetZaehler}
      />
      <MainArea
        jahr={jahr}
        monat={monat}
        setMonat={setMonat}
        ausgewaehlteStandorte={ausgewaehlteStandorte}
      />
      <Footer />

    </div>
  )
}

export default App

