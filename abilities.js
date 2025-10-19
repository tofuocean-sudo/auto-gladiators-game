
export const ABILITY_SCHOOLS = {
    strength: {
        name: '力量',
        nameEn: 'Strength',
        color: '#dc3545',
        icon: '💪',
        description: '提升物理攻擊和生命值'
    },
    agility: {
        name: '敏捷',
        nameEn: 'Agility',
        color: '#28a745',
        icon: '⚡',
        description: '提升攻速、暴擊和閃避'
    },
    intelligence: {
        name: '智力',
        nameEn: 'Intelligence',
        color: '#007bff',
        icon: '🧠',
        description: '提升魔法傷害和魔抗'
    },
    defense: {
        name: '防禦',
        nameEn: 'Defense',
        color: '#6c757d',
        icon: '🛡️',
        description: '提升護甲和生命恢復'
    },
    magic: {
        name: '魔法',
        nameEn: 'Magic',
        color: '#6f42c1',
        icon: '✨',
        description: '提升魔法效果和技能威力'
    }
};

export const ABILITIES = {
    strength_1: {
        id: 'strength_1',
        name: '力量訓練 I',
        school: 'strength',
        cost: 10,
        description: '攻擊力 +15, 生命值 +100',
        effects: {
            attack: 15,
            maxHealth: 100
        }
    },
    strength_2: {
        id: 'strength_2',
        name: '力量訓練 II',
        school: 'strength',
        cost: 20,
        description: '攻擊力 +25, 生命值 +150',
        effects: {
            attack: 25,
            maxHealth: 150
        }
    },
    strength_3: {
        id: 'strength_3',
        name: '暴力打擊',
        school: 'strength',
        cost: 30,
        description: '攻擊力 +35, 暴擊傷害 +0.3',
        effects: {
            attack: 35,
            critDamage: 0.3
        }
    },
    strength_4: {
        id: 'strength_4',
        name: '泰坦之力',
        school: 'strength',
        cost: 40,
        description: '攻擊力 +50, 生命值 +250',
        effects: {
            attack: 50,
            maxHealth: 250
        }
    },
    strength_5: {
        id: 'strength_5',
        name: '力量精通',
        school: 'strength',
        cost: 50,
        description: '攻擊力 +70, 生命值 +300, 暴擊傷害 +0.5',
        effects: {
            attack: 70,
            maxHealth: 300,
            critDamage: 0.5
        }
    },

    agility_1: {
        id: 'agility_1',
        name: '敏捷訓練 I',
        school: 'agility',
        cost: 10,
        description: '攻速 +0.1, 暴擊率 +5%',
        effects: {
            attackSpeed: 0.1,
            critChance: 0.05
        }
    },
    agility_2: {
        id: 'agility_2',
        name: '敏捷訓練 II',
        school: 'agility',
        cost: 20,
        description: '攻速 +0.15, 暴擊率 +8%, 閃避 +3%',
        effects: {
            attackSpeed: 0.15,
            critChance: 0.08,
            evasion: 0.03
        }
    },
    agility_3: {
        id: 'agility_3',
        name: '迅捷身法',
        school: 'agility',
        cost: 30,
        description: '攻速 +0.25, 閃避 +8%',
        effects: {
            attackSpeed: 0.25,
            evasion: 0.08
        }
    },
    agility_4: {
        id: 'agility_4',
        name: '致命精準',
        school: 'agility',
        cost: 40,
        description: '暴擊率 +15%, 暴擊傷害 +0.4',
        effects: {
            critChance: 0.15,
            critDamage: 0.4
        }
    },
    agility_5: {
        id: 'agility_5',
        name: '敏捷精通',
        school: 'agility',
        cost: 50,
        description: '攻速 +0.4, 暴擊率 +20%, 閃避 +12%',
        effects: {
            attackSpeed: 0.4,
            critChance: 0.20,
            evasion: 0.12
        }
    },

    intelligence_1: {
        id: 'intelligence_1',
        name: '智力訓練 I',
        school: 'intelligence',
        cost: 10,
        description: '攻擊力 +20, 魔抗 +5',
        effects: {
            attack: 20,
            magicResist: 5
        }
    },
    intelligence_2: {
        id: 'intelligence_2',
        name: '智力訓練 II',
        school: 'intelligence',
        cost: 20,
        description: '攻擊力 +30, 魔抗 +10',
        effects: {
            attack: 30,
            magicResist: 10
        }
    },
    intelligence_3: {
        id: 'intelligence_3',
        name: '法術強化',
        school: 'intelligence',
        cost: 30,
        description: '攻擊力 +45, 魔抗 +15',
        effects: {
            attack: 45,
            magicResist: 15
        }
    },
    intelligence_4: {
        id: 'intelligence_4',
        name: '奧術掌握',
        school: 'intelligence',
        cost: 40,
        description: '攻擊力 +60, 暴擊率 +10%',
        effects: {
            attack: 60,
            critChance: 0.10
        }
    },
    intelligence_5: {
        id: 'intelligence_5',
        name: '智力精通',
        school: 'intelligence',
        cost: 50,
        description: '攻擊力 +80, 魔抗 +25, 暴擊率 +15%',
        effects: {
            attack: 80,
            magicResist: 25,
            critChance: 0.15
        }
    },

    defense_1: {
        id: 'defense_1',
        name: '防禦訓練 I',
        school: 'defense',
        cost: 10,
        description: '護甲 +8, 生命值 +150',
        effects: {
            armor: 8,
            maxHealth: 150
        }
    },
    defense_2: {
        id: 'defense_2',
        name: '防禦訓練 II',
        school: 'defense',
        cost: 20,
        description: '護甲 +12, 生命值 +200, 魔抗 +5',
        effects: {
            armor: 12,
            maxHealth: 200,
            magicResist: 5
        }
    },
    defense_3: {
        id: 'defense_3',
        name: '鋼鐵之軀',
        school: 'defense',
        cost: 30,
        description: '護甲 +18, 魔抗 +10',
        effects: {
            armor: 18,
            magicResist: 10
        }
    },
    defense_4: {
        id: 'defense_4',
        name: '不朽堡壘',
        school: 'defense',
        cost: 40,
        description: '護甲 +25, 生命值 +350',
        effects: {
            armor: 25,
            maxHealth: 350
        }
    },
    defense_5: {
        id: 'defense_5',
        name: '防禦精通',
        school: 'defense',
        cost: 50,
        description: '護甲 +35, 生命值 +500, 魔抗 +20',
        effects: {
            armor: 35,
            maxHealth: 500,
            magicResist: 20
        }
    },

    magic_1: {
        id: 'magic_1',
        name: '魔法訓練 I',
        school: 'magic',
        cost: 10,
        description: '攻擊力 +18, 攻速 +0.05',
        effects: {
            attack: 18,
            attackSpeed: 0.05
        }
    },
    magic_2: {
        id: 'magic_2',
        name: '魔法訓練 II',
        school: 'magic',
        cost: 20,
        description: '攻擊力 +28, 攻速 +0.1',
        effects: {
            attack: 28,
            attackSpeed: 0.10
        }
    },
    magic_3: {
        id: 'magic_3',
        name: '魔力激發',
        school: 'magic',
        cost: 30,
        description: '攻擊力 +40, 暴擊傷害 +0.3',
        effects: {
            attack: 40,
            critDamage: 0.3
        }
    },
    magic_4: {
        id: 'magic_4',
        name: '魔法精煉',
        school: 'magic',
        cost: 40,
        description: '攻擊力 +55, 攻速 +0.2',
        effects: {
            attack: 55,
            attackSpeed: 0.20
        }
    },
    magic_5: {
        id: 'magic_5',
        name: '魔法精通',
        school: 'magic',
        cost: 50,
        description: '攻擊力 +75, 攻速 +0.3, 暴擊率 +10%',
        effects: {
            attack: 75,
            attackSpeed: 0.30,
            critChance: 0.10
        }
    }
};

export function calculateSchoolBonus(hero) {
    const schools = hero.abilitySchools || {};
    let bonusMultiplier = 1.0;

    for (const [school, count] of Object.entries(schools)) {
        if (count >= 2) bonusMultiplier += 0.1; // 2個技能: +10%
        if (count >= 3) bonusMultiplier += 0.15; // 3個技能: +25%
        if (count >= 4) bonusMultiplier += 0.2; // 4個技能: +45%
        if (count >= 5) bonusMultiplier += 0.35; // 5個技能: +80%
    }

    return bonusMultiplier;
}

export function applyAbilityToHero(hero, abilityId) {
    const ability = ABILITIES[abilityId];
    if (!ability) return;

    hero.abilities.push(ability);

    if (!hero.abilitySchools[ability.school]) {
        hero.abilitySchools[ability.school] = 0;
    }
    hero.abilitySchools[ability.school]++;

    recalculateHeroStats(hero);
}

export function recalculateHeroStats(hero) {
    const baseHero = hero.baseStats || { ...hero.stats };
    
    for (const key in baseHero) {
        hero.stats[key] = baseHero[key];
    }

    for (const ability of hero.abilities) {
        for (const [stat, value] of Object.entries(ability.effects)) {
            if (hero.stats[stat] !== undefined) {
                hero.stats[stat] += value;
            }
        }
    }

    const schoolBonus = calculateSchoolBonus(hero);
    
    if (schoolBonus > 1.0) {
        hero.stats.attack *= schoolBonus;
        hero.stats.maxHealth *= schoolBonus;
        hero.stats.armor *= schoolBonus;
        hero.stats.magicResist *= schoolBonus;
    }

    if (hero.stats.health > hero.stats.maxHealth) {
        hero.stats.health = hero.stats.maxHealth;
    }

    return schoolBonus;
}

export function getAllAbilities() {
    return Object.values(ABILITIES);
}

export function getRandomAbilities(count = 6, excludeIds = []) {
    const allAbilities = getAllAbilities().filter(a => !excludeIds.includes(a.id));
    const shuffled = allAbilities.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}
