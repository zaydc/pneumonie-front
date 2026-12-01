import type { Prediction } from './types'

type ResultatProps = {
  prediction: Prediction
}

function Resultat({ prediction }: ResultatProps) {
  const pourcentage = prediction.probabilite_pneumonie * 100
  const estPneumonie = prediction.decision === 'pneumonie'

  return (
    <section
      className={`flex flex-col gap-4 rounded-2xl border p-5 shadow-sm ${
        estPneumonie
          ? 'border-red-200 bg-red-50'
          : 'border-emerald-200 bg-emerald-50'
      }`}
    >
      <div>
        <p className="text-sm text-slate-500">Décision</p>
        <p
          className={`text-2xl font-bold capitalize ${
            estPneumonie ? 'text-red-700' : 'text-emerald-700'
          }`}
        >
          {prediction.decision}
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-sm">
          <span>Probabilité de pneumonie</span>
          <span className="font-semibold">{pourcentage.toFixed(1)} %</span>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-white">
          <div
            className={`h-full rounded-full ${
              estPneumonie ? 'bg-red-500' : 'bg-emerald-500'
            }`}
            style={{ width: `${pourcentage}%` }}
          />
        </div>
        <p className="text-xs text-slate-500">
          Seuil de décision : {prediction.seuil * 100} %
        </p>
      </div>
    </section>
  )
}

export default Resultat
