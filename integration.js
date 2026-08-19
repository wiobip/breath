/**
 * INTEGRATION SCRIPT v1.0
 * Связывает все модули с основным приложением
 * 
 * Этот скрипт автоматически интегрирует все модули.
 * Подключите его ПОСЛЕДНИМ после всех модулей.
 */

'use strict';

console.log('🔗 Starting Module Integration...');

// ==========================================
// WAIT FOR ALL MODULES TO LOAD
// ==========================================

function waitForModules(callback) {
    const checkInterval = setInterval(() => {
        const moodReady = window.moodController !== undefined;
        const trackingReady = window.storageController !== undefined && window.statsController !== undefined;
        const eduReady = window.educationController !== undefined;
        const sosReady = window.sosController !== undefined;
        
        if (moodReady && trackingReady && eduReady && sosReady) {
            clearInterval(checkInterval);
            console.log('✓ All modules loaded');
            callback();
        }
    }, 100);
    
    // Timeout после 5 секунд
    setTimeout(() => {
        clearInterval(checkInterval);
        console.warn('⚠️ Some modules failed to load');
        callback();
    }, 5000);
}

// ==========================================
// INTEGRATION LOGIC
// ==========================================

waitForModules(() => {
    console.log('🔗 Integrating modules with main app...');
    
    // 1. INTERCEPT START BUTTON
    const originalStartBtn = document.getElementById('startBtn');
    if (originalStartBtn && window.moodController) {
        const originalOnClick = originalStartBtn.onclick;
        
        originalStartBtn.onclick = function(e) {
            e.preventDefault();
            
            // Показываем mood check-in
            window.moodController.show('before');
            
            // Callback после выбора настроения
            window.moodController.onMoodSelected = function(type, moodKey, moodData) {
                if (type === 'before' || type === 'skip') {
                    // Запускаем оригинальную функцию старта
                    if (originalOnClick) {
                        originalOnClick.call(originalStartBtn, e);
                    } else {
                        // Если нет onclick, ищем обработчик события
                        const event = new Event('click');
                        originalStartBtn.dispatchEvent(event);
                    }
                }
            };
        };
        
        console.log('✓ Start button intercepted');
    }
    
    // 2. LISTEN FOR PRACTICE COMPLETE
    let practiceCompleteHandler = function(e) {
        const sessionData = e.detail || {};
        
        console.log('📊 Practice completed:', sessionData);
        
        // Показываем mood check-in после практики
        if (window.moodController) {
            window.moodController.show('after');
            
            window.moodController.onMoodSelected = function(type, moodKey, moodData) {
                if (type === 'after') {
                    // Собираем полные данные сессии
                    const fullSessionData = {
                        ...sessionData,
                        moodBefore: window.moodController.getMoodBefore(),
                        moodAfter: window.moodController.getMoodAfter()
                    };
                    
                    // Сохраняем в tracking
                    if (window.storageController) {
                        window.storageController.saveSession(fullSessionData);
                        
                        // Обновляем streak badge
                        if (window.statsController) {
                            window.statsController.updateStreakBadge();
                        }
                    }
                    
                    // Сбрасываем mood controller
                    window.moodController.reset();
                    
                    console.log('✓ Session saved with mood data');
                }
            };
        }
    };
    
    window.addEventListener('practiceCompleted', practiceCompleteHandler);
    console.log('✓ Practice complete listener added');
    
    // 3. ENHANCE EXISTING PATTERN DATA
    if (window.BREATHING_PATTERNS) {
        // Добавляем дополнительные метаданные к паттернам
        const enhancements = {
            box: {
                benefits: ['Улучшение концентрации', 'Снижение стресса', 'Ментальная ясность'],
                bestFor: ['Работа', 'Учеба', 'Медитация'],
                category: 'focus',
                difficulty: 'beginner'
            },
            478: {
                benefits: ['Улучшение сна', 'Глубокое расслабление', 'Снижение тревожности'],
                bestFor: ['Перед сном', 'Бессонница', 'Тревога'],
                category: 'sleep',
                difficulty: 'beginner'
            },
            calm: {
                benefits: ['Быстрое успокоение', 'Снижение давления', 'Релаксация'],
                bestFor: ['Стресс', 'Напряжение', 'Отдых'],
                category: 'relaxation',
                difficulty: 'beginner'
            },
            coherent: {
                benefits: ['Баланс нервной системы', 'Гармонизация', 'Стабильность'],
                bestFor: ['Баланс', 'Регуляция', 'Ежедневная практика'],
                category: 'balance',
                difficulty: 'beginner'
            },
            wimhof: {
                benefits: ['Укрепление иммунитета', 'Энергия', 'Активация'],
                bestFor: ['Утро', 'Усталость', 'Тренировки'],
                category: 'energy',
                difficulty: 'advanced'
            },
            energy: {
                benefits: ['Прилив энергии', 'Бодрость', 'Фокус'],
                bestFor: ['Утро', 'Упадок сил', 'Работа'],
                category: 'energy',
                difficulty: 'intermediate'
            }
        };
        
        Object.keys(enhancements).forEach(key => {
            if (window.BREATHING_PATTERNS[key]) {
                window.BREATHING_PATTERNS[key] = {
                    ...window.BREATHING_PATTERNS[key],
                    ...enhancements[key]
                };
            }
        });
        
        // Добавляем SOS паттерн
        if (!window.BREATHING_PATTERNS.sos) {
            window.BREATHING_PATTERNS.sos = {
                name: 'SOS',
                icon: '🆘',
                inhale: 4,
                holdAfterInhale: 4,
                exhale: 6,
                holdAfterExhale: 0,
                description: 'Экстренная техника для быстрого успокоения при панике',
                effect: 'Мгновенное успокоение, снижение паники',
                timing: 'Вдох 4с → Задержка 4с → Выдох 6с',
                category: 'emergency',
                difficulty: 'beginner',
                benefits: ['Быстрое успокоение', 'Снижение паники', 'Заземление'],
                bestFor: ['Паническая атака', 'Сильный стресс', 'Экстренная помощь']
            };
        }
        
        console.log('✓ Pattern data enhanced');
    }
    
    // 4. SETUP SOS FUNCTION
    window.startSOSPractice = function() {
        console.log('🆘 Starting SOS practice...');
        
        // Устанавливаем SOS паттерн
        if (window.appState) {
            window.appState.selectedPattern = 'sos';
            window.appState.selectedCycles = 3; // 3 быстрых цикла
        }
        
        // Обновляем UI если нужно
        const cyclesSlider = document.getElementById('cyclesSlider');
        const cyclesValue = document.getElementById('cyclesValue');
        if (cyclesSlider && cyclesValue) {
            cyclesSlider.value = 3;
            cyclesValue.textContent = '3';
        }
        
        // Запускаем практику
        const startBtn = document.getElementById('startBtn');
        if (startBtn && typeof StateController !== 'undefined' && StateController.startPractice) {
            StateController.startPractice();
        } else {
            console.warn('Cannot start SOS practice - StateController not found');
        }
    };
    
    console.log('✓ SOS function created');
    
    // 5. ADD STATS BUTTON TO HEADER
    const header = document.querySelector('.app-header') || document.querySelector('header');
    if (header && !document.querySelector('.stats-header-btn')) {
        const statsBtn = document.createElement('button');
        statsBtn.className = 'icon-btn stats-header-btn';
        statsBtn.innerHTML = '📊';
        statsBtn.title = 'Статистика';
        statsBtn.onclick = () => {
            if (window.statsController) {
                window.statsController.show();
            }
        };
        
        // Вставляем перед кнопкой темы
        const themeBtn = header.querySelector('.theme-toggle') || header.querySelector('.icon-btn');
        if (themeBtn) {
            header.insertBefore(statsBtn, themeBtn);
        } else {
            header.appendChild(statsBtn);
        }
        
        console.log('✓ Stats button added to header');
    }
    
    // 6. INITIAL STREAK DISPLAY
    if (window.statsController) {
        window.statsController.updateStreakBadge();
        console.log('✓ Initial streak displayed');
    }
    
    console.log('✅ ALL MODULES INTEGRATED SUCCESSFULLY!');
    console.log('');
    console.log('Available APIs:');
    console.log('  - window.moodController.show("before" | "after")');
    console.log('  - window.statsController.show()');
    console.log('  - window.educationController.show(patternId)');
    console.log('  - window.storageController.saveSession(data)');
    console.log('  - window.startSOSPractice()');
    console.log('');
});

// ==========================================
// HELPER: EMIT PRACTICE COMPLETE EVENT
// ==========================================

/**
 * Вызовите эту функцию в конце вашей практики
 * чтобы запустить цепочку сохранения данных
 */
window.emitPracticeComplete = function(sessionData) {
    const event = new CustomEvent('practiceCompleted', {
        detail: sessionData || {
            pattern: window.appState?.selectedPattern || 'box',
            patternName: window.BREATHING_PATTERNS?.[window.appState?.selectedPattern]?.name || 'Unknown',
            cycles: window.appState?.selectedCycles || 0,
            completedCycles: window.appState?.currentCycle || 0,
            duration: 0, // Добавьте реальную длительность в минутах
            completed: true
        }
    });
    
    window.dispatchEvent(event);
    console.log('📊 Practice complete event emitted');
};

// ==========================================
// EXPORT FOR TESTING
// ==========================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        waitForModules,
        emitPracticeComplete: window.emitPracticeComplete,
        startSOSPractice: window.startSOSPractice
    };
}
