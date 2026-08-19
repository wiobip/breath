/**
 * MOOD CHECK-IN MODULE v1.0
 * Модуль персонализации с проверкой настроения
 * 
 * Подключение:
 * 1. Добавить HTML элементы из mood-html-snippet.txt
 * 2. Добавить стили из mood-styles.css
 * 3. Подключить этот файл: <script src="mood-module.js"></script>
 */

'use strict';

// ==========================================
// MOODS DATA
// ==========================================

const MOODS = {
    calm: { 
        name: 'Спокойно', 
        icon: '😌', 
        color: '#4CAF50', 
        patterns: ['coherent', 'calm', 'box'] 
    },
    stressed: { 
        name: 'Стресс', 
        icon: '😰', 
        color: '#FF9800', 
        patterns: ['calm', 'sos', '478'] 
    },
    anxious: { 
        name: 'Тревога', 
        icon: '😨', 
        color: '#F44336', 
        patterns: ['sos', 'calm', '478'] 
    },
    tired: { 
        name: 'Усталость', 
        icon: '😴', 
        color: '#9C27B0', 
        patterns: ['478', 'energy', 'calm'] 
    },
    energized: { 
        name: 'Энергичн', 
        icon: '😄', 
        color: '#FF5722', 
        patterns: ['energy', 'wimhof', 'box'] 
    },
    unfocused: { 
        name: 'Рассеян', 
        icon: '😵‍💫', 
        color: '#795548', 
        patterns: ['box', 'coherent', 'energy'] 
    },
    overwhelmed: { 
        name: 'Перегруз', 
        icon: '🤯', 
        color: '#E91E63', 
        patterns: ['sos', 'calm', 'coherent'] 
    },
    neutral: { 
        name: 'Нейтрально', 
        icon: '😐', 
        color: '#607D8B', 
        patterns: ['coherent', 'box', 'calm'] 
    }
};

// ==========================================
// MOOD CONTROLLER
// ==========================================

class MoodController {
    constructor() {
        this.currentMoodBefore = null;
        this.currentMoodAfter = null;
        this.elements = {};
        this.onMoodSelected = null; // Callback
        this.init();
    }

    init() {
        // Получаем элементы DOM
        this.elements.overlay = document.getElementById('moodOverlay');
        this.elements.modal = document.getElementById('moodModal');
        this.elements.title = document.getElementById('moodTitle');
        this.elements.grid = document.getElementById('moodGrid');
        this.elements.skipBtn = document.getElementById('moodSkipBtn');

        if (!this.elements.overlay || !this.elements.modal) {
            console.warn('⚠️ Mood module: HTML elements not found. Add mood-html-snippet.txt to your HTML.');
            return;
        }

        // События
        this.elements.overlay.addEventListener('click', (e) => {
            if (e.target === this.elements.overlay) {
                this.hide();
            }
        });

        if (this.elements.skipBtn) {
            this.elements.skipBtn.addEventListener('click', () => {
                this.skip();
            });
        }

        this.buildMoodGrid();
        console.log('✓ Mood Check-in Module initialized');
    }

    buildMoodGrid() {
        if (!this.elements.grid) return;

        this.elements.grid.innerHTML = '';
        
        Object.entries(MOODS).forEach(([key, mood]) => {
            const btn = document.createElement('button');
            btn.className = 'mood-btn';
            btn.setAttribute('data-mood', key);
            btn.innerHTML = `
                <span class="mood-icon">${mood.icon}</span>
                <span class="mood-name">${mood.name}</span>
            `;
            btn.style.setProperty('--mood-color', mood.color);
            
            btn.addEventListener('click', () => {
                this.selectMood(key);
            });
            
            this.elements.grid.appendChild(btn);
        });
    }

    show(type = 'before') {
        this.currentType = type;
        
        if (this.elements.title) {
            this.elements.title.textContent = type === 'before' 
                ? 'Как вы себя чувствуете?' 
                : 'Как вы себя чувствуете сейчас?';
        }

        if (this.elements.skipBtn) {
            this.elements.skipBtn.style.display = type === 'before' ? 'block' : 'none';
        }

        this.elements.overlay?.classList.add('active');
        this.elements.modal?.classList.add('active');

        // Анимация появления кнопок
        setTimeout(() => {
            const buttons = this.elements.grid.querySelectorAll('.mood-btn');
            buttons.forEach((btn, index) => {
                setTimeout(() => {
                    btn.style.opacity = '0';
                    btn.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        btn.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
                        btn.style.opacity = '1';
                        btn.style.transform = 'scale(1)';
                    }, 50);
                }, index * 50);
            });
        }, 100);
    }

    hide() {
        this.elements.overlay?.classList.remove('active');
        this.elements.modal?.classList.remove('active');
    }

    selectMood(moodKey) {
        const mood = MOODS[moodKey];
        if (!mood) return;

        // Визуальная обратная связь
        const selectedBtn = this.elements.grid.querySelector(`[data-mood="${moodKey}"]`);
        if (selectedBtn) {
            selectedBtn.style.transform = 'scale(1.1)';
            setTimeout(() => {
                selectedBtn.style.transform = 'scale(1)';
            }, 200);
        }

        if (this.currentType === 'before') {
            this.currentMoodBefore = moodKey;
            this.handleMoodBefore(moodKey, mood);
        } else {
            this.currentMoodAfter = moodKey;
            this.handleMoodAfter(moodKey, mood);
        }

        this.hide();
    }

    handleMoodBefore(moodKey, mood) {
        console.log('📊 Mood before:', moodKey);

        // Показываем рекомендации
        this.showRecommendations(mood.patterns);

        // Уведомление
        this.showNotification(
            `${mood.icon} Для вашего настроения рекомендуем: ${mood.patterns.slice(0, 2).join(', ')}`,
            'info'
        );

        // Callback для интеграции с основным приложением
        if (this.onMoodSelected) {
            this.onMoodSelected('before', moodKey, mood);
        }
    }

    handleMoodAfter(moodKey, mood) {
        console.log('📊 Mood after:', moodKey);

        // Определяем улучшилось ли настроение
        const improved = this.isMoodImproved(this.currentMoodBefore, moodKey);
        
        let message = '';
        let type = 'info';

        if (improved) {
            message = '🎉 Отлично! Ваше настроение улучшилось!';
            type = 'success';
            this.showConfetti();
        } else if (this.currentMoodBefore === moodKey) {
            message = '✨ Вы сохранили стабильное состояние!';
            type = 'success';
        } else {
            message = '💪 Продолжайте практику для лучших результатов!';
            type = 'info';
        }

        this.showNotification(message, type);

        // Callback
        if (this.onMoodSelected) {
            this.onMoodSelected('after', moodKey, mood);
        }
    }

    showRecommendations(recommendedPatterns) {
        // Подсвечиваем рекомендованные паттерны
        const patternButtons = document.querySelectorAll('.pattern-btn');
        
        patternButtons.forEach(btn => {
            const patternId = btn.dataset.pattern;
            
            if (recommendedPatterns.includes(patternId)) {
                btn.classList.add('recommended');
                
                // Добавляем индикатор
                if (!btn.querySelector('.recommended-badge')) {
                    const badge = document.createElement('div');
                    badge.className = 'recommended-badge';
                    badge.textContent = '⭐';
                    badge.title = 'Рекомендовано для вашего настроения';
                    btn.appendChild(badge);
                }
            } else {
                btn.classList.remove('recommended');
                const badge = btn.querySelector('.recommended-badge');
                if (badge) badge.remove();
            }
        });
    }

    isMoodImproved(before, after) {
        const negative = ['stressed', 'anxious', 'overwhelmed', 'unfocused', 'tired'];
        const positive = ['calm', 'energized', 'neutral'];
        
        return negative.includes(before) && positive.includes(after);
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => notification.classList.add('show'), 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 4000);
    }

    showConfetti() {
        // Простой конфетти эффект
        const confettiCount = 50;
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7'];
        
        for (let i = 0; i < confettiCount; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.left = Math.random() * 100 + 'vw';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDelay = Math.random() * 0.5 + 's';
                
                document.body.appendChild(confetti);
                
                setTimeout(() => confetti.remove(), 3000);
            }, i * 30);
        }
    }

    skip() {
        console.log('📊 Mood check skipped');
        this.hide();
        
        if (this.onMoodSelected) {
            this.onMoodSelected('skip', null, null);
        }
    }

    // Публичные методы для интеграции
    getMoodBefore() {
        return this.currentMoodBefore;
    }

    getMoodAfter() {
        return this.currentMoodAfter;
    }

    reset() {
        this.currentMoodBefore = null;
        this.currentMoodAfter = null;
        
        // Убираем рекомендации
        document.querySelectorAll('.pattern-btn').forEach(btn => {
            btn.classList.remove('recommended');
            const badge = btn.querySelector('.recommended-badge');
            if (badge) badge.remove();
        });
    }
}

// ==========================================
// INITIALIZATION
// ==========================================

// Автоматическая инициализация при загрузке
let moodController;

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        moodController = new MoodController();
        window.moodController = moodController; // Глобальный доступ
    });
} else {
    moodController = new MoodController();
    window.moodController = moodController;
}

// Экспорт для модульных систем
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { MoodController, MOODS };
}

console.log('✓ Mood Check-in Module loaded');
