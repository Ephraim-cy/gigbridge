import { useEffect, useState } from 'react'
import { getSession, getUser, updateUser } from '../../services/authService'
import PageHeader from '../../components/PageHeader'
import Card from '../../components/Card'
import Avatar from '../../components/Avatar'
import Button from '../../components/Button'
import FormField from '../../components/FormField'
import SettingsRow from '../../components/SettingsRow'
import Message from '../../components/Message'
import Loading from '../../components/Loading'
import './ClientSettings.css'

const LATER = ['Saved freelancers', 'Notifications', 'Reviews & ratings', 'Preferences']

export default function ClientSettings() {
  const [user, setUser] = useState(null)
  const [form, setForm] = useState({ name: '', phone: '' })
  const [errors, setErrors] = useState({})
  const [editing, setEditing] = useState(false)
  const [notice, setNotice] = useState(null)

  useEffect(() => {
    getUser(getSession().id)
      .then(setUser)
      .catch(() => setNotice({ type: 'error', text: 'Could not load your account. Refresh the page.' }))
  }, [])

  if (!user) return notice ? <Message {...notice} /> : <Loading />

  const open = () => {
    setForm({ name: user.name || '', phone: user.phone || '' })
    setErrors({})
    setNotice(null)
    setEditing(true)
  }

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const save = async (e) => {
    e.preventDefault()
    const name = form.name.trim()
    const phone = form.phone.trim()
    const found = {}
    if (!name) found.name = 'Enter your name.'
    if (phone && !/^\+?[0-9 ]{9,15}$/.test(phone)) found.phone = 'Enter a valid phone number.'
    setErrors(found)
    if (Object.keys(found).length) return

    try {
      await updateUser(user.id, { name, phone })
      setUser({ ...user, name, phone })
      setEditing(false)
      setNotice({ type: 'success', text: 'Changes saved.' })
    } catch {
      setNotice({ type: 'error', text: 'Could not save. Try again.' })
    }
  }

  return (
    <div className="client-settings">
      <PageHeader title="Account Settings" subtitle="Manage your client profile and preferences" />
            {notice && (
        <div className="settings-notice">
          <Message {...notice} />
        </div>
      )}

      <Card>
        <div className="settings-head">
          <Avatar name={user.name} />
          <div className="settings-who">
            <strong>{user.name}</strong>
            <span>Client account</span>
          </div>
          {!editing && (
            <div className="settings-edit-top">
              <Button text="Edit profile" variant="secondary" onClick={open} />
            </div>
          )}
        </div>

        {editing ? (
          <form className="settings-form" onSubmit={save} noValidate>
            <FormField label="Name" name="name" value={form.name} onChange={change} error={errors.name} />
            <FormField label="Phone" name="phone" type="tel" value={form.phone} onChange={change} error={errors.phone} />
            <div className="settings-actions">
              <Button text="Save changes" type="submit" />
              <Button text="Cancel" variant="secondary" onClick={() => setEditing(false)} />
            </div>
          </form>
        ) : (
          <div className="settings-rows">
            <SettingsRow label="Personal information" onClick={open} />
            {LATER.map((label) => (
              <SettingsRow
                key={label}
                label={label}
                onClick={() => setNotice({ type: 'error', text: `${label} is not available yet.` })}
              />
            ))}
            <div className="settings-edit-bottom">
              <Button text="Edit profile" onClick={open} />
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}
