import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Rooms from './pages/Rooms'
import Restaurant from './pages/Restaurant'
import Events from './pages/Events'
import Gallery from './pages/Gallery'
import About from './pages/About'
import Reviews from './pages/Reviews'
import Contact from './pages/Contact'

const pages = {
  '/': {
    title: 'Golden Tree Restaurant & Hotel | Eat • Stay • Celebrate',
    desc: 'Fine dining, hotel rooms and party venue in Pehowa, Haryana. Open 24 hours. Book on WhatsApp +91 70150 00013.',
  },
  '/rooms': {
    title: 'Rooms & Stay | Golden Tree Hotel Pehowa',
    desc: 'Deluxe, Family and Executive rooms near Thana Toll Tax, Pehowa. 24-hour service. Book on WhatsApp.',
  },
  '/restaurant': {
    title: 'Restaurant & Menu | Golden Tree Pehowa',
    desc: 'Fine dining multi-cuisine menu - starters, main course, breads, rice, desserts and beverages.',
  },
  '/events': {
    title: 'Events & Parties | Golden Tree Pehowa',
    desc: 'Birthday parties, family functions, kitty parties and corporate events. Enquire now.',
  },
  '/gallery': {
    title: 'Gallery | Golden Tree Restaurant & Hotel',
    desc: 'Photos of our rooms, food, events and restaurant ambiance in Pehowa, Haryana.',
  },
  '/about': {
    title: 'About Us | Golden Tree Restaurant & Hotel',
    desc: 'Running successfully for 3 years. Fine dining, family-friendly, premium taste near Thana Toll Tax, Pehowa.',
  },
  '/reviews': {
    title: 'Reviews | Golden Tree Restaurant & Hotel',
    desc: '4.3 ★ rating from 42 reviews. Read what our guests say about Golden Tree Pehowa.',
  },
  '/contact': {
    title: 'Contact | Golden Tree Restaurant & Hotel',
    desc: 'Contact us for booking and enquiries. Open 24 hours. WhatsApp +91 70150 00013.',
  },
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/rooms" element={<Rooms />} />
      <Route path="/restaurant" element={<Restaurant />} />
      <Route path="/events" element={<Events />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/about" element={<About />} />
      <Route path="/reviews" element={<Reviews />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  )
}

export { pages }
