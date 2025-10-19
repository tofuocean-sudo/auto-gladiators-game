export const HEROES = {
    warrior: {
        id: 'warrior',
        name: '戰士',
        nameEn: 'Warrior',
        icon: '⚔️',
        description: '近戰坦克，高生命值和護甲',
        baseStats: {
            maxHealth: 1200,
            health: 1200,
            attack: 80,
            armor: 25,
            magicResist: 15,
            attackSpeed: 1.2, // 每秒攻擊次數
            critChance: 0.1,
            critDamage: 1.5,
            evasion: 0.05
        }
    },
    mage: {
        id: 'mage',
        name: '法師',
        nameEn: 'Mage',
        icon: '🔮',
        description: '遠程法術輸出，高魔法傷害',
        baseStats: {
            maxHealth: 800,
            health: 800,
            attack: 120,
            armor: 10,
            magicResist: 30,
            attackSpeed: 0.9,
            critChance: 0.15,
            critDamage: 2.0,
            evasion: 0.08
        }
    },
    assassin: {
        id: 'assassin',
        name: '刺客',
        nameEn: 'Assassin',
        icon: '🗡️',
        description: '高爆發輸出，極高暴擊率',
        baseStats: {
            maxHealth: 900,
            health: 900,
            attack: 100,
            armor: 15,
            magicResist: 15,
            attackSpeed: 1.5,
            critChance: 0.30,
            critDamage: 2.5,
            evasion: 0.15
        }
    },
    tank: {
        id: 'tank',
        name: '守護者',
        nameEn: 'Guardian',
        icon: '🛡️',
        description: '終極坦克，超高防禦力',
        baseStats: {
            maxHealth: 1500,
            health: 1500,
            attack: 60,
            armor: 40,
            magicResist: 25,
            attackSpeed: 0.8,
            critChance: 0.05,
            critDamage: 1.3,
            evasion: 0.03
        }
    },
    ranger: {
        id: 'ranger',
        name: '遊俠',
        nameEn: 'Ranger',
        icon: '🏹',
        description: '敏捷射手，高攻速和閃避',
        baseStats: {
            maxHealth: 1000,
            health: 1000,
            attack: 90,
            armor: 18,
            magicResist: 20,
            attackSpeed: 1.8,
            critChance: 0.20,
            critDamage: 1.8,
            evasion: 0.20
        }
    }
};

export function getRandomHero() {
    const heroKeys = Object.keys(HEROES);
    const randomKey = heroKeys[Math.floor(Math.random() * heroKeys.length)];
    return createHeroInstance(randomKey);
}

export function createHeroInstance(heroId, playerName = null) {
    const heroData = HEROES[heroId];
    return {
        id: heroId,
        name: playerName || heroData.name,
        displayName: heroData.name,
        icon: heroData.icon,
        description: heroData.description,
        stats: { ...heroData.baseStats },
        abilities: [],
        abilitySchools: {}, // 追蹤每個流派的技能數量
        mana: 0,
        maxMana: 100,
        isPlayer: playerName !== null
    };
}
