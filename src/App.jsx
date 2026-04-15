import { useState } from "react"
import { AddItem } from "./components/AddItem"
import { ItemList } from "./components/ItemList"

export const App = () => {

  const [items, setItems] = useState([])


  const addItem = (newItem) => {
    if (!newItem.trim()) return
    setItems([...items, newItem])
  }


  const deleteItem = (index) => {
    setItems(items.filter((_, i) => i !== index))
  }

  return (
    <div>
      <h1>Shopping List</h1>

      <AddItem addItem={addItem} />

     
      <ItemList 
        items={items}
        deleteItem={deleteItem}
      />
    </div>
  )
}