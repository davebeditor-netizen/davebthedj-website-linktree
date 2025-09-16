import React from 'react'
import { motion } from 'framer-motion'
import { Music2, Mic2, PartyPopper, Calendar, Phone, Mail, MapPin, Instagram, Star, Play, Volume2, CheckCircle2, Download, MessageSquare, DollarSign } from 'lucide-react'
import XIcon from './icons/XIcon.jsx'

const GOOGLE_CAL_URL = 'https://calendar.google.com/calendar/embed?src=fa3cbc55de9d5a87e95d168708033d4c44a6bdd99e0d6158816adf34e68288b3%40group.calendar.google.com&ctz=America%2FLos_Angeles';

export default function App() {
  const [buzzOn, setBuzzOn] = React.useState(false)
  const audioRef = React.useRef(null)
  const playBuzz = React.useCallback(() => {
    const a = audioRef.current; if (!a) return;
    if (buzzOn) { a.currentTime = 0; a.play().catch(()=>{}); }
  }, [buzzOn])

  React.useEffect(() => {
    if (buzzOn) { const id = setTimeout(() => playBuzz(), 200); return () => clearTimeout(id) }
  }, [buzzOn, playBuzz])

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'packages', label: 'Packages' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' },
  ]

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <audio ref={audioRef} src="/buzz.wav" preload="auto" />
      <header className="sticky top-0 z-50 border-b bg-neutral-950/70 backdrop-blur neon-ring">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3"><button onClick={()=>scrollTo('home')} className="flex items-center gap-3">
              <img src="/logo-neon.png" alt="DJ DAVE B neon logo" className="h-10 w-auto neon-glow-sm rounded" />
              <span className="font-semibold tracking-wide neon-text">DJ DAVE B</span>
            </button>
            <a href="sms:+12063218047?&body=Hey%20DJ%20Dave%20B%2C%20can%20you%20play%20" className="inline-flex items-center px-3 py-1.5 rounded-lg border border-cyan-400/40 hover:border-cyan-300/70 text-sm hover:text-cyan-300 transition">🎵 Request Song</a>
            <a href="https://linktr.ee/davebthedj" target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-3 py-1.5 rounded-lg border border-emerald-400/40 hover:border-emerald-300/70 text-sm hover:text-emerald-300 transition">💸 Tips</a>

            
            

            
            

            </div>
            <nav className="gap-6 hidden items-center md:flex ml-auto ">
              {navItems.map(n => (
                <button
                  key={n.id}
                  onClick={() => scrollTo(n.id)}
                  className="text-sm text-white/80 hover:text-white hover:underline underline-offset-8"
                >{n.label}</button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <section id="home" className="relative border-b">
        <div className="absolute inset-0 -z-10">
          <video className="absolute inset-0 w-full h-full object-cover opacity-40" autoPlay muted loop playsInline src="/hero.mp4" poster="/party-watermark.png" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/85" />
          <img src="/party-watermark.png" alt="Party watermark" className="absolute inset-0 m-auto w-[50%] max-w-xl opacity-10 pointer-events-none select-none" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">
          <div className="grid md:grid-cols-12 gap-10 items-end">
            <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="md:col-span-8">            <img src="/logo-neon.png" alt="DJ DAVE B neon logo" className="w-80 md:hidden mb-4 neon-glow-sm rounded" />


<p className="text-sm uppercase tracking-[0.25em] text-white/70">Seattle • Eastside • PNW</p>

              <h1 onClick={playBuzz} className="mt-3 text-5xl sm:text-6xl font-extrabold leading-[1.05] flex flex-wrap gap-3 cursor-pointer">
                <span className="headline-block">LET’S GET THIS</span>
                <span className="headline-party party-bounce">Party</span>
                <span className="headline-block">STARTED</span>
              </h1>
              <p className="mt-4 text-white/80 max-w-2xl">High-energy DJ sets, pro KJ rotation, and polished MC work for weddings, bars, private events, and corporate parties.</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href="#contact" onClick={(e)=>{e.preventDefault(); scrollTo('contact')}} className="px-5 py-3 rounded font-semibold text-neutral-900 neon-gradient">Check Availability</a>
                
              </div>
            </motion.div>
            <div className="hidden md:block md:col-span-4">
              <img src="/logo-neon.png" alt="DJ DAVE B neon logo large" className="w-full max-w-md ml-auto neon-glow-sm rounded" />
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold heading-script neon-yellow flicker">Services</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              { icon: Music2, title: 'DJ Sets', desc: 'Beat‑matched mixes across Top 40, Hip‑Hop, EDM, throwbacks, and custom crates for your vibe.' },
              { icon: Mic2, title: 'Karaoke Hosting', desc: 'Pro KJ hosting with fast sign‑ups, great rotation management, and hype that boosts confidence.' },
              { icon: PartyPopper, title: 'MC & Events', desc: 'Clear announcements, timeline flow, and professional sound for weddings & corporate functions.' },
            ].map((card, idx) => (
              <div key={idx} className="rounded-xl border bg-neutral-900 p-6 neon-border">
                <card.icon className="h-7 w-7 text-cyan-300" />
                <h3 className="mt-4 text-xl font-semibold">{card.title}</h3>
                <p className="mt-2 text-white/70">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="packages" className="py-20 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <h2 className="text-3xl sm:text-4xl font-bold heading-script neon-pink flicker">Packages</h2>
            <a href="#contact" onClick={(e)=>{e.preventDefault(); scrollTo('contact');}} className="px-4 py-2 rounded border neon-border">Request a Quote</a>
          </div>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[{
              name: 'Karaoke Night',
              price: '$350+',
              blurb: '3‑hour bar/venue karaoke',
              features: ['KJ hosting & rotation', '2 wireless mics', 'On‑screen lyrics & sign‑ups'],
              highlight: false,
            },{
              name: 'Club / Private Party',
              price: '$600+',
              blurb: 'Up to 4 hours of live DJing',
              features: ['Pro PA system', 'Custom crate for your vibe', 'MC announcements'],
              highlight: true,
            },{
              name: 'Wedding / Corporate',
              price: '$1200+',
              blurb: 'Ceremony + Reception MC/DJ',
              features: ['Timeline coordination', 'Wireless lapel & handheld mics', 'Cocktail & dinner sets'],
              highlight: false,
            }].map((tier, i) => (
              <div key={i} className={`rounded-xl border bg-neutral-900 p-6 neon-border ${tier.highlight ? 'neon-ring' : ''}`}>
                <div className="flex items-baseline justify-between">
                  <h3 className="text-xl font-semibold">{tier.name}</h3>
                  <span className="text-2xl font-extrabold bg-clip-text text-transparent neon-gradient">{tier.price}</span>
                </div>
                <p className="mt-2 text-white/70">{tier.blurb}</p>
                <ul className="mt-4 space-y-2 text-sm text-white/80">
                  {tier.features.map((f, idx) => (
                    <li key={idx} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-cyan-300"/>{f}</li>
                  ))}
                </ul>
                <div className="mt-6">
                  <a href="#contact" onClick={(e)=>{e.preventDefault(); scrollTo('contact');}} className="w-full block text-center px-4 py-2 rounded font-semibold text-neutral-900 neon-gradient">Book {tier.name}</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="testimonials" className="py-20 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold heading-script neon-orange flicker">Testimonials</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              { quote: 'Dave kept the floor packed all night. Seamless transitions and read the room perfectly.', name: 'Alicia R.', meta: 'Wedding Client' },
              { quote: 'Best karaoke rotation I\'ve seen—fast, fair, and super fun.', name: 'Jamal K.', meta: 'Bar Manager' },
              { quote: 'Professional MC work and great communication leading up to our event.', name: 'Teresa M.', meta: 'Corporate Event' },
            ].map((t, i) => (
              <div key={i} className="rounded-xl border bg-neutral-900 p-6 neon-border">
                <div className="flex items-center gap-1 text-cyan-300">
                  {Array.from({ length: 5 }).map((_, idx) => (<Star key={idx} className="h-4 w-4 fill-current"/>))}
                </div>
                <p className="mt-4 text-white/90">“{t.quote}”</p>
                <p className="mt-4 text-sm text-white/70">— {t.name}, {t.meta}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="contact" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2">
              <h2 className="text-3xl sm:text-4xl font-bold heading-script neon-red flicker">Contact</h2>
              <p className="mt-2 text-white/70">Tell me about your event and I'll get you a quote fast.</p>
              <div className="mt-6 space-y-3 text-white/80">
                <p className="flex items-center gap-2"><Phone className="h-5 w-5 text-cyan-300"/> <a href="tel:+12063218047" className="hover:text-cyan-300">(206) 321‑8047</a></p>
                <p className="flex items-center gap-2"><MessageSquare className="h-5 w-5 text-cyan-300"/> </p>
                <p className="flex items-center gap-2"><Mail className="h-5 w-5 text-cyan-300"/> <a href="mailto:davebthedj@gmail.com" className="hover:text-cyan-300">davebthedj@gmail.com</a></p>
                <p className="flex items-center gap-2"><MapPin className="h-5 w-5 text-cyan-300"/> Seattle • Eastside • PNW</p>
              </div>
            </div>
            <div className="lg:col-span-3">
              <form className="rounded border bg-neutral-900 p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 neon-border">
                <input id="contactName" name="name" className="w-full rounded bg-neutral-800 border border-white/10 px-4 py-3" placeholder="Name" />
                <input id="contactEmail" name="email" className="w-full rounded bg-neutral-800 border border-white/10 px-4 py-3" placeholder="Email" type="email" />
                <input id="contactPhone" name="phone" className="w-full rounded bg-neutral-800 border border-white/10 px-4 py-3" placeholder="Phone" />
                <input id="contactDate" name="date" className="w-full rounded bg-neutral-800 border border-white/10 px-4 py-3" placeholder="Event Date" type="date" />
                <input id="contactVenue" name="venue" className="w-full rounded bg-neutral-800 border border-white/10 px-4 py-3 sm:col-span-2" placeholder="Venue / City" />
                <textarea id="contactMessage" name="message" className="w-full rounded bg-neutral-800 border border-white/10 px-4 py-3 sm:col-span-2" placeholder="Tell me about your event (type, hours, vibe, must-plays)"></textarea>
                <button type="button" className="sm:col-span-2 px-5 py-3 rounded font-semibold text-neutral-900 neon-gradient" onClick={() => {
      const name = document.getElementById('contactName')?.value || '';
      const email = document.getElementById('contactEmail')?.value || '';
      const phone = document.getElementById('contactPhone')?.value || '';
      const date = document.getElementById('contactDate')?.value || '';
      const venue = document.getElementById('contactVenue')?.value || '';
      const message = document.getElementById('contactMessage')?.value || '';
      const subject = `New DJ Inquiry from ${name || 'Website Visitor'}`;
      const lines = [
        name ? `Name: ${name}` : null,
        email ? `Email: ${email}` : null,
        phone ? `Phone: ${phone}` : null,
        date ? `Event Date: ${date}` : null,
        venue ? `Venue / City: ${venue}` : null,
        '',
        'Message:',
        message || ''
      ].filter(Boolean).join('\n');
      const mailto = `mailto:davebthedj@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines)}`;
      window.location.href = mailto;
    }}>Send Inquiry</button>
                <p className="sm:col-span-2 text-xs text-white/60">Click “Send Inquiry” to open your email app with your message pre‑filled to davebthedj@gmail.com.</p>
              
  <div className="sm:col-span-2 mt-4">
    
  </div>
  <p className="sm:col-span-2 text-xs text-white/60 mt-2 text-center">Secure payment via CashApp</p>
</form>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t py-10">
        <div className="py-6 flex justify-center">
          <div className="equalizer footer-eq"><span></span><span></span><span></span><span></span><span></span></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-white/70">
            <div className="flex items-center gap-4">
              <a href="https://x.com/DaveBTheDJ" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 flex items-center gap-2"><XIcon className="h-5 w-5 text-cyan-300"/> X @DaveBTheDJ</a>
              <a href="https://instagram.com/DaveBTheDJ" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 flex items-center gap-2"><Instagram className="h-5 w-5 text-cyan-300"/> Instagram</a>
              
            </div>
            <p>© {new Date().getFullYear()} DJ DAVE B. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-cyan-300">Privacy</a>
              <a href="#" className="hover:text-cyan-300">Terms</a>
              <a href="#home" onClick={(e)=>{e.preventDefault(); scrollTo('home');}} className="hover:text-cyan-300">Back to top</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
