import { Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import { brand } from '../config/brand'
export default function Logo({light=false}) { return <Link to="/" className={`brand ${light?'brand-light':''}`} aria-label={`${brand.name} home`}><span className="brand-mark"><Compass size={23} strokeWidth={2.2}/></span><span className="brand-word">roamora<span>.</span></span></Link> }
