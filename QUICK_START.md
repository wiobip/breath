# ⚡ Quick Start Guide - 5 минут до запуска

## 🎯 Минимальная установка (все 4 модуля)

### 1️⃣ Скопируйте файлы

Поместите папку `modules` в корень вашего проекта:

```
breathing-app/
└── modules/  ← ВСЕ файлы сюда
```

### 2️⃣ Добавьте в index.html

**В `<head>`:**

```html
<link rel="stylesheet" href="modules/mood-styles.css">
<link rel="stylesheet" href="modules/tracking-styles.css">
<link rel="stylesheet" href="modules/education-sos-styles.css">
```

**Перед `</body>`:**

```html
<!-- HTML элементы -->
<div id="moodOverlay"></div>
<div id="moodModal">
    <h2 id="moodTitle">Как вы себя чувствуете?</h2>
    <div id="moodGrid"></div>
    <button id="moodSkipBtn">Пропустить</button>
</div>

<div id="statsOverlay"></div>
<div id="statsModal"><div id="statsContent"></div></div>

<div id="eduOverlay"></div>
<div id="eduModal"><div id="eduContent"></div></div>

<button id="sosBtn" class="sos-floating-btn">🆘 SOS</button>
<div id="streakBadge" style="display:none;">🔥 0</div>

<!-- JS модули -->
<script src="modules/mood-module.js"></script>
<script src="modules/tracking-module.js"></script>
<script src="modules/education-module.js"></script>
<script src="modules/sos-module.js"></script>
<script src="modules/integration.js"></script>
```

### 3️⃣ Добавьте в app.js

В функции завершения практики:

```javascript
function finishPractice() {
    // ... ваш код ...
    
    // Добавьте это:
    window.emitPracticeComplete?.({
        pattern: appState.selectedPattern,
        cycles: appState.selectedCycles,
        completedCycles: appState.currentCycle,
        completed: true
    });
}
```

### 4️⃣ Готово! 🎉

Откройте приложение - все должно работать!

---

## ✅ Проверка

Откройте консоль (F12) - должны увидеть:

```
✓ Mood Check-in Module loaded
✓ Tracking & Statistics Module loaded
✓ Education Module loaded
✓ SOS Module loaded
✅ ALL MODULES INTEGRATED SUCCESSFULLY!
```

---

## 🎮 Что получили?

- ✅ Mood check-in автоматически при старте/финише
- ✅ Streak counter в header
- ✅ Кнопка статистики рядом с темой
- ✅ Кнопки "ℹ️" на каждом паттерне
- ✅ Floating SOS кнопка
- ✅ Автоматическое сохранение всех сессий

---

## 🚨 Проблемы?

**Модули не загружаются:**
- Проверьте пути к файлам
- Проверьте порядок скриптов

**HTML элементы не видны:**
- Убедитесь что CSS подключен
- Проверьте что элементы в HTML

**Данные не сохраняются:**
- Проверьте что LocalStorage работает
- Добавили ли вы `emitPracticeComplete`?

---

**Подробная документация:** README.md
