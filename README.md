# 🏙️ CivicConnect
### AI-Powered Civic Issue Reporting & Resolution Platform

> Connecting citizens with local authorities through transparent, technology-driven civic issue management.

CivicConnect is a full-stack web application that enables citizens to report local infrastructure problems and helps municipal authorities manage, track, and resolve complaints efficiently.

From potholes and damaged roads to garbage accumulation, drainage problems, water supply issues, and broken streetlights, CivicConnect provides a centralized platform for reporting and managing civic issues.

## 🚀 Key Features

### 👤 Citizen Portal
- Secure user registration and authentication.
- Report civic issues with descriptions and supporting media.
- Upload up to four photos or videos per report.
- Capture GPS location or manually select a location on the map.
- Track submitted complaints through a visual status timeline.
- View report history and resolution updates.

### 🏢 Department & Admin Dashboard
- Centralized complaint management dashboard.
- Department-specific complaint queues.
- Filter reports by category and status.
- Review uploaded evidence and reported locations.
- Update complaint status with administrative notes.
- Admin access to reports across all departments.
- Role-based access control.

### 📍 Location-Based Reporting
- OpenStreetMap integration.
- Interactive map using Leaflet.
- Browser-based geolocation.
- Manual location selection and map pin adjustment.
- Automatic department routing based on issue category.

### 🔐 Security & Workflow
- JWT-based authentication.
- Password hashing.
- Role-based authorization.
- Protected API routes.
- File type and upload size validation.
- Controlled complaint status transitions.
- Complete complaint status history.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, Vite |
| Styling | CSS |
| Routing | React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| File Upload | Multer |
| Maps | OpenStreetMap, Leaflet, React Leaflet |
| Validation | Zod |
| Security | Helmet, Express Rate Limit |
| Development | Git, GitHub, Docker Compose |

## 🏗️ System Architecture

```text
                 CivicConnect
                      |
          +-----------+-----------+
          |                       |
     React Frontend          Express API
          |                       |
     React Router          Authentication
          |                Authorization
     Citizen Portal              |
     Admin Dashboard        Business Logic
     Official Dashboard          |
          |                 MongoDB
          |                     |
     Leaflet Maps          Mongoose Models
          |
     OpenStreetMap
```

## 📂 Project Structure

```text
civicConnect/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── lib/
│   │   └── ...
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── lib/
│   │   ├── seed.js
│   │   └── index.js
│   └── package.json
│
├── docker-compose.yml
└── README.md
```

## ⚙️ Getting Started

### Prerequisites

- Node.js 18.18 or newer
- npm
- MongoDB or Docker Desktop
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Prabhatyadav92/civicConnect.git

cd civicConnect
```

### 2. Start MongoDB

Using Docker Compose:

```bash
docker compose up -d
```

Alternatively, start your locally installed MongoDB instance.

### 3. Setup Backend

```bash
cd server

npm install

npm run seed

npm run dev
```

Configure your environment variables according to the server configuration before starting the backend.

### 4. Setup Frontend

Open another terminal:

```bash
cd client

npm install

npm run dev
```

Open the Vite development URL displayed in your terminal.

## 🔌 API Overview

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/meta` | Fetch categories and departments |
| POST | `/api/auth/register` | Register a citizen |
| POST | `/api/auth/login` | Authenticate user |
| GET | `/api/auth/me` | Get authenticated user |
| POST | `/api/reports` | Submit a civic complaint |
| GET | `/api/reports/mine` | Get citizen reports |
| GET | `/api/reports` | Get department complaint queue |
| GET | `/api/reports/stats` | Get dashboard statistics |
| GET | `/api/reports/:id` | Get complaint details |
| PATCH | `/api/reports/:id/status` | Update complaint status |

## 🧠 Development Roadmap

CivicConnect is being developed in multiple phases.

| Phase | Planned Development |
|---|---|
| Phase 1 | Core authentication and citizen reporting |
| Phase 2 | Department dashboards and complaint lifecycle |
| Phase 3 | AI-based image classification and severity detection |
| Phase 4 | Duplicate complaint detection, priority ranking, notifications and analytics |
| Phase 5 | Testing, security improvements and production deployment |

### Upcoming AI/ML Capabilities

- AI-powered civic issue classification.
- Automatic severity assessment.
- Duplicate complaint detection.
- Intelligent complaint prioritization.
- Automated department recommendations.
- Analytics for identifying frequently reported civic issues.

*These AI capabilities are part of the development roadmap and should not be considered completed features until integrated.*

## 🧪 Testing

Run backend tests:

```bash
cd server

npm test
```

## 🎯 Project Objective

The primary objective of CivicConnect is to improve communication between citizens and municipal authorities by creating a transparent and accountable complaint management ecosystem.

By combining full-stack development, geospatial technology, and planned AI integration, the platform aims to make civic issue reporting more accessible and resolution workflows more efficient.

## 👨‍💻 Developer

**Prabhat Yadav**

- GitHub: [@Prabhatyadav92](https://github.com/Prabhatyadav92)
- LinkedIn: [Prabhat Yadav](https://www.linkedin.com/in/flashprabhat/)

---

⭐ If you find this project interesting, consider giving it a star!

**Built with ❤️ to make communities better.**
