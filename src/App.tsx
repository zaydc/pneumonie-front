import { useState, useEffect } from 'react'
import type { Prediction } from './types'
import Resultat from './Resultat'
// state pour le statut de l'API
type StatutApi = 'chargement' | 'en ligne' | 'hors ligne'

function App() {
  const [statutApi, setStatutApi] = useState<StatutApi>('chargement')
  const [fichierChoisi, setFichierChoisi] = useState<File | null>(null)
  const [enCours, setEnCours] = useState<boolean>(false)
  const [prediction, setPrediction] = useState<Prediction | null>(null)
  const [erreur, setErreur] = useState<string | null>(null)

  useEffect(() => {
    fetch('http://localhost:8000/sante')
      .then((reponse) => {
        if (reponse.ok) {
          setStatutApi('en ligne')
        } else {
          setStatutApi('hors ligne')
        }
      })
      .catch(() => {
        setStatutApi('hors ligne')
      })
  }, [])

  function analyser() {
    if (fichierChoisi == null) {
      setErreur('Veuillez choisir un fichier')
      return
    }

    setEnCours(true)
    setErreur(null)
    setPrediction(null)

    const donnees = new FormData()
    donnees.append('fichier', fichierChoisi)

    fetch('http://localhost:8000/predire', {
      method: 'POST',
      body: donnees,
    })
      .then((reponse) => {
        if (!reponse.ok) {
          throw new Error(`Erreur lors de l'analyse ${reponse.status}`)
        }
        return reponse.json()
      })
      .then((json) => setPrediction(json))
      .catch((e) => {
        if (e instanceof TypeError) {
          setErreur('Erreur réseau, veuillez vérifier votre réseau')
        } else {
          setErreur(e.message)
        }
      })
      .finally(() => setEnCours(false))
  }

  // affichage du statut de l'API (render)
  return (
    <>
      <div>
        <h1>Analyse de radio pulmonaire</h1>
        <p>API : {statutApi}</p>
      </div>
      <input
        type="file"
        accept="image/*"
        onChange={(evenement) =>
          setFichierChoisi(evenement.target.files?.[0] ?? null)
        }
      />
      <button onClick={analyser}>Analyser</button>
      {enCours && <p>Analyse en cours...</p>}
      {erreur && <p>{erreur}</p>}

      {prediction && <Resultat prediction={prediction} />}
    </>
  )
}

export default App
