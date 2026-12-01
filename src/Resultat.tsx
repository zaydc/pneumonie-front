import type { Prediction } from './types'

type ResultatProps = {
  prediction: Prediction
}

function Resultat({ prediction }: ResultatProps) {
  return (
    <div>
      <p>Décision : {prediction.decision}</p>
      <p>
        Probabilité de pneumonie :{' '}
        {(prediction.probabilite_pneumonie * 100).toFixed(1)} %
      </p>
    </div>
  )
}

export default Resultat
