import { createContext, useState } from 'react'

// ✅ PascalCase name
export const RecipeContext = createContext(null)

const RecipeProvider = ({ children }) => {
  const [data, setData] = useState([
    {
  image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d",
  title: "Paneer Butter Masala",
  discription: "A rich and creamy North Indian curry made with paneer, butter, and aromatic spices.",
  ingradients: "paneer, butter, tomato, cream, onion, garlic, ginger, spices",
  instruction: "Heat butter, sauté onions, garlic, and ginger. Add tomato puree and spices. Cook well, add cream and paneer cubes. Simmer for 5-10 minutes and serve hot.",
  category: "dinner",
  Chef: "Satyam Singh"
}
  ])
  console.log(data);

  return (
    <RecipeContext.Provider value={{ data, setData }}>
      {children}
    </RecipeContext.Provider>
  )
}

export default RecipeProvider