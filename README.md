# E-Commerce Application

> **Лабораторна робота №3:** Kubernetes Deployment Essentials

---

## Розгортання в кластері (Kubernetes)

Проєкт підготовлений до декларативного розгортання в оркестраторі Kubernetes за допомогою маніфестів, що лежать у папці `k8s/`.

### 1. Зберігання Конфігурацій (ConfigMap & Secret)
Передача змінних оточення (таких як доступ до БД) відбувається через спеціалізовані сутності:
- Несекретні дані зберігаються у `k8s/configmap.yaml`
- Паролі та секретні дані зберігаються у `k8s/secret.yaml`
  Ці дані безпечно завантажуються в контейнери за допомогою директиви `envFrom`.

### 2. Розгортання застосунку (Deployment & Service)
- **Deployment (`app-deployment.yaml`)**: Запускає рівно `2` репліки нашого Node.js застосунку (docker-образ `ghcr.io/provodock/ecommerce-app:latest`).
- **Стійкість (Self-healing)**: Контейнери застосунку оснащені `livenessProbe` та `readinessProbe`, які періодично звертаються на ендпоінт `/health`. Якщо програма зависне, Kubernetes автоматично перезапустить под.
- **База Даних**: У кластері додатково розгортається Deployment бази даних PostgreSQL (`postgres.yaml`), без якої застосунок повертав би помилку 503 перевірки `/health`.
- **Мережа**: Трафік між подами в кластері направляється за допомогою внутрішніх балансувальників — `Service` (тип `ClusterIP`).

---

## Автоматичне Тестування (KinD & GitHub Actions)

Проєкт містить автоматизований CI-конвеєр `.github/workflows/lab3.yml`.
При кожному Push-релізі, сервери GitHub у хмарі:
1. Підіймають повноцінний локальний кластер Kubernetes in Docker (**KinD**).
2. Застосовують (apply) усі `k8s/` маніфести.
3. Очікують стану `READY` від полів (Deployment rollout).
4. Запускають **Master Validation Script** викладача (`tests/lab3_test.sh`).

---

## Автоматичне оцінювання (Quality Gate)

### Успішне проходження пайплайну
На скриншоті нижче видно успішне виконання всього пайплайну. Це доводить, що кластер KinD успішно розгорнувся і всі Kubernetes маніфести валідні:

![Lab 3 Pipeline Success](./screenshots/lab3_pipeline_success.jpg)

### Успішні логи Validation Script
Розгорнутий лог кроку **"Run Master Validation Script"** чітко демонструє текст: `✅ SUCCESS: Lab 3 is passed!`.

Цей запис гарантує, що:
- `Step 1` — Deployment успішно розгорнувся без крашів під час очікування "rollout status".
- `Step 2` — Роботу `livenessProbe` та `readinessProbe` перевірено і підтверджено.
- `Step 3` — Роботу з Secret через `envFrom` підтверджено.

![Lab 3 Grading Script Logs](./screenshots/lab3_grading_script.jpg)

---