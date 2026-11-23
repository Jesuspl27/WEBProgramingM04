import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)
  const [step, setStep] = useState(1)

  return (
    <section>
      <h2>Contador: {count}</h2>
      <button onClick={() => setCount(count - step)}>-{step}</button>
      <button onClick={() => setCount(count + step)}>+{step}</button>
      <button onClick={() => setCount(0)}>Reiniciar</button>
      <label> Paso: <input type="number" min="1" value={step} onChange={(e) => setStep(Number(e.target.value))} /></label>
    </section>
  )
}
