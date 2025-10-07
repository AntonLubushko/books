# Book Management REST API

A simple RESTful API for managing books, with OpenAPI documentation, unit tests, and CI/CD using Docker and Bash scripts.

## 🎯 Project Objective

This API allows you to:

- List all books
- Get a book by ID
- Create a new book
- Update a book
- Delete a book

API documentation is provided in OpenAPI 3.0 (YAML).

## 🛠 Tech Stack

- Node.js (latest LTS)
- OpenAPI 3.0
- Jest for unit testing
- Docker & docker-compose
- Bash scripts for CI/CD

## ⚙️ Setup and Run

### 1. Clone repository and enter folder

```bash
git clone https://github.com/AntonLubushko/books.git
cd /books
```

### 2. Run CI/CD script

This will run tests, build Docker images, and prepare everything:

```bash
./ci.sh
```

> Make sure the script has execute permissions:

```bash
chmod +x ci.sh
```

### 3. Start the application with Docker Compose

```bash
docker-compose up
```

The API will be available at:

```
http://localhost:3000/
```

## 🧪 Making Requests

You can now make requests to the API endpoints:

- **GET** `/books` — List all books
- **GET** `/books/:id` — Get a book by ID
- **POST** `/books` — Create a new book
- **PUT** `/books/:id` — Update a book
- **DELETE** `/books/:id` — Delete a book

Example using `curl`:

```bash
curl http://localhost:3000/books
```

## 📄 OpenAPI Documentation

The API is fully documented using OpenAPI 3.0 (YAML).

or load the YAML file into your preferred OpenAPI viewer.

## 🚀 Notes

- Make sure Docker is installed and running
