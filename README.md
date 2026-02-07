# ⚔️ Auto-Battler Game

A turn-based auto-battler where you manage a team of units, fight against enemy waves, and purchase items from a shop to upgrade your team.

![Game Version](https://img.shields.io/badge/version-1.0-blue)
![Status](https://img.shields.io/badge/status-complete-green)

## 🎮 How to Play

### Getting Started

1. Open `index.html` in a modern web browser (Chrome, Firefox, Safari, or Edge)
2. You start with Wave 1 and 0 gold
3. Your team consists of 3 units: Hero, Warrior, and Mage
4. Click **"Start Battle"** to begin fighting

### Gameplay Loop

1. **Start Battle**: Click the button to begin automatic combat
2. **Watch Combat**: Your units fight enemy units automatically
3. **Earn Gold**: Win battles to earn gold (50 × wave number)
4. **Visit Shop**: After victory, shop opens with 4 random items
5. **Buy Items**: Purchase items and equip them to your units
6. **Next Wave**: Click "Next Battle" to continue to the next wave
7. **Repeat**: Progress through increasingly difficult waves until game over

### Controls

- **Start Battle**: Begin automatic combat
- **Skip Animation**: Speed up battles (click during battle)
- **Shop Items**: Click item to purchase, then click unit to equip
- **Next Battle**: Close shop and proceed to next wave
- **Retry**: Start over from Wave 1 (after defeat)

## 📊 Game Mechanics

### Your Team

| Unit | Icon | HP | ATK | DEF | Role |
|------|------|-----|-----|-----|------|
| Hero | 🦸 | 100 | 15 | 5 | Balanced |
| Warrior | ⚔️ | 150 | 10 | 10 | Tank |
| Mage | 🧙 | 80 | 25 | 2 | Damage Dealer |

### Combat System

- **Turn Order**: Random unit selection each turn
- **Damage Formula**: `damage = max(1, attacker.ATK - defender.DEF)`
- **Critical Hits**: 20% chance for 2× damage (with Lucky Charm)
- **Battle Ends**: When one team is eliminated

### Shop & Items

#### Attack Items
- **⚔️ Sharp Sword** (30 gold): +5 ATK
- **🔥 Flame Blade** (60 gold): +10 ATK, +2 ATK per round

#### Defense Items
- **🛡️ Iron Shield** (25 gold): +5 DEF
- **⚡ Chainmail** (50 gold): +3 DEF, +20 HP

#### Health Items
- **❤️ Health Potion** (35 gold): +30 HP
- **💎 Crystal Armor** (65 gold): +50 HP, +3 DEF

#### Special Items
- **🌟 Lucky Charm** (55 gold): 20% chance for critical hit (2× damage)
- **⚡ Lightning Strike** (45 gold): First attack deals 2× damage

**Note**: Each unit can only hold 1 item. Equip strategically!

### Enemy Types

| Enemy | Icon | Wave | HP | ATK | DEF |
|-------|------|------|-----|-----|-----|
| Goblin | 👺 | 1+ | Low | Medium | Low |
| Orc | 👹 | 2+ | High | Medium | High |
| Skeleton | 💀 | 3+ | Very Low | High | Very Low |
| Dragon | 🐉 | 4+ | Very High | Very High | Very High |

### Wave Progression

- **Wave 1**: 2 Goblins (easy)
- **Wave 2**: 3 enemies (Goblins + Orcs)
- **Wave 3+**: 3-4 enemies with increasing stats
- **Wave 4+**: Dragons may appear (boss-level)

**Gold Earned**: 50 × wave number

## 🎯 Strategy Tips

### Early Game (Waves 1-3)
- Purchase **Iron Shield** or **Health Potion** for survivability
- Equip items to units that need them most
- Focus on keeping all units alive

### Mid Game (Waves 4-7)
- Buy **Lucky Charm** or **Lightning Strike** for damage
- **Flame Blade** becomes valuable in longer battles
- Balance offense and defense

### Late Game (Waves 8+)
- **Crystal Armor** provides best defensive boost
- Maximize critical hit chance with Lucky Charm
- Consider restarting if your build isn't working

### Unit Builds

**Tank Build (Warrior)**:
- Chainmail or Crystal Armor
- Iron Shield
- Goal: Absorb damage

**Damage Build (Mage)**:
- Sharp Sword or Flame Blade
- Lucky Charm
- Goal: Maximize damage output

**Balanced Build (Hero)**:
- Lightning Strike
- Any defensive item
- Goal: Versatile fighter

## 🏗️ Technical Details

### File Structure

```
auto-battler/
├── index.html      # Game structure and UI
├── styles.css      # Styling and animations
├── game.js         # Game logic and state management
├── build_log.txt   # Build documentation
└── README.md       # This file
```

### Technologies Used

- **HTML5**: Semantic structure
- **CSS3**: Styling, animations, grid layout
- **JavaScript (ES6+)**: Game logic, state management
- **Google Fonts**: Press Start 2P, Roboto

### Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Features Implemented

✅ Auto-combat system with turn-based attacks
✅ Shop system with 8 unique items
✅ Item equipping to units
✅ Stat boosts and special abilities
✅ Gold economy
✅ Progressive wave difficulty
✅ Combat log with detailed information
✅ Battle animations and damage numbers
✅ Responsive design (mobile-friendly)
✅ Victory/Defeat screens
✅ Game over and retry functionality

### Game State

```javascript
gameState = {
    wave: 1,                    // Current wave number
    gold: 0,                    // Player's gold
    playerUnits: [],             // Player's team
    enemyUnits: [],              // Current enemies
    inBattle: false,            // Battle status
    shopOpen: false,            // Shop status
    selectedItem: null,         // Currently selected shop item
    battleSpeed: 1000           // Milliseconds between turns
}
```

### Key Classes

**Unit Class**
- Properties: name, icon, hp, maxHp, atk, def, item
- Methods: attack(), takeDamage(), equipItem(), recalculateStats()
- Special: getEffectiveAtk(), isCritical(), getDamageMultiplier()

## 🐛 Troubleshooting

### Game not loading
- Ensure all files (index.html, styles.css, game.js) are in the same directory
- Check browser console for errors (F12 → Console)
- Try a different browser

### Items not equipping
- Make sure you have enough gold
- Check if unit already has an item
- Each unit can only hold 1 item

### Combat stuck
- Click "Skip Animation" to speed up battles
- Refresh the page if completely stuck

### Mobile issues
- Use landscape mode for better visibility
- Buttons are sized for touch input

## 📝 Future Improvements

Planned features for future versions:

- [ ] Save/Load game state
- [ ] Sound effects and background music
- [ ] Particle effects for attacks
- [ ] More items with unique abilities
- [ ] Different enemy formations per wave
- [ ] Boss battles
- [ ] Achievement system
- [ ] Item selling option
- [ ] Multiple equipment slots per unit
- [ ] Unit upgrades beyond items

## 📄 License

This project is created for educational purposes.

## 👥 Credits

Created as an auto-battler game demonstration with shop system and item mechanics.

---

**Version**: 1.0  
**Last Updated**: 2026-02-07

Enjoy the game! 🎮⚔️
