import { useState } from 'react'
import Field from './Field'
import validate from '../validate'

const empty = { nombre: '', email: '', password: '', confirmar: '' }

export default function RegisterForm() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const change = (e) => setValues({ ...values, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    setSent(Object.keys(found).length === 0)
    if (!Object.keys(found).length) setValues(empty)
  }

  return (
    <form onSubmit={submit} noValidate>
      <h2>Registro</h2>
      <Field label="Nombre" name="nombre" value={values.nombre} error={errors.nombre} onChange={change} />
      <Field label="Email" name="email" type="email" value={values.email} error={errors.email} onChange={change} />
      <Field label="Contraseña" name="password" type="password" value={values.password} error={errors.password} onChange={change} />
      <Field label="Confirmar contraseña" name="confirmar" type="password" value={values.confirmar} error={errors.confirmar} onChange={change} />
      <button type="submit">Registrarse</button>
      {sent && <p style={{ color: 'green' }}>¡Registro completado!</p>}
    </form>
  )
}
