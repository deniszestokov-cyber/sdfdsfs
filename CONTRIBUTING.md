# Руководство по разработке PLAZMA

## 🎯 Философия проекта

PLAZMA - это не просто приложение, это целая экосистема для профессионального роста и развития. Мы стремимся создать платформу, которая:

- Помогает людям строить карьеру
- Объединяет профессионалов
- Упрощает поиск работы и проектов
- Предоставляет AI-инструменты
- Создает возможности для заработка

## 🏗️ Архитектура проекта

### Структура папок

```
src/
├── components/       # Переиспользуемые UI компоненты
│   ├── Badge.tsx    # Система бейджей
│   ├── Modal.tsx    # Модальные окна
│   └── Sidebar.tsx  # Боковое меню
├── pages/           # Страницы приложения
│   ├── HomePage.tsx
│   ├── ProfilePage.tsx
│   ├── JobsPage.tsx
│   └── ...
├── store/           # Управление состоянием (Zustand)
│   └── useStore.ts
├── types/           # TypeScript типы
│   └── index.ts
├── utils/           # Утилиты и хелперы
│   └── mockData.ts
├── App.tsx          # Главный компонент
├── main.tsx         # Точка входа
└── index.css        # Глобальные стили
```

## 🎨 Стандарты кода

### TypeScript

```typescript
// ✅ Хорошо: Явные типы
interface UserProps {
  user: User;
  onUpdate: (user: User) => void;
}

// ❌ Плохо: any типы
function updateUser(data: any) {
  // ...
}
```

### React компоненты

```typescript
// ✅ Хорошо: Функциональные компоненты с типами
export const UserCard = ({ user }: { user: User }) => {
  return <div>{user.fullName}</div>;
};

// ❌ Плохо: Компоненты без типов
export const UserCard = ({ user }) => {
  return <div>{user.fullName}</div>;
};
```

### Стили

```typescript
// ✅ Хорошо: Tailwind классы
<div className="glass rounded-2xl p-6 hover:bg-white/10 transition-all">

// ❌ Плохо: Inline стили
<div style={{ background: 'rgba(255,255,255,0.05)', padding: '24px' }}>
```

## 🎨 Дизайн система

### Цвета

```javascript
// Основные цвета
primary: purple-600 to pink-600
secondary: blue-600 to cyan-600
success: green-500 to emerald-500
warning: yellow-500 to amber-500
error: red-500 to pink-500

// Градиенты
gradient-text: from-purple-400 via-pink-500 to-red-500
```

### Компоненты

```javascript
// Кнопки
<button className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-xl hover:opacity-90 transition-all">

// Карточки
<div className="glass rounded-2xl p-6">

// Инпуты
<input className="w-full bg-white/5 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500">
```

## 📝 Соглашения по именованию

### Файлы

```
// Компоненты: PascalCase
UserProfile.tsx
JobCard.tsx

// Утилиты: camelCase
formatDate.ts
apiClient.ts

// Типы: PascalCase
User.ts
types/index.ts
```

### Переменные и функции

```typescript
// camelCase для переменных и функций
const currentUser = useStore((state) => state.currentUser);
const handleSubmit = () => {};

// PascalCase для компонентов и типов
const UserCard = () => {};
interface UserProps {}
```

## 🔄 Git workflow

### Ветки

```bash
main          # Продакшен код
develop       # Разработка
feature/*     # Новые функции
bugfix/*      # Исправления багов
hotfix/*      # Срочные исправления
```

### Коммиты

```bash
# Формат: <тип>: <описание>

feat: добавлена страница профиля
fix: исправлена ошибка в навигации
style: обновлены стили кнопок
refactor: рефакторинг компонента Modal
docs: обновлена документация
test: добавлены тесты для JobsPage
```

### Типы коммитов

- `feat`: новая функция
- `fix`: исправление бага
- `style`: изменения стилей
- `refactor`: рефакторинг кода
- `docs`: документация
- `test`: тесты
- `chore`: рутинные задачи

## 🧪 Тестирование

### Unit тесты

```typescript
// Пример теста компонента
import { render, screen } from '@testing-library/react';
import { UserCard } from './UserCard';

test('отображает имя пользователя', () => {
  const user = { fullName: 'Иван Иванов' };
  render(<UserCard user={user} />);
  expect(screen.getByText('Иван Иванов')).toBeInTheDocument();
});
```

## 📦 Добавление новых зависимостей

```bash
# Перед добавлением новой зависимости:
# 1. Проверьте, нет ли уже похожей
# 2. Убедитесь, что она активно поддерживается
# 3. Проверьте размер пакета

npm install <package-name>
```

## 🐛 Отладка

### React DevTools

```bash
# Установите расширение React DevTools
# Chrome: https://chrome.google.com/webstore
# Firefox: https://addons.mozilla.org
```

### Console.log

```typescript
// ✅ Хорошо: Информативные логи
console.log('User data:', { user, timestamp: Date.now() });

// ❌ Плохо: Бесполезные логи
console.log('test');
```

## 🚀 Деплой

### Подготовка

```bash
# 1. Проверьте код
npm run lint

# 2. Соберите проект
npm run build

# 3. Протестируйте сборку
npm run preview
```

### Окружения

```bash
# Development
VITE_API_URL=http://localhost:3000

# Production
VITE_API_URL=https://api.plazma.app
```

## 📚 Полезные ресурсы

### Документация

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Zustand](https://github.com/pmndrs/zustand)

### Инструменты

- [VS Code](https://code.visualstudio.com/)
- [React DevTools](https://react.dev/learn/react-developer-tools)
- [Figma](https://www.figma.com/)

## 💡 Лучшие практики

### Производительность

```typescript
// ✅ Используйте useMemo для тяжелых вычислений
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(data);
}, [data]);

// ✅ Используйте useCallback для функций
const handleClick = useCallback(() => {
  // ...
}, [dependency]);
```

### Доступность

```typescript
// ✅ Добавляйте aria-labels
<button aria-label="Закрыть модальное окно">
  <X />
</button>

// ✅ Используйте семантические теги
<nav>
  <ul>
    <li><a href="/">Главная</a></li>
  </ul>
</nav>
```

### Безопасность

```typescript
// ✅ Валидируйте пользовательский ввод
const sanitizedInput = DOMPurify.sanitize(userInput);

// ✅ Используйте HTTPS
// ✅ Храните токены безопасно
// ✅ Не коммитьте секреты в Git
```

## 🤝 Код ревью

### Чек-лист

- [ ] Код соответствует стандартам проекта
- [ ] Нет console.log в продакшен коде
- [ ] Добавлены необходимые типы
- [ ] Компоненты переиспользуемые
- [ ] Нет дублирования кода
- [ ] Добавлены комментарии где нужно
- [ ] Код протестирован

## 📞 Контакты

Если у вас есть вопросы:

- Email: dev@plazma.app
- Telegram: @plazma_dev
- Discord: PLAZMA Community

## 📄 Лицензия

Proprietary - PLAZMA © 2024

---

Спасибо за вклад в развитие PLAZMA! 🚀
