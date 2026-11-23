export default function validate({ nombre, email, password, confirmar }) {
  const errors = {}
  if (nombre.trim().length < 3) errors.nombre = 'El nombre debe tener al menos 3 caracteres'
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = 'Email no válido'
  if (password.length < 6) errors.password = 'La contraseña debe tener al menos 6 caracteres'
  if (confirmar !== password) errors.confirmar = 'Las contraseñas no coinciden'
  return errors
}
