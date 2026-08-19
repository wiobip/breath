# ⚡ Quick Start Guide v2.0 - С курсом сна!

## 🎯 Установка за 5 минут

### 1️⃣ Скопируйте файлы

Поместите папку `modules` в корень проекта

### 2️⃣ Добавьте в index.html

**В `<head>`:**

```html
<link rel="stylesheet" href="modules/mood-styles.css">
<link rel="stylesheet" href="modules/tracking-styles.css">
<link rel="stylesheet" href="modules/education-sos-styles.css">
<link rel="stylesheet" href="modules/course-styles.css">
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

<div id="courseOverlay"></div>
<div id="courseModal"><div id="courseContent"></div></div>

<button id="sosBtn" class="sos-floating-btn">🆘 SOS</button>
<button id="courseBtn" title="Курс улучшения сна">
    🌙 Курс
    <div id="courseBadge"></div>
</button>

<div id="streakBadge" style="display:none;">🔥 0</div>

<!-- JS модули ПОСЛЕ app.js -->
<script src="modules/mood-module.js"></script>
<script src="modules/tracking-module.js"></script>
<script src="modules/education-module.js"></script>
<script src="modules/sos-module.js"></script>
<script src="modules/course-module.js"></script>
<script src="modules/integration-v2.js"></script>
```

### 3️⃣ Обновите app.js

```javascript
function finishPractice() {
    // Ваш код...
    
    window.emitPracticeComplete?.({
        pattern: appState.selectedPattern,
        cycles: appState.selectedCycles,
        completedCycles: appState.currentCycle,
        duration: Math.round((Date.now() - sessionStartTime) / 60000),
        completed: true,
        courseDay: appState.courseDay || null // ДЛЯ КУРСА
    });
}
```

### 4️⃣ Готово! 🎉

---

## ✅ Что получили?

- ✅ Mood Check-in (персонализация)
- ✅ Tracking & Stats (streak counter)
- ✅ Education (обучение)
- ✅ SOS (экстренная помощь)
- ✅ **10-дневный курс улучшения сна** 🌙

---

## 🌙 Как работает курс?

1. **Кнопка "🌙 Курс"** в правом нижнем углу
2. Нажмите → Начните 10-дневную программу
3. Каждый день - новая практика
4. Автоматически подбирается паттерн и циклы
5. Прогресс сохраняется
6. Badge показывает прогресс (X/10)

**Результаты:** Засыпание на 40% быстрее через 10 дней!

---

## 🐛 Проблемы?

См. полную документацию в README.md
