# DS2026_30441_Tat_Dragos_Assignment_3_Frontend
# Energy Management System - Frontend

> The original repository is on GitLab, where the CI/CD pipeline (`.gitlab-ci.yml`) runs and deploys the system to an Azure VM.

Frontend for Distributed Systems course, written in React with TypeScript (Vite, React Router, Material UI and MUI X Charts).

- **Admin**: creates, edits and deletes users and devices, assigns devices to clients, and can see the consumption chart of any device. The default admin (the one created at startup) also has a **Support** page, where they see every client conversation live and can answer.
- **Client**: sees the devices assigned to them and the consumption chart of each one, gets a popup when a device goes over its maximum consumption, and can use the **Support** chat.

The consumption chart shows the hourly energy consumption (kWh) of one device for one day, as a bar chart. The day is chosen from a calendar. The data comes from the monitoring service (`/monitoring`).

After login, the JWT is kept in localStorage and sent in the `Authorization` header of every request. If the backend answers 401, the app logs the user out and goes back to the login page.

## Real-time features (WebSocket)

After login, the app opens one WebSocket connection to the support service (`/ws`) and uses it for both notifications and chat. The first message on the connection is `{"type": "auth", "token": "<JWT>"}`, because the browser cannot send an `Authorization` header on a WebSocket. If the connection drops (for example when a backend service restarts), the app reconnects by itself after 3 seconds. It is closed at logout.

- **Overconsumption alerts**: when a device's hourly total goes over its maximum consumption, the owner gets a popup in the bottom right corner. It stays until it is closed. Alerts sent while the client was offline are shown right after the next login.
- **Support chat (client)**: the client writes on the Support page. A rule-based bot answers common questions; if no rule matches, the AI assistant (Gemini) answers. After the AI has answered, the client can ask for an admin (for example "I want to talk to an admin"), and the conversation is handed over to the admin.
- **Support page (default admin)**: shows all conversations with the client's user id. Escalated ones are marked and listed first. The admin can answer any conversation and end an escalation, after which the bot answers again.

The chat history is kept in memory by the support service, so it is lost when that service restarts.

## Requirements

- Docker with Docker Compose
- The backend running first (from the backend repository), because it starts Traefik and creates the `backend_net` network

## Build and run

Start the backend first (`docker compose up -d` and `bash scripts/deploy-monitoring.sh`, see the backend README), then:

    docker compose up -d --build

Then open http://localhost. Use exactly this address: the support service only accepts WebSocket connections from the origin in its `ALLOWED_ORIGINS` (`http://localhost` locally), so notifications and chat do not work from another address (for example `127.0.0.1`).

The image is built in two stages: Node builds the app, then nginx serves the built files. Traefik sends every request that isn't for `/auth`, `/users`, `/devices`, `/monitoring`, `/ws`, `/rabbitmq` or `/docs` to this container, so the app, the API and the WebSocket are on the same address.

To see data in the chart and get alerts, start the simulators from the backend repository (see its README).

## Stop

    docker compose down

## Deployment on Azure and CI/CD

The frontend runs on the same Azure VM as the backend (see the backend README), at http://9.205.249.218 while the VM is running.

The pipeline is in `.gitlab-ci.yml` and runs on every push to `main`:

1. **build** (CI): builds the image (this also runs the TypeScript build) and pushes it to this repository's GitLab Container Registry, tagged with the commit hash and with `latest`.
2. **deploy** (CD): connects to the VM over SSH and runs `git pull`, `docker compose pull` and `docker compose up -d`, then deletes old images.

It uses the same four GitLab CI/CD variables as the backend (`DEPLOY_HOST`, `DEPLOY_USER`, `SSH_PRIVATE_KEY`, `SSH_KNOWN_HOSTS`).

Locally no `.env` is needed and the image is built as `ds/frontend`. On the server, `.env` sets `IMAGE_PREFIX` and `IMAGE_TAG` (see `.env.example`), so the image is pulled from the registry instead of being built.

## Project structure

- `src/app`: routing, layout and route guards
- `src/features/<resource>`: pages, components and API calls for auth, users, devices and monitoring
- `src/features/realtime`: the WebSocket connection (one per logged-in user), message types and the notification popup
- `src/features/chat`: the client Support page, the admin Support page and the shared chat components
- `src/shared`: the request helper, error handling and shared types