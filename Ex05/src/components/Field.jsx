export default function Field({ label, name, type = 'text', value, error, onChange }) {
  return (
    <div>
      <label>
        {label}: <input name={name} type={type} value={value} onChange={onChange} />
      </label>
      {error && <p style={{ color: 'red', margin: 0 }}>{error}</p>}
    </div>
  )
}
