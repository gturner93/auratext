# Auratext - Quote Art Generator

## Overview
A quote art generation application imported from Figma. It provides a UI for entering quotes, selecting templates, fonts, colors, and exporting styled quote art.

## Tech Stack
- **Frontend**: React 18, TypeScript, Tailwind CSS, shadcn/ui components
- **Backend**: Express.js with TypeScript
- **Build**: Vite 5, esbuild for server bundling
- **Routing**: Wouter (client-side), Express (server-side API)
- **State**: TanStack React Query
- **Database**: PostgreSQL with Drizzle ORM (schema defined, not yet provisioned)

## Project Structure
```
client/           - React frontend
  src/
    components/ui/  - shadcn/ui component library
    pages/          - Page components (Auratext.tsx is main page)
    hooks/          - Custom React hooks
    lib/            - Utilities (queryClient, utils)
  public/
    figmaAssets/    - Images exported from Figma design
  index.html        - Entry HTML
server/           - Express backend
  index.ts          - Server entry point (binds to port 5000)
  routes.ts         - API route definitions
  storage.ts        - In-memory storage layer
  vite.ts           - Vite dev server middleware
shared/           - Shared code between client/server
  schema.ts         - Drizzle DB schema (users table)
```

## Running
- Dev: `npm run dev` (starts Express + Vite on port 5000)
- Build: `npm run build`
- Production: `npm start`

## Recent Changes
- Imported from Figma design and adapted for Replit environment