# 🚀 DEPLOYMENT GUIDE - Breathing App v7.5

## Быстрый старт

### Вариант 1: Локальный запуск
```bash
# Просто откройте index.html в браузере
open index.html  # macOS
start index.html # Windows
xdg-open index.html # Linux
```

### Вариант 2: Локальный веб-сервер
```bash
# Python 3
python3 -m http.server 8000

# Node.js (http-server)
npx http-server -p 8000

# PHP
php -S localhost:8000

# Затем откройте: http://localhost:8000
```

### Вариант 3: Telegram Web App

1. Создайте бота через @BotFather
2. Получите токен
3. Загрузите файлы на хостинг (см. ниже)
4. Настройте Web App URL через @BotFather:
   ```
   /newapp
   /setmenubutton
   ```
5. Укажите URL вашего приложения

## 📦 Развертывание на хостинге

### GitHub Pages (бесплатно)
```bash
# 1. Создайте репозиторий на GitHub
# 2. Загрузите файлы
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/breathing-app.git
git push -u origin main

# 3. Включите GitHub Pages в настройках репозитория
# Settings → Pages → Source: main branch

# 4. Ваше приложение будет доступно по адресу:
# https://username.github.io/breathing-app/
```

### Netlify (бесплатно)
```bash
# 1. Установите Netlify CLI
npm install -g netlify-cli

# 2. Войдите в аккаунт
netlify login

# 3. Разверните
netlify deploy --prod

# Или через веб-интерфейс:
# - Перетащите папку на netlify.com/drop
```

### Vercel (бесплатно)
```bash
# 1. Установите Vercel CLI
npm install -g vercel

# 2. Разверните
vercel --prod

# Или через веб-интерфейс:
# - Импортируйте репозиторий на vercel.com
```

### CloudFlare Pages (бесплатно)
```bash
# 1. Войдите в CloudFlare Dashboard
# 2. Pages → Create a project
# 3. Connect to Git или Upload assets
# 4. Настройки: Build command: (none), Output directory: /
```

## 🔧 Настройка для продакшена

### 1. Минификация (опционально)
```bash
# Установите зависимости
npm install -g html-minifier clean-css-cli terser

# Минифицируйте
html-minifier --collapse-whitespace --remove-comments index.html -o index.min.html
cleancss -o styles.min.css styles.css
terser app.js -o app.min.js -c -m
```

### 2. Кеширование
Добавьте в корень файл `.htaccess` (для Apache):
```apache
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType text/html "access plus 0 seconds"
</IfModule>
```

Или `_headers` (для Netlify/Vercel):
```
/*.css
  Cache-Control: public, max-age=31536000, immutable
/*.js
  Cache-Control: public, max-age=31536000, immutable
/index.html
  Cache-Control: public, max-age=0, must-revalidate
```

### 3. HTTPS
Все современные хостинги (GitHub Pages, Netlify, Vercel, CloudFlare) автоматически предоставляют HTTPS.

### 4. PWA (Progressive Web App)
Добавьте `manifest.json` в корень:
```json
{
  "name": "Дыхательная практика",
  "short_name": "Дыхание",
  "description": "Приложение для дыхательных практик",
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#ff8b5f",
  "background_color": "#ffffff",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

Добавьте в `<head>` в `index.html`:
```html
<link rel="manifest" href="/manifest.json">
<meta name="theme-color" content="#ff8b5f">
```

## 🔐 Безопасность

### Content Security Policy
Добавьте в `<head>`:
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' https://telegram.org; 
               style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; 
               font-src 'self' https://fonts.gstatic.com;">
```

### Telegram Web App безопасность
```javascript
// Проверка данных пользователя
if (window.Telegram?.WebApp) {
    const initData = window.Telegram.WebApp.initData;
    // Отправьте initData на бэкенд для верификации
}
```

## 📊 Аналитика (опционально)

### Google Analytics
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Yandex Metrica
```html
<script type="text/javascript">
   (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
   m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
   (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
   ym(XXXXXX, "init", {clickmap:true, trackLinks:true, accurateTrackBounce:true, webvisor:true});
</script>
```

## 🧪 Тестирование

### Перед развертыванием:
1. Откройте `TEST_SUITE.html`
2. Запустите все тесты
3. Проверьте на мобильных устройствах
4. Проверьте в разных браузерах

### Инструменты:
- Chrome DevTools (F12)
- Lighthouse (Performance, Accessibility, Best Practices, SEO)
- Mobile simulator в DevTools
- Real device testing

## 📱 Telegram Bot настройка

### Минимальный бот для Web App:
```python
from telegram import Update, WebAppInfo, KeyboardButton, ReplyKeyboardMarkup
from telegram.ext import Application, CommandHandler, ContextTypes

async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    keyboard = [[KeyboardButton(
        text="Открыть приложение",
        web_app=WebAppInfo(url="https://your-domain.com")
    )]]
    await update.message.reply_text(
        "Нажмите кнопку ниже:",
        reply_markup=ReplyKeyboardMarkup(keyboard, resize_keyboard=True)
    )

app = Application.builder().token("YOUR_BOT_TOKEN").build()
app.add_handler(CommandHandler("start", start))
app.run_polling()
```

## 🐛 Отладка

### Включение логов:
Откройте консоль браузера (F12) и проверьте:
```
✓ Telegram WebApp ready
✓ All modules loaded
✓ Onboarding initialized
✓ App ready - v7.5 Production
```

### Проблемы и решения:

**Проблема:** Белый экран
**Решение:** Проверьте консоль на ошибки, убедитесь что все файлы загружены

**Проблема:** Онбординг не показывается
**Решение:** Очистите localStorage или откройте в режиме инкогнито

**Проблема:** Кнопки не работают
**Решение:** Проверьте что app.js загружен и нет ошибок в консоли

**Проблема:** Telegram API не работает
**Решение:** Убедитесь что скрипт telegram-web-app.js загружен

## 📝 Контрольный список перед продакшеном

- [ ] Все тесты пройдены
- [ ] Проверено на мобильных устройствах
- [ ] Lighthouse score > 90
- [ ] HTTPS включен
- [ ] Manifest.json добавлен
- [ ] Иконки добавлены
- [ ] Аналитика настроена (опционально)
- [ ] CSP настроен
- [ ] Кеширование настроено
- [ ] Документация обновлена

## 🎉 Готово!

Ваше приложение готово к продакшену!

### Полезные ссылки:
- Telegram Web Apps: https://core.telegram.org/bots/webapps
- GitHub Pages: https://pages.github.com/
- Netlify: https://www.netlify.com/
- Vercel: https://vercel.com/
- CloudFlare Pages: https://pages.cloudflare.com/
