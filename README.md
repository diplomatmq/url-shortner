# 🔗 URL Shortener

A modern URL shortening system with detailed click tracking and analytics.

## ✨ Features

- 🔗 Shorten long URLs into compact links
- 📊 Two links: one for sharing, one for viewing statistics
- 🌍 User geolocation (country, city, region)
- 📱 Browser, OS, and device type detection
- 📈 Interactive data visualization (charts and graphs)
- 🎨 Modern UI with pastel colors
- ⚡ Fast and responsive interface

---

## 🛠 Tech Stack

**Frontend:**
- React 18 + TypeScript
- Redux Toolkit (state management)
- React Router (navigation)
- Tailwind CSS (styling)
- Recharts (data visualization)
- Vite (build tool)

**Backend:**
- Node.js + Express + TypeScript
- Prisma ORM
- PostgreSQL
- Axios (HTTP client)

**DevOps:**
- Docker & Docker Compose
- Monorepo (npm workspaces)

---

## 🚀 Quick Start

### One-Click Launch (Recommended)

**Windows:**
Simply run `start.bat` by double-clicking or:
```cmd
start.bat
```

The script will automatically:
1. Check Node.js and Docker
2. Install dependencies
3. Start PostgreSQL in Docker
4. Set up the database
5. Launch backend and frontend in separate windows
6. Open browser at http://localhost:5173

**Linux/Mac:**
```bash
chmod +x start.sh && ./start.sh
```

### Manual Start

If you want to run manually:

```bash
# 1. Install dependencies
npm install

# 2. Start PostgreSQL in Docker
docker compose up -d

# 3. Set up database
cd server
npm run prisma:generate
npm run prisma:migrate
cd ..

# 4. Start backend (in one terminal)
cd server
npm run dev

# 5. Start frontend (in another terminal)
cd client
npm run dev
```

### After Launch

Open in browser:
- 🎨 **Frontend**: http://localhost:5173 (main page for shortening links)
- ⚙️ **Backend API**: http://localhost:3000 (API endpoint)

---

## 📁 Project Structure

```
url-shortener/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # UI components
│   │   ├── pages/         # Pages (HomePage, StatsPage)
│   │   ├── services/      # API clients
│   │   ├── store/         # Redux store and slices
│   │   └── types/         # TypeScript types
│   └── public/            # Static files
│
├── server/                # Express backend
│   ├── src/
│   │   ├── controllers/  # HTTP controllers
│   │   ├── routes/       # API routes
│   │   ├── services/     # Business logic
│   │   └── utils/        # Utilities
│   └── prisma/           # Prisma schema and migrations
│
├── docker-compose.yml     # PostgreSQL configuration
├── start.bat / start.sh   # Auto-start scripts
└── README.md             # This file
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/shorten` | Create short link |
| `GET` | `/:shortCode` | Redirect to original URL |
| `GET` | `/api/stats/:statsCode` | Get detailed statistics |

### Example: Shorten URL

**Request:**
```bash
curl -X POST http://localhost:3000/api/shorten \
  -H "Content-Type: application/json" \
  -d '{"url": "https://github.com"}'
```

**Response:**
```json
{
  "originalUrl": "https://github.com",
  "shortUrl": "http://localhost:3000/aB3dE7fG",
  "statsUrl": "http://localhost:5173/stats/xY9zW2qR4tP1",
  "shortCode": "aB3dE7fG",
  "statsCode": "xY9zW2qR4tP1"
}
```

---

## 🎨 UI & Design

### Color Scheme
The app uses a soft pastel palette:
- 🌸 Pastel Pink: `#ffd6e8`
- 💙 Pastel Blue: `#d6e9ff`
- 💜 Pastel Purple: `#e8d6ff`
- 💚 Pastel Green: `#d6ffe9`
- 💛 Pastel Yellow: `#fff9d6`
- 🧡 Pastel Peach: `#ffe9d6`

### Pages

**Home (/):**
- URL input form
- Result with two links (for sharing and stats)
- Copy buttons with visual feedback

**Stats (/stats/:code):**
- General metrics cards
- 4 interactive charts (days, countries, browsers, OS)
- Table with all clicks

---

## 🏗 Architecture

### Backend - Layered Architecture

```
Routes → Controllers → Services → Database
```

**Routes** - endpoint definitions  
**Controllers** - HTTP request/response handling  
**Services** - business logic  
**Database** - Prisma ORM + PostgreSQL

### Frontend - Redux Architecture

```
Components → Redux Slices → API Service → Backend
```

**Components** - React components  
**Redux Slices** - state management (urlSlice, statsSlice)  
**API Service** - HTTP requests via Axios  

### Database

**Url Model:**
- id, originalUrl, shortCode (8 chars), statsCode (12 chars), createdAt

**Click Model:**
- id, urlId, ip, country, city, region, browser, browserVersion, os, device, clickedAt

---

## 🛠 Useful Commands

### Main
```bash
npm run dev              # Start frontend + backend
npm run build            # Build for production
docker compose up -d     # Start PostgreSQL
docker compose down      # Stop PostgreSQL
```

### Prisma (database management)
```bash
cd server
npm run prisma:studio    # Visual DB editor (http://localhost:5555)
npm run prisma:migrate   # Apply migrations
npm run prisma:generate  # Generate Prisma Client
```

### Development
```bash
# Frontend
cd client
npm run dev              # Dev server
npm run build            # Build

# Backend
cd server
npm run dev              # Dev server with hot reload
npm run build            # TypeScript compilation
```

---

## 🔧 Troubleshooting

### Port 5432 already in use
Change PostgreSQL port in `docker-compose.yml`:
```yaml
ports:
  - "5433:5432"
```

And update `DATABASE_URL` in `server/.env`.

### Migration errors
```bash
docker compose down
docker compose up -d
cd server
npm run prisma:migrate
```

### Modules not found
```bash
rm -rf node_modules client/node_modules server/node_modules
npm install
```

---

## ✅ Implemented Requirements

### Core Functionality
- ✅ URL shortening with unique code generation
- ✅ User information collection (IP, date, region, browser, OS)
- ✅ Two links: for sharing and for statistics
- ✅ Statistics visualization (charts and tables)
- ✅ Public API usage for geolocation (ip-api.com)

### Technologies
- ✅ React + Redux + TypeScript
- ✅ Node.js + Express + TypeScript
- ✅ PostgreSQL in Docker
- ✅ Prisma ORM
- ✅ Tailwind CSS

### Quality Criteria
- ✅ **Readability**: clear naming, TypeScript types, comments
- ✅ **Reusability**: independent components and services
- ✅ **Testability**: pure functions, logic separation
- ✅ **Extensibility**: layered architecture, easy to add features
- ✅ **UX**: pastel colors, intuitive interface, feedback
- ✅ **Stability**: error handling, validation, DB indexes

---

## 🚀 Potential Extensions

**Short term:**
- Rate limiting for API
- Redis caching
- Click table pagination
- Statistics export (CSV/PDF)

**Medium term:**
- Authentication and user dashboard
- Custom short codes
- QR codes for links
- Link expiration

**Long term:**
- A/B testing
- Webhook notifications
- Real-time analytics (WebSockets)
- Mobile app

---

## 📝 License

MIT

---

## 💡 Tips

1. **First run:** Use `start.bat` (Windows) or `start.sh` (Linux/Mac)
2. **View DB:** `cd server && npm run prisma:studio`
3. **Test API:** Use cURL examples from "API Endpoints" section
4. **Production:** Change `BASE_URL` and `FRONTEND_BASE_URL` in `server/.env` to your domain
5. **Testing real data:** See [TESTING_GUIDE.md](TESTING_GUIDE.md) for testing with real IPs and locations

## 🧪 Testing with Real Data

When testing locally, you'll see localhost IP (`::1`) and "Local" location. To test with real user data:

**Quick solution:** Use ngrok to expose your local server
```bash
# Download ngrok from ngrok.com
ngrok http 3000
# Update BASE_URL in server/.env with ngrok URL
```

**Device Detection:**
The system now detects specific device models:
- 📱 iPhone 15, Samsung Galaxy S23, Google Pixel 8, etc.
- 💻 MacBook Pro, Windows PC (64-bit), Ubuntu PC, etc.
- 📟 iPad Pro, Samsung Tablet, etc.

See full list: [DEVICE_DETECTION.md](DEVICE_DETECTION.md)

**See full testing guide:** [TESTING_GUIDE.md](TESTING_GUIDE.md)

---

Created to demonstrate a modern full-stack application with clean architecture and thoughtful UX.
