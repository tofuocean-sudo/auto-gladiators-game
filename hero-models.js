export function createHeroModel(heroType, position) {
    const models = {
        warrior: createWarriorModel(position),
        mage: createMageModel(position),
        assassin: createAssassinModel(position),
        tank: createTankModel(position),
        archer: createArcherModel(position)
    };
    
    return models[heroType] || models.warrior;
}

function createWarriorModel(position) {
    const flip = position === 'right' ? 'scale(-1, 1)' : '';
    return `
        <svg width="120" height="160" viewBox="0 0 120 160" xmlns="http://www.w3.org/2000/svg" style="transform: ${flip}">
            <!-- Body -->
            <ellipse cx="60" cy="100" rx="20" ry="30" fill="#8B4513" stroke="#654321" stroke-width="2"/>
            
            <!-- Head -->
            <circle cx="60" cy="40" r="20" fill="#FFD4A3" stroke="#CD853F" stroke-width="2"/>
            
            <!-- Eyes -->
            <circle cx="55" cy="35" r="3" fill="#000"/>
            <circle cx="65" cy="35" r="3" fill="#000"/>
            
            <!-- Helmet -->
            <path d="M 40 35 Q 60 15 80 35" fill="#C0C0C0" stroke="#808080" stroke-width="2"/>
            
            <!-- Arms -->
            <line x1="40" y1="85" x2="20" y2="110" stroke="#FFD4A3" stroke-width="8" stroke-linecap="round"/>
            <line x1="80" y1="85" x2="100" y2="110" stroke="#FFD4A3" stroke-width="8" stroke-linecap="round"/>
            
            <!-- Legs -->
            <line x1="50" y1="125" x2="45" y2="155" stroke="#8B4513" stroke-width="10" stroke-linecap="round"/>
            <line x1="70" y1="125" x2="75" y2="155" stroke="#8B4513" stroke-width="10" stroke-linecap="round"/>
            
            <!-- Sword (weapon) -->
            <line x1="100" y1="110" x2="115" y2="145" stroke="#C0C0C0" stroke-width="4"/>
            <rect x="113" y="145" width="4" height="8" fill="#8B4513"/>
            
            <!-- Shield -->
            <rect x="15" y="95" width="15" height="25" rx="3" fill="#4169E1" stroke="#000080" stroke-width="2"/>
        </svg>
    `;
}

function createMageModel(position) {
    const flip = position === 'right' ? 'scale(-1, 1)' : '';
    return `
        <svg width="120" height="160" viewBox="0 0 120 160" xmlns="http://www.w3.org/2000/svg" style="transform: ${flip}">
            <!-- Robe -->
            <path d="M 60 70 L 40 130 L 40 155 L 50 155 L 50 130 L 60 95 L 70 130 L 70 155 L 80 155 L 80 130 Z" 
                  fill="#4B0082" stroke="#2E0854" stroke-width="2"/>
            
            <!-- Body -->
            <ellipse cx="60" cy="90" rx="18" ry="25" fill="#4B0082" stroke="#2E0854" stroke-width="2"/>
            
            <!-- Head -->
            <circle cx="60" cy="40" r="18" fill="#FFD4A3" stroke="#CD853F" stroke-width="2"/>
            
            <!-- Eyes -->
            <circle cx="55" cy="37" r="2" fill="#00F"/>
            <circle cx="65" cy="37" r="2" fill="#00F"/>
            
            <!-- Wizard Hat -->
            <path d="M 45 30 L 60 5 L 75 30 Z" fill="#4B0082" stroke="#2E0854" stroke-width="2"/>
            <ellipse cx="60" cy="30" rx="20" ry="5" fill="#4B0082" stroke="#2E0854" stroke-width="2"/>
            
            <!-- Arms -->
            <line x1="42" y1="85" x2="25" y2="105" stroke="#FFD4A3" stroke-width="6" stroke-linecap="round"/>
            <line x1="78" y1="85" x2="95" y2="105" stroke="#FFD4A3" stroke-width="6" stroke-linecap="round"/>
            
            <!-- Staff (weapon) -->
            <line x1="25" y1="105" x2="20" y2="150" stroke="#8B4513" stroke-width="4"/>
            <circle cx="20" cy="100" r="8" fill="#9370DB" stroke="#4B0082" stroke-width="2"/>
            
            <!-- Magic orb in other hand -->
            <circle cx="95" cy="105" r="6" fill="#00FFFF" opacity="0.7"/>
        </svg>
    `;
}

function createAssassinModel(position) {
    const flip = position === 'right' ? 'scale(-1, 1)' : '';
    return `
        <svg width="120" height="160" viewBox="0 0 120 160" xmlns="http://www.w3.org/2000/svg" style="transform: ${flip}">
            <!-- Body (slim) -->
            <ellipse cx="60" cy="95" rx="16" ry="28" fill="#1C1C1C" stroke="#000" stroke-width="2"/>
            
            <!-- Head -->
            <circle cx="60" cy="38" r="17" fill="#FFD4A3" stroke="#CD853F" stroke-width="2"/>
            
            <!-- Hood/Mask -->
            <path d="M 45 35 Q 60 20 75 35 L 75 45 L 45 45 Z" fill="#1C1C1C" stroke="#000" stroke-width="2"/>
            
            <!-- Eyes (glowing) -->
            <circle cx="53" cy="36" r="3" fill="#FF0000" opacity="0.8"/>
            <circle cx="67" cy="36" r="3" fill="#FF0000" opacity="0.8"/>
            
            <!-- Arms (bent, ready to strike) -->
            <line x1="44" y1="85" x2="30" y2="95" stroke="#FFD4A3" stroke-width="6" stroke-linecap="round"/>
            <line x1="30" y1="95" x2="25" y2="110" stroke="#FFD4A3" stroke-width="6" stroke-linecap="round"/>
            
            <line x1="76" y1="85" x2="90" y2="95" stroke="#FFD4A3" stroke-width="6" stroke-linecap="round"/>
            <line x1="90" y1="95" x2="95" y2="110" stroke="#FFD4A3" stroke-width="6" stroke-linecap="round"/>
            
            <!-- Legs (crouched) -->
            <line x1="52" y1="120" x2="48" y2="155" stroke="#1C1C1C" stroke-width="9" stroke-linecap="round"/>
            <line x1="68" y1="120" x2="72" y2="155" stroke="#1C1C1C" stroke-width="9" stroke-linecap="round"/>
            
            <!-- Daggers (dual weapons) -->
            <line x1="25" y1="110" x2="20" y2="125" stroke="#C0C0C0" stroke-width="3"/>
            <line x1="95" y1="110" x2="100" y2="125" stroke="#C0C0C0" stroke-width="3"/>
            
            <!-- Belt with tools -->
            <rect x="50" y="108" width="20" height="4" fill="#8B4513"/>
        </svg>
    `;
}

function createTankModel(position) {
    const flip = position === 'right' ? 'scale(-1, 1)' : '';
    return `
        <svg width="120" height="160" viewBox="0 0 120 160" xmlns="http://www.w3.org/2000/svg" style="transform: ${flip}">
            <!-- Body (large) -->
            <ellipse cx="60" cy="100" rx="28" ry="35" fill="#4169E1" stroke="#000080" stroke-width="2"/>
            
            <!-- Armor plates -->
            <rect x="40" y="80" width="40" height="8" rx="2" fill="#C0C0C0" stroke="#808080" stroke-width="1"/>
            <rect x="40" y="95" width="40" height="8" rx="2" fill="#C0C0C0" stroke="#808080" stroke-width="1"/>
            <rect x="40" y="110" width="40" height="8" rx="2" fill="#C0C0C0" stroke="#808080" stroke-width="1"/>
            
            <!-- Head -->
            <circle cx="60" cy="42" r="22" fill="#FFD4A3" stroke="#CD853F" stroke-width="2"/>
            
            <!-- Eyes -->
            <circle cx="54" cy="38" r="3" fill="#000"/>
            <circle cx="66" cy="38" r="3" fill="#000"/>
            
            <!-- Full Helmet -->
            <path d="M 38 40 Q 60 18 82 40 L 82 50 L 38 50 Z" fill="#C0C0C0" stroke="#808080" stroke-width="2"/>
            <rect x="48" y="42" width="24" height="6" fill="#333"/>
            
            <!-- Arms (thick) -->
            <line x1="32" y1="90" x2="12" y2="105" stroke="#FFD4A3" stroke-width="12" stroke-linecap="round"/>
            <line x1="88" y1="90" x2="108" y2="105" stroke="#FFD4A3" stroke-width="12" stroke-linecap="round"/>
            
            <!-- Legs (thick) -->
            <line x1="48" y1="130" x2="43" y2="157" stroke="#4169E1" stroke-width="14" stroke-linecap="round"/>
            <line x1="72" y1="130" x2="77" y2="157" stroke="#4169E1" stroke-width="14" stroke-linecap="round"/>
            
            <!-- Large Mace (weapon) -->
            <line x1="108" y1="105" x2="115" y2="140" stroke="#8B4513" stroke-width="4"/>
            <circle cx="115" cy="135" r="10" fill="#808080" stroke="#333" stroke-width="2"/>
            
            <!-- Tower Shield -->
            <rect x="5" y="85" width="18" height="40" rx="4" fill="#4169E1" stroke="#000080" stroke-width="2"/>
            <path d="M 14 95 L 14 120" stroke="#FFD700" stroke-width="2"/>
        </svg>
    `;
}

function createArcherModel(position) {
    const flip = position === 'right' ? 'scale(-1, 1)' : '';
    return `
        <svg width="120" height="160" viewBox="0 0 120 160" xmlns="http://www.w3.org/2000/svg" style="transform: ${flip}">
            <!-- Body -->
            <ellipse cx="60" cy="95" rx="17" ry="27" fill="#228B22" stroke="#006400" stroke-width="2"/>
            
            <!-- Head -->
            <circle cx="60" cy="40" r="18" fill="#FFD4A3" stroke="#CD853F" stroke-width="2"/>
            
            <!-- Eyes -->
            <circle cx="55" cy="37" r="3" fill="#000"/>
            <circle cx="65" cy="37" r="3" fill="#000"/>
            
            <!-- Hood -->
            <path d="M 43 35 Q 60 22 77 35 L 70 42 L 50 42 Z" fill="#228B22" stroke="#006400" stroke-width="2"/>
            
            <!-- Arms (one drawing bow) -->
            <line x1="43" y1="85" x2="25" y2="90" stroke="#FFD4A3" stroke-width="7" stroke-linecap="round"/>
            <line x1="77" y1="85" x2="95" y2="75" stroke="#FFD4A3" stroke-width="7" stroke-linecap="round"/>
            
            <!-- Legs -->
            <line x1="52" y1="120" x2="48" y2="155" stroke="#228B22" stroke-width="10" stroke-linecap="round"/>
            <line x1="68" y1="120" x2="72" y2="155" stroke="#228B22" stroke-width="10" stroke-linecap="round"/>
            
            <!-- Bow (weapon) -->
            <path d="M 22 75 Q 15 90 22 105" stroke="#8B4513" stroke-width="3" fill="none"/>
            <line x1="22" y1="75" x2="22" y2="105" stroke="#DEB887" stroke-width="1"/>
            
            <!-- Arrow -->
            <line x1="25" y1="90" x2="50" y2="87" stroke="#8B4513" stroke-width="2"/>
            <path d="M 50 87 L 48 85 L 48 89 Z" fill="#C0C0C0"/>
            
            <!-- Quiver on back -->
            <rect x="68" y="75" width="8" height="25" rx="2" fill="#8B4513" stroke="#654321" stroke-width="1"/>
        </svg>
    `;
}
