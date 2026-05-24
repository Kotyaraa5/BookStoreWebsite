#!/bin/bash
set -e

echo "=== ReadWell Backend Deployment Script ==="

# Проверка PHP 8.3
if ! command -v php8.3 &> /dev/null; then
    echo "ОШИБКА: php8.3 не найден. Убедитесь, что /usr/bin/php8.3 доступен."
    exit 1
fi

PHP_VERSION=$(php8.3 -v | head -n 1)
echo "Найден PHP: $PHP_VERSION"

# Установка Composer если нет
if [ ! -f "composer.phar" ]; then
    echo "Скачивание Composer..."
    curl -sS https://getcomposer.org/installer | php8.3
    mv composer.phar composer.phar
fi

COMPOSER_VERSION=$(php8.3 composer.phar --version)
echo "Composer: $COMPOSER_VERSION"

# Установка зависимостей
echo "Установка зависимостей..."
php8.3 composer.phar install --no-dev --optimize-autoloader --no-interaction

# Копирование .env
echo "Настройка .env..."
if [ ! -f ".env" ]; then
    cp .env.production .env
    echo "ВНИМАНИЕ: Отредактируйте .env и вставьте ваш пароль MySQL в DB_PASSWORD="
fi

# Права на storage/bootstrap
echo "Настройка прав..."
chmod -R 775 storage
chmod -R 775 bootstrap/cache

# Генерация ключей
echo "Генерация ключей..."
php8.3 artisan key:generate --force
php8.3 artisan jwt:secret --force

# Очистка кэшей (важно после изменения маршрутов / конфигов)
echo "Очистка кэшей..."
php8.3 artisan route:clear
php8.3 artisan config:clear
php8.3 artisan cache:clear
php8.3 artisan view:clear

# Миграции и сидеры
echo "Запуск миграций..."
php8.3 artisan migrate --force
php8.3 artisan db:seed --force

# Ссылка storage -> public
if [ ! -L "public/storage" ]; then
    php8.3 artisan storage:link
fi

# Swagger
echo "Генерация Swagger документации..."
php8.3 artisan l5-swagger:generate

echo "=== Готово! ==="
echo "API доступно по адресу: https://1stzone.online/api/"
echo "Swagger UI: https://1stzone.online/api/documentation"
