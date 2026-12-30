import { useEffect, useState } from 'react'
import { getSession, getUser, updateUser } from '../../services/authService'
import PageHeader from '../../components/PageHeader'
import Avatar from '../../components/Avatar'
import Button from '../../components/Button'
import FormField from '../../components/FormField'
import Message from '../../components/Message'
import SettingsRow from '../../components/SettingsRow'
import Loading from '../../components/Loading'
import EmptyState from '../../components/EmptyState'
import './ClientSettings.css'

const ROWS = ['Personal information', 'Saved freelancers', 'Notifications', 'Reviews & ratings', 'Preferences']
const ROW_MESSAGES = {
  'Saved freelancers': 'Saved freelancers isn\'t available in this demo yet. Use Find Freelancers to browse creative talent.',
  Notifications: 'Notification preferences aren\'t available for client accounts yet. Updates about your requests appear in My Requests.',
  'Reviews & ratings': 'Reviews and ratings aren\'t available in this demo yet.',
  Preferences: 'More preferences aren\'t available in this demo yet.',
}

function cleanName(value) {
  return value.trim().replace(/\s+/g, ' ')
}

function validateProfile(values) {
  const errors = {}
  const name = cleanName(values.name)
  const phone = values.phone.trim()

  if (!name) errors.name = 'Enter your full name.'
  else if (name.length < 2) errors.name = 'Your name must be at least 2 characters.'
  else if (name.length > 80) errors.name = 'Your name must be 80 characters or fewer.'

  if (phone) {
    const digits = phone.replace(/\D/g, '')
    const allowed = /^\+?[0-9()\-\s]+$/.test(phone)
    if (!allowed || digits.length < 9 || digits.length > 15) {
      errors.phone = 'Enter a valid phone number, for example +251 911 234 567.'
    }
  }

  return { errors, values: { name, phone } }
}

export default function ClientSettings() {
  const userId = getSession()?.id ?? null
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(Boolean(userId))
  const [loadError, setLoadError] = useState(userId ? '' : 'You need to sign in to view your profile.')
  const [attempt, setAttempt] = useState(0)

  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '' })
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [notice, setNotice] = useState(null)

  useEffect(() => {
    let active = true
    if (!userId) return

    getUser(userId)
      .then((account) => {
        if (!active) return
        if (!account) {
          setLoading(false)
          setLoadError('We could not find your account. Please sign in again.')
          return
        }
        setUser(account)
        setForm({ name: account.name ?? '', phone: account.phone ?? '' })
        setLoadError('')
        setLoading(false)
      })
      .catch(() => {
        if (!active) return
        setLoading(false)
        setLoadError('We could not load your profile. Please try again.')
      })

    return () => { active = false }
  }, [userId, attempt])

  function retry() {
    setLoading(true)
    setLoadError('')
    setAttempt((n) => n + 1)
  }

  function startEditing() {
    if (!user) return
    setForm({ name: user.name ?? '', phone: user.phone ?? '' })
    setErrors({})
    setNotice(null)
    setEditing(true)
  }

  function cancelEditing() {
    if (!user || saving) return
    setForm({ name: user.name ?? '', phone: user.phone ?? '' })
    setErrors({})
    setNotice(null)
    setEditing(false)
  }

  function change(field) {
    return (event) => {
      const { value } = event.target
      setForm((prev) => ({ ...prev, [field]: value }))
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }))
      if (notice?.kind === 'error') setNotice(null)
    }
  }

  async function save(event) {
    event.preventDefault()
    if (saving || !user) return

    const result = validateProfile(form)
    setErrors(result.errors)
    if (Object.keys(result.errors).length) return

    setSaving(true)
    setNotice(null)
    try {
      await updateUser(user.id, result.values)
      setUser((prev) => ({ ...prev, ...result.values }))
      setForm(result.values)
      setEditing(false)
      setNotice({ kind: 'success', text: 'Profile updated. Your name and phone number are saved.' })
    } catch {
      setNotice({ kind: 'error', text: 'We could not save your changes. Please try again.' })
    } finally {
      setSaving(false)
    }
  }

  function manage(label) {
    if (label === 'Personal information') {
      startEditing()
      return
    }
    setNotice({ kind: 'info', text: ROW_MESSAGES[label] })
  }

  const header = <PageHeader title="Client Profile Account Settings" subtitle="Manage your client profile and preferences" />

  if (loading || (user && user.id !== userId)) {
    return (
      <div className="settings-page">
        {header}
        <Loading />
      </div>
    )
  }

  if (loadError) {
    return (
      <div className="settings-page">
        {header}
        <div className="settings-load-error">
          <Message type="error" text={loadError} />
          {userId && <Button text="Try again" variant="secondary" onClick={retry} />}
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="settings-page">
        {header}
        <EmptyState text="We could not load your profile." />
      </div>
    )
  }

  return (
    <div className="settings-page">
      {header}

      <section className="settings-card" aria-label="Profile settings">
        <div className="settings-head">
          <div className="settings-person">
            <Avatar name={user.name || 'Client'} image={user.avatar} />
            <div className="settings-person-text">
              <h2>{user.name || 'Client'}</h2>
              <p>Client account</p>
            </div>
          </div>
          {!editing && (
            <div className="settings-edit">
              <Button text="Edit profile" variant="secondary" onClick={startEditing} />
            </div>
          )}
        </div>

        {notice && (
          <div className="settings-notice-wrap">
            {notice.kind === 'info'
              ? <p className="settings-info" role="status">{notice.text}</p>
              : <Message type={notice.kind} text={notice.text} />}
          </div>
        )}

        {editing ? (
          <form className="settings-form" onSubmit={save} onKeyDown={(event) => { if (event.key === 'Escape') cancelEditing() }} noValidate aria-labelledby="settings-form-title">
            <div className="settings-form-head">
              <h3 id="settings-form-title">Personal information</h3>
              <p>Update the name and phone number linked to your GigBridge account.</p>
            </div>

            <div className="settings-fields">
              <div>
                <FormField
                  label="Email address"
                  name="email"
                  type="email"
                  value={user.email ?? ''}
                  readOnly
                />
                <p className="settings-hint">Your email is used to sign in and can&apos;t be changed here.</p>
              </div>

              <div className="settings-two-col">
                <FormField
                  label="Full name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={change('name')}
                  error={errors.name}
                  autoComplete="name"
                  placeholder="Your full name"
                  maxLength={80}
                  required
                />
                <FormField
                  label="Phone number"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={change('phone')}
                  error={errors.phone}
                  autoComplete="tel"
                  placeholder="+251 911 234 567"
                  maxLength={20}
                />
              </div>
            </div>

            <div className="settings-form-actions">
              <Button type="submit" text={saving ? 'Saving…' : 'Save changes'} disabled={saving} />
              <Button text="Cancel" variant="secondary" onClick={cancelEditing} disabled={saving} />
            </div>
          </form>
        ) : (
          <>
            <div className="settings-list">
              {ROWS.map((label) => (
                <div className="settings-row" data-row={label} key={label}>
                  <SettingsRow label={label} onClick={() => manage(label)} />
                </div>
              ))}
            </div>
            <div className="settings-edit-mobile">
              <Button text="Edit profile" onClick={startEditing} />
            </div>
          </>
        )}
      </section>
    </div>
  )
}
