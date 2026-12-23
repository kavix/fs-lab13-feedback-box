# Patient Feedback Box

COSC 32133 / BECS 32263 Lab Sheet 13.

Student: K. S. B. Galkotuwa (EC/2022/053)

A small full-stack app: React and TypeScript, a Spring Boot REST API, and MongoDB.

## Run with Docker

From this folder, with Docker Desktop running:

```bash
docker compose up --build -d
```

- App: http://localhost:3000
- API: http://localhost:8080/api/feedback

Stop the containers and keep the database volume:

```bash
docker compose down
```

## Tests

Backend unit tests, from `backend`:

```bash
mvn test
```

Selenium tests, with the Docker system running, from `e2e-tests`:

```bash
mvn test
```

Use `mvn test -Dheadless=true` to run Chrome without a window.
