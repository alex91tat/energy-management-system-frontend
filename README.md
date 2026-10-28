# DS2026_30441_Tat_Dragos_Assignment_1_Frontend
# Energy Management System - Frontend

Frontend for Distributed Systems Assignment 1, written in React with TypeScript (Vite, React Router and Material UI).

- **Admin**: creates, edits and deletes users and devices, and assigns devices to clients.
- **Client**: sees the devices assigned to them.

After login, the JWT is kept in localStorage and sent in the `Authorization` header of every request. If the backend answers 401, the app logs the user out and goes back to the login page.

## Requirements

- Docker with Docker Compose
- The backend running first (from the backend repository), because it starts Traefik and creates the `backend_net` network

## Build and run

```
docker compose up -d --build
```

Then open http://localhost.

The image is built in two stages: Node builds the app, then nginx serves the built files. Traefik sends every request that isn't for `/auth`, `/users`, `/devices` or `/docs` to this container, so the app and the API are on the same address.

## Stop

```
docker compose down
```

## Project structure

- `src/app`: routing, layout and route guards
- `src/features/<resource>`: pages, components and API calls for auth, users and devices
- `src/shared`: the request helper, error handling and shared types