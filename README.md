# Aska Store

Проект интернет-магазина, реализованного на **Next.js (App Router)** с использованием **React**, **React Query**, **Zustand** для управления состоянием и **TailwindCSS** для стилизации.

---

## 🔹 Архитектура

Проект построен по модульной архитектуре с разделением на **features**, **widgets**, **entities** и **shared**. Это помогает легко масштабировать проект, переиспользовать компоненты и держать код чистым.

### 1. `app/`

Основные страницы приложения (Next.js App Router):

- `app/page.tsx` и `app/products/page.tsx` — страница со списком продуктов
- `app/products/[id]/page.tsx` — страница деталей продукта
- `app/cart/page.tsx` — корзина пользователя

Здесь находятся **страницы** и **layout**.

---

### 2. `features/`

Функциональные модули, которые содержат логику и UI, относящиеся к отдельной функции:

- `features/add-to-cart/` — кнопка добавления товара в корзину (`AddToCartButton`) и связанный state через `Zustand`
- `features/filters/` — хук `useProductsFilters` для управления фильтрами, поиском, сортировкой и пагинацией
- `features/products/` - хук `useProductsQuery` для управления запросом

**Особенность:** здесь можно размещать как **UI компоненты**, так и **hooks/logic**, специфичные для функции.

---

### 3. `widgets/`

Переиспользуемые компоненты визуального интерфейса, которые могут использоваться в разных частях приложения:

- `widgets/product-list/`— компонент отрисовки списка продуктов

- `widgets/product/` — компонент отрисовки продукта

- `widgets/pagination/` — компонент красивой пагинации с переходом по страницам

- `widgets/cart/` — визуализация корзины (список товаров)

- `widgets/navbar` - navbar для всего приложения

- `widget/filters` - фильтры для поиска товаров

**Особенность:** это чистые UI-компоненты, без специфической бизнес-логики.

---

### 4. `entities/`

Сущности приложения с их состоянием:

- `entities/cart/model/cart.store.ts` — Zustand store для корзины

**Особенность:** хранение данных и логики, связанной с сущностью.

---

### 5. `shared/`

Общие ресурсы, используемые в проекте:

- `shared/api/` — функции для работы с API:
  - `getProducts`, `getProductById`, `getCategories`
- `shared/types/` — типы TypeScript для сущностей (Product, Category)
- `shared/lib/` - `query-client` конфигурация по умолчанию

---

### 🔹 Принципы разработки

1. **Модульность и переиспользуемость:**
   - UI-компоненты в `widgets`, логика в `features`.
2. **React Query:** для асинхронных данных и кеширования.
3. **Zustand:** для локального состояния корзины.
4. **TailwindCSS:** быстрый и гибкий подход к стилизации.
5. **Next.js App Router:** динамические страницы и роутинг.
6. **Typescript:** строгая типизация всех сущностей.

---

### 🔹 Как структура связана между собой

```text
app/
├─ products/
│  ├─ page.tsx             # список продуктов
│  └─ [id]/page.tsx        # детали продукта
├─ cart/page.tsx           # корзина
features/
├─ add-to-cart/            # кнопка + логика
├─ filters/                # хук для фильтров и поиска
├─ products/               # хук для запросов
entities/
├─ cart/                   # Zustand store
widgets/
├─ product-list/           # ProductsList + skeleton
├─ product/                # Product, Product detail, skeleton
├─ pagination/             # Пагинация
├─ navbar/                 # Navbar
├─ filters/                # фильтры и поиск
├─ cart/                   # корзина
shared/
├─ api/                    # функции fetch
├─ types/                  # Product, Category
├─ lib/                    # конфигурация
```
