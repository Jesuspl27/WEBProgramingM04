import { useState } from 'react'

export default function ItemList() {
  const [items, setItems] = useState([])
  const [text, setText] = useState('')

  const add = () => {
    if (!text.trim()) return
    setItems([...items, text])
    setText('')
  }

  return (
    <section>
      <h2>Lista ({items.length})</h2>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={add}>Añadir</button>
      <ul>
        {items.map((item, i) => (
          <li key={i}>
            {item} <button onClick={() => setItems(items.filter((_, j) => j !== i))}>Eliminar</button>
          </li>
        ))}
      </ul>
    </section>
  )
}
