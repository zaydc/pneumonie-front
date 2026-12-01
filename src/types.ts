export type Prediction = {
  probabilite_pneumonie: number
  decision: 'pneumonie' | 'normale'
  seuil: number
}
