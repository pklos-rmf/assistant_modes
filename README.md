# Node.js/TypeScript Hello World

A minimal Node.js/TypeScript Hello World application running in Docker.

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/)
- [Docker Compose](https://docs.docker.com/compose/install/)

## Quick Start

1. **Clone the repository** (if applicable):

   ```bash
   git clone <repository-url>
   cd assistant_modes
   ```

2. **Start the application**:

   ```bash
   docker-compose up -d
   ```

3. **Open in browser**:

   Navigate to [http://localhost:8080](http://localhost:8080)

   You should see the Hello World message from the TypeScript server.

## Development


The `src/` directory is mounted as a volume, so any changes you make to TypeScript files will be reflected immediately (restart the container to see changes).

### File Structure

```
.
├── src/
│   └── index.ts        # Main application file (TypeScript)
├── package.json        # Node.js project metadata
├── tsconfig.json       # TypeScript configuration
├── Dockerfile          # Docker build instructions
├── docker-compose.yml  # Docker Compose setup
├── .dockerignore       # Docker ignore file
└── README.md           # This file
```

## Commands

| Command                    | Description                          |
| -------------------------- | ------------------------------------ |
| `docker-compose up -d`     | Start the container in background    |
| `docker-compose down`      | Stop and remove the container        |
| `docker-compose logs -f`   | View container logs                  |
| `docker-compose restart`   | Restart the container                |
| `docker-compose build`     | Rebuild the image                    |

## Stopping the Application

```bash
docker-compose down
```

## License

This project is open source and available under the MIT License.
