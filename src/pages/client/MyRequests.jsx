import { useEffect, useState } from 'react'
import { getRequests } from '../../services/requestService'
import { getSession } from '../../services/authService'
import PageHeader from '../../components/PageHeader'
import StatTile from '../../components/StatTile'
import FilterTabs from '../../components/FilterTabs'
import RequestCard from '../../components/RequestCard'
import EmptyState from '../../components/EmptyState'
import Loading from '../../components/Loading'
import Message from '../../components/Message'
import './MyRequests.css'

const STATUSES = ['Pending', 'Accepted', 'Declined', 'Completed']

export default function MyRequests() {
  const [requests, setRequests] = useState(null)
  const [tab, setTab] = useState('All')
  const [error, setError] = useState('')

  useEffect(() => {
    const me = getSession()
    getRequests()
      .then((all) => setRequests(all.filter((r) => r.clientId === me.id)))
      .catch(() => setError('Could not load your requests. Refresh the page.'))
  }, [])

  if (error) return <Message type="error" text={error} />
  if (!requests) return <Loading />

  const count = (status) => requests.filter((r) => r.status === status).length
  const shown = requests.filter((r) => tab === 'All' || r.status === tab)

  return (
    <div className="my-requests">
      <PageHeader title="My Requests" subtitle="Track every booking request and project in one place" />

      <div className="my-requests-stats">
        <StatTile label="Total requests" value={requests.length} />
        <StatTile label="Pending" value={count('Pending')} />
        <StatTile label="Accepted" value={count('Accepted')} />
        <StatTile label="Completed" value={count('Completed')} />
      </div>

      <h2 className="my-requests-heading">Requests &amp; projects</h2>

      <div className="my-requests-tabs">
        <FilterTabs value={tab} onChange={setTab} options={['All', ...STATUSES]} />
      </div>

      {shown.length === 0 && (
        <EmptyState text={tab === 'All' ? 'No requests yet.' : `No ${tab.toLowerCase()} requests.`} />
      )}

      <div className="my-requests-list">
        {shown.map((r) => (
          <RequestCard key={r.id} request={r} link={`/client/requests/${r.id}`} />
        ))}
      </div>
    </div>
  )
}
