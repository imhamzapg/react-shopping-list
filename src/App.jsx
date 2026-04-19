import { useState } from "react"
import AddItem from "./components/AddItem"
import ItemList from "./components/ItemList"

const App = () => {
  const [items, setItems] = useState([])

  return (
    <div>
      <AddItem setItems={setItems} />
      <ItemList items={items} />
    </div>
  )
}

export default App