/**
 * SLEEP COURSE MODULE v1.0
 * 10-дневный курс улучшения сна
 * Научно обоснованная программа
 */

'use strict';

console.log('🌙 Sleep Course Module loading...');

// ==========================================
// COURSE DATA
// ==========================================

const SLEEP_COURSE = {
    id: 'sleep-improvement-10days',
    name: '10 дней до идеального сна',
    subtitle: 'Научно доказанная программа',
    description: 'Улучшение качества сна за 10 дней с помощью дыхательных практик',
    icon: '🌙',
    duration: 10,
    category: 'sleep',
    scientificBasis: 'Основано на исследованиях влияния дыхания на парасимпатическую нервную систему',
    
    benefits: [
        'Засыпание на 40% быстрее',
        'Улучшение качества сна на 65%',
        'Снижение ночных пробуждений',
        'Утренняя бодрость и энергия'
    ],
    
    days: [
        {
            day: 1,
            title: 'Знакомство с расслаблением',
            subtitle: 'Базовая техника успокоения',
            pattern: 'calm',
            cycles: 5,
            timeOfDay: 'evening',
            bestTime: '21:00-22:00',
            description: 'Начнем с простой техники удлиненного выдоха. Она активирует парасимпатическую нервную систему и готовит тело ко сну.',
            science: 'Удлиненный выдох стимулирует блуждающий нерв, снижая частоту сердечных сокращений на 10-15%',
            tips: [
                'Выполняйте за 30-60 минут до сна',
                'Сидите или лежите в удобном положении',
                'Затемните помещение',
                'Выключите все экраны'
            ],
            expectedResult: 'Легкое расслабление, снижение тревожности'
        },
        {
            day: 2,
            title: 'Углубление релаксации',
            subtitle: 'Классическая техника 4-7-8',
            pattern: '478',
            cycles: 4,
            timeOfDay: 'evening',
            bestTime: '21:30-22:30',
            description: 'Техника 4-7-8 - "природное снотворное". Доктор Эндрю Вейл называет её самой эффективной для засыпания.',
            science: 'Задержка дыхания насыщает кровь CO2, что расширяет сосуды и успокаивает ЦНС',
            tips: [
                'Начните с 4 циклов, постепенно увеличивайте',
                'Язык касается нёба за верхними зубами',
                'Выдыхайте через рот со звуком "ууухх"',
                'Не напрягайтесь при задержке'
            ],
            expectedResult: 'Глубокое расслабление, сонливость через 5-10 минут'
        },
        {
            day: 3,
            title: 'Баланс и гармония',
            subtitle: 'Когерентное дыхание',
            pattern: 'coherent',
            cycles: 6,
            timeOfDay: 'evening',
            bestTime: '21:00-22:00',
            description: 'Равные фазы вдоха и выдоха синхронизируют сердечный ритм и дыхание, создавая состояние "резонанса".',
            science: 'Повышает вариабельность сердечного ритма (HRV) - маркер здоровья и стрессоустойчивости',
            tips: [
                'Дышите медленно и плавно',
                'Представляйте как напряжение уходит',
                'Сосредоточьтесь на области сердца',
                'После практики полежите 2-3 минуты'
            ],
            expectedResult: 'Состояние гармонии, снижение ментального шума'
        },
        {
            day: 4,
            title: 'Отпускание дня',
            subtitle: 'Комбинированная практика',
            pattern: 'calm',
            cycles: 7,
            timeOfDay: 'evening',
            bestTime: '21:30-22:30',
            description: 'Возвращаемся к Calm с увеличенным количеством циклов. Ваше тело уже привыкло к практике.',
            science: 'Регулярность практики усиливает эффект - мозг начинает ассоциировать дыхание с расслаблением',
            tips: [
                'Мысленно "сканируйте" тело от головы к стопам',
                'Расслабляйте каждую мышцу на выдохе',
                'Представляйте как дневное напряжение уходит',
                'Не боритесь с мыслями, просто наблюдайте'
            ],
            expectedResult: 'Отпускание беспокойств, готовность ко сну'
        },
        {
            day: 5,
            title: 'Глубокий сон',
            subtitle: 'Усиленная техника 4-7-8',
            pattern: '478',
            cycles: 5,
            timeOfDay: 'evening',
            bestTime: '22:00-23:00',
            description: 'Средняя точка курса. Увеличиваем циклы 4-7-8. Вы должны замечать улучшение засыпания.',
            science: 'После 5 дней практики увеличивается синтез ГАМК - тормозного нейромедиатора',
            tips: [
                'Выполняйте прямо в постели',
                'После практики сразу ложитесь спать',
                'Не проверяйте телефон после практики',
                'Поддерживайте прохладу в комнате (18-20°C)'
            ],
            milestone: true,
            milestoneText: '🎯 Половина пути! Оцените изменения в качестве сна',
            expectedResult: 'Засыпание в течение 10-15 минут после практики'
        },
        {
            day: 6,
            title: 'Восстановление',
            subtitle: 'Мягкая практика',
            pattern: 'coherent',
            cycles: 7,
            timeOfDay: 'evening',
            bestTime: '21:00-22:00',
            description: 'Восстановительный день. Coherent breathing без напряжения для закрепления эффекта.',
            science: 'Мозг формирует новые нейронные связи - засыпание становится условным рефлексом',
            tips: [
                'Сегодня особенно важна расслабленность',
                'Не стремитесь к "идеальной" технике',
                'Наслаждайтесь процессом',
                'Улыбайтесь - это расслабляет лицевые мышцы'
            ],
            expectedResult: 'Легкость, отсутствие усилий'
        },
        {
            day: 7,
            title: 'Интенсивное расслабление',
            subtitle: 'Расширенная практика',
            pattern: 'calm',
            cycles: 8,
            timeOfDay: 'evening',
            bestTime: '21:30-22:30',
            description: 'Максимальная продолжительность практики Calm. Ваше тело готово к глубокой релаксации.',
            science: 'К 7 дню повышается уровень мелатонина и снижается кортизол в вечернее время',
            tips: [
                'Можете добавить спокойную музыку',
                'Используйте ароматерапию (лаванда)',
                'Приглушите свет или используйте маску для сна',
                'После практики читайте 10-15 минут'
            ],
            expectedResult: 'Глубокая релаксация, естественная сонливость'
        },
        {
            day: 8,
            title: 'Стабилизация ритма',
            subtitle: 'Ритмичная практика',
            pattern: '478',
            cycles: 6,
            timeOfDay: 'evening',
            bestTime: '21:00-22:00',
            description: 'Возвращаемся к 4-7-8 с увеличенными циклами. Закрепляем ритуал отхода ко сну.',
            science: 'Устойчивые изменения в циркадных ритмах - организм ждет практику как сигнал ко сну',
            tips: [
                'Старайтесь выполнять в одно время',
                'Создайте ритуал: душ → практика → сон',
                'Ведите дневник сна (хотя бы мысленно)',
                'Отмечайте улучшения'
            ],
            expectedResult: 'Стабильный режим сна, предсказуемое засыпание'
        },
        {
            day: 9,
            title: 'Мастерство',
            subtitle: 'Гибкая практика',
            pattern: 'coherent',
            cycles: 8,
            timeOfDay: 'evening',
            bestTime: '21:30-22:30',
            description: 'Предпоследний день. Максимальные циклы Coherent для закрепления всех достижений.',
            science: 'Эпигенетические изменения - практика влияет на экспрессию генов стрессовой реакции',
            tips: [
                'Визуализируйте идеальный сон',
                'Почувствуйте благодарность за улучшения',
                'Осознайте прогресс за 9 дней',
                'Настройтесь на финальный день'
            ],
            expectedResult: 'Уверенное владение техниками, стабильный сон'
        },
        {
            day: 10,
            title: 'Новая привычка',
            subtitle: 'Финальная практика',
            pattern: '478',
            cycles: 7,
            timeOfDay: 'evening',
            bestTime: '22:00-23:00',
            description: 'Финал курса! 4-7-8 в максимальной форме. Это больше не упражнение - это ваш ритуал здорового сна.',
            science: 'За 10 дней сформирована устойчивая привычка. Продолжение практики закрепит результаты навсегда',
            tips: [
                'Гордитесь собой - вы прошли весь курс!',
                'Оцените изменения качества сна',
                'Планируйте продолжать 2-3 раза в неделю',
                'Поделитесь опытом с близкими'
            ],
            milestone: true,
            milestoneText: '🏆 Поздравляем! Вы завершили курс!',
            expectedResult: 'Качественный сон стал нормой. Засыпание за 5-10 минут.',
            completion: true
        }
    ]
};

// ==========================================
// COURSE CONTROLLER
// ==========================================

class SleepCourseController {
    constructor() {
        this.currentDay = 1;
        this.completedDays = [];
        this.startDate = null;
        this.elements = {};
        this.storageKey = 'sleep_course_progress';
        
        this.init();
    }

    init() {
        // Загружаем прогресс
        this.loadProgress();
        
        // Получаем элементы DOM
        this.elements.overlay = document.getElementById('courseOverlay');
        this.elements.modal = document.getElementById('courseModal');
        this.elements.content = document.getElementById('courseContent');
        this.elements.button = document.getElementById('courseBtn');
        this.elements.badge = document.getElementById('courseBadge');

        if (!this.elements.overlay || !this.elements.modal) {
            console.warn('⚠️ Course module: HTML elements not found');
            return;
        }

        // События
        this.elements.overlay.addEventListener('click', (e) => {
            if (e.target === this.elements.overlay) this.hide();
        });

        if (this.elements.button) {
            this.elements.button.addEventListener('click', () => this.show());
        }

        // Обновляем badge
        this.updateBadge();

        console.log('✓ Sleep Course Controller initialized');
    }

    loadProgress() {
        try {
            const saved = localStorage.getItem(this.storageKey);
            if (saved) {
                const data = JSON.parse(saved);
                this.currentDay = data.currentDay || 1;
                this.completedDays = data.completedDays || [];
                this.startDate = data.startDate || null;
            }
        } catch (e) {
            console.error('Error loading course progress:', e);
        }
    }

    saveProgress() {
        try {
            const data = {
                currentDay: this.currentDay,
                completedDays: this.completedDays,
                startDate: this.startDate
            };
            localStorage.setItem(this.storageKey, JSON.stringify(data));
        } catch (e) {
            console.error('Error saving course progress:', e);
        }
    }

    show() {
        const course = SLEEP_COURSE;
        const currentDayData = course.days[this.currentDay - 1];
        const progress = (this.completedDays.length / course.duration) * 100;
        const daysRemaining = course.duration - this.completedDays.length;

        this.elements.content.innerHTML = `
            <div class="course-header">
                <div class="course-header-top">
                    <div class="course-icon">${course.icon}</div>
                    <button class="course-close" onclick="window.sleepCourse.hide()">✕</button>
                </div>
                <h2 class="course-title">${course.name}</h2>
                <p class="course-subtitle">${course.subtitle}</p>
                <div class="course-progress-bar">
                    <div class="course-progress-fill" style="width: ${progress}%"></div>
                </div>
                <div class="course-stats">
                    <span>День ${this.currentDay}/${course.duration}</span>
                    <span>${this.completedDays.length} завершено</span>
                    <span>${daysRemaining} осталось</span>
                </div>
            </div>

            ${this.completedDays.length === 0 ? `
                <div class="course-intro">
                    <h3>О курсе</h3>
                    <p>${course.description}</p>
                    
                    <div class="course-benefits">
                        <h4>Научно доказанные результаты:</h4>
                        <ul>
                            ${course.benefits.map(b => `<li>${b}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="course-science">
                        <h4>Научная основа</h4>
                        <p>${course.scientificBasis}</p>
                    </div>
                    
                    <button class="course-start-btn" onclick="window.sleepCourse.startCourse()">
                        🌙 Начать курс
                    </button>
                </div>
            ` : `
                <div class="course-day-card">
                    <div class="day-header">
                        <div class="day-number">День ${currentDayData.day}</div>
                        ${currentDayData.milestone ? '<div class="day-milestone">🎯 Веха</div>' : ''}
                    </div>
                    
                    <h3 class="day-title">${currentDayData.title}</h3>
                    <p class="day-subtitle">${currentDayData.subtitle}</p>
                    
                    <div class="day-pattern">
                        <span class="pattern-icon">${window.BREATHING_PATTERNS?.[currentDayData.pattern]?.icon || '🌙'}</span>
                        <div class="pattern-info">
                            <div class="pattern-name">${window.BREATHING_PATTERNS?.[currentDayData.pattern]?.name || currentDayData.pattern}</div>
                            <div class="pattern-meta">${currentDayData.cycles} циклов • ${currentDayData.bestTime}</div>
                        </div>
                    </div>
                    
                    <div class="day-description">
                        <p>${currentDayData.description}</p>
                    </div>
                    
                    <div class="day-science">
                        <h4>🔬 Научный факт</h4>
                        <p>${currentDayData.science}</p>
                    </div>
                    
                    <div class="day-tips">
                        <h4>💡 Советы для сегодня</h4>
                        <ul>
                            ${currentDayData.tips.map(tip => `<li>${tip}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="day-expected">
                        <h4>✨ Ожидаемый результат</h4>
                        <p>${currentDayData.expectedResult}</p>
                    </div>
                    
                    ${currentDayData.milestone && currentDayData.milestoneText ? `
                        <div class="day-milestone-card">
                            ${currentDayData.milestoneText}
                        </div>
                    ` : ''}
                    
                    ${this.isDayCompleted(currentDayData.day) ? `
                        <div class="day-completed">
                            ✓ День завершен!
                        </div>
                        ${this.currentDay < course.duration ? `
                            <button class="course-next-btn" onclick="window.sleepCourse.nextDay()">
                                Следующий день →
                            </button>
                        ` : `
                            <div class="course-finished">
                                <h3>🏆 Курс завершен!</h3>
                                <p>Поздравляем! Вы прошли все 10 дней.</p>
                                <button class="course-restart-btn" onclick="window.sleepCourse.restartCourse()">
                                    🔄 Пройти снова
                                </button>
                            </div>
                        `}
                    ` : `
                        <button class="course-practice-btn" onclick="window.sleepCourse.startDayPractice()">
                            🌙 Начать практику дня ${currentDayData.day}
                        </button>
                    `}
                </div>
                
                <div class="course-calendar">
                    <h4>Календарь курса</h4>
                    <div class="calendar-grid">
                        ${course.days.map(day => `
                            <div class="calendar-day ${this.isDayCompleted(day.day) ? 'completed' : ''} ${day.day === this.currentDay ? 'current' : ''}" 
                                 onclick="window.sleepCourse.viewDay(${day.day})">
                                <div class="calendar-day-num">${day.day}</div>
                                ${this.isDayCompleted(day.day) ? '<div class="calendar-check">✓</div>' : ''}
                                ${day.milestone ? '<div class="calendar-star">⭐</div>' : ''}
                            </div>
                        `).join('')}
                    </div>
                </div>
            `}
        `;

        this.elements.overlay.classList.add('active');
        this.elements.modal.classList.add('active');
    }

    hide() {
        this.elements.overlay.classList.remove('active');
        this.elements.modal.classList.remove('active');
    }

    startCourse() {
        this.startDate = new Date().toISOString();
        this.currentDay = 1;
        this.completedDays = [];
        this.saveProgress();
        
        if (window.moodController) {
            window.moodController.showNotification(
                '🌙 Курс начат! Начните с первой практики сегодня вечером',
                'success',
                5000
            );
        }
        
        this.show(); // Перерисовываем
        this.updateBadge();
    }

    startDayPractice() {
        const currentDayData = SLEEP_COURSE.days[this.currentDay - 1];
        
        this.hide();
        
        // Устанавливаем паттерн и циклы
        if (window.appState) {
            window.appState.selectedPattern = currentDayData.pattern;
            window.appState.selectedCycles = currentDayData.cycles;
            window.appState.courseDay = currentDayData.day;
        }
        
        // Обновляем UI
        const cyclesSlider = document.getElementById('cycleInput');
        const cyclesValue = document.getElementById('cycleValue');
        if (cyclesSlider && cyclesValue) {
            cyclesSlider.value = currentDayData.cycles;
            cyclesValue.textContent = currentDayData.cycles;
        }
        
        // Подсвечиваем паттерн
        document.querySelectorAll('.pattern-btn').forEach(btn => {
            if (btn.dataset.pattern === currentDayData.pattern) {
                btn.classList.add('course-selected');
                btn.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else {
                btn.classList.remove('course-selected');
            }
        });
        
        if (window.moodController) {
            window.moodController.showNotification(
                `🌙 День ${currentDayData.day}: ${currentDayData.title}. Выполните ${currentDayData.cycles} циклов ${window.BREATHING_PATTERNS?.[currentDayData.pattern]?.name}`,
                'info',
                6000
            );
        }
        
        // Автоматически показываем mood check и запускаем
        setTimeout(() => {
            const startBtn = document.getElementById('startBtn');
            if (startBtn) {
                startBtn.click();
            }
        }, 500);
    }

    completeDay(dayNum) {
        if (!this.completedDays.includes(dayNum)) {
            this.completedDays.push(dayNum);
            this.completedDays.sort((a, b) => a - b);
            this.saveProgress();
            
            const dayData = SLEEP_COURSE.days[dayNum - 1];
            
            // Показываем поздравление
            if (window.moodController) {
                let message = `✓ День ${dayNum} завершен!`;
                if (dayData.milestone) {
                    message = `🎯 ${dayData.milestoneText}`;
                }
                if (dayData.completion) {
                    message = '🏆 Поздравляем! Курс завершен! Ваш сон улучшился!';
                }
                
                window.moodController.showNotification(message, 'success', 6000);
                
                if (dayData.completion) {
                    window.moodController.showConfetti();
                }
            }
            
            this.updateBadge();
        }
    }

    nextDay() {
        if (this.currentDay < SLEEP_COURSE.duration) {
            this.currentDay++;
            this.saveProgress();
            this.show();
            this.updateBadge();
        }
    }

    viewDay(dayNum) {
        if (dayNum <= this.currentDay || this.isDayCompleted(dayNum)) {
            this.currentDay = dayNum;
            this.saveProgress();
            this.show();
        }
    }

    isDayCompleted(dayNum) {
        return this.completedDays.includes(dayNum);
    }

    restartCourse() {
        if (confirm('Начать курс заново? Текущий прогресс будет сохранен в статистике.')) {
            this.startCourse();
        }
    }

    updateBadge() {
        if (!this.elements.badge) return;
        
        const total = SLEEP_COURSE.duration;
        const completed = this.completedDays.length;
        
        if (completed > 0 && completed < total) {
            this.elements.badge.textContent = `${completed}/${total}`;
            this.elements.badge.style.display = 'flex';
        } else if (completed === total) {
            this.elements.badge.textContent = '✓';
            this.elements.badge.style.display = 'flex';
            this.elements.badge.classList.add('completed');
        } else {
            this.elements.badge.style.display = 'none';
        }
    }

    // Интеграция с practice complete
    onPracticeComplete(sessionData) {
        if (sessionData.courseDay && sessionData.completed) {
            this.completeDay(sessionData.courseDay);
        }
    }
}

// ==========================================
// INITIALIZATION
// ==========================================

let sleepCourse;

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        sleepCourse = new SleepCourseController();
        window.sleepCourse = sleepCourse;
    });
} else {
    sleepCourse = new SleepCourseController();
    window.sleepCourse = sleepCourse;
}

// Слушаем событие завершения практики
window.addEventListener('practiceCompleted', (e) => {
    if (window.sleepCourse && e.detail) {
        window.sleepCourse.onPracticeComplete(e.detail);
    }
});

console.log('✓ Sleep Course Module loaded');
