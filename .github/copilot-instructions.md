# GitHub Copilot Instructions

## Project Overview

This repository contains a minimal PHP Hello World application served by Apache via Docker.

## Tech Stack

- PHP 8.3
- Apache (php:8.3-apache)
- Docker and Docker Compose

## Coding Standards

- Follow PSR-12 style
- Keep changes minimal and easy to understand
- Prefer explicit, simple PHP over frameworks
- Use strict comparisons (`===`, `!==`) when applicable
- Add brief PHPDoc for functions or classes you introduce

## Project Structure

- `src/` contains PHP files served by Apache
- `Dockerfile` defines the runtime image
- `docker-compose.yml` is used for local development
- `README.md` documents setup and usage

## Docker Workflow

- Use `docker-compose up -d` to run locally
- Keep the Dockerfile minimal and based on official PHP images
- Avoid adding dependencies unless required

## Documentation Expectations

- Update `README.md` when behavior or setup steps change
- Keep instructions concise and accurate

## When Making Changes

- **IMPORTANT** If you're asked to refactor into another technology stack, please adjust both Cursor and Copilot AI Agent configuration files, and then proceed with the refactoring accordingly