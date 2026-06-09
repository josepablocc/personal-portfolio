# josecamacho.dev portfolio — task runner
# Run `make` or `make help` to list targets.

IMAGE   ?= josecamacho-portfolio
PORT    ?= 3000

.DEFAULT_GOAL := help
.PHONY: help install dev build start lint clean docker-build docker-run up docker-dev docker-stop

help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) \
		| awk 'BEGIN{FS=":.*?## "}{printf "  \033[36m%-14s\033[0m %s\n", $$1, $$2}'

## ---- local (requires Node 18+) ----
install: ## Install dependencies
	npm install

dev: ## Run the dev server locally with hot reload
	npm run dev

build: ## Production build
	npm run build

start: build ## Build then start the production server
	npm run start

lint: ## Lint the project
	npm run lint

clean: ## Remove build artifacts and dependencies
	rm -rf .next out node_modules

## ---- docker (builds locally, packages + runs in Docker) ----
docker-build: build ## Build the local app, then package it into a Docker image (fast)
	docker build -t $(IMAGE) .

docker-run: docker-build ## Build + run the app in Docker at http://localhost:$(PORT)
	docker run --rm -it -p $(PORT):3000 --name $(IMAGE) $(IMAGE)

up: docker-run ## Alias for docker-run

docker-dev: ## Run the dev server inside Docker with hot reload (source mounted)
	docker run --rm -it -p $(PORT):3000 -v "$(PWD)":/app -v /app/node_modules \
		-w /app node:22-alpine sh -c "npm install && npm run dev -- -H 0.0.0.0"

docker-stop: ## Stop the running container
	-docker stop $(IMAGE)
