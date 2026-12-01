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
    <main className="min-h-screen bg-slate-100 px-4 py-8 text-slate-800">
      <div className="mx-auto flex max-w-md flex-col gap-5">
        <header className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">Analyse de radio pulmonaire</h1>
            <p className="text-sm text-slate-500">
              Détection de pneumonie par un modèle CNN
            </p>
          </div>
          <span
            className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
              statutApi === 'en ligne'
                ? 'bg-emerald-100 text-emerald-700'
                : statutApi === 'hors ligne'
                  ? 'bg-red-100 text-red-700'
                  : 'bg-slate-200 text-slate-600'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                statutApi === 'en ligne'
                  ? 'bg-emerald-500'
                  : statutApi === 'hors ligne'
                    ? 'bg-red-500'
                    : 'animate-pulse bg-slate-400'
              }`}
            />
            API {statutApi}
          </span>
        </header>

        <section className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm">
          <label className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-slate-300 px-4 py-8 text-center transition hover:border-sky-400 hover:bg-sky-50">
            <span className="text-3xl text-slate-400">+</span>
            <span className="font-medium">
              {fichierChoisi ? fichierChoisi.name : 'Choisir une radio'}
            </span>
            <span className="text-xs text-slate-500">PNG ou JPEG</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(evenement) =>
                setFichierChoisi(evenement.target.files?.[0] ?? null)
              }
            />
          </label>

          <button
            onClick={analyser}
            disabled={enCours}
            className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 font-semibold text-white transition hover:bg-sky-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {enCours && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            )}
            {enCours ? 'Analyse en cours...' : 'Analyser'}
          </button>

          {erreur && (
            <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {erreur}
            </p>
          )}
        </section>

        {prediction && <Resultat prediction={prediction} />}

        <p className="text-center text-xs text-slate-400">
          Projet d'apprentissage, pas un outil médical.
        </p>
      </div>
    </main>
  )
}

export default App
