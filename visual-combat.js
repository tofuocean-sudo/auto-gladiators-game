import { createHeroModel } from './hero-models.js';

export class VisualCombatRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.canvas = null;
        this.ctx = null;
        this.particles = [];
        this.setupCanvas();
    }

    setupCanvas() {
        this.canvas = document.createElement('canvas');
        this.canvas.id = 'combat-effects-canvas';
        this.canvas.width = 1920;
        this.canvas.height = 1080;
        this.ctx = this.canvas.getContext('2d');
        
        this.canvas.style.position = 'absolute';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '10';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
    }

    initializeCombat(hero1, hero2) {
        this.container.innerHTML = '';
        this.container.style.position = 'fixed';
        this.container.style.top = '0';
        this.container.style.left = '0';
        this.container.style.width = '100vw';
        this.container.style.height = '100vh';
        this.container.style.background = 'linear-gradient(180deg, #87CEEB 0%, #4A90E2 50%, #2E5C8A 100%)';
        this.container.style.overflow = 'hidden';
        this.container.style.borderRadius = '0';
        this.container.style.zIndex = '1';
        
        const battlefield = document.createElement('div');
        battlefield.className = 'battlefield';
        battlefield.innerHTML = `
            <div class="floating-island"></div>
            <div class="island-shadow"></div>
        `;
        this.container.appendChild(battlefield);
        
        const hero1Sprite = this.createHeroSprite(hero1, 'left');
        const hero2Sprite = this.createHeroSprite(hero2, 'right');
        
        this.container.appendChild(hero1Sprite);
        this.container.appendChild(hero2Sprite);
        
        this.container.appendChild(this.canvas);
        
        this.hero1Element = hero1Sprite;
        this.hero2Element = hero2Sprite;
        this.hero1Data = hero1;
        this.hero2Data = hero2;
        
        this.animateParticles();
    }

    createHeroSprite(hero, position) {
        const sprite = document.createElement('div');
        sprite.className = `hero-sprite hero-sprite-${position}`;
        sprite.id = `sprite-${hero.id}`;
        
        if (position === 'left') {
            sprite.style.left = '10%';
        } else {
            sprite.style.right = '10%';
        }
        
        const heroType = hero.role ? hero.role.toLowerCase() : 'warrior';
        const heroModel = createHeroModel(heroType, position);
        
        sprite.innerHTML = `
            <div class="hero-sprite-container">
                <div class="hero-sprite-glow"></div>
                <div class="hero-sprite-model">${heroModel}</div>
                <div class="hero-sprite-name">${hero.name}</div>
                <div class="hero-health-bar-container">
                    <div class="hero-health-bar">
                        <div class="hero-health-fill" id="health-${hero.id}" style="width: 100%"></div>
                    </div>
                    <div class="hero-health-text" id="health-text-${hero.id}">
                        ${Math.round(hero.stats.health)} / ${Math.round(hero.stats.maxHealth)}
                    </div>
                </div>
                <div class="hero-mana-bar-container">
                    <div class="hero-mana-bar">
                        <div class="hero-mana-fill" id="mana-${hero.id}" style="width: 0%"></div>
                    </div>
                </div>
                <div class="hero-status-effects" id="status-${hero.id}"></div>
            </div>
        `;
        
        return sprite;
    }

    updateHeroStats(hero, isHero1) {
        const healthFill = document.getElementById(`health-${hero.id}`);
        const healthText = document.getElementById(`health-text-${hero.id}`);
        const manaFill = document.getElementById(`mana-${hero.id}`);
        
        if (healthFill && healthText && manaFill) {
            const healthPercent = (hero.stats.health / hero.stats.maxHealth) * 100;
            const manaPercent = (hero.mana / 100) * 100;
            
            healthFill.style.width = `${Math.max(0, healthPercent)}%`;
            healthText.textContent = `${Math.round(hero.stats.health)} / ${Math.round(hero.stats.maxHealth)}`;
            manaFill.style.width = `${Math.max(0, manaPercent)}%`;
        }
    }

    playAttackAnimation(attackerId, defenderId, isCrit = false) {
        const attackerSprite = document.getElementById(`sprite-${attackerId}`);
        const defenderSprite = document.getElementById(`sprite-${defenderId}`);
        
        if (!attackerSprite || !defenderSprite) return;
        
        attackerSprite.classList.add('attacking');
        
        const attackerPos = attackerSprite.getBoundingClientRect();
        const defenderPos = defenderSprite.getBoundingClientRect();
        
        this.createAttackProjectile(
            attackerPos.left + attackerPos.width / 2,
            attackerPos.top + attackerPos.height / 2,
            defenderPos.left + defenderPos.width / 2,
            defenderPos.top + defenderPos.height / 2,
            isCrit
        );
        
        setTimeout(() => {
            defenderSprite.classList.add('taking-damage');
            this.createImpactEffect(
                defenderPos.left + defenderPos.width / 2,
                defenderPos.top + defenderPos.height / 2,
                isCrit
            );
            
            setTimeout(() => {
                defenderSprite.classList.remove('taking-damage');
            }, 300);
        }, 200);
        
        setTimeout(() => {
            attackerSprite.classList.remove('attacking');
        }, 500);
    }

    playAbilityAnimation(casterId, targetId, abilityType = 'magic') {
        const casterSprite = document.getElementById(`sprite-${casterId}`);
        const targetSprite = document.getElementById(`sprite-${targetId}`);
        
        if (!casterSprite || !targetSprite) return;
        
        casterSprite.classList.add('casting');
        
        const casterPos = casterSprite.getBoundingClientRect();
        const targetPos = targetSprite.getBoundingClientRect();
        
        this.createAbilityEffect(
            casterPos.left + casterPos.width / 2,
            casterPos.top + casterPos.height / 2,
            targetPos.left + targetPos.width / 2,
            targetPos.top + targetPos.height / 2,
            abilityType
        );
        
        setTimeout(() => {
            casterSprite.classList.remove('casting');
            targetSprite.classList.add('ability-hit');
            
            setTimeout(() => {
                targetSprite.classList.remove('ability-hit');
            }, 400);
        }, 600);
    }

    createAttackProjectile(x1, y1, x2, y2, isCrit) {
        const color = isCrit ? '#ff0000' : '#ffaa00';
        const size = isCrit ? 8 : 5;
        
        for (let i = 0; i < (isCrit ? 20 : 10); i++) {
            this.particles.push({
                x: x1,
                y: y1,
                vx: (x2 - x1) / 20 + (Math.random() - 0.5) * 2,
                vy: (y2 - y1) / 20 + (Math.random() - 0.5) * 2,
                life: 20,
                maxLife: 20,
                size: size,
                color: color
            });
        }
    }

    createImpactEffect(x, y, isCrit) {
        const count = isCrit ? 40 : 20;
        const colors = isCrit ? ['#ff0000', '#ff6600', '#ffff00'] : ['#ffaa00', '#ffffff'];
        
        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 * i) / count;
            const speed = isCrit ? 5 : 3;
            
            this.particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 30,
                maxLife: 30,
                size: isCrit ? 6 : 4,
                color: colors[Math.floor(Math.random() * colors.length)]
            });
        }
    }

    createAbilityEffect(x1, y1, x2, y2, type) {
        const colors = {
            'magic': ['#0066ff', '#00ccff', '#ffffff'],
            'fire': ['#ff3300', '#ff6600', '#ffff00'],
            'ice': ['#00ffff', '#66ccff', '#ffffff'],
            'dark': ['#660099', '#9900cc', '#ff00ff']
        };
        
        const effectColors = colors[type] || colors['magic'];
        
        for (let i = 0; i < 50; i++) {
            const progress = i / 50;
            this.particles.push({
                x: x1 + (x2 - x1) * progress,
                y: y1 + (y2 - y1) * progress,
                vx: (Math.random() - 0.5) * 3,
                vy: (Math.random() - 0.5) * 3,
                life: 40,
                maxLife: 40,
                size: 8,
                color: effectColors[Math.floor(Math.random() * effectColors.length)]
            });
        }
        
        setTimeout(() => {
            for (let i = 0; i < 60; i++) {
                const angle = (Math.PI * 2 * i) / 60;
                const speed = 6;
                
                this.particles.push({
                    x: x2,
                    y: y2,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    life: 35,
                    maxLife: 35,
                    size: 10,
                    color: effectColors[Math.floor(Math.random() * effectColors.length)]
                });
            }
        }, 600);
    }

    animateParticles() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.1; // 重力
            p.life--;
            
            if (p.life <= 0) {
                this.particles.splice(i, 1);
                continue;
            }
            
            const alpha = p.life / p.maxLife;
            this.ctx.fillStyle = p.color;
            this.ctx.globalAlpha = alpha;
            this.ctx.beginPath();
            this.ctx.arc(p.x - this.container.offsetLeft, p.y - this.container.offsetTop, p.size, 0, Math.PI * 2);
            this.ctx.fill();
        }
        
        this.ctx.globalAlpha = 1;
        requestAnimationFrame(() => this.animateParticles());
    }

    playEvasionAnimation(heroId) {
        const sprite = document.getElementById(`sprite-${heroId}`);
        if (sprite) {
            sprite.classList.add('evading');
            setTimeout(() => sprite.classList.remove('evading'), 400);
        }
    }

    showDamageNumber(heroId, damage, type = 'normal') {
        const sprite = document.getElementById(`sprite-${heroId}`);
        if (!sprite) return;
        
        const damageEl = document.createElement('div');
        damageEl.className = `damage-number damage-${type}`;
        damageEl.textContent = `-${Math.round(damage)}`;
        
        const rect = sprite.getBoundingClientRect();
        damageEl.style.left = `${rect.left + rect.width / 2}px`;
        damageEl.style.top = `${rect.top}px`;
        
        document.body.appendChild(damageEl);
        
        setTimeout(() => {
            damageEl.remove();
        }, 1000);
    }

    cleanup() {
        this.particles = [];
        if (this.container) {
            this.container.innerHTML = '';
        }
    }
}
