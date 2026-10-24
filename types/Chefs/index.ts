export type Chef = {
  id: string
  name: string
  specialty: string
  description: string
  location: string
  image: string
  meals: string[]
  price: number
  foodPreference: "vegetarian" | "non-vegetarian" | "both"
  mealTypes: ("lunch" | "dinner")[]
  isSample?: boolean
}
