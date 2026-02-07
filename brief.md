# Brief: Auto-Battler Game with Shop System

## Task Overview
Create a single-page auto-battler game where units fight automatically, with a shop system to buy items that boost unit stats.

## Game Concept
Turn-based auto-battler where the player:
1. Has a team of 3 units (hero, warrior, mage)
2. Fights against enemy teams automatically
3. Earns gold by winning battles
4. Buys items from a shop between battles to upgrade units
5. Progresses through waves of increasingly difficult enemies

## Core Features Required

### 1. Units System
- **Player's Team (3 units):**
  - Hero (balanced: HP 100, ATK 15, DEF 5)
  - Warrior (tank: HP 150, ATK 10, DEF 10)
  - Mage (damage dealer: HP 80, ATK 25, DEF 2)

- **Enemy Teams (progressive waves):**
  - Wave 1: 2 basic enemies (HP 60, ATK 8, DEF 3)
  - Wave 2: 3 enemies (stronger: HP 80, ATK 12, DEF 5)
  - Wave 3+: Enemies scale up each wave

- **Unit properties:**
  - HP (health points)
  - ATK (attack damage)
  - DEF (defense - reduces incoming damage)
  - Name, icon/emoji
  - Items equipped

### 2. Combat System (Automatic)
- Units attack in turn order (speed-based or random)
- Damage formula: `damage = max(1, attacker.ATK - defender.DEF)`
- Combat log showing what happens
- Battle ends when one team is eliminated
- Winner earns gold (e.g., 50 gold per wave)

### 3. Shop/Store System
- Opens after each battle (win or lose)
- 4 random items for sale each time
- Items cost gold (range: 25-75 gold)
- Items can be purchased and equipped to specific units
- Each unit can hold 1 item

### 4. Items (must boost stats or abilities)
Create at least 8 different items:

**Attack Items:**
- ⚔️ Sharp Sword: +5 ATK (Cost: 30)
- 🔥 Flame Blade: +10 ATK, +2 ATK per round (Cost: 60)

**Defense Items:**
- 🛡️ Iron Shield: +5 DEF (Cost: 25)
- ⚡ Chainmail: +3 DEF, +20 HP (Cost: 50)

**Health Items:**
- ❤️ Health Potion: +30 HP (Cost: 35)
- 💎 Crystal Armor: +50 HP, +3 DEF (Cost: 65)

**Special Items:**
- 🌟 Lucky Charm: +20% chance to double damage (Cost: 55)
- ⚡ Lightning Strike: First attack deals 2x damage (Cost: 45)

### 5. UI Requirements

**Main Screen:**
- Display player's team with HP bars and stats
- Display enemy team (hide detailed stats until battle starts?)
- "Start Battle" button
- Current wave number
- Gold counter

**Battle View:**
- Show units attacking with animations
- Damage numbers floating up
- Combat log text
- Battle progress indicator
- "Skip Animation" option

**Shop View:**
- 4 item cards for sale
- Show item name, cost, and stat boost
- Click to select item → click unit to equip
- "Next Battle" button (closes shop)
- Gold display

**Victory/Defeat Screen:**
- Show result (Victory/Defeat)
- Gold earned
- "Continue" or "Retry" button

### 6. Game Flow
1. Start with 0 gold, Wave 1
2. Click "Start Battle"
3. Automatic combat plays out
4. Result shown + gold earned
5. Shop opens with items
6. Buy/equip items to units
7. Click "Next Battle" → next wave
8. Repeat until game over or wave 10 (or endless)

### 7. Visual Design
- Clean, modern UI
- Use emojis for units and items
- Health bars (green → red when low)
- Smooth animations for attacks
- Color-coded: blue for player, red for enemies
- Dark theme with good contrast

### 8. Technical Requirements

**Files to create:**
1. `index.html` - Main game structure
2. `styles.css` - All styling
3. `game.js` - Game logic and state management

**Key functions to implement:**
- `Unit` class/object with methods for attack, takeDamage, equipItem
- `Battle` system with turn management
- `Shop` system with item generation and purchasing
- `GameLoop` for managing overall flow
- DOM manipulation for UI updates

**State Management:**
- Track current wave, gold, player units, enemy units
- Save/load game state (optional but nice)
- Handle item equipping and stat recalculation

### 9. Testing Criteria
- Combat works correctly with damage formula
- Items properly boost stats when equipped
- Shop refreshes with new items
- Game doesn't break on win/lose
- All buttons work as expected
- No console errors
- Responsive on mobile (basic mobile support)

### 10. Final Deliverables
After creating the game, create:
1. `build_log.txt` - What was created, features implemented
2. `README.md` - Instructions to play and technical notes
3. Verify all files are in the workspace

## Constraints
- Pure HTML/CSS/JS (no frameworks)
- Single page application
- Must run in modern browsers
- No external dependencies (can use Google Fonts if needed)
- Code must be clean and commented

## Bonus (if time permits)
- Sound effects for attacks
- More items with special abilities
- Different enemy types per wave
- Save/Load functionality
- Particle effects

---

## Build Order
1. Create HTML structure with all sections
2. Implement CSS for layout and styling
3. Create Unit class and basic data structures
4. Implement battle system with automatic combat
5. Add shop system with item generation
6. Connect UI to game logic
7. Add animations and polish
8. Test and debug

Start coding and create a fun, playable auto-battler!
