# DS2026_30441_Tat_Dragos_Assignment_2_Frontend
# Energy Management System - Frontend

Frontend for Distributed Systems Assignment 2, written in React with TypeScript (Vite, React Router, Material UI and MUI X Charts).

- **Admin**: creates, edits and deletes users and devices, assigns devices to clients, and can see the consumption chart of any device.
- **Client**: sees the devices assigned to them and the consumption chart of each one.

The consumption chart shows the hourly energy consumption (kWh) of one device for one day, as a bar chart. The day is chosen from a calendar. The data comes from the monitoring service (`/monitoring`).

After login, the JWT is kept in localStorage and sent in the `Authorization` header of every request. If the backend answers 401, the app logs the user out and goes back to the login page.

## Requirements

- Docker with Docker Compose
- The backend running first (from the backend repository), because it starts Traefik and creates the `backend_net` network

## Build and run

    docker compose up -d --build

Then open http://localhost.

The image is built in two stages: Node builds the app, then nginx serves the built files. Traefik sends every request that isn't for `/auth`, `/users`, `/devices`, `/monitoring`, `/rabbitmq` or `/docs` to this container, so the app and the API are on the same address.

To see data in the chart, run the simulator from the backend repository first (see its README).

## Stop

    docker compose down

## Project structure

- `src/app`: routing, layout and route guards
- `src/features/<resource>`: pages, components and API calls for auth, users, devices and monitoring
- `src/shared`: the request helper, error handling and shared types