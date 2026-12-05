# Baitech — фронтенд (baitech.kg)

Next.js 16 (App Router), React 19, React Query, axios, i18next (ru / en / ky), SCSS + Tailwind.

## Запуск

```bash
npm ci
cp .env.example .env.local   # заполнить значения
npm run dev                  # разработка, http://localhost:3000
npm run build && npm start   # прод
```

Для локальной разработки с боевым API поставьте `NEXT_PUBLIC_USE_PROXY=1` в `.env.local`:
запросы пойдут через прокси `/backend/` (обход CORS на localhost).

## Структура

```
src/
  app/                 страницы (маршруты). Только тонкие page.jsx / layout.jsx
    (main)/            сайт: главная, каталог, товар, корзина, решения, курс...
    (auth)/            вход, регистрация, восстановление пароля
    (admin)/           админка
    api/course-apply/  приём заявок на курс (WhatsApp + Telegram)
  components/
    layout/            шапка, навигация, подвал, поиск, меню каталога, плавающие кнопки
    home/              блоки главной страницы
    catalog/           каталог и фильтры
    product/           страница товара
    cart/              корзина, оформление и гостевые заказы
    solution/          страницы «Решения» (pages/ — страницы, styles/ — стили по разделам)
    courses/           лендинг курса
    about/             «О компании»
    info/              бренды, гарантия, сертификаты, политика, условия
    auth/  profile/  admin/
    ui/                общие мелкие компоненты
  lib/                 работа с API по разделам (api/ + hooks/)
    api/client.js      axios-клиент для браузера
    api/server.js      запросы к API с сервера Next.js (SEO)
  providers/           React Query, i18n, уведомления
  locales/             переводы ru / en / kg
assets/                картинки, которые импортируются в компоненты
public/                файлы, доступные по прямой ссылке
```

## SEO — правила, которые нельзя ломать

- Не ставить `alternates.canonical` в корневом `src/app/layout.jsx`: он наследуется всеми страницами.
- Все адреса со слешем на конце (`trailingSlash: true`): `/productdetail/123/`.
- `robots.txt` и `sitemap.xml` отдаёт бэкенд. Не возвращать `robots.js` / `sitemap.js` во фронт.
- Не добавлять в Schema.org рейтинг и отзывы, которых нет на сайте.
- Мета-теги товаров и категорий — только серверные (`generateMetadata`).
- Серверные запросы к API — через `getServerJSON` из `src/lib/api/server.js` (`INTERNAL_API_URL`).
- Один `h1` на странице товара — название товара. У фото товаров — `alt` с названием.

## Деплой

Сайт работает как Node-сервер (`next start`) за nginx, это не статический экспорт.
Собирать на сервере из git, а не из zip-архива: при упаковке на Windows ломаются
имена папок вроде `[id]` (становятся `%5Bid%5D`), и страницы товаров перестают открываться.

```bash
git pull
npm ci
npm run build
pm2 restart baitech-front   # или: npx next start -p 3000
```

Проверка после деплоя (с сервера):

```bash
R="--resolve baitech.kg:443:127.0.0.1 -sk"
curl $R -A Googlebot https://baitech.kg/productdetail/3959/ | grep -oE '<title>[^<]*|rel="canonical" href="[^"]*|"@type":"Product"'
curl $R https://baitech.kg/about/ | grep -c 'rel="canonical" href="https://baitech.kg"'   # должно быть 0
```
