import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
export default function NotFound(){return <div className="confirmation-page"><div className="confirmation-card"><span className="eyebrow">404 · WRONG TURN?</span><h1>This page took<br/><em>the scenic route.</em></h1><p>We can't find the page you're looking for, but there's plenty more to explore.</p><Link to="/" className="btn btn-primary">Back to home <ArrowUpRight size={17}/></Link></div></div>}
