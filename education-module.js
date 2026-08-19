/** EDUCATION MODULE v1.0 - Образовательный контент о паттернах */
'use strict';
class EducationController {
    constructor() {
        this.elements = {};
        this.init();
    }
    init() {
        this.elements.overlay = document.getElementById('eduOverlay');
        this.elements.modal = document.getElementById('eduModal');
        this.elements.content = document.getElementById('eduContent');
        if (!this.elements.overlay || !this.elements.modal) {
            console.warn('⚠️ Education module: HTML elements not found');
            return;
        }
        this.elements.overlay.addEventListener('click', (e) => {
            if (e.target === this.elements.overlay) this.hide();
        });
        document.querySelectorAll('.pattern-btn').forEach(btn => {
            const infoBtn = document.createElement('button');
            infoBtn.className = 'pattern-info-btn';
            infoBtn.innerHTML = 'ℹ️';
            infoBtn.title = 'Подробнее';
            infoBtn.onclick = (e) => {
                e.stopPropagation();
                this.show(btn.dataset.pattern);
            };
            btn.appendChild(infoBtn);
        });
        console.log('✓ Education Controller initialized');
    }
    show(patternId) {
        const pattern = window.BREATHING_PATTERNS?.[patternId];
        if (!pattern) return;
        this.elements.content.innerHTML = `
            <div class="edu-header">
                <h2><span class="edu-icon">${pattern.icon}</span> ${pattern.name}</h2>
                <button class="edu-close" onclick="window.educationController.hide()">✕</button>
            </div>
            <div class="edu-body">
                ${pattern.warning ? `<div class="edu-warning">${pattern.warning}</div>` : ''}
                <div class="edu-section">
                    <h3>📖 Описание</h3>
                    <p>${pattern.description}</p>
                </div>
                <div class="edu-section">
                    <h3>✨ Эффект</h3>
                    <p>${pattern.effect}</p>
                </div>
                <div class="edu-section">
                    <h3>⏱️ Тайминг</h3>
                    <p>${pattern.timing}</p>
                </div>
                ${pattern.benefits ? `
                    <div class="edu-section">
                        <h3>💪 Польза</h3>
                        <ul>${pattern.benefits.map(b => `<li>${b}</li>`).join('')}</ul>
                    </div>
                ` : ''}
                ${pattern.bestFor ? `
                    <div class="edu-section">
                        <h3>🎯 Лучше всего для</h3>
                        <div class="edu-tags">${pattern.bestFor.map(t => `<span class="edu-tag">${t}</span>`).join('')}</div>
                    </div>
                ` : ''}
                <div class="edu-section">
                    <h3>🧘 Как выполнять</h3>
                    <ol>
                        <li>Найдите удобное положение</li>
                        <li>Следуйте за анимацией круга</li>
                        <li>Дышите естественно</li>
                        <li>При дискомфорте - остановитесь</li>
                    </ol>
                </div>
            </div>
        `;
        this.elements.overlay.classList.add('active');
        this.elements.modal.classList.add('active');
    }
    hide() {
        this.elements.overlay.classList.remove('active');
        this.elements.modal.classList.remove('active');
    }
}
let educationController;
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        educationController = new EducationController();
        window.educationController = educationController;
    });
} else {
    educationController = new EducationController();
    window.educationController = educationController;
}
console.log('✓ Education Module loaded');
