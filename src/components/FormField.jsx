import { useId } from 'react'
import './ui.css'

// type="textarea" for long text, type="select" with <option> children for a list
export default function FormField({ label, error, type = 'text', children, ...props }) {
  const id = useId()
  const Tag = type === 'textarea' || type === 'select' ? type : 'input'
  return (
    <div className="ui-field">
      <label htmlFor={id}>{label}</label>
      <Tag id={id} type={Tag === 'input' ? type : undefined} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} {...props}>{children}</Tag>
      {error && <small id={`${id}-error`} role="alert">{error}</small>}
    </div>
  )
}
