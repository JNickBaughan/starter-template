# Project Customization

This is a React/Vite frontend with Node Express backend starter template.

## Development Setup

The project uses `concurrently` to run both the frontend and backend simultaneously.

### Quick Commands

- `npm run dev` - Start both frontend and backend
- `npm run build` - Build both frontend and backend for production
- See root README.md for more details

## Project Structure

- `/client` - React + Vite frontend application
- `/server` - Express backend server

## Adding Features

1. **Backend Routes**: Add new routes in `server/src/index.ts`
2. **Frontend Components**: Add React components in `client/src/`
3. **API Calls**: Use `fetch()` or install axios for API communication

## Common Tasks

### Change API Port

Edit `server/package.json` and modify the PORT in `server/src/index.ts`

### Update Vite Proxy

Edit `client/vite.config.ts` if your backend port changes

### Add Environment Variables

Create `.env` files in `client/` and `server/` directories as needed
