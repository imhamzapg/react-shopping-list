import { useState } from "react"

const AddItem = ({ setItems }) => {
  const [value, setValue] = useState("")

  const handleChange = (e) => {
    setValue(e.target.value)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!value.trim()) return

    const product = {
      id: Date.now(),
      name: value,
      quantity: 0
    }

    setItems((prevItems) => [...prevItems, product])
    setValue("")
  }

  return (
    <form onSubmit={handleSubmit}>
      <input 
        value={value}
        onChange={handleChange}
        type="text"
      />
      <button type="submit">Add</button>
    </form>
  )
}

export default AddItem