import { HEROES, createHeroInstance, getRandomHero } from './heroes.js';
import { ABILITY_SCHOOLS, ABILITIES, applyAbilityToHero, getRandomAbilities, recalculateHeroStats, calculateSchoolBonus } from './abilities.js';
import { CombatSystem } from './combat.js';
import { SceneManager } from './scene-manager.js';
import { getRandomGodName } from './greek-gods.js';

class AutoGladiatorsGame {
    constructor() {
        this.currentScreen = 'gameModeScreen';
        this.playerHero = null;
        this.playerHP = 100;
        this.playerGold = 50;
        this.currentRound = 1;
        this.maxRounds = 12;
        this.players = [];
        this.currentCombat = null;
        this.purchasedAbilityIds = [];
        this.winStreak = 0;
        this.lossStreak = 0;
        this.sceneManager = null;
        this.playerBattleZone = null;
        this.battlePairings = [];
    }

    startGame() {
        const nameInput = document.getElementById('playerNameInput');
        this.playerName = nameInput.value.trim() || '遊客';
        
        if (!this.sceneManager) {
            this.sceneManager = new SceneManager('threejsCanvas');
        }
        
        this.switchScreen('heroSelectionScreen');
        this.displayHeroSelection();
    }

    displayHeroSelection() {
        const heroGrid = document.getElementById('heroGrid');
        heroGrid.innerHTML = '';

        const heroList = Object.values(HEROES);
        const angleStep = (Math.PI * 2) / heroList.length;
        const radius = 12;

        heroList.forEach((hero, index) => {
            const angle = index * angleStep;
            const x = Math.cos(angle) * radius;
            const z = Math.sin(angle) * radius;
            
            this.sceneManager.createHeroModel(
                hero,
                { x, y: 0, z },
                'arena'
            );

            const card = document.createElement('div');
            card.className = 'hero-card';
            card.innerHTML = `
                <div class="hero-icon">${hero.icon}</div>
                <div class="hero-name">${hero.name}</div>
                <div class="hero-class">${hero.nameEn}</div>
                <div class="hero-stats">
                    <div>生命: ${hero.baseStats.maxHealth}</div>
                    <div>攻擊: ${hero.baseStats.attack}</div>
                    <div>護甲: ${hero.baseStats.armor}</div>
                    <div>攻速: ${hero.baseStats.attackSpeed.toFixed(1)}</div>
                </div>
            `;
            card.onclick = () => this.selectHero(hero.id);
            heroGrid.appendChild(card);
        });

        this.sceneManager.moveCameraToZone('arena', false);
    }

    selectHero(heroId) {
        this.playerHero = createHeroInstance(heroId, this.playerName);
        this.playerHero.baseStats = { ...this.playerHero.stats };
        
        this.sceneManager.clearHeroesInZone('arena');
        
        this.initializeTournament();
        this.switchScreen('gameScreen');
        this.startRound();
    }

    initializeTournament() {
        const getGodName = getRandomGodName();
        
        this.players = [
            {
                id: 1,
                name: this.playerName,
                hero: this.playerHero,
                hp: 100,
                isPlayer: true,
                isEliminated: false
            }
        ];

        for (let i = 0; i < 3; i++) {
            const godName = getGodName();
            const aiHero = getRandomHero();
            aiHero.name = godName;
            aiHero.baseStats = { ...aiHero.stats };
            
            this.players.push({
                id: i + 2,
                name: godName,
                hero: aiHero,
                hp: 100,
                isPlayer: false,
                isEliminated: false
            });
        }

        this.updatePlayersList();
    }

    updatePlayersList() {
        const playersList = document.getElementById('playersList');
        playersList.innerHTML = '';

        this.players.forEach(player => {
            const item = document.createElement('div');
            item.className = `player-item ${player.isPlayer ? 'active' : ''} ${player.isEliminated ? 'eliminated' : ''}`;
            
            const pairing = this.battlePairings.find(p => 
                p.player1.id === player.id || p.player2.id === player.id
            );
            
            item.onclick = () => {
                if (pairing && pairing.zone) {
                    this.sceneManager.moveCameraToZone(pairing.zone, true);
                }
            };
            
            let schoolsHTML = '';
            let tooltipHTML = '';
            
            if (player.hero.abilitySchools) {
                for (const [school, count] of Object.entries(player.hero.abilitySchools)) {
                    const schoolData = ABILITY_SCHOOLS[school];
                    schoolsHTML += `<span style="color: ${schoolData.color}; margin: 0 0.2rem;">${schoolData.icon}${count}</span>`;
                }
                
                tooltipHTML = '<div class="skill-tooltip"><div style="font-weight: bold; margin-bottom: 0.5rem;">技能詳情</div>';
                for (const [school, count] of Object.entries(player.hero.abilitySchools)) {
                    const schoolData = ABILITY_SCHOOLS[school];
                    tooltipHTML += `<div class="skill-tooltip-item" style="border-left-color: ${schoolData.color};">
                        ${schoolData.icon} ${schoolData.name}: ${count}個技能
                    </div>`;
                }
                
                const abilities = player.hero.abilities || [];
                if (abilities.length > 0) {
                    tooltipHTML += '<div style="margin-top: 0.5rem; font-size: 0.9rem; color: #ccc;">技能列表:</div>';
                    abilities.forEach(abilityId => {
                        const ability = ABILITIES[abilityId];
                        if (ability) {
                            const schoolData = ABILITY_SCHOOLS[ability.school];
                            tooltipHTML += `<div style="font-size: 0.85rem; color: ${schoolData.color}; margin: 0.2rem 0;">
                                ${ability.name}
                            </div>`;
                        }
                    });
                }
                tooltipHTML += '</div>';
            }
            
            const zoneName = pairing ? ` [${this.getZoneDisplayName(pairing.zone)}]` : '';
            
            item.innerHTML = `
                <div><strong>${player.name}</strong>${zoneName}</div>
                <div>${player.hero.icon} ${player.hero.displayName}</div>
                <div>HP: ${player.hp}</div>
                <div style="margin-top: 0.5rem;">
                    技能: <span class="skill-count-badge">${player.hero.abilities ? player.hero.abilities.length : 0}</span>
                </div>
                ${schoolsHTML ? `<div style="margin-top: 0.3rem;">${schoolsHTML}</div>` : ''}
                ${tooltipHTML}
            `;
            playersList.appendChild(item);
        });
    }

    getZoneDisplayName(zone) {
        const names = {
            'wasteland': '荒地',
            'grassland': '草原',
            'forest': '森林',
            'lake': '湖泊'
        };
        return names[zone] || zone;
    }

    startRound() {
        document.getElementById('currentRound').textContent = this.currentRound;
        document.getElementById('playerHP').textContent = this.playerHP;
        document.getElementById('playerGold').textContent = this.playerGold;

        this.playerHero.stats.health = this.playerHero.stats.maxHealth;

        this.showAbilityShop();
    }

    showAbilityShop() {
        document.getElementById('abilityShop').style.display = 'block';
        document.getElementById('combatArea').style.display = 'none';
        document.getElementById('roundResults').style.display = 'none';

        if (this.playerBattleZone) {
            this.sceneManager.moveCameraToZone(this.playerBattleZone, true);
        }

        this.updateHeroStatsCard();
        this.generateShopItems();
    }

    generateShopItems() {
        const shopItems = document.getElementById('shopItems');
        shopItems.innerHTML = '';

        const availableAbilities = getRandomAbilities(3, this.purchasedAbilityIds);

        availableAbilities.forEach(ability => {
            const item = document.createElement('div');
            item.className = 'shop-item';
            
            const school = ABILITY_SCHOOLS[ability.school];
            const canAfford = this.playerGold >= ability.cost;

            item.innerHTML = `
                <div class="ability-name">${ability.name}</div>
                <div class="ability-school" style="color: ${school.color}">${school.icon} ${school.name}</div>
                <div class="ability-description">${ability.description}</div>
                <div class="ability-cost">💰 ${ability.cost} 金幣</div>
            `;

            if (canAfford) {
                item.onclick = () => this.purchaseAbility(ability.id, item);
            } else {
                item.style.opacity = '0.5';
                item.style.cursor = 'not-allowed';
            }

            shopItems.appendChild(item);
        });
    }

    refreshShop() {
        const refreshCost = 5;
        
        if (this.playerGold < refreshCost) {
            alert('金幣不足！需要 5 金幣來刷新商店。');
            return;
        }
        
        this.playerGold -= refreshCost;
        document.getElementById('playerGold').textContent = this.playerGold;
        this.generateShopItems();
        
        const refreshBtn = document.getElementById('refreshShopBtn');
        refreshBtn.classList.add('refreshing');
        setTimeout(() => refreshBtn.classList.remove('refreshing'), 300);
    }

    purchaseAbility(abilityId, itemElement) {
        const ability = ABILITIES[abilityId];
        
        if (this.playerGold < ability.cost) {
            alert('金幣不足！');
            return;
        }

        this.playerGold -= ability.cost;
        this.purchasedAbilityIds.push(abilityId);
        
        applyAbilityToHero(this.playerHero, abilityId);
        
        itemElement.classList.add('purchased');
        itemElement.onclick = null;
        itemElement.innerHTML += '<div style="margin-top: 0.5rem; color: #28a745;">✓ 已購買</div>';

        document.getElementById('playerGold').textContent = this.playerGold;
        this.updateHeroStatsCard();
    }

    updateHeroStatsCard() {
        const card = document.getElementById('heroStatsCard');
        const hero = this.playerHero;
        const schoolBonus = calculateSchoolBonus(hero);
        
        let schoolsDisplay = '';
        for (const [school, count] of Object.entries(hero.abilitySchools)) {
            const schoolData = ABILITY_SCHOOLS[school];
            schoolsDisplay += `<div style="color: ${schoolData.color}">${schoolData.icon} ${schoolData.name}: ${count}個技能</div>`;
        }

        let skillsTooltip = '<div class="skill-tooltip">';
        skillsTooltip += '<div style="font-weight: bold; margin-bottom: 0.5rem;">已擁有的技能</div>';
        if (hero.abilities.length > 0) {
            hero.abilities.forEach(abilityId => {
                const ability = ABILITIES[abilityId];
                if (ability) {
                    const schoolData = ABILITY_SCHOOLS[ability.school];
                    skillsTooltip += `<div class="skill-tooltip-item" style="border-left-color: ${schoolData.color};">
                        <div style="font-weight: bold; color: ${schoolData.color};">${ability.name}</div>
                        <div style="font-size: 0.85rem; color: #ccc; margin-top: 0.2rem;">${ability.description}</div>
                    </div>`;
                }
            });
        } else {
            skillsTooltip += '<div style="color: #ccc; font-size: 0.9rem;">尚未購買技能</div>';
        }
        skillsTooltip += '</div>';

        const bonusText = schoolBonus > 1.0 ? `<div style="color: #ffd700; margin-top: 0.5rem;">流派加成: +${Math.round((schoolBonus - 1) * 100)}%</div>` : '';

        card.innerHTML = `
            <h4>${hero.icon} ${hero.displayName}</h4>
            <div>生命: ${Math.round(hero.stats.health)} / ${Math.round(hero.stats.maxHealth)}</div>
            <div>攻擊: ${Math.round(hero.stats.attack)}</div>
            <div>護甲: ${Math.round(hero.stats.armor)}</div>
            <div>魔抗: ${Math.round(hero.stats.magicResist)}</div>
            <div>攻速: ${hero.stats.attackSpeed.toFixed(2)}</div>
            <div>暴擊率: ${(hero.stats.critChance * 100).toFixed(1)}%</div>
            <div>暴擊傷害: ${hero.stats.critDamage.toFixed(1)}x</div>
            <div>閃避率: ${(hero.stats.evasion * 100).toFixed(1)}%</div>
            <div style="margin-top: 1rem; position: relative; cursor: help;">
                <strong>技能數量: <span class="skill-count-badge">${hero.abilities.length}</span></strong>
                ${skillsTooltip}
            </div>
            ${schoolsDisplay}
            ${bonusText}
        `;
    }

    closeShop() {
        document.getElementById('abilityShop').style.display = 'none';
        this.startCombat();
    }

    startCombat() {
        this.upgradeAIHeroes();

        const activePlayers = this.players.filter(p => !p.isEliminated);
        if (activePlayers.length <= 1) {
            this.endGame(true);
            return;
        }

        this.createBattlePairings(activePlayers);
        
        const playerPairing = this.battlePairings.find(p => 
            p.player1.isPlayer || p.player2.isPlayer
        );
        
        if (!playerPairing) {
            this.endGame(true);
            return;
        }

        const playerIndex = playerPairing.player1.isPlayer ? 1 : 2;
        const opponent = playerIndex === 1 ? playerPairing.player2 : playerPairing.player1;
        
        this.playerBattleZone = playerPairing.zone;
        
        opponent.hero.stats.health = opponent.hero.stats.maxHealth;
        this.playerHero.stats.health = this.playerHero.stats.maxHealth;

        this.teleportHeroesToZones();
        
        this.sceneManager.moveCameraToZone(this.playerBattleZone, true);

        document.getElementById('combatArea').style.display = 'block';
        const battleMessageBox = document.getElementById('battleMessageBox');
        battleMessageBox.innerHTML = '<h4>⚔️ 戰鬥訊息</h4>';

        this.currentCombat = new CombatSystem(
            this.playerHero,
            opponent.hero,
            (message, type) => this.addCombatLog(message, type),
            (winner) => this.onCombatEnd(winner, opponent),
            this.sceneManager
        );

        this.currentCombat.start();
    }

    createBattlePairings(activePlayers) {
        const shuffled = [...activePlayers].sort(() => Math.random() - 0.5);
        this.battlePairings = [];
        
        const zones = ['wasteland', 'grassland', 'forest', 'lake'];
        const availableZones = [...zones];
        
        for (let i = 0; i < shuffled.length; i += 2) {
            if (i + 1 < shuffled.length) {
                const randomIndex = Math.floor(Math.random() * availableZones.length);
                const selectedZone = availableZones[randomIndex];
                availableZones.splice(randomIndex, 1); // 移除已使用的區域
                
                this.battlePairings.push({
                    player1: shuffled[i],
                    player2: shuffled[i + 1],
                    zone: selectedZone
                });
                
                if (availableZones.length === 0) {
                    availableZones.push(...zones);
                }
            }
        }
    }

    teleportHeroesToZones() {
        this.sceneManager.clearAllHeroes();
        
        this.battlePairings.forEach(pairing => {
            this.sceneManager.createHeroModel(
                pairing.player1.hero,
                { x: -4, y: 0, z: 0 },
                pairing.zone,
                pairing.player1.name
            );
            
            this.sceneManager.createHeroModel(
                pairing.player2.hero,
                { x: 4, y: 0, z: 0 },
                pairing.zone,
                pairing.player2.name
            );
        });
    }

    upgradeAIHeroes() {
        const aiPlayers = this.players.filter(p => !p.isPlayer && !p.isEliminated);
        
        aiPlayers.forEach(aiPlayer => {
            const numAbilities = 1 + Math.floor(Math.random() * 3); // 1-3個技能
            const availableAbilities = getRandomAbilities(numAbilities);
            
            availableAbilities.forEach(ability => {
                applyAbilityToHero(aiPlayer.hero, ability.id);
            });
        });
    }

    updateBattleCard(cardId, hero) {
        const card = document.getElementById(cardId);
        const healthPercent = (hero.stats.health / hero.stats.maxHealth) * 100;
        const manaPercent = (hero.mana / 100) * 100;

        card.innerHTML = `
            <div class="battle-hero-icon">${hero.icon}</div>
            <div><strong>${hero.name}</strong></div>
            <div style="font-size: 0.9rem; color: #ccc;">${hero.displayName}</div>
            <div class="health-bar">
                <div class="health-fill" style="width: ${healthPercent}%"></div>
            </div>
            <div style="font-size: 0.9rem;">HP: ${Math.round(hero.stats.health)} / ${Math.round(hero.stats.maxHealth)}</div>
            <div class="mana-bar">
                <div class="mana-fill" style="width: ${manaPercent}%"></div>
            </div>
            <div style="font-size: 0.9rem;">魔力: ${Math.round(hero.mana)}</div>
        `;

        if (hero.lastAction === 'attack') {
            card.classList.add('attacking');
            setTimeout(() => card.classList.remove('attacking'), 500);
        } else if (hero.lastAction === 'damage') {
            card.classList.add('taking-damage');
            setTimeout(() => card.classList.remove('taking-damage'), 300);
        }
    }

    addCombatLog(message, type = 'normal') {
        const battleMessageBox = document.getElementById('battleMessageBox');
        const entry = document.createElement('div');
        entry.className = `battle-message-entry ${type}`;
        entry.textContent = message;
        battleMessageBox.appendChild(entry);
        battleMessageBox.scrollTop = battleMessageBox.scrollHeight;
    }

    onCombatEnd(winner, opponent) {
        if (this.combatUpdateInterval) {
            clearInterval(this.combatUpdateInterval);
        }

        const playerWon = winner && winner.name === '玩家';
        
        let goldReward = 0;
        let streakBonus = 0;
        let interest = 0;
        
        if (playerWon) {
            goldReward = 30;
            this.winStreak++;
            this.lossStreak = 0;
            
            if (this.winStreak >= 3) {
                streakBonus = 10 + (this.winStreak - 3) * 5;
            }
            
            opponent.hp -= 20;
            
            if (opponent.hp <= 0) {
                opponent.isEliminated = true;
            }
        } else {
            goldReward = 20;
            this.lossStreak++;
            this.winStreak = 0;
            
            if (this.lossStreak >= 3) {
                streakBonus = 10 + (this.lossStreak - 3) * 5;
            }
            
            this.playerHP -= 20;
        }
        
        interest = Math.floor(this.playerGold * 0.2);
        
        const totalGold = goldReward + streakBonus + interest;
        this.playerGold += totalGold;

        this.updatePlayersList();
        this.showRoundResults(playerWon, goldReward, streakBonus, interest);
    }

    showRoundResults(playerWon, goldReward, streakBonus, interest) {
        const resultsDiv = document.getElementById('roundResults');
        const titleEl = document.getElementById('resultTitle');
        const messageEl = document.getElementById('resultMessage');

        let rewardBreakdown = `
            <div style="margin-top: 1rem; text-align: left; background: rgba(0,0,0,0.3); padding: 1rem; border-radius: 8px;">
                <div style="font-weight: bold; margin-bottom: 0.5rem; text-align: center;">💰 獎勵明細</div>
                <div style="margin: 0.3rem 0;">基礎獎勵: +${goldReward} 金幣</div>
        `;
        
        if (streakBonus > 0) {
            const streakType = playerWon ? '連勝' : '連敗';
            const streakCount = playerWon ? this.winStreak : this.lossStreak;
            rewardBreakdown += `<div style="margin: 0.3rem 0; color: #ffd700;">${streakType}加成 (${streakCount}連): +${streakBonus} 金幣</div>`;
        }
        
        if (interest > 0) {
            rewardBreakdown += `<div style="margin: 0.3rem 0; color: #00ccff;">利息 (20%): +${interest} 金幣</div>`;
        }
        
        const totalGold = goldReward + streakBonus + interest;
        rewardBreakdown += `
                <div style="margin-top: 0.5rem; padding-top: 0.5rem; border-top: 2px solid rgba(255,255,255,0.3); font-weight: bold; color: #ffd700;">
                    總計: +${totalGold} 金幣
                </div>
            </div>
        `;

        if (playerWon) {
            titleEl.textContent = '🎉 勝利！';
            titleEl.style.color = '#28a745';
            messageEl.innerHTML = rewardBreakdown;
        } else {
            titleEl.textContent = '💀 失敗';
            titleEl.style.color = '#dc3545';
            messageEl.innerHTML = `<div>你失去了 20 HP！</div>${rewardBreakdown}`;
        }

        resultsDiv.style.display = 'block';
    }

    nextRound() {
        document.getElementById('roundResults').style.display = 'none';

        if (this.playerHP <= 0) {
            this.endGame(false);
            return;
        }

        const remainingPlayers = this.players.filter(p => !p.isEliminated && !p.isPlayer).length;
        if (remainingPlayers === 0) {
            this.endGame(true);
            return;
        }

        this.currentRound++;
        
        if (this.currentRound > this.maxRounds) {
            this.endGame(true);
            return;
        }

        this.startRound();
    }

    endGame(victory) {
        this.switchScreen('gameOverScreen');
        
        const titleEl = document.getElementById('gameOverTitle');
        const messageEl = document.getElementById('gameOverMessage');
        const statsEl = document.getElementById('finalStats');

        if (victory) {
            titleEl.textContent = '🏆 勝利！';
            titleEl.style.color = '#ffd700';
            messageEl.textContent = '恭喜你征服了競技場！';
        } else {
            titleEl.textContent = '💀 失敗';
            titleEl.style.color = '#dc3545';
            messageEl.textContent = '你在競技場中倒下了...';
        }

        statsEl.innerHTML = `
            <div style="margin-top: 2rem; font-size: 1.2rem;">
                <div>存活回合: ${this.currentRound} / ${this.maxRounds}</div>
                <div>剩餘生命: ${this.playerHP} HP</div>
                <div>剩餘金幣: ${this.playerGold}</div>
                <div>技能數量: ${this.playerHero.abilities.length}</div>
            </div>
        `;
    }

    switchScreen(screenId) {
        const screens = document.querySelectorAll('.screen');
        screens.forEach(screen => screen.style.display = 'none');
        document.getElementById(screenId).style.display = 'flex';
        this.currentScreen = screenId;
    }
}

const game = new AutoGladiatorsGame();
window.game = game;
