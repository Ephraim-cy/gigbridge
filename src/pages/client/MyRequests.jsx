import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getSession } from '../../services/authService'
import { getRequests } from '../../services/requestService'
import PageHeader from '../../components/PageHeader'
import StatTile from '../../components/StatTile'
import FilterTabs from '../../components/FilterTabs'
import RequestCard from '../../components/RequestCard'
import EmptyState from '../../components/EmptyState'
import Loading from '../../components/Loading'
import Message from '../../components/Message'
import Button from '../../components/Button'
import './MyRequests.css'

const TABS = ['All', 'Pending', 'Accepted', 'Declined', 'Completed']

// An accepted project is either still in progress (Accepted) or Completed.
const SUMMARY = [
  { label: 'Total requests', count: (list) => list.length },
  { label: 'Pending', count: (list) => list.filter((r) => r.status === 'Pending').length },
  { label: 'Accepted', count: (list) => list.filter((r) => r.status === 'Accepted' || r.status === 'Completed').length },
  { label: 'In progress', count: (list) => list.filter((r) => r.status === 'Accepted').length },
  { label: 'Completed', count: (list) => list.filter((r) => r.status === 'Completed').length },
]

export default function MyRequests() {
  const clientId = getSession()?.id ?? null
  const [requests, setRequests] = useState(null)
  const [tab, setTab] = useState('All')
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    if (!clientId) return
    getRequests()
      .then((all) => {
        if (!active) return
        setRequests(all.filter((r) => r.clientId === clientId))
        setError('')
      })
      .catch(() => {
        if (!active) return
        setRequests(null)
        setError('We could not load your requests. Please try again.')
      })
    return () => { active = false }
  }, [clientId, attempt])

  function retry() {
    setError('')
    setRequests(null)
    setAttempt((n) => n + 1)
  }

  const shown = requests ? requests.filter((r) => tab === 'All' || r.status === tab) : []

  return (
    <div className="requests-page">
      <PageHeader title="My Requests" subtitle="Track every booking request and project in one place" />

      {!clientId && (
        <div className="requests-error">
          <Message type="error" text="You need to sign in to see your requests." />
        </div>
      )}

      {clientId && error && (
        <div className="requests-error">
          <Message type="error" text={error} />
          <Button text="Try again" variant="secondary" onClick={retry} />
        </div>
      )}

      {clientId && !error && !requests && <Loading />}

      {clientId && !error && requests && (
        <>
          <div className="req-stats">
            {SUMMARY.map(({ label, count }) => (
              <div className="req-stat" key={label}>
                <StatTile label={label} value={count(requests)} />
              </div>
            ))}
          </div>

          <section className="req-panel" aria-labelledby="requests-panel-title">
            <div className="req-panel-head">
              <h2 id="requests-panel-title">Requests &amp; projects</h2>
              <p>All incoming requests and active work in one place</p>
            </div>

            <div className="req-tabs">
              <FilterTabs options={TABS} value={tab} onChange={setTab} />
            </div>

            {requests.length === 0 ? (
              <div className="req-empty">
                <EmptyState text="You haven't sent any booking requests yet." />
                <Link className="ui-btn" to="/client/browse">Find freelancers</Link>
              </div>
            ) : shown.length === 0 ? (
              <div className="req-empty">
                <EmptyState text={`No ${tab.toLowerCase()} requests right now.`} />
                <Button text="View all requests" variant="secondary" onClick={() => setTab('All')} />
              </div>
            ) : (
              <div className="req-list">
                {shown.map((r) => (
                  <RequestCard key={r.id} request={r} link={`/client/requests/${r.id}`} />
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  )
}
