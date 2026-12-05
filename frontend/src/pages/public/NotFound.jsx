import { Link } from 'react-router-dom'
import { Briefcase, Compass, GraduationCap, Mail } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="motion-float grid size-20 place-items-center rounded-3xl bg-brand-50 text-brand-700"><Compass className="size-10" /></span>
      <p className="mt-6 text-7xl font-extrabold tracking-tight text-brand-700">404</p>
      <h1 className="mt-3 text-2xl font-bold">Page not found</h1>
      <p className="mt-2 max-w-md text-slate-500">The page you are looking for doesn’t exist or has been moved. These might help:</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-primary">Back to home</Link>
        <Link to="/jobs" className="btn-outline"><Briefcase className="size-4" />Jobs abroad</Link>
        <Link to="/study-abroad" className="btn-outline"><GraduationCap className="size-4" />Study abroad</Link>
        <Link to="/contact" className="btn-outline"><Mail className="size-4" />Contact us</Link>
      </div>
    </div>
  )
}
