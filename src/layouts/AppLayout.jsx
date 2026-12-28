import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import Footer from '../components/Footer'
export default function AppLayout({ role }) {
  return (<><Header role={role} /><div className="shell"><Sidebar role={role} /><div className="content"><main><Outlet /></main><Footer /></div></div></>)
}
