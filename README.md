# PHP Hello World

A simple PHP Hello World application running on Apache with Docker. 
That should be refactored to JS.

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

   You should see the Hello World page displaying the PHP version and current server time.

## Development

The `src/` directory is mounted as a volume, so any changes you make to PHP files will be reflected immediately without rebuilding the container.

### File Structure

```
.
├── src/
│   └── index.php        # Main application file
├── Dockerfile           # Docker image definition
├── docker-compose.yml   # Docker Compose configuration
└── README.md            # This file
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
