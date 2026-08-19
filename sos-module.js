/** SOS MODULE v1.0 - Экстренный режим */
'use strict';
class SOSController {
    constructor() {
        this.sosPattern = {
            name: 'SOS',
            icon: '🆘',
            inhale: 4,
            holdAfterInhale: 4,
            exhale: 6,
            holdAfterExhale: 0,
            description: 'Экстренная техника для быстрого успокоения',
            effect: 'Мгновенное успокоение',
            timing: 'Вдох 4с → Задержка 4с → Выдох 6с'
        };
        this.init();
    }
    init() {
        const sosBtn = document.getElementById('sosBtn');
        if (!sosBtn) {
            console.warn('⚠️ SOS module: Button not found');
            return;
        }
        sosBtn.addEventListener('click', () => this.activate());
        console.log('✓ SOS Controller initialized');
    }
    activate() {
        console.log('🆘 SOS MODE ACTIVATED');
        if (window.moodController) {
            window.moodController.showNotification('🆘 Экстренный режим активирован. Дышите глубоко.', 'warning');
        }
        if (typeof startSOSPractice === 'function') {
            startSOSPractice();
        } else {
            console.warn('startSOSPractice function not found');
        }
    }
}
let sosController;
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        sosController = new SOSController();
        window.sosController = sosController;
    });
} else {
    sosController = new SOSController();
    window.sosController = sosController;
}
console.log('✓ SOS Module loaded');
