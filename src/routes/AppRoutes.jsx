import { Routes, Route } from 'react-router-dom'
import RequireRole from './RequireRole'
import AppLayout from '../layouts/AppLayout'
import Landing from '../pages/public/Landing'
import Login from '../pages/public/Login'
import ClientHome from '../pages/client/ClientHome'
import Browse from '../pages/client/Browse'
import FreelancerProfile from '../pages/client/FreelancerProfile'
import BookingRequest from '../pages/client/BookingRequest'
import MyRequests from '../pages/client/MyRequests'
import ClientRequestDetails from '../pages/client/ClientRequestDetails'
import ClientSettings from '../pages/client/ClientSettings'
import MyProjects from '../pages/freelancer/MyProjects'
import FreelancerRequestDetails from '../pages/freelancer/FreelancerRequestDetails'
import MyProfile from '../pages/freelancer/MyProfile'
import Notifications from '../pages/freelancer/Notifications'
import FreelancerSettings from '../pages/freelancer/FreelancerSettings'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="login" element={<Login />} />
      <Route path="client" element={<RequireRole role="client"><AppLayout role="client" /></RequireRole>}>
        <Route path="home" element={<ClientHome />} />
        <Route path="browse" element={<Browse />} />
        <Route path="freelancer/:id" element={<FreelancerProfile />} />
        <Route path="booking/:id" element={<BookingRequest />} />
        <Route path="requests" element={<MyRequests />} />
        <Route path="requests/:id" element={<ClientRequestDetails />} />
        <Route path="settings" element={<ClientSettings />} />
      </Route>
      <Route path="freelancer" element={<RequireRole role="freelancer"><AppLayout role="freelancer" /></RequireRole>}>
        <Route path="projects" element={<MyProjects />} />
        <Route path="projects/:id" element={<FreelancerRequestDetails />} />
        <Route path="profile" element={<MyProfile />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="settings" element={<FreelancerSettings />} />
      </Route>
      <Route path="*" element={<h1>Page not found</h1>} />
    </Routes>
  )
}
