import type { Chef } from "@/types"

export const chefs: Chef[] = [
  {
    id: "chef-1",
    name: "Ananya Sharma",
    specialty: "Homestyle North Indian",
    description:
      "Comforting homemade meals inspired by traditional family recipes.",
    location: "Patia, Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=85",
    meals: ["Dal & Rice", "Parathas", "Thalis"],
    price: 120,
    foodPreference: "vegetarian",
    mealTypes: ["lunch", "dinner"],
    isSample: true,
  },
  {
    id: "chef-2",
    name: "Priya Das",
    specialty: "Traditional Odia Cuisine",
    description:
      "Everyday Odia favourites prepared with familiar flavours and fresh ingredients.",
    location: "Saheed Nagar, Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    meals: ["Dalma", "Rice Meals", "Odia Thali"],
    price: 140,
    foodPreference: "both",
    mealTypes: ["lunch", "dinner"],
    isSample: true,
  },
  {
    id: "chef-3",
    name: "Meera Patel",
    specialty: "Everyday Vegetarian Meals",
    description:
      "Simple, balanced meals for busy days, made with a homestyle touch.",
    location: "Chandrasekharpur, Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    meals: ["Veg Thali", "Khichdi", "Roti Meals"],
    price: 110,
    foodPreference: "vegetarian",
    mealTypes: ["lunch"],
    isSample: true,
  },
  {
    id: "chef-4",
    name: "Rahul Mohanty",
    specialty: "Homestyle Indian Meals",
    description:
      "Familiar Indian dishes prepared for a satisfying everyday meal.",
    location: "Khandagiri, Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    meals: ["Rice Bowls", "Chicken Curry", "Thalis"],
    price: 160,
    foodPreference: "non-vegetarian",
    mealTypes: ["lunch", "dinner"],
    isSample: true,
  },
  {
    id: "chef-5",
    name: "Sanjukta Nayak",
    specialty: "Fresh Vegetarian Cooking",
    description:
      "Seasonal vegetables and traditional recipes brought together in comforting meals.",
    location: "Old Town, Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=85",
    meals: ["Pakhala", "Dalma", "Veg Thali"],
    price: 130,
    foodPreference: "vegetarian",
    mealTypes: ["lunch"],
    isSample: true,
  },
  {
    id: "chef-6",
    name: "Kavita Rao",
    specialty: "Family-Style Home Cooking",
    description:
      "A rotating selection of home-cooked favourites for lunch and dinner.",
    location: "Nayapalli, Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    meals: ["Rice Meals", "Curries", "Thalis"],
    price: 150,
    foodPreference: "both",
    mealTypes: ["lunch", "dinner"],
    isSample: true,
  },
]
