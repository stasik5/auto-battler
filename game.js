// ==========================================
// Auto-Battler Game Logic
// ==========================================

// Game State
const gameState = {
    wave: 1,
    gold: 0,
    playerUnits: [],
    enemyUnits: [],
    currentWaveEnemies: [],
    inBattle: false,
    shopOpen: false,
    selectedItem: null,
    battleSpeed: 1000
};

// Item Definitions
const ITEMS = [
    // Attack Items
    { id: 'sharp_sword', name: 'Sharp Sword', icon: '⚔️', cost: 30, type: 'attack', atk: 5 },
    { id: 'flame_blade', name: 'Flame Blade', icon: '🔥', cost: 60, type: 'attack', atk: 10, special: 'atk_per_round', value: 2 },
    
    // Defense Items
    { id: 'iron_shield', name: 'Iron Shield', icon: '🛡️', cost: 25, type: 'defense', def: 5 },
    { id: 'chainmail', name: 'Chainmail', icon: '⚡', cost: 50, type: 'defense', def: 3, hp: 20 },
    
    // Health Items
    { id: 'health_potion', name: 'Health Potion', icon: '❤️', cost: 35, type: 'health', hp: 30 },
    { id: 'crystal_armor', name: 'Crystal Armor', icon: '💎', cost: 65, type: 'health', hp: 50, def: 3 },
    
    // Special Items
    { id: 'lucky_charm', name: 'Lucky Charm', icon: '🌟', cost: 55, type: 'special', special: 'crit_chance', value: 20 },
    { id: 'lightning_strike', name: 'Lightning Strike', icon: '⚡', cost: 45, type: 'special', special: 'first_attack', value: 2 }
];

// Unit Class
class Unit {
    constructor(name, icon, hp, atk, def, isPlayer = false) {
        this.name = name;
        this.icon = icon;
        this.maxHp = hp;
        this.hp = hp;
        this.baseAtk = atk;
        this.atk = atk;
        this.baseDef = def;
        this.def = def;
        this.isPlayer = isPlayer;
        this.item = null;
        this.firstAttack = true;
    }

    // Get effective attack power
    getEffectiveAtk() {
        let effectiveAtk = this.atk;
        
        // Flame Blade: +2 ATK per round
        if (this.item && this.item.special === 'atk_per_round' && gameState.inBattle) {
            // The ATK bonus is applied at the start of each round
            effectiveAtk += this.item.value;
        }
        
        return effectiveAtk;
    }

    // Check if attack is critical
    isCritical() {
        if (this.item && this.item.special === 'crit_chance') {
            return Math.random() * 100 < this.item.value;
        }
        return false;
    }

    // Get damage multiplier
    getDamageMultiplier() {
        let multiplier = 1;
        
        // Lightning Strike: First attack deals 2x damage
        if (this.item && this.item.special === 'first_attack' && this.firstAttack) {
            multiplier = this.item.value;
        }
        
        return multiplier;
    }

    // Attack another unit
    attack(target) {
        let damage = Math.max(1, this.getEffectiveAtk() - target.def);
        
        // Check for critical hit
        const isCrit = this.isCritical();
        if (isCrit) {
            damage *= 2;
        }
        
        // Apply damage multiplier
        damage = Math.floor(damage * this.getDamageMultiplier());
        
        // Mark that first attack is done
        this.firstAttack = false;
        
        // Deal damage
        return target.takeDamage(damage, isCrit);
    }

    // Take damage
    takeDamage(damage, isCritical = false) {
        this.hp = Math.max(0, this.hp - damage);
        return { damage, isCritical };
    }

    // Check if unit is alive
    isAlive() {
        return this.hp > 0;
    }

    // Equip an item
    equipItem(item) {
        this.item = item;
        this.recalculateStats();
    }

    // Recalculate stats based on base stats and item
    recalculateStats() {
        // Reset to base stats
        this.atk = this.baseAtk;
        this.def = this.baseDef;
        this.maxHp = this.hp; // Keep current HP ratio
        
        let hpBonus = 0;
        
        if (this.item) {
            if (this.item.atk) this.atk += this.item.atk;
            if (this.item.def) this.def += this.item.def;
            if (this.item.hp) hpBonus += this.item.hp;
        }
        
        // Apply HP bonus (increase max HP and current HP)
        if (hpBonus > 0) {
            const hpRatio = this.hp / this.maxHp;
            this.maxHp += hpBonus;
            this.hp = Math.floor(this.maxHp * hpRatio);
        }
    }

    // Get HP percentage for health bar
    getHpPercentage() {
        return (this.hp / this.maxHp) * 100;
    }

    // Clone unit (for preview)
    clone() {
        const clone = new Unit(this.name, this.icon, this.maxHp, this.atk, this.def, this.isPlayer);
        if (this.item) {
            clone.equipItem({...this.item});
        }
        return clone;
    }
}

// Initialize player units
function initPlayerUnits() {
    gameState.playerUnits = [
        new Unit('Hero', '🦸', 100, 15, 5, true),
        new Unit('Warrior', '⚔️', 150, 10, 10, true),
        new Unit('Mage', '🧙', 80, 25, 2, true)
    ];
}

// Generate enemies for current wave
function generateEnemies() {
    const wave = gameState.wave;
    const enemies = [];
    
    // Base stats increase with wave
    const baseHp = 60 + (wave - 1) * 20;
    const baseAtk = 8 + (wave - 1) * 4;
    const baseDef = 3 + (wave - 1) * 2;
    
    // Number of enemies
    const numEnemies = Math.min(2 + Math.floor(wave / 2), 4);
    
    // Enemy types
    const enemyTypes = [
        { name: 'Goblin', icon: '👺', hpMult: 0.8, atkMult: 1.0, defMult: 0.8 },
        { name: 'Orc', icon: '👹', hpMult: 1.5, atkMult: 0.9, defMult: 1.2 },
        { name: 'Skeleton', icon: '💀', hpMult: 0.7, atkMult: 1.2, defMult: 0.5 },
        { name: 'Dragon', icon: '🐉', hpMult: 2.0, atkMult: 1.5, defMult: 1.5 }
    ];
    
    for (let i = 0; i < numEnemies; i++) {
        const type = enemyTypes[Math.min(wave - 1, enemyTypes.length - 1)];
        enemies.push(new Unit(
            type.name,
            type.icon,
            Math.floor(baseHp * type.hpMult),
            Math.floor(baseAtk * type.atkMult),
            Math.floor(baseDef * type.defMult),
            false
        ));
    }
    
    return enemies;
}

// ==========================================
// DOM Elements
// ==========================================

const elements = {
    waveNumber: document.getElementById('waveNumber'),
    goldCount: document.getElementById('goldCount'),
    playerTeam: document.getElementById('playerTeam'),
    enemyTeam: document.getElementById('enemyTeam'),
    startArea: document.getElementById('startArea'),
    battleArea: document.getElementById('battleArea'),
    battleField: document.getElementById('battleField'),
    combatLog: document.getElementById('combatLog'),
    startBattleBtn: document.getElementById('startBattleBtn'),
    skipBtn: document.getElementById('skipBtn'),
    shopSection: document.getElementById('shopSection'),
    shopItems: document.getElementById('shopItems'),
    nextBattleBtn: document.getElementById('nextBattleBtn'),
    resultScreen: document.getElementById('resultScreen'),
    resultTitle: document.getElementById('resultTitle'),
    resultMessage: document.getElementById('resultMessage'),
    retryBtn: document.getElementById('retryBtn'),
    continueBtn: document.getElementById('continueBtn'),
    enemyPreview: document.getElementById('enemyPreview'),
    itemModal: document.getElementById('itemModal'),
    modalUnits: document.getElementById('modalUnits'),
    cancelItemBtn: document.getElementById('cancelItemBtn')
};

// ==========================================
// UI Rendering
// ==========================================

function updateUI() {
    elements.waveNumber.textContent = gameState.wave;
    elements.goldCount.textContent = gameState.gold;
    
    renderPlayerTeam();
    renderEnemyTeam();
    renderEnemyPreview();
}

function renderPlayerTeam() {
    elements.playerTeam.innerHTML = '';
    
    gameState.playerUnits.forEach((unit, index) => {
        const unitEl = createUnitElement(unit, index);
        elements.playerTeam.appendChild(unitEl);
    });
}

function renderEnemyTeam() {
    elements.enemyTeam.innerHTML = '';
    
    gameState.enemyUnits.forEach((unit, index) => {
        const unitEl = createUnitElement(unit, index);
        elements.enemyTeam.appendChild(unitEl);
    });
}

function createUnitElement(unit, index) {
    const card = document.createElement('div');
    card.className = `unit-card ${unit.isPlayer ? 'player' : 'enemy'}`;
    card.dataset.index = index;
    
    const hpPercent = unit.getHpPercentage();
    let hpClass = '';
    if (hpPercent < 30) hpClass = 'low';
    else if (hpPercent < 60) hpClass = 'medium';
    
    card.innerHTML = `
        <div class="unit-header">
            <span class="unit-icon">${unit.icon}</span>
            <span class="unit-name">${unit.name}</span>
            ${unit.item ? `<span class="unit-item" title="${unit.item.name}">${unit.item.icon}</span>` : ''}
        </div>
        <div class="unit-stats">
            <div class="unit-stat unit-stat-hp">
                <div class="unit-stat-label">HP</div>
                <div class="unit-stat-value">${unit.hp}/${unit.maxHp}</div>
            </div>
            <div class="unit-stat unit-stat-atk">
                <div class="unit-stat-label">ATK</div>
                <div class="unit-stat-value">${unit.getEffectiveAtk()}</div>
            </div>
            <div class="unit-stat unit-stat-def">
                <div class="unit-stat-label">DEF</div>
                <div class="unit-stat-value">${unit.def}</div>
            </div>
        </div>
        <div class="health-bar-container">
            <div class="health-bar ${hpClass}" style="width: ${hpPercent}%"></div>
            <span class="health-text">${unit.hp}/${unit.maxHp}</span>
        </div>
    `;
    
    return card;
}

function renderEnemyPreview() {
    const enemies = generateEnemies();
    elements.enemyPreview.innerHTML = enemies.map(e => 
        `<span class="preview-unit" title="${e.name}">${e.icon}</span>`
    ).join('');
}

// ==========================================
// Shop System
// ==========================================

function generateShopItems() {
    // Shuffle items and pick 4
    const shuffled = [...ITEMS].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 4);
}

function openShop() {
    gameState.shopOpen = true;
    const items = generateShopItems();
    
    elements.shopItems.innerHTML = '';
    items.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'shop-item';
        itemEl.dataset.itemId = item.id;
        
        // Create effects text
        let effects = [];
        if (item.atk) effects.push(`+${item.atk} ATK`);
        if (item.def) effects.push(`+${item.def} DEF`);
        if (item.hp) effects.push(`+${item.hp} HP`);
        if (item.special === 'crit_chance') effects.push(`${item.value}% crit`);
        if (item.special === 'first_attack') effects.push(`First attack 2x dmg`);
        if (item.special === 'atk_per_round') effects.push(`+${item.value} ATK/round`);
        
        itemEl.innerHTML = `
            <div class="item-header">
                <span class="item-icon">${item.icon}</span>
                <span class="item-name">${item.name}</span>
                <span class="item-cost">${item.cost} 💰</span>
            </div>
            <p class="item-description">${getEffectDescription(item)}</p>
            <div class="item-effects">
                ${effects.join(' • ')}
            </div>
        `;
        
        // Check if player can afford
        if (gameState.gold < item.cost) {
            itemEl.classList.add('sold-out');
        }
        
        itemEl.addEventListener('click', () => selectShopItem(item));
        elements.shopItems.appendChild(itemEl);
    });
    
    elements.shopSection.classList.remove('hidden');
    elements.nextBattleBtn.textContent = `Next Battle (Wave ${gameState.wave + 1}) ➡️`;
}

function closeShop() {
    gameState.shopOpen = false;
    elements.shopSection.classList.add('hidden');
    gameState.wave++;
    updateUI();
    elements.startArea.classList.remove('hidden');
}

function getEffectDescription(item) {
    if (item.atk) return 'Boosts attack power';
    if (item.def) return 'Increases defense';
    if (item.hp) return 'Increases health';
    if (item.special === 'crit_chance') return 'Chance for double damage';
    if (item.special === 'first_attack') return 'First attack deals extra damage';
    if (item.special === 'atk_per_round') return 'Attack grows each round';
    return 'Grants a special ability';
}

function selectShopItem(item) {
    if (gameState.gold < item.cost) return;
    
    gameState.selectedItem = item;
    
    // Show unit selection modal
    elements.modalUnits.innerHTML = '';
    
    gameState.playerUnits.forEach((unit, index) => {
        const unitEl = document.createElement('div');
        unitEl.className = `modal-unit-option ${unit.item ? 'has-item' : ''}`;
        
        unitEl.innerHTML = `
            <div class="modal-unit-info">
                <span class="modal-unit-icon">${unit.icon}</span>
                <span class="modal-unit-name">${unit.name}</span>
            </div>
            ${unit.item ? `<span class="modal-unit-item" title="${unit.item.name}">${unit.item.icon}</span>` : '<span>Empty</span>'}
        `;
        
        if (!unit.item) {
            unitEl.addEventListener('click', () => equipItemToUnit(unit, item));
        }
        
        elements.modalUnits.appendChild(unitEl);
    });
    
    elements.itemModal.classList.remove('hidden');
}

function equipItemToUnit(unit, item) {
    if (gameState.gold < item.cost) return;
    
    gameState.gold -= item.cost;
    unit.equipItem(item);
    
    elements.itemModal.classList.add('hidden');
    updateUI();
    
    // Refresh shop items
    const items = generateShopItems();
    elements.shopItems.innerHTML = '';
    items.forEach(shopItem => {
        const itemEl = document.createElement('div');
        itemEl.className = 'shop-item';
        itemEl.dataset.itemId = shopItem.id;
        
        let effects = [];
        if (shopItem.atk) effects.push(`+${shopItem.atk} ATK`);
        if (shopItem.def) effects.push(`+${shopItem.def} DEF`);
        if (shopItem.hp) effects.push(`+${shopItem.hp} HP`);
        if (shopItem.special === 'crit_chance') effects.push(`${shopItem.value}% crit`);
        if (shopItem.special === 'first_attack') effects.push(`First attack 2x dmg`);
        if (shopItem.special === 'atk_per_round') effects.push(`+${shopItem.value} ATK/round`);
        
        itemEl.innerHTML = `
            <div class="item-header">
                <span class="item-icon">${shopItem.icon}</span>
                <span class="item-name">${shopItem.name}</span>
                <span class="item-cost">${shopItem.cost} 💰</span>
            </div>
            <p class="item-description">${getEffectDescription(shopItem)}</p>
            <div class="item-effects">
                ${effects.join(' • ')}
            </div>
        `;
        
        if (gameState.gold < shopItem.cost) {
            itemEl.classList.add('sold-out');
        }
        
        itemEl.addEventListener('click', () => selectShopItem(shopItem));
        elements.shopItems.appendChild(itemEl);
    });
}

// ==========================================
// Battle System
// ==========================================

function startBattle() {
    gameState.inBattle = true;
    gameState.enemyUnits = generateEnemies();
    
    // Reset first attack flags
    gameState.playerUnits.forEach(u => u.firstAttack = true);
    gameState.enemyUnits.forEach(u => u.firstAttack = true);
    
    updateUI();
    
    elements.startArea.classList.add('hidden');
    elements.battleArea.classList.remove('hidden');
    elements.combatLog.innerHTML = '';
    
    addCombatLog(`Wave ${gameState.wave} begins!`, 'victory');
    
    // Start battle loop
    battleLoop();
}

function battleLoop() {
    if (!gameState.inBattle) return;
    
    // Check battle end
    const playersAlive = gameState.playerUnits.filter(u => u.isAlive());
    const enemiesAlive = gameState.enemyUnits.filter(u => u.isAlive());
    
    if (playersAlive.length === 0) {
        endBattle(false);
        return;
    }
    
    if (enemiesAlive.length === 0) {
        endBattle(true);
        return;
    }
    
    // Get next attacker
    const attacker = getNextAttacker();
    if (!attacker) {
        // All units have acted, reset action flag
        gameState.playerUnits.forEach(u => u.hasActed = false);
        gameState.enemyUnits.forEach(u => u.hasActed = false);
        
        // Start next round
        setTimeout(() => battleLoop(), gameState.battleSpeed);
        return;
    }
    
    // Get target
    const target = getTarget(attacker);
    if (!target) {
        setTimeout(() => battleLoop(), gameState.battleSpeed);
        return;
    }
    
    // Perform attack
    performAttack(attacker, target);
    
    // Continue battle
    setTimeout(() => battleLoop(), gameState.battleSpeed);
}

function getNextAttacker() {
    // Simple turn order: random alive unit
    const allUnits = [...gameState.playerUnits, ...gameState.enemyUnits].filter(u => u.isAlive());
    return allUnits[Math.floor(Math.random() * allUnits.length)];
}

function getTarget(attacker) {
    // Find target from opposing team
    const targets = attacker.isPlayer 
        ? gameState.enemyUnits.filter(u => u.isAlive())
        : gameState.playerUnits.filter(u => u.isAlive());
    
    if (targets.length === 0) return null;
    
    // Target lowest HP unit
    return targets.reduce((lowest, current) => 
        current.hp < lowest.hp ? current : lowest
    );
}

function performAttack(attacker, target) {
    const result = attacker.attack(target);
    const isCrit = result.isCritical;
    const damage = result.damage;
    
    // Show attack animation
    showAttackAnimation(attacker, target);
    
    // Show damage number
    showDamageNumber(target, damage, isCrit);
    
    // Add to combat log
    const logClass = attacker.isPlayer ? 'player-attack' : 'enemy-attack';
    let logMessage = `${attacker.icon} ${attacker.name} attacks ${target.icon} ${target.name} for ${damage} damage!`;
    if (isCrit) {
        logMessage = `CRITICAL! ${attacker.icon} ${attacker.name} attacks ${target.icon} ${target.name} for ${damage} damage!`;
        logClass = 'critical';
    }
    addCombatLog(logMessage, logClass);
    
    // Check if target died
    if (!target.isAlive()) {
        addCombatLog(`${target.icon} ${target.name} has been defeated!`, 'defeat');
    }
    
    // Update UI
    updateUI();
}

function showAttackAnimation(attacker, target) {
    const attackEl = document.createElement('div');
    attackEl.className = 'attack-animation';
    attackEl.textContent = '⚔️';
    elements.battleField.appendChild(attackEl);
    
    setTimeout(() => {
        attackEl.remove();
    }, 500);
}

function showDamageNumber(unit, damage, isCrit) {
    const damageEl = document.createElement('div');
    damageEl.className = `damage-number ${unit.isPlayer ? 'enemy' : 'player'}${isCrit ? ' critical' : ''}`;
    damageEl.textContent = isCrit ? `💥${damage}` : damage;
    
    // Position relative to battle field
    damageEl.style.left = '50%';
    damageEl.style.top = '50%';
    damageEl.style.transform = 'translate(-50%, -50%)';
    
    elements.battleField.appendChild(damageEl);
    
    setTimeout(() => {
        damageEl.remove();
    }, 1000);
}

function addCombatLog(message, type = 'normal') {
    const logEl = document.createElement('div');
    logEl.className = `combat-log-entry ${type}`;
    logEl.textContent = message;
    elements.combatLog.appendChild(logEl);
    elements.combatLog.scrollTop = elements.combatLog.scrollHeight;
}

function endBattle(playerWon) {
    gameState.inBattle = false;
    
    if (playerWon) {
        const goldEarned = 50 * gameState.wave;
        gameState.gold += goldEarned;
        
        addCombatLog(`VICTORY! You earned ${goldEarned} gold!`, 'victory');
        showResult(true, goldEarned);
    } else {
        addCombatLog('DEFEAT! Your team was defeated!', 'defeat');
        showResult(false, 0);
    }
}

function showResult(victory, goldEarned) {
    elements.resultTitle.textContent = victory ? '🏆 VICTORY! 🏆' : '💀 DEFEAT! 💀';
    elements.resultTitle.className = `result-title ${victory ? 'victory' : 'defeat'}`;
    elements.resultMessage.textContent = victory 
        ? `You defeated wave ${gameState.wave}! Earned ${goldEarned} gold.`
        : `Your team was defeated on wave ${gameState.wave}.`;
    
    if (victory) {
        elements.retryBtn.classList.add('hidden');
    } else {
        elements.retryBtn.classList.remove('hidden');
    }
    
    setTimeout(() => {
        elements.resultScreen.classList.remove('hidden');
    }, 1000);
}

function closeResult() {
    elements.resultScreen.classList.add('hidden');
    
    // Check if player won or lost
    const playersAlive = gameState.playerUnits.filter(u => u.isAlive());
    
    if (playersAlive.length > 0) {
        // Open shop after victory
        openShop();
    } else {
        // Game over - reset
        resetGame();
    }
}

function resetGame() {
    gameState.wave = 1;
    gameState.gold = 0;
    gameState.inBattle = false;
    
    // Reset player units
    initPlayerUnits();
    
    elements.battleArea.classList.add('hidden');
    elements.startArea.classList.remove('hidden');
    
    updateUI();
}

// ==========================================
// Event Listeners
// ==========================================

elements.startBattleBtn.addEventListener('click', startBattle);

elements.skipBtn.addEventListener('click', () => {
    // Speed up battle
    gameState.battleSpeed = 100;
    elements.skipBtn.textContent = 'Battle Speed: FAST';
});

elements.nextBattleBtn.addEventListener('click', closeShop);

elements.continueBtn.addEventListener('click', closeResult);

elements.retryBtn.addEventListener('click', () => {
    resetGame();
    elements.resultScreen.classList.add('hidden');
});

elements.cancelItemBtn.addEventListener('click', () => {
    elements.itemModal.classList.add('hidden');
    gameState.selectedItem = null;
});

// ==========================================
// Initialize Game
// ==========================================

function initGame() {
    initPlayerUnits();
    updateUI();
}

// Start the game
initGame();
