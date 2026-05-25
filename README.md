# React + Vite + Express Starter

A full-stack starter template with a React/Vite frontend and Express backend.

## Project Structure

```
starter-template/
├── client/           # React/Vite frontend
│   ├── src/         # Source files
│   ├── public/      # Static assets
│   └── package.json
├── server/          # Express backend
│   ├── src/         # Source files
│   └── package.json
└── package.json     # Root package with concurrently scripts
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install root dependencies:

```bash
npm install
```

2. Install server dependencies:

```bash
cd server && npm install && cd ..
```

3. Install client dependencies:

```bash
cd client && npm install && cd ..
```

### Development

Run both frontend and backend concurrently:

```bash
npm run dev
```

Or run separately:

- Backend: `npm run dev:server` (runs on http://localhost:3001)
- Frontend: `npm run dev:client` (runs on http://localhost:5173)

### Building

Build both frontend and backend:

```bash
npm run build
```

Or individually:

- Backend: `npm run build:server`
- Frontend: `npm run build:client`

## Features

- **React 18** with Vite for fast development
- **Express.js** backend with CORS enabled
- **TypeScript** for both frontend and backend
- **API Proxy** configured in Vite for seamless API calls
- **Hot Module Replacement** for quick development feedback

## API Endpoints

- `GET /api/hello` - Returns a greeting message from the backend

## Environment Variables

Create `.env` files in the respective directories if needed for configuration.

## License

MIT
