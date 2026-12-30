import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getSession, getUser } from '../../services/authService'
import { getFreelancerById } from '../../services/freelancerService'
import { getRequestById } from '../../services/requestService'
import PageHeader from '../../components/PageHeader'
import RequestDetails from '../../components/RequestDetails'
import StatusBadge from '../../components/StatusBadge'
import Avatar from '../../components/Avatar'
import Button from '../../components/Button'
import Loading from '../../components/Loading'
import EmptyState from '../../components/EmptyState'
import Message from '../../components/Message'
import './ClientRequestDetails.css'

const SUBTITLE = 'Review the request, project information and progress'
const CONTACT_STATUSES = ['Accepted', 'Completed']

function DetailHeader() {
  return (
    <>
      <h1 className="rd-mobile-title">
        <Link to="/client/requests"><span aria-hidden="true">‹</span>Request Details</Link>
      </h1>
      <PageHeader title="Request Details" subtitle={SUBTITLE} />
    </>
  )
}

function formatDate(value) {
  if (!value) return 'Not set'
  const date = /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(`${value}T00:00:00`) : new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(date)
}

function buildHistory(request) {
  const submitted = { label: 'Request submitted', tone: 'done' }
  switch (request.status) {
    case 'Accepted':
      return [submitted, { label: 'Accepted by freelancer', tone: 'current' }]
    case 'Completed':
      return [
        submitted,
        { label: 'Accepted by freelancer', tone: 'done' },
        { label: 'Project completed', tone: 'current' },
      ]
    case 'Declined':
      return [submitted, { label: 'Declined by freelancer', tone: 'declined' }]
    default:
      return [submitted, { label: 'Awaiting freelancer response', tone: 'pending' }]
  }
}

export default function ClientRequestDetails() {
  const { id } = useParams()
  const clientId = getSession()?.id ?? null
  const [request, setRequest] = useState(undefined)
  const [freelancer, setFreelancer] = useState(null)
  const [contact, setContact] = useState(null)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    if (!clientId) return

    async function load() {
      try {
        const found = await getRequestById(id)
        if (!active) return
        if (!found || found.clientId !== clientId) {
          setRequest(null)
          return
        }
        const [profile, account] = await Promise.all([
          getFreelancerById(found.freelancerId).catch(() => null),
          getUser(found.freelancerId).catch(() => null),
        ])
        if (!active) return
        setFreelancer(profile ?? null)
        setContact(account ?? null)
        setRequest(found)
      } catch {
        if (active) setError('We could not load this request. Please try again.')
      }
    }

    load()
    return () => { active = false }
  }, [clientId, id, attempt])

  function retry() {
    setError('')
    setAttempt((n) => n + 1)
  }

  if (error) {
    return (
      <div className="request-detail-page">
        <DetailHeader />
        <Message type="error" text={error} />
        <div className="rd-recovery">
          <Button text="Try again" onClick={retry} />
          <Link className="ui-btn secondary" to="/client/requests">Back to My Requests</Link>
        </div>
      </div>
    )
  }

  const loading = Boolean(clientId) && (request === undefined || (request !== null && request.id !== id))

  if (loading) {
    return (
      <div className="request-detail-page">
        <DetailHeader />
        <Loading />
      </div>
    )
  }

  if (!clientId || !request) {
    return (
      <div className="request-detail-page">
        <DetailHeader />
        <EmptyState text="We couldn't find this request in your account." />
        <div className="rd-recovery">
          <Link className="ui-btn secondary" to="/client/requests">Back to My Requests</Link>
        </div>
      </div>
    )
  }

  const freelancerName = freelancer?.name || request.freelancerName || 'Freelancer'
  const roleAndPlace = [...new Set([freelancer?.title || freelancer?.category || request.service, freelancer?.location].filter(Boolean))]
  const roleLine = roleAndPlace.join(' • ')

  const phone = String(contact?.phone || freelancer?.phone || '').trim()
  const email = String(contact?.email || freelancer?.email || '').trim()
  const phoneHref = phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : ''
  const canCall = phoneHref.length > 4
  const canEmail = email.length > 0
  const contactUnlocked = CONTACT_STATUSES.includes(request.status)
  const contactMessage = contactUnlocked
    ? 'This freelancer has not added contact details yet.'
    : request.status === 'Declined'
      ? 'Contact details are unavailable because this request was declined.'
      : 'Contact details become available after the request is accepted.'

  const history = buildHistory(request)

  return (
    <div className="request-detail-page">
      <DetailHeader />

      <div className="rd-grid">
        <section className="rd-main" aria-label="Request information">
          <div className="rd-details">
            <RequestDetails
              request={{
                ...request,
                title: request.title || 'Untitled request',
                details: request.details || 'No project details were provided.',
                deadline: formatDate(request.deadline),
              }}
            />
          </div>

          <div className="rd-freelancer">
            <h3>Freelancer information</h3>
            <div className="rd-person">
              <Avatar name={freelancerName} image={freelancer?.avatar} />
              <div className="rd-person-text">
                <b>{freelancerName}</b>
                <span>{roleLine || 'Creative freelancer'}</span>
              </div>
            </div>
          </div>

          <h3 className="rd-project-label">Project information</h3>

          <div className="rd-progress">
            <h3>Project progress</h3>
            <StatusBadge status={request.status} />
          </div>

          <div className="rd-contact">
            <h3>
              <span className="rd-contact-desktop">Contact details</span>
              <span className="rd-contact-mobile">Contact information</span>
            </h3>
            {contactUnlocked && (canCall || canEmail) ? (
              <>
                <div className="rd-contact-lines">
                  {canCall && <span>Phone: {phone}</span>}
                  {canEmail && <span>Email: {email}</span>}
                </div>
                <div className="rd-actions">
                  {canCall && <a className="ui-btn rd-contact-btn" href={phoneHref}>Call freelancer</a>}
                  {canEmail && <a className="ui-btn secondary rd-contact-btn" href={`mailto:${email}`}>Send email</a>}
                </div>
              </>
            ) : (
              <p className="rd-muted">{contactMessage}</p>
            )}
          </div>
        </section>

        <aside className="rd-side">
          <section className="rd-history" aria-labelledby="request-history-title">
            <h2 id="request-history-title">Status history</h2>
            <ol className="rd-timeline">
              {history.map((step) => (
                <li key={step.label} className={`rd-step ${step.tone}`}>{step.label}</li>
              ))}
            </ol>
          </section>
        </aside>

        <Link className="rd-mobile-back" to="/client/requests">Back to My Requests</Link>
      </div>
    </div>
  )
}
