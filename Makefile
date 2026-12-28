# Сборка всех образов
build:
	docker compose -f docker-compose.dev.yml build

# Сборка и запуск
dev: build
	docker compose -f docker-compose.dev.yml up -d

# Только запуск (без пересборки)
up:
	docker compose -f docker-compose.dev.yml up -d

dev-down:
	docker compose -f docker-compose.dev.yml down

dev-logs:
	docker compose -f docker-compose.dev.yml logs -f

# Полный ребут (пересборка + перезапуск)
rebuild: dev-down build dev