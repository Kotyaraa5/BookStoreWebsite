# ReadWell — Интернет-магазин книг

Курсовой проект. Полноценное веб-приложение «магазин книг» с клиентским SPA, REST API, админ-панелью и системой отзывов.

---

## Общая информация

| Параметр | Значение |
|----------|----------|
| **Название** | ReadWell |
| **Тип** | Интернет-магазин книг (электронные + бумажные) |
| **Клиент** | React 18 SPA |
| **Сервер** | Laravel 11 REST API |
| **База данных** | SQLite (локально) / MySQL (production) |
| **Авторизация** | JWT (php-open-source-saver/jwt-auth) |
| **Документация API** | Swagger / OpenAPI (l5-swagger) |

---

## Структура репозитория

```
newreadwell/
├── backend/                    # Laravel 11 API
│   ├── app/
│   │   ├── Http/Controllers/   # Auth, Books, Cart, Favorites, Purchases, Upload, Admin, Review
│   │   ├── Models/             # User, Book, Category, CartItem, Favorite, Purchase, Review, ActivityLog
│   │   └── Traits/             # LogsActivity, RecalculatesRating
│   ├── database/
│   │   ├── migrations/           # Все таблицы (users, books, cart_items, purchases, reviews...)
│   │   └── seeders/              # AdminSeeder, BookSeeder, CategorySeeder
│   ├── routes/api.php            # REST API endpoints
│   └── tests/Feature/            # PHPUnit-тесты
│
├── frontend/                   # React 18 (Create React App)
│   ├── src/
│   │   ├── components/           # BookCard, CartItem, Header, Footer, Toast, ReviewForm, ReviewList, DeliveryMap
│   │   ├── context/            # AuthContext, CartContext, FavoritesContext, PurchasesContext
│   │   ├── pages/              # Home, Shop, BookDetails, Cart, Login, Profile, MyBooks, Admin*
│   │   ├── api/                # Axios instance, API wrappers
│   │   └── utils/              # delivery.js (Haversine, расчёт срока)
│   └── build/                  # Production-сборка
│
├── database/
│   └── database.sqlite         # Локальная SQLite
│
└── README.md                   # Этот файл
```

---

## Функционал

### Для покупателя
- **Каталог книг** с фильтрами (поиск, категория, новинки, рекомендуемые), пагинация
- **Карточка книги**: обложки, описание, цены (электронная / бумажная), отзывы
- **Отзывы**: оценка 1–5 + текст, только после покупки книги, возможность редактировать свой отзыв
- **Корзина**: две независимые корзины — «Купить онлайн» и «Заказать доставку»
- **Карта доставки**: Leaflet + OpenStreetMap, выбор точки кликом, автоподстановка адреса, расчёт расстояния от Новороссийска и срока доставки
- **Избранное** и **Мои книги** (доступ к купленным PDF)
- **Профиль пользователя**: имя, аватар, загрузка фото

### Для администратора
- **Dashboard**: статистика (книги, пользователи, заказы, выручка), последние заказы
- **Управление книгами**: CRUD + загрузка обложек и PDF
- **Управление отзывами**: просмотр всех отзывов, удаление
- **Логи активности**: аудит действий админа
- **Просмотр точек доставки** на карте из заказов

---

## Технологии

### Backend
| Технология | Версия | Назначение |
|------------|--------|------------|
| PHP | 8.2+ | Язык |
| Laravel | 11.x | Фреймворк |
| JWT Auth | 2.7 | Аутентификация |
| Swagger | 8.6 | API-документация |
| PHPUnit | 11.x | Тестирование |

### Frontend
| Технология | Версия | Назначение |
|------------|--------|------------|
| React | 18.2 | UI-фреймворк |
| React Router | 6.20 | Маршрутизация |
| Axios | 1.16 | HTTP-клиент |
| Leaflet | 1.9 + react-leaflet@4 | Карты |

### Инфраструктура
- **Хостинг**: shared hosting (sweb), PHP 8.3 + Apache
- **БД**: SQLite (локально) / MySQL (production)
- **Симлинк**: `public_html/storage -> backend/storage/app/public`

---

## Установка и запуск

### 1. Клонирование
```bash
git clone <repo-url>
cd newreadwell
```

### 2. Backend (Laravel)
```bash
cd backend
composer install

cp .env.example .env
# Отредактируй .env: APP_URL, DB_*, JWT_SECRET

php artisan key:generate
php artisan jwt:secret --force
php artisan migrate
php artisan db:seed

php artisan serve        # localhost:8000
```

### 3. Frontend (React)
```bash
cd frontend
npm install
npm start              # localhost:3000
```

### 4. Production-сборка
```bash
cd frontend
npm run build
# Содержимое build/ залить на хостинг
```

### 5. На хостинге (shared hosting)
```bash
cd ~/backend
php8.3 artisan migrate --force
php8.3 artisan storage:link
php8.3 artisan route:clear
php8.3 artisan config:clear
php8.3 artisan cache:clear
```

**Важно:** в корне сайта (`public_html/`) создать симлинк:
```bash
cd ~/public_html
ln -s /home/.../backend/storage/app/public storage
```

---

## API Endpoints (основные)

| Метод | Путь | Описание |
|-------|------|----------|
| POST | `/api/register` | Регистрация |
| POST | `/api/login` | Авторизация |
| GET | `/api/me` | Текущий пользователь |
| GET | `/api/books` | Список книг (с фильтрами) |
| GET | `/api/books/{id}` | Детали книги |
| GET | `/api/books/{id}/reviews` | Отзывы на книгу |
| POST | `/api/books/{id}/reviews` | Оставить отзыв |
| PUT | `/api/reviews/{id}` | Редактировать отзыв |
| DELETE | `/api/admin/reviews/{id}` | Удалить отзыв (admin) |
| GET | `/api/cart` | Корзина |
| POST | `/api/cart/add` | Добавить в корзину |
| POST | `/api/purchases` | Оформить покупку |
| POST | `/api/upload` | Загрузка файла |

---

## Особенности хостинга

Проект развёрнут на shared-хостинге с поддоменом `api.*` для бэкенда. Laravel генерирует URL-ы с `index.php`, что ломает прямые ссылки на файлы `storage`. Все сгенерированные URL проходят через хелпер `storageUrl()`, который чистит путь до вида `/storage/...`.

---

## Лицензия

MIT
