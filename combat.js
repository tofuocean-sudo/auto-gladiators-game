export class CombatSystem {
    constructor(hero1, hero2, onCombatLog, onCombatEnd, sceneManager = null) {
        this.hero1 = { ...hero1, stats: { ...hero1.stats }, mana: 0 };
        this.hero2 = { ...hero2, stats: { ...hero2.stats }, mana: 0 };
        this.onCombatLog = onCombatLog;
        this.onCombatEnd = onCombatEnd;
        this.sceneManager = sceneManager;
        this.isRunning = false;
        this.combatInterval = null;
        this.hero1AttackTimer = null;
        this.hero2AttackTimer = null;
        this.maxCombatTime = 60000; // 60秒最大戰鬥時間
        this.combatStartTime = null;
        this.hero1Model = null;
        this.hero2Model = null;
    }

    start() {
        this.isRunning = true;
        this.combatStartTime = Date.now();
        this.log(`戰鬥開始！${this.hero1.name} VS ${this.hero2.name}`);
        
        if (this.sceneManager) {
            this.hero1Model = this.sceneManager.getHeroModelById(this.hero1.id);
            this.hero2Model = this.sceneManager.getHeroModelById(this.hero2.id);
        }
        
        this.startAttackCycle();
        
        setTimeout(() => {
            if (this.isRunning) {
                this.log('戰鬥超時！平局！');
                this.end(null);
            }
        }, this.maxCombatTime);
    }

    startAttackCycle() {
        const hero1AttackInterval = 1000 / this.hero1.stats.attackSpeed;
        this.hero1AttackTimer = setInterval(() => {
            if (this.isRunning) {
                this.performAttack(this.hero1, this.hero2);
            }
        }, hero1AttackInterval);

        const hero2AttackInterval = 1000 / this.hero2.stats.attackSpeed;
        this.hero2AttackTimer = setInterval(() => {
            if (this.isRunning) {
                this.performAttack(this.hero2, this.hero1);
            }
        }, hero2AttackInterval);
    }

    performAttack(attacker, defender) {
        if (!this.isRunning) return;

        attacker.mana = Math.min(100, attacker.mana + 15);

        if (this.sceneManager && this.hero1Model && this.hero2Model) {
            const attackerModel = attacker.id === this.hero1.id ? this.hero1Model : this.hero2Model;
            this.sceneManager.updateHeroManaBar(attackerModel, attacker.mana / 100);
        }

        if (attacker.mana >= 100) {
            this.performAbility(attacker, defender);
            attacker.mana = 0;
            if (this.sceneManager && this.hero1Model && this.hero2Model) {
                const attackerModel = attacker.id === this.hero1.id ? this.hero1Model : this.hero2Model;
                this.sceneManager.updateHeroManaBar(attackerModel, 0);
            }
            return;
        }

        if (Math.random() < defender.stats.evasion) {
            this.log(`${defender.name} 閃避了 ${attacker.name} 的攻擊！`, 'ability');
            return;
        }

        let damage = attacker.stats.attack;

        const isCrit = Math.random() < attacker.stats.critChance;
        if (isCrit) {
            damage *= attacker.stats.critDamage;
            this.log(`${attacker.name} 暴擊！造成 ${Math.round(damage)} 傷害！`, 'damage');
        } else {
            this.log(`${attacker.name} 攻擊 ${defender.name}，造成 ${Math.round(damage)} 傷害`, 'normal');
        }

        const armorReduction = defender.stats.armor / (defender.stats.armor + 100);
        damage *= (1 - armorReduction);

        defender.stats.health = Math.max(0, defender.stats.health - damage);

        if (this.sceneManager && this.hero1Model && this.hero2Model) {
            const attackerModel = attacker.id === this.hero1.id ? this.hero1Model : this.hero2Model;
            const defenderModel = defender.id === this.hero1.id ? this.hero1Model : this.hero2Model;
            this.sceneManager.playAttackAnimation(attackerModel, defenderModel, isCrit);
            
            const healthPercent = defender.stats.health / defender.stats.maxHealth;
            this.sceneManager.updateHeroHealthBar(defenderModel, healthPercent);
        }

        if (defender.stats.health <= 0) {
            this.log(`${defender.name} 被擊敗了！${attacker.name} 獲勝！`, 'ability');
            this.end(attacker);
        }
    }

    performAbility(attacker, defender) {
        let abilityDamage = attacker.stats.attack * 2.5;
        
        const magicReduction = defender.stats.magicResist / (defender.stats.magicResist + 100);
        abilityDamage *= (1 - magicReduction);

        this.log(`✨ ${attacker.name} 釋放技能！造成 ${Math.round(abilityDamage)} 魔法傷害！`, 'ability');
        
        defender.stats.health = Math.max(0, defender.stats.health - abilityDamage);

        if (this.sceneManager && this.hero1Model && this.hero2Model) {
            const attackerModel = attacker.id === this.hero1.id ? this.hero1Model : this.hero2Model;
            const defenderModel = defender.id === this.hero1.id ? this.hero1Model : this.hero2Model;
            this.sceneManager.playAbilityAnimation(attackerModel, defenderModel, 'magic');
            
            const healthPercent = defender.stats.health / defender.stats.maxHealth;
            this.sceneManager.updateHeroHealthBar(defenderModel, healthPercent);
        }

        if (defender.stats.health <= 0) {
            this.log(`${defender.name} 被擊敗了！${attacker.name} 獲勝！`, 'ability');
            this.end(attacker);
        }
    }

    log(message, type = 'normal') {
        if (this.onCombatLog) {
            this.onCombatLog(message, type);
        }
    }

    end(winner) {
        this.isRunning = false;
        
        if (this.hero1AttackTimer) clearInterval(this.hero1AttackTimer);
        if (this.hero2AttackTimer) clearInterval(this.hero2AttackTimer);
        if (this.combatInterval) clearInterval(this.combatInterval);

        if (this.onCombatEnd) {
            this.onCombatEnd(winner);
        }
    }

    getState() {
        return {
            hero1: this.hero1,
            hero2: this.hero2,
            isRunning: this.isRunning
        };
    }

    stop() {
        this.end(null);
    }
}
