#!/bin/bash
set -e

echo "Starting CI pipeline..."

echo "Installing dependencies..."
npm ci

echo "Running unit tests..."
npm test

echo "Building project..."
npm run build

echo "Building Docker image..."
docker build -t book-api:ci .

echo "✅ CI pipeline completed successfully!"