# Final Project Java Script automation testing course

## 1. Название проекта

**FinalProject_ITA — Automation Exercise** — проект автоматизированных E2E-тестов для проверки основных пользовательских сценариев интернет-магазина.

## 2. Описание тестируемого сайта

Тесты выполняются на учебном сайте [Automation Exercise](https://www.automationexercise.com/) — демонстрационном интернет-магазине одежды. Проект проверяет каталог и карточки товаров, поиск, категории, корзину, регистрацию, авторизацию, подписку, отзывы и публичный API сайта.

## 3. Используемый инструмент

Для автоматизации используется **Playwright** и пакет `@playwright/test`.

Тесты поддерживают браузеры Chromium и Firefox. Конфигурация находится в файле `playwright.config.js`.

## 4. Версия Node.js

- минимальная версия для установленного Playwright 1.62.1: **Node.js 20**;
- версия, использованная при финальной локальной проверке: **Node.js 24.17.0**.

Проверить установленную версию:

```bash
node --version
```

## 5. Установка

Для генерации Allure Report также требуется Java 8 или новее.

Установить npm-зависимости:

```bash
npm install
```

Установить браузеры Chromium и Firefox для Playwright:

```bash
npx playwright install chromium firefox
```

## 6. Локальный запуск

```bash
npm test
```

Команда запускает все тесты из директории `tests` в браузере Chromium.

Запустить все тесты в Firefox:

```bash
npm run test:firefox
```

Запустить все тесты последовательно в обоих настроенных браузерах:

```bash
npm run test:all-browsers
```

Без дополнительных настроек используется окружение `test`. Выбрать другое окружение в PowerShell:

```powershell
$env:TEST_ENV = 'stage'
npm test
```

Пример для Bash:

```bash
TEST_ENV=stage npm test
```

Поддерживаются значения `dev`, `test` и `stage`. Их URL настраиваются через environment variables, описанные в разделе 17.

Запуск с видимым окном браузера:

```bash
npm run test:headed
```

Интерактивный Playwright UI Mode:

```bash
npm run test:ui-mode
```

## 7. Запуск UI-тестов

Запустить все чистые UI-тесты из директории `tests/ui`:

```bash
npm run test:ui
```

Запустить чистые UI-тесты в Firefox:

```bash
npm run test:ui:firefox
```

Запустить отдельные группы UI-сценариев:

```bash
npm run test:cart
npm run test:category
npm run test:search
npm run test:registration
npm run test:login
npm run test:subscription
npm run test:review
npm run test:hybrid
```

`test:hybrid` запускает сценарии, в которых API используется для подготовки или проверки данных совместно с UI.

## 8. Запуск API-тестов

Запустить API-тесты из директории `tests/api`:

```bash
npm run test:api
```

Гибридные API + UI сценарии запускаются отдельно командой `npm run test:hybrid` или входят в regression-набор.

## 9. Запуск smoke-набора

Небольшой набор из 7 критичных сценариев отмечен тегами `@smoke` и `@critical`:

1. Главная страница открывается.
2. API возвращает список товаров.
3. API авторизует зарегистрированного пользователя.
4. Пользователь находит товар и открывает его карточку.
5. Пользователь добавляет товар в корзину.
6. Пользователь входит с корректными данными через UI.
7. Пользователь регистрирует новый аккаунт.

Запуск smoke-набора:

```bash
npm run test:smoke
```

Запуск smoke-набора в Firefox:

```bash
npm run test:smoke:firefox
```

## 10. Запуск regression-набора

Все автоматизированные сценарии отмечены тегом `@regression`. Набор включает:

- все UI-тесты с тегом `@ui`;
- все API-тесты с тегом `@api`;
- гибридные API + UI тесты;
- негативные проверки с тегом `@negative`;
- весь smoke-набор как подмножество регрессии.

Запуск полной регрессии:

```bash
npm run test:regression
```

Запуск полной регрессии в Firefox:

```bash
npm run test:regression:firefox
```

## 11. Запуск lint

Проверить весь JavaScript-код с помощью ESLint:

```bash
npm run lint
```

## 12. Проверка форматирования

Проверить форматирование без изменения файлов:

```bash
npm run format:check
```

Автоматически отформатировать проект:

```bash
npm run format
```

## 13. Отчёты

После запуска тестов автоматически формируются:

- Playwright HTML Report в директории `playwright-report`;
- результаты Allure в директории `allure-results`;
- готовый Allure HTML Report в директории `allure-report`.

Открыть Playwright HTML Report (основная команда открытия отчёта):

```bash
npm run report
```

Открыть Allure Report:

```bash
npm run report:allure
```

Повторно сгенерировать Allure Report из существующих результатов:

```bash
npm run report:allure:generate
```

При падении теста Playwright также сохраняет screenshot, video и trace для диагностики.

## 14. Структура проекта

```text
playwright-product-search/
├── .github/
│   └── workflows/
│       ├── api-tests.yml
│       ├── ui-tests.yml
│       ├── smoke-tests.yml
│       └── regression-tests.yml
├── api/
│   ├── BaseApiClient.js
│   ├── UsersApi.js
│   ├── UsersApiWorkflow.js
│   └── ProductsApi.js
├── config/
│   └── environment.config.js
├── components/
│   ├── header.component.js
│   ├── product-card.component.js
│   ├── product-card-collection.component.js
│   ├── login-form.component.js
│   ├── signup-form.component.js
│   ├── cart-product.component.js
│   ├── cart-modal.component.js
│   ├── review-form.component.js
│   ├── category-menu.component.js
│   └── subscription-form.component.js
├── locators/
│   ├── header.locators.js
│   ├── product-card.locators.js
│   ├── product-card-collection.locators.js
│   ├── login-form.locators.js
│   ├── signup-form.locators.js
│   ├── cart-product.locators.js
│   ├── cart-modal.locators.js
│   ├── review-form.locators.js
│   ├── category-menu.locators.js
│   ├── subscription-form.locators.js
│   ├── products-page.locators.js
│   ├── product-details-page.locators.js
│   ├── cart-page.locators.js
│   ├── registration-page.locators.js
│   └── account-status-page.locators.js
├── fixtures/
│   ├── api.fixture.js
│   ├── base.fixture.js
│   ├── auth.fixture.js
│   ├── catalog.fixture.js
│   ├── product.fixture.js
│   ├── cart.fixture.js
│   ├── registration.fixture.js
│   ├── login.fixture.js
│   ├── subscription.fixture.js
│   ├── review.fixture.js
│   └── hybrid.fixture.js
├── pages/
│   ├── BasePage.js
│   ├── HomePage.js
│   ├── ProductsPage.js
│   ├── ProductDetailsPage.js
│   ├── CartPage.js
│   ├── SignupLoginPage.js
│   ├── RegistrationPage.js
│   ├── AccountStatusPage.js
│   └── index.js
├── helpers/
│   ├── api-response.helper.js
│   ├── email-generation.helper.js
│   └── unique-id.helper.js
├── tests/
│   ├── api/
│   │   ├── products-list.spec.js
│   │   ├── create-user.spec.js
│   │   ├── invalid-login.spec.js
│   │   └── login-user.spec.js
│   ├── hybrid/
│   │   ├── product-api-ui.spec.js
│   │   └── user-login.spec.js
│   └── ui/
│       ├── home-page.spec.js
│       ├── product-search.spec.js
│       ├── product-cart.spec.js
│       ├── product-cart-removal.spec.js
│       ├── product-category-filter.spec.js
│       ├── home-subscription.spec.js
│       ├── product-review.spec.js
│       ├── user-registration.spec.js
│       └── user-invalid-login.spec.js
├── test-data/
│   ├── positive/
│   │   ├── product.data.js
│   │   ├── category.data.js
│   │   ├── user.data.js
│   │   ├── subscription.data.js
│   │   └── review.data.js
│   ├── negative/
│   │   └── user.data.js
│   └── expected/
│       ├── api.expected.js
│       ├── product.expected.js
│       ├── category.expected.js
│       └── ui.expected.js
├── scripts/
│   ├── prepare-reports.js
│   └── generate-allure-report.js
├── package.json
├── playwright.config.js
├── TEST_CASES.md
└── README.md
```

- `.github/workflows` — независимые GitHub Actions процессы для API, UI, smoke и regression-наборов.
- `api` — базовый HTTP-клиент, API-клиенты и переиспользуемые API workflows.
- `config/environment.config.js` — единая конфигурация URL, выбранного окружения и браузерного проекта.
- `components` — переиспользуемые компоненты интерфейса.
- `locators` — централизованные локаторы UI-компонентов и страниц.
- `fixtures/api.fixture.js` — API-клиенты, создание временных пользователей и автоматическая очистка данных.
- `fixtures/base.fixture.js` — главная страница, общий header и наследуемые auto fixtures для setup и диагностики.
- `fixtures/auth.fixture.js` — общая страница авторизации и переход к формам login/signup.
- `fixtures/catalog.fixture.js` — страница каталога, переход в каталог и выбор категории.
- `fixtures/product.fixture.js` — страница товара, поиск и открытие товара.
- `fixtures/cart.fixture.js` — страница корзины, добавление и удаление товаров.
- `fixtures/registration.fixture.js` — регистрация уникального пользователя и резервная очистка аккаунта через API.
- `fixtures/login.fixture.js` — открытие формы логина, ввод данных и подготовка временного пользователя.
- `fixtures/subscription.fixture.js` — переход к форме подписки и отправка email.
- `fixtures/review.fixture.js` — заполнение и отправка отзыва на товар.
- `fixtures/hybrid.fixture.js` — объединение API-клиентов и UI-fixtures товаров.
- `locators/*.locators.js` — локаторы UI-компонентов и страниц.
- `pages/*Page.js` — отдельные Page Object с навигацией и assertions.
- `pages/index.js` — единая точка экспорта Page Object.
- `helpers/api-response.helper.js` — общая проверка нормализованного результата API-запроса в управляющей логике.
- `helpers/email-generation.helper.js` — генератор уникальных тестовых email.
- `helpers/unique-id.helper.js` — общий генератор уникальных идентификаторов.
- `test-data/positive` — корректные входные данные для поиска, категорий, пользователей, подписки и отзывов.
- `test-data/negative` — некорректные входные данные для негативных сценариев.
- `test-data/expected` — ожидаемые API-ответы, данные товара, результаты фильтрации и общие UI-значения.
- `tests/api/*.spec.js` — API-тесты.
- `tests/ui/*.spec.js` — чистые UI-тесты.
- `tests/hybrid/*.spec.js` — гибридные сценарии, объединяющие API и UI.
- `scripts/prepare-reports.js` — очистка предыдущих результатов Allure перед запуском.
- `scripts/generate-allure-report.js` — автоматическая генерация Allure HTML Report после тестов.
- `playwright.config.js` — настройки браузера, отчётов и артефактов.
- `TEST_CASES.md` — канонический список всех автоматизированных тест-кейсов с приоритетами, тегами и статусами.

## 15. Теги тестов

Теги задаются в метаданных Playwright и позволяют формировать разные наборы без дублирования тестов.

| Тег                                               | Назначение                                                                         |
| ------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `@smoke`                                          | Небольшой набор наиболее критичных сценариев.                                      |
| `@regression`                                     | Полный regression-набор; этот тег установлен на всех автоматизированных сценариях. |
| `@ui`                                             | Сценарии, использующие пользовательский интерфейс.                                 |
| `@api`                                            | API-тесты и гибридные сценарии с API-частью.                                       |
| `@hybrid`                                         | Сценарии, объединяющие API и UI.                                                   |
| `@critical`                                       | Критичные для приложения проверки.                                                 |
| `@negative`                                       | Негативные сценарии с некорректными данными.                                       |
| `@positive`                                       | Позитивные сценарии с корректными данными.                                         |
| `@products`, `@cart`, `@category`, `@search`      | Функциональные области каталога и корзины.                                         |
| `@users`, `@login`, `@registration`               | Функциональные области пользователей и авторизации.                                |
| `@subscription`, `@review`, `@removal`, `@create` | Дополнительные функциональные или операционные признаки сценария.                  |

Пример запуска по тегу:

```bash
npx playwright test --grep @negative
```

## 16. GitHub Actions

В проекте настроены четыре независимых workflow:

| Workflow                                 | Команда                   | Автоматический запуск                                   |
| ---------------------------------------- | ------------------------- | ------------------------------------------------------- |
| `.github/workflows/api-tests.yml`        | `npm run test:api`        | Push в `main`, pull request в `main` и ручной запуск.   |
| `.github/workflows/ui-tests.yml`         | `npm run test:ui`         | Каждый push, pull request и ручной запуск.              |
| `.github/workflows/smoke-tests.yml`      | `npm run test:smoke`      | Push в `main`, pull request в `main` и ручной запуск.   |
| `.github/workflows/regression-tests.yml` | `npm run test:regression` | Push в `main`, ежедневно в `02:00 UTC` и ручной запуск. |

Каждый процесс:

1. Получает исходный код.
2. Устанавливает Node.js 24 и зависимости через `npm ci`.
3. Выполняет quality gate: `npm run lint` и `npm run format:check`.
4. Устанавливает Java 21 для генерации Allure Report.
5. Запускает соответствующий набор на окружении `test`.
6. Загружает Playwright, Allure, screenshots, videos, traces и файловые logs как GitHub Actions artifacts даже при падении тестов.

Если ESLint или Prettier check завершается с ошибкой, последующие обычные шаги пропускаются, тесты не запускаются, а workflow получает статус failed. Шаг публикации artifacts использует `if: always()`, поэтому доступные диагностические результаты сохраняются даже после ошибки.

Вывод каждого тестового запуска одновременно отображается в GitHub Actions и сохраняется через `tee` в `test-logs/*.log`. Bash запускается с `pipefail`, поэтому сохранение лога не скрывает ошибку тестовой команды. Playwright помещает screenshots, videos и traces упавших тестов в `test-results`; эта директория, HTML/Allure reports и `test-logs` входят в публикуемый artifact.

UI, smoke и regression workflows дополнительно устанавливают Chromium с системными зависимостями. Чистому API workflow браузер не требуется.

API, UI и smoke artifacts хранятся 14 дней, regression artifacts — 30 дней. Для параллельных запусков одного workflow на одной ветке включена отмена устаревшего запуска.

Regression workflow запускает полный набор по тегу `@regression`: 10 чистых UI-тестов, 4 чистых API-теста и 2 гибридных API + UI теста. Push в `main` также покрывает обычный merge Pull Request в основную ветку.

Плановый regression-запуск выполняется один раз в сутки в `02:00 UTC`. Такая частота выбрана как компромисс для публичного учебного сайта: она регулярно проверяет проект, но не создаёт частых параллельных обращений к внешнему сервису. Если сайт начнёт ограничивать запросы, расписание можно сократить, например до понедельника, среды и пятницы: `0 2 * * 1,3,5`.

GitHub автоматически устанавливает переменную `CI`. Поэтому Playwright запрещает оставленные `test.only`, использует один worker и повторяет упавшие тесты два раза.

## 17. Environment variables

Обязательные environment variables и secrets для локального запуска **не требуются**. Тестовые пользователи получают уникальные email во время выполнения. По умолчанию запускается окружение `test` с публичным URL Automation Exercise; настройки читаются из `config/environment.config.js`.

Поддерживается стандартная опциональная переменная:

| Переменная       | Обязательность | Назначение                                                                                                                          |
| ---------------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `TEST_ENV`       | Нет            | Выбирает окружение: `dev`, `test` или `stage`. Значение по умолчанию — `test`.                                                      |
| `BASE_URL`       | Нет            | Универсально переопределяет URL выбранного окружения. Имеет приоритет над environment-specific URL.                                 |
| `DEV_BASE_URL`   | Нет            | URL для окружения `dev`.                                                                                                            |
| `TEST_BASE_URL`  | Нет            | URL для окружения `test`.                                                                                                           |
| `STAGE_BASE_URL` | Нет            | URL для окружения `stage`.                                                                                                          |
| `CI`             | Нет            | Включает CI-настройки Playwright: `forbidOnly`, два retry и один worker. В GitHub Actions переменная устанавливается автоматически. |

При отсутствии environment-specific URL все три окружения используют публичный адрес Automation Exercise. `BASE_URL` удобен для временного переопределения адреса без изменения файлов проекта. Логины, пароли и API-токены из окружения не требуются.

## 18. Известные ограничения

- Тесты зависят от доступности и текущих данных публичного учебного сайта Automation Exercise.
- Локально настроены Chromium и Firefox; GitHub Actions workflows по умолчанию запускают Chromium. WebKit и мобильные проекты не добавлены.
- Все окружения по умолчанию направлены на один публичный сайт; реальные отдельные стенды необходимо передать через `DEV_BASE_URL`, `TEST_BASE_URL` или `STAGE_BASE_URL`.
- Проверки товаров опираются на существование фиксированного товара `Blue Top` с ID `1` и известных категорий каталога.
- API сайта может возвращать бизнес-код ошибки внутри JSON при успешном HTTP-статусе `200`; тесты проверяют оба значения отдельно.
- Созданные тестовые аккаунты очищаются через UI или API, однако публичный сайт не предоставляет аналогичную очистку для отправленных подписок и отзывов.
- Для генерации и открытия Allure Report требуется установленная Java.
- CI запускается на GitHub-hosted Ubuntu runner; для self-hosted runner с устаревшей версией GitHub Actions Runner новые major-версии официальных actions могут потребовать обновления runner.

## 19. Implemented Test Scenarios

### TC-001 — Product Search

- **id:** `TC-001`
- **title:** User finds a product and opens its details page
- **feature:** Product search and viewing
- **preconditions:**
  - the Automation Exercise website is available;
  - the `Blue Top` product exists in the catalog;
  - the user is on the home page.
- **steps:**
  1. Navigate to the `Products` catalog.
  2. Enter `Blue Top` in the search field.
  3. Start the search.
  4. Open the product from the search results.
- **expected results:**
  1. The `All Products` page is opened.
  2. The results contain one `Blue Top` product priced at `Rs. 500`.
  3. The product details page with ID `1` is opened.
  4. The details show the name `Blue Top`, category `Women > Tops`, price `Rs. 500`, and availability status `In Stock`.

### TC-002 — Add a Product to the Cart

- **id:** `TC-002`
- **title:** User adds a product to the cart
- **feature:** Shopping cart
- **preconditions:**
  - the Automation Exercise website is available;
  - the `Blue Top` product exists in the catalog and is available for purchase;
  - the user's cart is empty;
  - the user is on the home page.
- **steps:**
  1. Navigate to the `Products` catalog.
  2. Search for the `Blue Top` product.
  3. Open the product details page.
  4. Click `Add to cart`.
  5. Click `View Cart` in the confirmation modal.
- **expected results:**
  1. The `Added!` confirmation is displayed.
  2. The `Shopping Cart` page is opened.
  3. The cart contains one `Blue Top` product.
  4. The product price is `Rs. 500`, the quantity is `1`, and the total is `Rs. 500`.

### TC-003 — Filter Women's Products by the Tops Category

- **id:** `TC-003`
- **title:** User filters products by Women → Tops
- **feature:** Product filtering by category
- **preconditions:**
  - the Automation Exercise website is available;
  - the `Women` section and the `Tops` category are available in the catalog;
  - the user is on the home page.
- **steps:**
  1. Navigate to the `Products` catalog.
  2. Expand the `Women` section.
  3. Select the `Tops` category.
- **expected results:**
  1. The `/category_products/2` category URL is opened.
  2. The `Women - Tops Products` heading is displayed.
  3. The results contain the `Blue Top` product.
  4. The results do not contain the `Men Tshirt` product.

### TC-004 — Filter Men's Products by the Tshirts Category

- **id:** `TC-004`
- **title:** User filters products by Men → Tshirts
- **feature:** Product filtering by category
- **preconditions:**
  - the Automation Exercise website is available;
  - the `Men` section and the `Tshirts` category are available in the catalog;
  - the user is on the home page.
- **steps:**
  1. Navigate to the `Products` catalog.
  2. Expand the `Men` section.
  3. Select the `Tshirts` category.
- **expected results:**
  1. The `/category_products/3` category URL is opened.
  2. The `Men - Tshirts Products` heading is displayed.
  3. The results contain the `Men Tshirt` product.
  4. The results do not contain the `Blue Top` product.

### TC-005 — Get the Product List via API

- **id:** `TC-005`
- **title:** API returns the list of products
- **feature:** Products API
- **preconditions:**
  - the Automation Exercise API is available;
  - the `Blue Top` product exists in the catalog.
- **steps:**
  1. Send a `GET` request to `/api/productsList`.
  2. Read the response body.
- **expected results:**
  1. The HTTP status is `200`.
  2. The response code is `200`.
  3. The response contains a non-empty `products` array.
  4. Every product contains `id`, `name`, `price`, `brand`, and `category`.
  5. The list contains the `Blue Top` product.

### TC-006 — Create a User via API

- **id:** `TC-006`
- **title:** API creates a new user
- **feature:** Users API
- **preconditions:**
  - the Automation Exercise API is available;
  - the generated email is not registered.
- **steps:**
  1. Generate valid user data with a unique email.
  2. Send a `POST` request to `/api/createAccount`.
  3. Delete the created user after validation.
- **expected results:**
  1. The HTTP status is `200`.
  2. The response code is `201`.
  3. The `User created!` message is returned.
  4. The created user is successfully deleted during cleanup.

### TC-007 — Reject Invalid Login Credentials

- **id:** `TC-007`
- **title:** API rejects login with invalid credentials
- **feature:** Users API
- **preconditions:**
  - the Automation Exercise API is available;
  - the supplied user does not exist.
- **steps:**
  1. Prepare an invalid email and password.
  2. Send a `POST` request to `/api/verifyLogin`.
- **expected results:**
  1. The HTTP status is `200`.
  2. The response code is `404`.
  3. The `User not found!` message is returned.

### TC-008 — Authorize a User via API

- **id:** `TC-008`
- **title:** API authorizes a registered user
- **feature:** Users API
- **preconditions:**
  - the Automation Exercise API is available;
  - a temporary user with a unique email is registered.
- **steps:**
  1. Send a `POST` request to `/api/verifyLogin` with valid credentials.
  2. Delete the temporary user after the test.
- **expected results:**
  1. The HTTP status is `200`.
  2. The response code is `200`.
  3. The `User exists!` message is returned.
  4. The temporary user is successfully deleted during fixture teardown.

### TC-009 — Register a User via UI

- **id:** `TC-009`
- **title:** User registers a new account
- **feature:** User registration
- **preconditions:**
  - the Automation Exercise website is available;
  - the generated email is not registered;
  - the user is on the home page.
- **steps:**
  1. Open the `Signup / Login` page.
  2. Enter a name and unique email address.
  3. Fill in the account information and address details.
  4. Click `Create Account`.
  5. Continue to the home page.
  6. Delete the test account.
- **expected results:**
  1. The `New User Signup!` form is displayed.
  2. The `Enter Account Information` form is displayed.
  3. The `Account Created!` confirmation is displayed.
  4. The header displays `Logged in as API Test User`.
  5. The `Account Deleted!` confirmation is displayed after cleanup.

### TC-010 — Log In with Correct Credentials

- **id:** `TC-010`
- **title:** User logs in with correct credentials
- **feature:** User login
- **preconditions:**
  - the Automation Exercise website and API are available;
  - a temporary user with a unique email is registered;
  - the user is on the home page.
- **steps:**
  1. Open the `Signup / Login` page.
  2. Enter the registered email and correct password.
  3. Click `Login`.
- **expected results:**
  1. The `Login to your account` form is displayed.
  2. The user is successfully authorized.
  3. The header displays the temporary user's name.
  4. The temporary user is deleted through the API during fixture teardown.

### TC-011 — Reject Incorrect Login Credentials

- **id:** `TC-011`
- **title:** User cannot log in with incorrect credentials
- **feature:** User login
- **preconditions:**
  - the Automation Exercise website is available;
  - the supplied credentials do not belong to a registered user;
  - the user is on the home page.
- **steps:**
  1. Open the `Signup / Login` page.
  2. Enter an invalid email and password.
  3. Click `Login`.
- **expected results:**
  1. The `Login to your account` form is displayed.
  2. The user remains unauthorized.
  3. The `Your email or password is incorrect!` message is displayed.

### TC-012 — Remove a Product from the Cart

- **id:** `TC-012`
- **title:** User removes a product from the cart
- **feature:** Shopping cart
- **preconditions:**
  - the Automation Exercise website is available;
  - the `Blue Top` product exists and is available for purchase;
  - the user's cart is empty;
  - the user is on the home page.
- **steps:**
  1. Find and open the `Blue Top` product.
  2. Add the product to the cart.
  3. Open the cart and verify that the product is present.
  4. Click the remove button for the product.
- **expected results:**
  1. The `Shopping Cart` page is opened.
  2. The cart initially contains the `Blue Top` product.
  3. The product row is removed from the cart.
  4. The cart contains no product rows.

### TC-013 — Subscribe on the Home Page

- **id:** `TC-013`
- **title:** User subscribes on the home page
- **feature:** Email subscription
- **preconditions:**
  - the Automation Exercise website is available;
  - the user is on the home page;
  - a unique valid email address is prepared.
- **steps:**
  1. Scroll to the footer of the home page.
  2. Verify that the `Subscription` section is displayed.
  3. Enter a valid email address.
  4. Click the subscription button.
- **expected results:**
  1. The subscription form is visible in the footer.
  2. The email is accepted.
  3. The `You have been successfully subscribed!` message is displayed.

### TC-014 — Add a Product Review

- **id:** `TC-014`
- **title:** User adds a review to a product
- **feature:** Product reviews
- **preconditions:**
  - the Automation Exercise website is available;
  - the selected product exists in the catalog;
  - valid reviewer data is prepared;
  - the user is on the home page.
- **steps:**
  1. Find and open the `Blue Top` product.
  2. Verify that the `Write Your Review` section is displayed.
  3. Enter the reviewer's name, email, and review text.
  4. Click the review submission button.
- **expected results:**
  1. The product details page is opened.
  2. The review form accepts the supplied data.
  3. The `Thank you for your review.` message is displayed.

### TC-015 — Verify an API Product through the UI

- **id:** `TC-015`
- **title:** Product returned by the API is available through the UI
- **feature:** Products API and product catalog UI
- **preconditions:**
  - the Automation Exercise website and API are available;
  - the `Blue Top` product exists in the product list;
  - the user is on the home page.
- **steps:**
  1. Request the product list through the API.
  2. Find the product with ID `1` in the API response.
  3. Use the returned product name to search through the UI.
  4. Open the product details page.
  5. Compare the displayed product data with the expected data.
- **expected results:**
  1. The API returns HTTP status `200` and response code `200`.
  2. The API response contains `Blue Top` with ID `1` and price `Rs. 500`.
  3. The UI search returns the same product.
  4. The product details page displays the correct name, category, price, and availability.

### TC-016 — Open the Home Page

- **id:** `TC-016`
- **title:** User opens the application home page
- **feature:** Application availability
- **preconditions:**
  - the Automation Exercise website is available.
- **steps:**
  1. Navigate to the application base URL.
- **expected results:**
  1. The page title is `Automation Exercise`.
  2. The application header and the `Home` link are displayed.
