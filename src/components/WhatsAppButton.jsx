import { MessageCircle } from 'lucide-react'
import { brand } from '../config/brand'
export default function WhatsAppButton(){return <a className="whatsapp-float" href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent('Hello Roamora, I would like help planning a trip.')}`} target="_blank" rel="noreferrer" aria-label="Chat with Roamora on WhatsApp"><MessageCircle size={21}/><span>Chat with us</span></a>}
