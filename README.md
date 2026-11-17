# Golden Tree Restaurant & Hotel

A premium, multipage, animated website for **Golden Tree Restaurant & Hotel** (Pehowa, Haryana, India).

- **Frontend:** React (Vite), React Router, Framer Motion, Tailwind CSS
- **Backend:** Node.js, Express, Nodemailer

## Project Structure

```
my-new-website/
├── client/          # React (Vite) frontend
├── server/          # Express backend
└── README.md
```

## Prerequisites

- Node.js (v18+ recommended)
- npm

## Setup & Run

### 1. Install dependencies

From the project root:

```bash
# Install client dependencies
cd client && npm install

# Install server dependencies
cd ../server && npm install
```

### 2. Configure environment (server)

Copy the example env file and fill in your email/SMTP settings:

```bash
cd server
cp .env.example .env
```

Edit `server/.env` with your SMTP host, credentials and the contact email address where enquiries should be delivered.

> **Note:** Never hardcode secrets. The `.env` file is excluded from version control.

### 3. Run the project (development)

Run both client and server in separate terminals:

**Terminal 1 — Server:**
```bash
cd server
npm run dev      # nodemon, http://localhost:5000
# or
npm start        # node index.js
```

**Terminal 2 — Client:**
```bash
cd client
npm run dev      # Vite, http://localhost:5173
```

The client proxies `/api` requests to `http://localhost:5000`.

### 4. Build for production (client)

```bash
cd client
npm run build
```

Output goes to `client/dist`.

## Features

- 8 pages: Home, Rooms/Stay, Restaurant & Menu, Events & Parties, Gallery, About Us, Reviews, Contact
- Black & gold luxury theme with Playfair Display + Poppins Google Fonts
- Sticky transparent navbar (solid on scroll) with mobile hamburger menu
- Full-screen hero image slider with tagline and WhatsApp / Call buttons
- Scroll-reveal animations, parallax, image hover zoom, card lift, animated counters
- Floating WhatsApp button with pulse animation
- Page transitions between routes
- Gallery masonry grid with category filter and lightbox
- Contact form with validation, email sending via Nodemailer, success/error messages
- SEO: page titles, meta descriptions, Open Graph tags
- Lazy-loaded images, fully responsive (mobile first)

## Replace Images

All image paths live in `client/src/config/images.js`. Replace the Unsplash placeholder URLs with your own images there.
