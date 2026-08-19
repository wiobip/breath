/**
 * TRACKING & STATISTICS MODULE v1.0
 * Модуль отслеживания статистики и streak counter
 */

'use strict';

// ==========================================
// STORAGE CONTROLLER
// ==========================================

class StorageController {
    constructor() {
        this.keys = {
            sessions: 'breathwork_sessions',
            stats: 'breathwork_stats',
            streak: 'breathwork_streak'
        };
    }

    // Сохранить сессию
    saveSession(session) {
        try {
            const sessions = this.getSessionHistory();
            
            session.id = session.id || Date.now();
            session.date = session.date || new Date().toISOString();
            
            sessions.unshift(session);
            if (sessions.length > 100) sessions.length = 100;
            
            localStorage.setItem(this.keys.sessions, JSON.stringify(sessions));
            this.updateStats(session);
            this.updateStreak();
            
            return true;
        } catch (e) {
            console.error('Error saving session:', e);
            return false;
        }
    }

    // Получить историю
    getSessionHistory() {
        try {
            const sessions = localStorage.getItem(this.keys.sessions);
            return sessions ? JSON.parse(sessions) : [];
        } catch (e) {
            return [];
        }
    }

    // Получить статистику
    getStats() {
        try {
            const stats = localStorage.getItem(this.keys.stats);
            return stats ? JSON.parse(stats) : {
                totalSessions: 0,
                totalMinutes: 0,
                totalCycles: 0,
                patternUsage: {},
                moodImprovements: 0
            };
        } catch (e) {
            return {
                totalSessions: 0,
                totalMinutes: 0,
                totalCycles: 0,
                patternUsage: {},
                moodImprovements: 0
            };
        }
    }

    // Обновить статистику
    updateStats(session) {
        const stats = this.getStats();
        
        stats.totalSessions++;
        stats.totalMinutes += Math.round(session.duration || 0);
        stats.totalCycles += session.completedCycles || 0;
        
        if (!stats.patternUsage[session.pattern]) {
            stats.patternUsage[session.pattern] = 0;
        }
        stats.patternUsage[session.pattern]++;

        if (session.moodBefore && session.moodAfter) {
            const negative = ['stressed', 'anxious', 'overwhelmed', 'unfocused', 'tired'];
            const positive = ['calm', 'energized', 'neutral'];
            if (negative.includes(session.moodBefore) && positive.includes(session.moodAfter)) {
                stats.moodImprovements++;
            }
        }

        localStorage.setItem(this.keys.stats, JSON.stringify(stats));
        return stats;
    }

    // Получить streak
    getStreak() {
        try {
            const streak = localStorage.getItem(this.keys.streak);
            return streak ? JSON.parse(streak) : { current: 0, best: 0, lastDate: null };
        } catch (e) {
            return { current: 0, best: 0, lastDate: null };
        }
    }

    // Обновить streak
    updateStreak() {
        const streak = this.getStreak();
        const today = new Date().toDateString();

        if (streak.lastDate === today) return streak;

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toDateString();

        if (streak.lastDate === yesterdayStr) {
            streak.current++;
        } else {
            streak.current = 1;
        }

        streak.lastDate = today;
        if (streak.current > streak.best) {
            streak.best = streak.current;
        }

        localStorage.setItem(this.keys.streak, JSON.stringify(streak));
        
        return streak;
    }

    // Очистить данные
    clearAll() {
        if (confirm('Удалить все данные? Это действие нельзя отменить.')) {
            Object.values(this.keys).forEach(key => localStorage.removeItem(key));
            location.reload();
        }
    }

    // Экспорт данных
    exportData() {
        const data = {
            sessions: this.getSessionHistory(),
            stats: this.getStats(),
            streak: this.getStreak(),
            exportDate: new Date().toISOString()
        };
        
        const json = JSON.stringify(data, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `breathwork-data-${Date.now()}.json`;
        a.click();
        
        URL.revokeObjectURL(url);
    }
}

// ==========================================
// STATS CONTROLLER
// ==========================================

class StatsController {
    constructor(storageController) {
        this.storage = storageController;
        this.elements = {};
        this.init();
    }

    init() {
        this.elements.overlay = document.getElementById('statsOverlay');
        this.elements.modal = document.getElementById('statsModal');
        this.elements.content = document.getElementById('statsContent');
        this.elements.streakBadge = document.getElementById('streakBadge');

        if (!this.elements.overlay || !this.elements.modal) {
            console.warn('⚠️ Stats module: HTML elements not found');
            return;
        }

        // События
        this.elements.overlay.addEventListener('click', (e) => {
            if (e.target === this.elements.overlay) this.hide();
        });

        this.updateStreakBadge();
        console.log('✓ Stats Controller initialized');
    }

    show() {
        const stats = this.storage.getStats();
        const streak = this.storage.getStreak();
        const sessions = this.storage.getSessionHistory();

        this.elements.content.innerHTML = `
            <div class="stats-header">
                <h2>📊 Ваша статистика</h2>
                <button class="stats-close" onclick="window.statsController.hide()">✕</button>
            </div>

            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-icon">🔥</div>
                    <div class="stat-value">${streak.current}</div>
                    <div class="stat-label">Дней подряд</div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon">📊</div>
                    <div class="stat-value">${stats.totalSessions}</div>
                    <div class="stat-label">Сессий</div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon">⏱️</div>
                    <div class="stat-value">${stats.totalMinutes}</div>
                    <div class="stat-label">Минут</div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon">🏆</div>
                    <div class="stat-value">${streak.best}</div>
                    <div class="stat-label">Рекорд</div>
                </div>
            </div>

            ${stats.totalSessions > 0 ? `
                <div class="stats-section">
                    <h3>💪 Любимые паттерны</h3>
                    ${this.generatePatternUsage(stats.patternUsage)}
                </div>

                <div class="stats-section">
                    <h3>📅 История</h3>
                    ${this.generateHistory(sessions.slice(0, 5))}
                </div>
            ` : `
                <div class="empty-state">
                    <div class="empty-icon">🌟</div>
                    <p>Начните практику для просмотра статистики!</p>
                </div>
            `}

            <div class="stats-actions">
                <button onclick="window.storageController.exportData()">💾 Экспорт</button>
                <button onclick="window.storageController.clearAll()" class="danger">🗑️ Очистить</button>
            </div>
        `;

        this.elements.overlay.classList.add('active');
        this.elements.modal.classList.add('active');
    }

    hide() {
        this.elements.overlay.classList.remove('active');
        this.elements.modal.classList.remove('active');
    }

    generatePatternUsage(usage) {
        if (!usage || Object.keys(usage).length === 0) {
            return '<p class="empty-msg">Нет данных</p>';
        }

        const sorted = Object.entries(usage).sort((a, b) => b[1] - a[1]);
        const total = sorted.reduce((sum, [_, count]) => sum + count, 0);

        return '<div class="usage-list">' + sorted.map(([id, count]) => {
            const percent = Math.round((count / total) * 100);
            const pattern = window.BREATHING_PATTERNS?.[id] || { icon: '🔵', name: id };
            
            return `
                <div class="usage-item">
                    <span class="usage-icon">${pattern.icon}</span>
                    <span class="usage-name">${pattern.name}</span>
                    <div class="usage-bar">
                        <div class="usage-fill" style="width: ${percent}%"></div>
                    </div>
                    <span class="usage-count">${count}x</span>
                </div>
            `;
        }).join('') + '</div>';
    }

    generateHistory(sessions) {
        if (!sessions || sessions.length === 0) {
            return '<p class="empty-msg">Нет данных</p>';
        }

        return '<div class="history-list">' + sessions.map(s => {
            const date = new Date(s.date);
            const dateStr = date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
            const timeStr = date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
            const pattern = window.BREATHING_PATTERNS?.[s.pattern] || { icon: '🔵', name: s.pattern };
            
            return `
                <div class="history-item">
                    <span class="history-icon">${pattern.icon}</span>
                    <div class="history-info">
                        <div class="history-name">${pattern.name}</div>
                        <div class="history-date">${dateStr} ${timeStr} • ${s.completedCycles}/${s.cycles} циклов</div>
                    </div>
                    ${s.completed ? '<span class="history-badge">✓</span>' : ''}
                </div>
            `;
        }).join('') + '</div>';
    }

    updateStreakBadge() {
        const streak = this.storage.getStreak();
        
        if (streak.current > 0 && this.elements.streakBadge) {
            this.elements.streakBadge.textContent = `🔥 ${streak.current}`;
            this.elements.streakBadge.style.display = 'flex';
        } else if (this.elements.streakBadge) {
            this.elements.streakBadge.style.display = 'none';
        }
    }
}

// ==========================================
// INITIALIZATION
// ==========================================

let storageController, statsController;

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        storageController = new StorageController();
        statsController = new StatsController(storageController);
        
        window.storageController = storageController;
        window.statsController = statsController;
    });
} else {
    storageController = new StorageController();
    statsController = new StatsController(storageController);
    
    window.storageController = storageController;
    window.statsController = statsController;
}

console.log('✓ Tracking & Statistics Module loaded');
