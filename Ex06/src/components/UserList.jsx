import { useEffect, useState } from 'react'

export default function UserList() {
  const [users, setUsers] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => {
        if (!res.ok) throw new Error()
        return res.json()
      })
      .then((data) => {
        setUsers(data)
        setStatus('success')
      })
      .catch(() => setStatus('error'))
  }, [])

  if (status === 'loading') return <p>Cargando...</p>
  if (status === 'error') return <p style={{ color: 'red' }}>Error al cargar los datos</p>

  return (
    <ul>
      {users.map((u) => <li key={u.id}>{u.name} — {u.email}</li>)}
    </ul>
  )
}
