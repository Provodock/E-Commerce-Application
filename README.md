# E-Commerce Application

> **Лабораторна робота №0:** Підготовка застосунку — Readiness & Standardization

---

## Налаштування: Змінні оточення (Environment Variables)

Застосунок зчитує **всі** налаштування зі змінних оточення. Жодних захардкоджених паролів або URL-адрес у сирцевому коді.

| Змінна         | Опис                           | Значення за замовчуванням |
|----------------|--------------------------------|---------------------------|
| `DB_HOST`      | Хост бази даних PostgreSQL     | `localhost`               |
| `DB_PORT`      | Порт бази даних                | `5432`                    |
| `DB_NAME`      | Назва бази даних               | `ecommerce`               |
| `DB_USER`      | Ім'я користувача БД            | `postgres`                |
| `DB_PASSWORD`  | Пароль користувача БД          | `postgres`                |
| `PORT`         | Порт HTTP-сервера              | `8080`                    |

---

## Збірка та запуск

```bash
# 1. Встановити залежності
npm install

# 2. Запустити базу даних (через Docker)
docker compose up -d

# 3. Запустити застосунок
npm start

# 4. Запустити юніт-тести (одна команда)
npm test
```

---

## ️Автоматичне керування схемою БД

Під час запуску (`npm start`) застосунок **автоматично**:
1. Підключається до PostgreSQL за допомогою Sequelize ORM
2. Перевіряє наявність таблиць (`products`, `orders`, `OrderProducts`)
3. Застосовує всі необхідні міграції через `sequelize.sync()`

Ручний запуск SQL-скриптів **не потрібен**.

---

## Підтвердження Health Check

**Ендпоінт:** `GET /health`

### БД підключена → `200 OK`

```bash
$ curl -i http://localhost:8080/health
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8

{"status":"healthy","database":"connected","timestamp":"2026-03-24T18:00:52.844Z"}
```

**Скриншот:**

![Health Check 200 OK — БД підключена](./screenshots/health_200.jpg)

### БД недоступна → `503 Service Unavailable`

Після зупинки PostgreSQL (`docker compose stop`):

**Скриншот:**

![Health Check 503 — БД недоступна](./screenshots/health_503.jpg)

---

## Приклад логів: Структуроване логування в JSON + Graceful Shutdown

Під час запуску застосунку в **STDOUT** виводяться JSON-об'єкти з обов'язковими полями: `timestamp`, `level`, `message`.

На скриншоті видно повний цикл роботи застосунку:
- **Запуск** → JSON-логи підключення до БД та синхронізації схеми
- **Health Check** → логування перевірок стану
- **Graceful Shutdown** → повідомлення `"SIGINT received. Starting graceful shutdown..."`, закриття HTTP-сервера, закриття з'єднань з БД, та `"Graceful shutdown complete. Exiting."`

**Скриншот:**

![JSON логи + Graceful Shutdown](./screenshots/json_logs_and_shutdown.jpg)

---

## Тести

Юніт-тести запускаються **однією командою** `npm test`:

**Скриншот:**

![npm test — 7/7 тестів](./screenshots/npm_test.jpg)

---