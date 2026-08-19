'use strict';

console.log('=== BREATHING APP v7.1 - POLISHED ===');

const tg = window.Telegram?.WebApp;
if (tg) {
    tg.ready();
    tg.expand();
    tg.enableClosingConfirmation();
    console.log('✓ Telegram WebApp ready');
}

window.BREATHING_PATTERNS = {
    box: {
        name: 'Box',
        icon: '🎯',
        inhale: 4,
        holdAfterInhale: 4,
        exhale: 4,
        holdAfterExhale: 4,
        description: 'Ритмичное дыхание, равномерно распределяющее вдох, задержку, выдох и паузу.',
        effect: 'Улучшает концентрацию и стабилизирует внимание',
        timing: 'Вдох 4с → Задержка 4с → Выдох 4с → Задержка 4с'
    },
    478: {
        name: '4-7-8',
        icon: '😴',
        inhale: 4,
        holdAfterInhale: 7,
        exhale: 8,
        holdAfterExhale: 0,
        description: 'Дыхание с удлинённой паузой, мягко замедляющее сердце и успокаивающее ум.',
        effect: 'Расслабление, улучшение сна',
        timing: 'Вдох 4с → Задержка 7с → Выдох 8с'
    },
    calm: {
        name: 'Calm',
        icon: '🧘',
        inhale: 4,
        holdAfterInhale: 0,
        exhale: 6,
        holdAfterExhale: 0,
        description: 'Мягкий паттерн с удлинённым выдохом для снятия напряжения.',
        effect: 'Снижение стресса и возвращение лёгкости',
        timing: 'Вдох 4с → Выдох 6с'
    },
    coherent: {
        name: 'Coherent',
        icon: '⚖️',
        inhale: 5,
        holdAfterInhale: 0,
        exhale: 5,
        holdAfterExhale: 0,
        description: 'Синхронное дыхание с равными фазами для баланса нервной системы.',
        effect: 'Баланс и гармонизация',
        timing: 'Вдох 5с → Выдох 5с'
    },
    wimhof: {
        name: 'Wim Hof',
        icon: '❄️',
        inhale: 1,
        holdAfterInhale: 0,
        exhale: 1,
        holdAfterExhale: 10,
        warning: '⚠ Для продвинутых',
        description: 'Быстрые вдохи и выдохи с задержкой. Активирует тело и усиливает поток кислорода.',
        effect: 'Бодрость, активация, иммунитет',
        timing: 'Вдох 1с → Выдох 1с → Задержка 10с'
    },
    energy: {
        name: 'Energy',
        icon: '⚡',
        inhale: 3,
        holdAfterInhale: 0,
        exhale: 3,
        holdAfterExhale: 0,
        warning: '⚠ Для продвинутых',
        description: 'Быстрые циклы для прилива энергии и активации.',
        effect: 'Энергия и концентрация',
        timing: 'Вдох 3с → Выдох 3с'
    }
};

const STATES = {
    IDLE: 'IDLE',
    INHALE: 'INHALE',
    HOLD_AFTER_INHALE: 'HOLD',
    EXHALE: 'EXHALE',
    HOLD_AFTER_EXHALE: 'HOLD',
    STOPPING: 'STOPPING',
    FINISHED: 'FINISHED'
};

const config = {
    minScale: 1,
    maxScale: 2.2, // Увеличено для заполнения области
    microPauseDuration: 250,
    easingFunction: 'cubic-bezier(0.45, 0.05, 0.55, 0.95)'
};

window.appState = {
    currentState: STATES.IDLE,
    selectedPattern: 'box',
    selectedCycles: 6,
    currentCycle: 0,
    shouldStop: false,
    isRunning: false,
    isDarkTheme: false,
    sessionStartTime: null
};
const elements = {};
let tooltipTimeout = null;

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

const HapticController = {
    light() {
        if (tg?.HapticFeedback) tg.HapticFeedback.impactOccurred('light');
    },
    medium() {
        if (tg?.HapticFeedback) tg.HapticFeedback.impactOccurred('medium');
    },
    success() {
        if (tg?.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
    }
};

const TooltipController = {
    show(patternId) {
        const pattern = BREATHING_PATTERNS[patternId];
        if (!pattern || !elements.tooltip) return;
        
        clearTimeout(tooltipTimeout);
        
        let html = '';
        if (pattern.warning) {
            html += `<div class="tooltip-warning">${pattern.warning}</div>`;
        }
        html += `<div class="tooltip-title">${pattern.icon} ${pattern.name}</div>`;
        html += `<div class="tooltip-desc">${pattern.description}</div>`;
        html += `<div class="tooltip-effect">${pattern.effect}</div>`;
        html += `<div class="tooltip-timing">${pattern.timing}</div>`;
        
        elements.tooltip.innerHTML = html;
        elements.tooltip.classList.add('active');
        
        HapticController.light();
    },
    
    hide() {
        if (!elements.tooltip) return;
        
        tooltipTimeout = setTimeout(() => {
            elements.tooltip.classList.remove('active');
        }, 100);
    },
    
    hideImmediate() {
        clearTimeout(tooltipTimeout);
        if (elements.tooltip) {
            elements.tooltip.classList.remove('active');
        }
    }
};

const ModalController = {
    show(patternId) {
        const pattern = BREATHING_PATTERNS[patternId];
        if (!pattern) return;
        
        elements.modalTitle.textContent = `${pattern.icon} ${pattern.name}`;
        
        let html = '';
        if (pattern.warning) {
            html += `<div class="modal-warning">${pattern.warning}</div>`;
        }
        html += `
            <div class="modal-section">
                <div class="modal-section-text">${pattern.description}</div>
            </div>
            <div class="modal-section">
                <div class="modal-section-title">Эффект</div>
                <div class="modal-section-text">${pattern.effect}</div>
            </div>
            <div class="modal-section">
                <div class="modal-section-title">Техника</div>
                <div class="modal-section-text">${pattern.timing}</div>
            </div>
        `;
        
        elements.modalBody.innerHTML = html;
        elements.modalOverlay.classList.add('active');
        elements.modal.classList.add('active');
        HapticController.light();
    },
    
    hide() {
        elements.modalOverlay.classList.remove('active');
        elements.modal.classList.remove('active');
        HapticController.light();
    }
};

const ThemeController = {
    init() {
        const savedTheme = localStorage.getItem('breathingTheme');
        const tgTheme = tg?.colorScheme;
        
        if (savedTheme === 'night' || (tgTheme === 'dark' && !savedTheme)) {
            this.setTheme('night');
        }
    },

    toggleTheme() {
        const newTheme = window.appState.isDarkTheme ? 'day' : 'night';
        this.setTheme(newTheme);
        HapticController.light();
    },

    setTheme(theme) {
        if (theme === 'night') {
            document.body.classList.add('night-theme');
            window.appState.isDarkTheme = true;
            localStorage.setItem('breathingTheme', 'night');
            if (tg) tg.setHeaderColor('#0a0a0a');
        } else {
            document.body.classList.remove('night-theme');
            window.appState.isDarkTheme = false;
            localStorage.setItem('breathingTheme', 'day');
            if (tg) tg.setHeaderColor('#ffffff');
        }
    }
};

const AnimationController = {
    async animateCircle(targetScale, duration) {
        const circle = elements.circle;
        if (!circle) return;
        circle.style.transition = `transform ${duration}ms ${config.easingFunction}`;
        circle.style.transform = `scale(${targetScale})`;
        await sleep(duration);
    },

    async microPause() {
        await sleep(config.microPauseDuration);
    },

    updateLabel(text) {
        if (elements.phaseLabel) elements.phaseLabel.textContent = text;
    },

    fadeOutLabel() {
        if (elements.phaseLabel) elements.phaseLabel.style.opacity = '0';
    },

    fadeInLabel() {
        if (elements.phaseLabel) elements.phaseLabel.style.opacity = '0.85';
    },

    updateCycleCounter(current, total) {
        if (current > 0 && total > 0) {
            elements.cycleCounter.textContent = `${current} / ${total}`;
            elements.cycleCounter.classList.add('visible');
        } else {
            elements.cycleCounter.classList.remove('visible');
            elements.cycleCounter.textContent = '';
        }
    },

    async resetCircle() {
        await this.animateCircle(config.minScale, 800);
    }
};

const StateController = {
    async executePhase(stateName, duration, targetScale, label) {
        if (window.appState.shouldStop && stateName !== STATES.STOPPING) {
            window.appState.currentState = STATES.STOPPING;
            return false;
        }

        window.appState.currentState = stateName;
        AnimationController.updateLabel(label);
        AnimationController.fadeInLabel();

        if (duration > 0) {
            await AnimationController.animateCircle(targetScale, duration * 1000);
        } else {
            await AnimationController.microPause();
        }

        return true;
    },

    async executeCycle(pattern) {
        if (window.appState.shouldStop) return false;
        
        let success = await this.executePhase(STATES.INHALE, pattern.inhale, config.maxScale, 'вдох');
        if (!success || window.appState.shouldStop) return false;

        await AnimationController.microPause();
        if (window.appState.shouldStop) return false;

        if (pattern.holdAfterInhale > 0) {
            success = await this.executePhase(STATES.HOLD_AFTER_INHALE, pattern.holdAfterInhale, config.maxScale, 'задержка');
            if (!success || window.appState.shouldStop) return false;
        } else {
            await AnimationController.microPause();
        }

        if (window.appState.shouldStop) return false;
        await AnimationController.microPause();

        success = await this.executePhase(STATES.EXHALE, pattern.exhale, config.minScale, 'выдох');
        if (!success || window.appState.shouldStop) return false;

        await AnimationController.microPause();
        if (window.appState.shouldStop) return false;

        if (pattern.holdAfterExhale > 0) {
            success = await this.executePhase(STATES.HOLD_AFTER_EXHALE, pattern.holdAfterExhale, config.minScale, 'задержка');
            if (!success || window.appState.shouldStop) return false;
        } else {
            await AnimationController.microPause();
        }

        return !window.appState.shouldStop;
    },

    async startPractice() {
        if (window.appState.isRunning) return;
        window.appState.sessionStartTime = Date.now();

        HapticController.medium();
        TooltipController.hideImmediate();
        ModalController.hide();
        
        const pattern = BREATHING_PATTERNS[window.appState.selectedPattern];
        const totalCycles = window.appState.selectedCycles;

        window.appState.currentCycle = 0;
        window.appState.shouldStop = false;
        window.appState.isRunning = true;
        window.appState.currentState = STATES.INHALE;

        UIController.setControlsState(false, true);
        AnimationController.updateCycleCounter(0, totalCycles);

        for (let i = 0; i < totalCycles; i++) {
            if (window.appState.shouldStop) break;

            window.appState.currentCycle = i + 1;
            AnimationController.updateCycleCounter(window.appState.currentCycle, totalCycles);
            
            if (i === 0 || i === totalCycles - 1) HapticController.light();
            
            const success = await this.executeCycle(pattern);
            if (!success || window.appState.shouldStop) break;

            if (i < totalCycles - 1 && !window.appState.shouldStop) {
                await AnimationController.microPause();
            }
        }

        await this.finishPractice();
    },

    stopPractice() {
        if (!window.appState.isRunning) return;
        HapticController.medium();
        
        // Мгновенно устанавливаем флаги остановки
        window.appState.shouldStop = true;
        window.appState.currentState = STATES.STOPPING;
        
        // Мгновенно завершаем практику без ожидания
        this.finishPractice();
    },

    async finishPractice() {
        window.appState.currentState = STATES.FINISHED;
        
        AnimationController.fadeOutLabel();
        await AnimationController.resetCircle();
        await sleep(400);

        window.appState.currentState = STATES.IDLE;
        window.appState.currentCycle = 0;
        window.appState.isRunning = false;
        window.appState.shouldStop = false;
        AnimationController.updateLabel('');
        AnimationController.updateCycleCounter(0, 0);
        
        UIController.setControlsState(true, false);
        HapticController.success();

        // ✅ ИНТЕГРАЦИЯ С МОДУЛЯМИ v8.0
        if (window.emitPracticeComplete) {
            const sessionStartTime = window.appState.sessionStartTime || Date.now();
            const sessionEndTime = Date.now();
            
            window.emitPracticeComplete({
                pattern: window.appState.selectedPattern,
                patternName: BREATHING_PATTERNS[window.appState.selectedPattern].name,
                cycles: window.appState.selectedCycles,
                completedCycles: window.appState.currentCycle,
                duration: Math.round((sessionEndTime - sessionStartTime) / 60000),
                completed: window.appState.currentCycle >= window.appState.selectedCycles,
                courseDay: window.appState.courseDay || null
            });
        }
    }
};

const UIController = {
    setControlsState(startEnabled, stopEnabled) {
        elements.startBtn.disabled = !startEnabled;
        elements.stopBtn.disabled = !stopEnabled;
        
        elements.patternButtons.forEach(btn => {
            if (startEnabled) {
                btn.classList.remove('disabled');
            } else {
                btn.classList.add('disabled');
            }
        });
        elements.cycleInput.disabled = !startEnabled;
    },

    selectPattern(patternId) {
        window.appState.selectedPattern = patternId;
        
        elements.patternButtons.forEach(btn => {
            if (btn.dataset.pattern === patternId) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        HapticController.light();
    },

    updateCycles(value) {
        window.appState.selectedCycles = parseInt(value);
        elements.cycleValue.textContent = value;
    },

    initEventListeners() {
        // Theme toggle
        elements.themeToggle.addEventListener('click', () => {
            ThemeController.toggleTheme();
        });

        // Modal close
        elements.modalOverlay.addEventListener('click', () => {
            ModalController.hide();
        });
        
        elements.modalClose.addEventListener('click', () => {
            ModalController.hide();
        });

        // Pattern buttons - hover для tooltip, клик для modal
        elements.patternButtons.forEach(btn => {
            // Touch devices - только клик
            btn.addEventListener('click', () => {
                if (!window.appState.isRunning) {
                    const patternId = btn.dataset.pattern;
                    
                    if (patternId === window.appState.selectedPattern && elements.modal.classList.contains('active')) {
                        ModalController.hide();
                    } else {
                        this.selectPattern(patternId);
                        ModalController.show(patternId);
                    }
                }
            });
            
            // Desktop - hover для tooltip
            if (!('ontouchstart' in window)) {
                btn.addEventListener('mouseenter', () => {
                    if (!window.appState.isRunning) {
                        TooltipController.show(btn.dataset.pattern);
                    }
                });
                
                btn.addEventListener('mouseleave', () => {
                    TooltipController.hide();
                });
            }
        });

        // Cycle slider
        elements.cycleInput.addEventListener('input', (e) => {
            if (!window.appState.isRunning) {
                this.updateCycles(e.target.value);
                HapticController.light();
            }
        });

        // Action buttons
        elements.startBtn.addEventListener('click', () => {
            StateController.startPractice();
        });

        elements.stopBtn.addEventListener('click', () => {
            StateController.stopPractice();
        });
    }
};

// ==========================================
// ONBOARDING CONTROLLER
// ==========================================

// ==========================================
// ONBOARDING CONTROLLER - ИСПРАВЛЕННАЯ ВЕРСИЯ
// ==========================================

const OnboardingController = {
    currentSlide: 0,
    totalSlides: 4,
    overlay: null,
    slides: null,
    dots: null,
    skipBtn: null,
    nextBtn: null,
    startBtn: null,
    
    init() {
        // Проверяем, был ли показан onboarding
        const hasSeenOnboarding = localStorage.getItem('hasSeenOnboarding');
        if (hasSeenOnboarding === 'true') {
            this.hideOnboarding(true);
            return;
        }
        
        // Инициализируем элементы
        this.overlay = document.getElementById('onboardingOverlay');
        this.slides = document.querySelectorAll('.onboarding-slide');
        this.dots = document.querySelectorAll('.dot');
        this.skipBtn = document.getElementById('onboardingSkip');
        this.nextBtn = document.getElementById('onboardingNext');
        this.startBtn = document.getElementById('onboardingStart');
        
        if (!this.overlay || !this.skipBtn || !this.nextBtn || !this.startBtn) {
            console.error('❌ Onboarding elements not found!');
            return;
        }
        
        // Показываем overlay
        this.overlay.style.display = 'flex';
        
        // Добавляем обработчики событий
        this.skipBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.finish();
        });
        
        this.nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.nextSlide();
        });
        
        this.startBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.finish();
        });
        
        // Поддержка свайпов
        this.initSwipeGestures();
        
        console.log('✓ Onboarding initialized - buttons working!');
    },
    
    initSwipeGestures() {
        if (!this.overlay) return;
        
        let touchStartX = 0;
        let touchEndX = 0;
        
        this.overlay.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        this.overlay.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
        }, { passive: true });
    },
    
    handleSwipe(startX, endX) {
        const swipeThreshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                this.nextSlide();
            } else {
                this.prevSlide();
            }
        }
    },
    
    nextSlide() {
        if (this.currentSlide < this.totalSlides - 1) {
            this.goToSlide(this.currentSlide + 1);
        }
    },
    
    prevSlide() {
        if (this.currentSlide > 0) {
            this.goToSlide(this.currentSlide - 1);
        }
    },
    
    goToSlide(slideIndex) {
        if (!this.slides || !this.dots) return;
        
        // Убираем активный класс с текущего слайда
        if (this.slides[this.currentSlide]) {
            this.slides[this.currentSlide].classList.remove('active');
            this.slides[this.currentSlide].classList.add('prev');
        }
        if (this.dots[this.currentSlide]) {
            this.dots[this.currentSlide].classList.remove('active');
        }
        
        // Добавляем активный класс новому слайду
        this.currentSlide = slideIndex;
        
        if (this.slides[this.currentSlide]) {
            this.slides[this.currentSlide].classList.remove('prev');
            this.slides[this.currentSlide].classList.add('active');
        }
        if (this.dots[this.currentSlide]) {
            this.dots[this.currentSlide].classList.add('active');
        }
        
        // Обновляем кнопки
        this.updateButtons();
    },
    
    updateButtons() {
        if (!this.nextBtn || !this.startBtn) return;
        
        const isLastSlide = this.currentSlide === this.totalSlides - 1;
        
        if (isLastSlide) {
            this.nextBtn.style.display = 'none';
            this.startBtn.style.display = 'block';
        } else {
            this.nextBtn.style.display = 'block';
            this.startBtn.style.display = 'none';
        }
    },
    
    finish() {
        localStorage.setItem('hasSeenOnboarding', 'true');
        this.hideOnboarding(false);
        console.log('✓ Onboarding completed');
    },
    
    hideOnboarding(immediate = false) {
        if (!this.overlay) {
            this.overlay = document.getElementById('onboardingOverlay');
        }
        
        if (!this.overlay) return;
        
        if (immediate) {
            this.overlay.style.display = 'none';
        } else {
            this.overlay.classList.add('hidden');
            setTimeout(() => {
                this.overlay.style.display = 'none';
            }, 400);
        }
    },
    
    reset() {
        localStorage.removeItem('hasSeenOnboarding');
        console.log('✓ Onboarding reset - reload to see again');
    }
};
    currentSlide: 0,
    totalSlides: 4,
    
    init() {
        // Проверяем, показывался ли onboarding ранее
        const hasSeenOnboarding = localStorage.getItem('hasSeenOnboarding');
        
        if (hasSeenOnboarding === 'true') {
            this.hideOnboarding(true); // Скрываем сразу без анимации
            return;
        }
        
        // Инициализируем элементы
        this.overlay = document.getElementById('onboardingOverlay');
        this.slides = document.querySelectorAll('.onboarding-slide');
        this.dots = document.querySelectorAll('.dot');
        this.skipBtn = document.getElementById('onboardingSkip');
        this.nextBtn = document.getElementById('onboardingNext');
        this.startBtn = document.getElementById('onboardingStart');
        
        if (!this.overlay) return;
        
        // Добавляем обработчики событий
        this.skipBtn?.addEventListener('click', () => this.finish());
        this.nextBtn?.addEventListener('click', () => this.nextSlide());
        this.startBtn?.addEventListener('click', () => this.finish());
        
        // Поддержка свайпов
        this.initSwipeGestures();
        
        console.log('✓ Onboarding initialized');
    },
    
    initSwipeGestures() {
        let touchStartX = 0;
        let touchEndX = 0;
        
        this.overlay?.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        this.overlay?.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
        }, { passive: true });
    },
    
    handleSwipe(startX, endX) {
        const swipeThreshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Свайп влево - следующий слайд
                this.nextSlide();
            } else {
                // Свайп вправо - предыдущий слайд
                this.prevSlide();
            }
        }
    },
    
    nextSlide() {
        if (this.currentSlide < this.totalSlides - 1) {
            this.goToSlide(this.currentSlide + 1);
        }
    },
    
    prevSlide() {
        if (this.currentSlide > 0) {
            this.goToSlide(this.currentSlide - 1);
        }
    },
    
    goToSlide(slideIndex) {
        // Убираем активный класс с текущего слайда
        this.slides[this.currentSlide]?.classList.remove('active');
        this.slides[this.currentSlide]?.classList.add('prev');
        this.dots[this.currentSlide]?.classList.remove('active');
        
        // Добавляем активный класс новому слайду
        this.currentSlide = slideIndex;
        this.slides[this.currentSlide]?.classList.remove('prev');
        this.slides[this.currentSlide]?.classList.add('active');
        this.dots[this.currentSlide]?.classList.add('active');
        
        // Обновляем кнопки
        this.updateButtons();
    },
    
    updateButtons() {
        const isLastSlide = this.currentSlide === this.totalSlides - 1;
        
        if (isLastSlide) {
            this.nextBtn.style.display = 'none';
            this.startBtn.style.display = 'block';
        } else {
            this.nextBtn.style.display = 'block';
            this.startBtn.style.display = 'none';
        }
    },
    
    finish() {
        // Сохраняем флаг в localStorage
        localStorage.setItem('hasSeenOnboarding', 'true');
        
        // Скрываем onboarding с анимацией
        this.hideOnboarding(false);
        
        console.log('✓ Onboarding completed');
    },
    
    hideOnboarding(immediate = false) {
        if (!this.overlay) {
            this.overlay = document.getElementById('onboardingOverlay');
        }
        
        if (!this.overlay) return;
        
        if (immediate) {
            this.overlay.style.display = 'none';
        } else {
            this.overlay.classList.add('hidden');
            setTimeout(() => {
                this.overlay.style.display = 'none';
            }, 400);
        }
    },
    
    // Метод для сброса onboarding (для тестирования)
    reset() {
        localStorage.removeItem('hasSeenOnboarding');
        console.log('✓ Onboarding reset - reload page to see it again');
    }
};

// ==========================================
// INIT
// ==========================================

function init() {
    elements.circle = document.getElementById('circle');
    elements.phaseLabel = document.getElementById('phaseLabel');
    elements.cycleCounter = document.getElementById('cycleCounter');
    elements.patternButtons = document.querySelectorAll('.pattern-btn');
    elements.cycleInput = document.getElementById('cycleInput');
    elements.cycleValue = document.getElementById('cycleValue');
    elements.startBtn = document.getElementById('startBtn');
    elements.stopBtn = document.getElementById('stopBtn');
    elements.themeToggle = document.getElementById('themeToggle');
    elements.modalOverlay = document.getElementById('modalOverlay');
    elements.modal = document.getElementById('modal');
    elements.modalTitle = document.getElementById('modalTitle');
    elements.modalBody = document.getElementById('modalBody');
    elements.modalClose = document.getElementById('modalClose');
    elements.tooltip = document.getElementById('tooltip');

    OnboardingController.init(); // Инициализируем onboarding
    ThemeController.init();
    UIController.selectPattern(window.appState.selectedPattern);
    UIController.updateCycles(window.appState.selectedCycles);
    UIController.initEventListeners();
    AnimationController.updateLabel('');
    
    console.log('✓ App ready - v7.1 Polished with Onboarding');
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Экспортируем для тестирования в консоли
window.OnboardingController = OnboardingController;
