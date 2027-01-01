import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getRequestById } from '../../services/requestService'
import { getFreelancerById } from '../../services/freelancerService'
import { getSession } from '../../services/authService'
import PageHeader from '../../components/PageHeader'
import RequestDetails from '../../components/RequestDetails'
import Card from '../../components/Card'
import Avatar from '../../components/Avatar'
import StatusBadge from '../../components/StatusBadge'
import EmptyState from '../../components/EmptyState'
import Loading from '../../components/Loading'
import './ClientRequestDetails.css'

const HISTORY = {
  Pending: 'Waiting for the freelancer to reply',
  Accepted: 'Accepted by freelancer',
  Declined: 'Declined by freelancer',
  Completed: 'Project completed',
}

export default function ClientRequestDetails() {
  const { id } = useParams()
  const [request, setRequest] = useState()
  const [freelancer, setFreelancer] = useState(null)

    useEffect(() => {
    getRequestById(id)
      .then((r) => {
        setRequest(r ?? null)
        if (r) {
          getFreelancerById(r.freelancerId)
            .then((f) => setFreelancer(f ?? null))
            .catch(() => setFreelancer(null))
        }
      })
      .catch(() => setRequest(null))
  }, [id])

  if (request === undefined) return <Loading />
  if (!request || request.clientId !== getSession().id)
    return <EmptyState text="Request not found." />

  return (
    <div className="request-page">
      <Link className="request-back" to="/client/requests">Back to My Requests</Link>
      <PageHeader title="Request Details" subtitle="Review the request, project information and progress" />

      <div className="request-layout">
        <div className="request-main">
          <Card>
            <h2>Freelancer</h2>
            <div className="request-person">
              <Avatar name={request.freelancerName} image={freelancer?.avatar} />
              <div>
                <strong>{request.freelancerName}</strong>
                {freelancer && <p>{freelancer.title}, {freelancer.location}</p>}
              </div>
            </div>
            {freelancer && (
              <Link to={`/client/freelancer/${freelancer.id}`}>View profile</Link>
            )}
          </Card>
          <RequestDetails request={request} />
        </div>

        <aside className="request-side">
          <Card>
            <h2>Status history</h2>
            <p>Request submitted</p>
            <p>{HISTORY[request.status]}</p>
            <StatusBadge status={request.status} />
          </Card>
        </aside>
      </div>
    </div>
  )
}
