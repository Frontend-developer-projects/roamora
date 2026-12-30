import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Compass, ShieldCheck, HeartHandshake, Map, Sparkles, Search, CalendarDays, Users, Quote, Globe2, Mountain, Palmtree, Heart, MoveUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { trips, destinations, blogs } from '../data/trips'
import { brand } from '../config/brand'
import TripCard from '../components/TripCard'
import SectionHeading from '../components/SectionHeading'

const reveal = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

function Reveal({ children, className = '' }) {
  return <motion.section className={className} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }}>{children}</motion.section>
}

const travelStyles = [
  { name: 'Culture & colour', desc: 'Stories, flavours and local life', icon: Sparkles, to: '/categories/culture', tone: 'peach' },
  { name: 'Family time', desc: 'More moments together', icon: HeartHandshake, to: '/categories/family', tone: 'mint' },
  { name: 'Adventure calls', desc: 'A little further, a little higher', icon: Mountain, to: '/categories/adventure', tone: 'blue' },
  { name: 'Couples escapes', desc: 'Time away, just for two', icon: Heart, to: '/categories/couples', tone: 'sand' },
]

export default function Home() {
  return <>
    <section className="hero hero-redesigned">
      <div className="hero-bg" />
      <div className="hero-shade" />
      <div className="hero-grain" />
      <div className="container hero-content">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .85, ease: [.22, 1, .36, 1] }}>
          <span className="hero-kicker"><span className="kicker-line" /> THE ART OF GOING SOMEWHERE</span>
          <h1>Go beyond<br />the <em>ordinary.</em></h1>
          <p>Thoughtfully planned escapes, meaningful local moments and the freedom to travel your way.</p>
          <div className="hero-actions">
            <Link to="/trips" className="btn btn-orange">Explore journeys <ArrowUpRight size={18} /></Link>
            <Link to="/custom-trip" className="hero-text-link">Create your own escape <ArrowRight size={17} /></Link>
          </div>
          <div className="hero-proof"><div className="proof-avatars"><span>R</span><span>✦</span><span>+</span></div><span><b>Made around you</b><small>Personal planning, from first idea to take-off</small></span></div>
        </motion.div>
        <motion.div className="hero-side-note" initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .45, duration: .8 }}>
          <span className="hero-side-number">01 / 04</span><span className="hero-side-rule" /><span className="hero-side-caption">Find your<br />somewhere.</span>
        </motion.div>
      </div>
      <div className="container search-container">
        <form className="destination-search search-redesigned" onSubmit={e => { e.preventDefault(); window.location.href = '/trips?search=' + encodeURIComponent(new FormData(e.currentTarget).get('destination') || '') }}>
          <label className="search-field"><span><Map size={17} /> WHERE TO?</span><input name="destination" placeholder="Search a destination" /></label>
          <label className="search-field search-date"><span><CalendarDays size={17} /> WHEN?</span><input type="month" name="month" aria-label="Travel month" /></label>
          <label className="search-field search-guests"><span><Users size={17} /> WHO'S GOING?</span><select name="travellers"><option>2 travellers</option><option>1 traveller</option><option>3–4 travellers</option><option>5+ travellers</option></select></label>
          <button className="btn btn-primary search-submit"><Search size={18} /> Find my trip</button>
        </form>
      </div>
    </section>

    <div className="trust-strip trust-redesigned"><div className="container trust-items"><span><ShieldCheck /> Thoughtfully curated stays</span><span><HeartHandshake /> Real people, personal support</span><span><Compass /> Journeys made around you</span><span><Globe2 /> Local insight, worldwide</span></div></div>

    <Reveal className="section section-destinations section-editorial"><div className="container">
      <SectionHeading eyebrow="A WORLD OF POSSIBILITIES" title={<>The world is wide.<br /><em>Your next chapter is waiting.</em></>} description="From familiar favourites to faraway wonders, find a place that feels like you." action={<Link className="text-link" to="/destinations">Explore all destinations <ArrowUpRight size={17} /></Link>} />
      <div className="destination-grid destination-grid-new">{destinations.slice(0, 4).map((d, i) => <Link to={`/destinations/${d.name.toLowerCase()}`} className={`destination-card destination-${i + 1}`} key={d.name}><img src={d.image} alt={d.name} loading="lazy"/><span className="destination-overlay"/><span className="destination-index">0{i + 1}</span><span className="destination-copy"><small>{d.country} <i /> {d.count} journeys</small><b>{d.name}</b></span><span className="destination-go"><ArrowUpRight /></span></Link>)}</div>
    </div></Reveal>

    <Reveal className="section section-soft style-section"><div className="container">
      <SectionHeading eyebrow="FIND YOUR KIND OF GETAWAY" title="What does your next escape feel like?" description="Start with the feeling. We'll help you find the place, pace and little details that make it yours." />
      <div className="style-grid style-grid-new">{travelStyles.map(({ name, desc, icon: Icon, to, tone }, i) => <Link className={`style-card ${tone}`} to={to} key={name}><span className="style-index">0{i + 1}</span><span className="style-icon"><Icon /></span><span className="style-text"><b>{name}</b><small>{desc}</small></span><MoveUpRight className="style-arrow" /></Link>)}</div>
    </div></Reveal>

    <Reveal className="section trips-section"><div className="container">
      <SectionHeading eyebrow="A FEW GOOD PLACES TO START" title="Journeys worth looking forward to." description="Handpicked escapes with thoughtful details, local moments and room to make them your own." action={<Link className="text-link" to="/trips">View all journeys <ArrowUpRight size={17} /></Link>} />
      <div className="trip-grid trip-grid-new">{trips.slice(0, 3).map((trip, i) => <TripCard key={trip.id} trip={trip} index={i} />)}</div>
    </div></Reveal>

    <Reveal className="section split-feature split-feature-new"><div className="container split-wrap">
      <div className="split-image"><img src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1500&q=90" alt="Colourful Italian coastal village" loading="lazy"/><div className="image-stamp"><span>TRAVEL IS</span><b>MORE THAN<br />THE MILES</b></div><div className="image-caption"><Palmtree size={17} /> The Italian coast, at your own pace</div></div>
      <div className="split-copy"><span className="eyebrow">A BETTER WAY TO GET AWAY</span><h2>Good journeys<br />start with <em>good listening.</em></h2><p>Tell us what you love, how you like to travel and what matters most. We'll bring the pieces together with thoughtful planning and a real person in your corner.</p><ul className="check-list"><li><span>01</span> Plans shaped around your pace</li><li><span>02</span> Handpicked places and local insight</li><li><span>03</span> Helpful humans from first idea to return</li></ul><Link to="/custom-trip" className="btn btn-primary">Let's plan your trip <ArrowUpRight size={17} /></Link></div>
    </div></Reveal>

    <Reveal className="section offer-section"><div className="container">
      <SectionHeading eyebrow="GOOD THINGS, FOR A LITTLE LESS" title="A little more reason to go." description="Seasonal inspiration, special finds and journeys worth making time for." />
      <div className="offer-grid offer-grid-new"><div className="offer-card offer-main"><img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=90" alt="Sunrise over a mountain lake" loading="lazy"/><div className="offer-content"><span className="offer-label">THE SEASONAL EDIT · 01</span><h3>Make room for<br />the <em>mountains.</em></h3><p>Fresh air, open roads and a slower kind of escape.</p><Link to="/trips" className="btn btn-light">Find your mountain moment <ArrowUpRight size={16} /></Link></div></div><div className="offer-side"><span className="offer-side-icon"><Compass /></span><span className="eyebrow">A NOTE FROM OUR PLANNERS</span><h3>Little details.<br /><em>Lovely journeys.</em></h3><p>Flexible dates, private departures and thoughtful experiences — shaped around what matters to you.</p><Link to="/custom-trip" className="text-link">Talk to a trip planner <ArrowUpRight size={17} /></Link><div className="offer-doodle"><Compass size={116} strokeWidth={.55} /></div></div></div>
    </div></Reveal>

    <Reveal className="section section-soft process-section"><div className="container">
      <SectionHeading eyebrow="THE ROAMORA WAY" title="Simple to start. Lovely all the way." description="A little inspiration, a thoughtful plan and a journey that feels entirely yours." align="center" />
      <div className="steps-grid steps-grid-new">{[['01', 'Tell us what moves you', 'Share your destination ideas, dates and the kind of experience you have in mind.'], ['02', 'We shape the details', 'Our team puts together a thoughtful plan, with options that fit your style.'], ['03', 'Make memories', 'Once the details feel right, get ready for the good part: going.']].map(([n, t, d]) => <div className="step-card" key={n}><span>{n}</span><div className="step-connector"/><h3>{t}</h3><p>{d}</p></div>)}</div>
    </div></Reveal>

    <Reveal className="section testimonial-section testimonial-new"><div className="container testimonial-wrap"><div><span className="eyebrow">KIND WORDS, REAL MEMORIES</span><h2>It's the little things<br />that make a <em>big trip.</em></h2><p className="testimonial-disclaimer">Illustrative demo testimonial — replace with verified customer feedback before launch.</p></div><motion.div className="quote-card" whileHover={{ y: -6 }} transition={{ duration: .25 }}><Quote size={30}/><div className="stars">★★★★★</div><blockquote>“Every detail felt considered, but the trip still had space for surprises. It was exactly the kind of holiday we needed.”</blockquote><div className="quote-person"><div className="avatar">AS</div><span><b>Aanya S.</b><small>Sample traveller · Demo content</small></span></div></motion.div></div></Reveal>

    <Reveal className="section journal-section"><div className="container"><SectionHeading eyebrow="THE ROAMORA JOURNAL" title="A little inspiration for the road." description="Ideas, guides and notes for wherever your curiosity takes you." action={<Link className="text-link" to="/blog">Explore the journal <ArrowUpRight size={17}/></Link>}/><div className="blog-grid blog-grid-new">{blogs.slice(0, 3).map((b, i) => <motion.div key={b.slug} whileHover={{ y: -7 }} transition={{ duration: .25 }}><Link to={`/blog/${b.slug}`} className="blog-card"><img src={b.image} alt={b.title} loading="lazy"/><div><span className="eyebrow">{b.category} · {b.read}</span><h3>{b.title}</h3><p>{b.excerpt}</p><span className="text-link">Read the story <ArrowUpRight size={16}/></span></div></Link></motion.div>)}</div></div></Reveal>

    <section className="final-cta final-cta-new"><div className="final-cta-backdrop"/><div className="container final-cta-inner"><div><span className="eyebrow">YOUR NEXT CHAPTER IS OUT THERE</span><h2>Let's make a little<br/><em>room for wonder.</em></h2><p>Tell us where you're dreaming of going. We'll help you figure out the rest.</p></div><Link to="/custom-trip" className="btn btn-orange">Plan your journey <ArrowUpRight/></Link></div></section>
  </>
}
