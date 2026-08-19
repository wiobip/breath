/**
 * INTEGRATION SCRIPT v2.0 WITH SLEEP COURSE
 * Связывает все модули включая курс сна
 */

'use strict';

console.log('🔗 Starting Enhanced Module Integration v2.0...');

function waitForModules(callback) {
    const checkInterval = setInterval(() => {
        const moodReady = window.moodController !== undefined;
        const trackingReady = window.storageController !== undefined && window.statsController !== undefined;
        const eduReady = window.educationController !== undefined;
        const sosReady = window.sosController !== undefined;
        const courseReady = window.sleepCourse !== undefined;
        
        if (moodReady && trackingReady && eduReady && sosReady && courseReady) {
            clearInterval(checkInterval);
            console.log('✓ All modules including Sleep Course loaded');
            callback();
        }
    }, 100);
    
    setTimeout(() => {
        clearInterval(checkInterval);
        console.warn('⚠️ Some modules failed to load');
        callback();
    }, 5000);
}

waitForModules(() => {
    console.log('🔗 Integrating modules with main app...');
    
    // 1. INTERCEPT START BUTTON
    const originalStartBtn = document.getElementById('startBtn');
    if (originalStartBtn && window.moodController) {
        const originalOnClick = originalStartBtn.onclick;
        
        originalStartBtn.onclick = function(e) {
            e.preventDefault();
            
            window.moodController.show('before');
            
            window.moodController.onMoodSelected = function(type, moodKey, moodData) {
                if (type === 'before' || type === 'skip') {
                    if (originalOnClick) {
                        originalOnClick.call(originalStartBtn, e);
                    } else {
                        const event = new Event('click');
                        originalStartBtn.dispatchEvent(event);
                    }
                }
            };
        };
        
        console.log('✓ Start button intercepted');
    }
    
    // 2. PRACTICE COMPLETE HANDLER
    let practiceCompleteHandler = function(e) {
        const sessionData = e.detail || {};
        
        console.log('📊 Practice completed:', sessionData);
        
        if (window.moodController) {
            window.moodController.show('after');
            
            window.moodController.onMoodSelected = function(type, moodKey, moodData) {
                if (type === 'after') {
                    const fullSessionData = {
                        ...sessionData,
                        moodBefore: window.moodController.getMoodBefore(),
                        moodAfter: window.moodController.getMoodAfter()
                    };
                    
                    if (window.storageController) {
                        window.storageController.saveSession(fullSessionData);
                        
                        if (window.statsController) {
                            window.statsController.updateStreakBadge();
                        }
                    }
                    
                    // ИНТЕГРАЦИЯ С КУРСОМ
                    if (window.sleepCourse && fullSessionData.courseDay) {
                        window.sleepCourse.completeDay(fullSessionData.courseDay);
                    }
                    
                    window.moodController.reset();
                    
                    console.log('✓ Session saved with mood data');
                }
            };
        }
    };
    
    window.addEventListener('practiceCompleted', practiceCompleteHandler);
    console.log('✓ Practice complete listener added');
    
    // 3. ENHANCE PATTERN DATA
    if (window.BREATHING_PATTERNS) {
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
    
    // 4. SOS FUNCTION
    window.startSOSPractice = function() {
        console.log('🆘 Starting SOS practice...');
        
        if (window.appState) {
            window.appState.selectedPattern = 'sos';
            window.appState.selectedCycles = 3;
        }
        
        const cyclesSlider = document.getElementById('cycleInput');
        const cyclesValue = document.getElementById('cycleValue');
        if (cyclesSlider && cyclesValue) {
            cyclesSlider.value = 3;
            cyclesValue.textContent = '3';
        }
        
        const startBtn = document.getElementById('startBtn');
        if (startBtn && typeof StateController !== 'undefined' && StateController.startPractice) {
            StateController.startPractice();
        }
    };
    
    console.log('✓ SOS function created');
    
    // 5. STATS BUTTON TO HEADER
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
        
        const themeBtn = header.querySelector('.theme-toggle') || header.querySelector('.icon-btn');
        if (themeBtn) {
            header.insertBefore(statsBtn, themeBtn);
        } else {
            header.appendChild(statsBtn);
        }
        
        console.log('✓ Stats button added to header');
    }
    
    // 6. INITIAL DISPLAYS
    if (window.statsController) {
        window.statsController.updateStreakBadge();
        console.log('✓ Initial streak displayed');
    }
    
    if (window.sleepCourse) {
        window.sleepCourse.updateBadge();
        console.log('✓ Course badge initialized');
    }
    
    console.log('✅ ALL MODULES + SLEEP COURSE INTEGRATED SUCCESSFULLY!');
    console.log('');
    console.log('Available APIs:');
    console.log('  - window.moodController.show("before" | "after")');
    console.log('  - window.statsController.show()');
    console.log('  - window.educationController.show(patternId)');
    console.log('  - window.sleepCourse.show()');
    console.log('  - window.sleepCourse.startCourse()');
    console.log('  - window.startSOSPractice()');
    console.log('');
});

window.emitPracticeComplete = function(sessionData) {
    const event = new CustomEvent('practiceCompleted', {
        detail: sessionData || {
            pattern: window.appState?.selectedPattern || 'box',
            patternName: window.BREATHING_PATTERNS?.[window.appState?.selectedPattern]?.name || 'Unknown',
            cycles: window.appState?.selectedCycles || 0,
            completedCycles: window.appState?.currentCycle || 0,
            duration: 0,
            completed: true,
            courseDay: window.appState?.courseDay || null
        }
    });
    
    window.dispatchEvent(event);
    console.log('📊 Practice complete event emitted');
};
