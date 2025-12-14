/**
 * Level data definitions
 * 
 * Object types:
 * - block: Solid block player can stand on
 * - spike: Kills player on contact
 * - portal_cube: Switch to cube mode
 * - portal_ship: Switch to ship mode
 * - portal_ball: Switch to ball mode
 * - portal_ufo: Switch to UFO mode
 * - portal_wave: Switch to wave mode
 * - portal_gravity: Flip gravity
 * - portal_speed_slow: Slow speed
 * - portal_speed_normal: Normal speed
 * - portal_speed_fast: Fast speed
 * - portal_speed_vfast: Very fast speed
 * - pad_yellow: Jump pad (normal jump)
 * - pad_pink: Jump pad (high jump)
 * - pad_red: Jump pad (very high jump)
 * - orb_yellow: Click orb (normal jump in air)
 * - orb_pink: Click orb (high jump in air)
 * - orb_red: Click orb (very high jump in air)
 * - orb_blue: Gravity flip orb
 * - decoration: Visual only, no collision
 */

export const LEVELS = [
    {
        id: 'level_1',
        name: 'Stereo Madness',
        difficulty: 'easy',
        stars: 1,
        bpm: 128,
        backgroundColor: '#0a1628',
        groundColor: '#1a3a5c',
        objects: [
            // Ground blocks (platform)
            ...generateGround(0, 300, 4),
            
            // First jump
            { type: 'block', x: 400, y: 250, width: 50, height: 50 },
            { type: 'spike', x: 500, y: 260, width: 40, height: 40 },
            
            // Continue ground
            ...generateGround(550, 300, 3),
            
            // Double spikes
            { type: 'spike', x: 700, y: 260, width: 40, height: 40 },
            { type: 'spike', x: 740, y: 260, width: 40, height: 40 },
            
            // Platform section
            ...generateGround(800, 300, 2),
            { type: 'block', x: 900, y: 250, width: 50, height: 50 },
            { type: 'block', x: 950, y: 200, width: 50, height: 50 },
            { type: 'block', x: 1000, y: 200, width: 50, height: 100 },
            
            // Ground continues
            ...generateGround(1050, 300, 3),
            
            // Triple spike
            { type: 'spike', x: 1200, y: 260, width: 40, height: 40 },
            { type: 'spike', x: 1240, y: 260, width: 40, height: 40 },
            { type: 'spike', x: 1280, y: 260, width: 40, height: 40 },
            
            // Jump pad section
            ...generateGround(1350, 300, 2),
            { type: 'pad_yellow', x: 1400, y: 280, width: 50, height: 20 },
            { type: 'block', x: 1500, y: 150, width: 50, height: 50 },
            { type: 'block', x: 1550, y: 150, width: 50, height: 150 },
            
            // More ground
            ...generateGround(1600, 300, 4),
            
            // Orb section
            { type: 'spike', x: 1800, y: 260, width: 40, height: 40 },
            { type: 'orb_yellow', x: 1750, y: 200, width: 40, height: 40 },
            
            // Final stretch
            ...generateGround(1900, 300, 5),
            { type: 'spike', x: 2000, y: 260, width: 40, height: 40 },
            { type: 'spike', x: 2100, y: 260, width: 40, height: 40 },
            { type: 'spike', x: 2200, y: 260, width: 40, height: 40 },
            
            // End
            ...generateGround(2300, 300, 3),
        ],
        length: 2450
    },
    {
        id: 'level_2',
        name: 'Back On Track',
        difficulty: 'easy',
        stars: 2,
        bpm: 140,
        backgroundColor: '#1a0a28',
        groundColor: '#3a1a5c',
        objects: [
            // Starting ground
            ...generateGround(0, 300, 5),
            
            // First obstacles
            { type: 'spike', x: 500, y: 260, width: 40, height: 40 },
            { type: 'block', x: 550, y: 250, width: 50, height: 50 },
            { type: 'spike', x: 600, y: 210, width: 40, height: 40 },
            
            // Continue
            ...generateGround(650, 300, 3),
            
            // Ship portal section
            { type: 'portal_ship', x: 800, y: 200, width: 40, height: 100 },
            ...generateGround(850, 350, 4),
            { type: 'block', x: 850, y: 100, width: 350, height: 50 }, // Ceiling
            { type: 'spike', x: 950, y: 140, width: 40, height: 40, rotation: Math.PI },
            { type: 'spike', x: 1050, y: 310, width: 40, height: 40 },
            
            // Back to cube
            { type: 'portal_cube', x: 1200, y: 200, width: 40, height: 100 },
            ...generateGround(1250, 300, 4),
            
            // Jump pad combo
            { type: 'pad_yellow', x: 1350, y: 280, width: 50, height: 20 },
            { type: 'orb_yellow', x: 1450, y: 150, width: 40, height: 40 },
            { type: 'spike', x: 1500, y: 260, width: 40, height: 40 },
            
            // Platform jumps
            ...generateGround(1550, 300, 2),
            { type: 'block', x: 1700, y: 250, width: 50, height: 50 },
            { type: 'block', x: 1800, y: 200, width: 50, height: 100 },
            { type: 'spike', x: 1850, y: 160, width: 40, height: 40 },
            
            // Final section
            ...generateGround(1900, 300, 3),
            { type: 'spike', x: 2000, y: 260, width: 40, height: 40 },
            { type: 'spike', x: 2040, y: 260, width: 40, height: 40 },
            { type: 'pad_pink', x: 2100, y: 280, width: 50, height: 20 },
            
            ...generateGround(2150, 300, 4),
        ],
        length: 2550
    },
    {
        id: 'level_3',
        name: 'Polargeist',
        difficulty: 'normal',
        stars: 3,
        bpm: 145,
        backgroundColor: '#0a2818',
        groundColor: '#1a5c3a',
        objects: [
            // Start
            ...generateGround(0, 300, 4),
            
            // Quick jumps
            { type: 'spike', x: 400, y: 260, width: 40, height: 40 },
            { type: 'spike', x: 500, y: 260, width: 40, height: 40 },
            { type: 'spike', x: 600, y: 260, width: 40, height: 40 },
            
            ...generateGround(650, 300, 2),
            
            // Ball section
            { type: 'portal_ball', x: 750, y: 200, width: 40, height: 100 },
            ...generateGround(800, 300, 3),
            { type: 'block', x: 800, y: 100, width: 250, height: 50 },
            { type: 'spike', x: 900, y: 260, width: 40, height: 40 },
            { type: 'spike', x: 900, y: 140, width: 40, height: 40, rotation: Math.PI },
            
            // Back to cube
            { type: 'portal_cube', x: 1050, y: 200, width: 40, height: 100 },
            ...generateGround(1100, 300, 3),
            
            // UFO section
            { type: 'portal_ufo', x: 1250, y: 200, width: 40, height: 100 },
            ...generateGround(1300, 350, 4),
            { type: 'block', x: 1300, y: 50, width: 400, height: 50 },
            { type: 'spike', x: 1400, y: 310, width: 40, height: 40 },
            { type: 'spike', x: 1500, y: 90, width: 40, height: 40, rotation: Math.PI },
            { type: 'spike', x: 1600, y: 310, width: 40, height: 40 },
            
            // Wave section
            { type: 'portal_wave', x: 1700, y: 200, width: 40, height: 100 },
            ...generateGround(1750, 350, 3),
            { type: 'block', x: 1750, y: 50, width: 250, height: 50 },
            { type: 'block', x: 1850, y: 150, width: 50, height: 100 },
            { type: 'block', x: 1850, y: 300, width: 50, height: 50 },
            
            // Back to cube
            { type: 'portal_cube', x: 2000, y: 200, width: 40, height: 100 },
            ...generateGround(2050, 300, 4),
            
            // Final
            { type: 'spike', x: 2150, y: 260, width: 40, height: 40 },
            { type: 'spike', x: 2190, y: 260, width: 40, height: 40 },
            { type: 'spike', x: 2230, y: 260, width: 40, height: 40 },
            { type: 'pad_red', x: 2300, y: 280, width: 50, height: 20 },
            
            ...generateGround(2350, 300, 3),
        ],
        length: 2650
    },
    {
        id: 'level_4',
        name: 'Dry Out',
        difficulty: 'hard',
        stars: 4,
        bpm: 155,
        backgroundColor: '#281a0a',
        groundColor: '#5c3a1a',
        objects: [
            // Fast start
            ...generateGround(0, 300, 3),
            { type: 'portal_speed_fast', x: 200, y: 200, width: 40, height: 100 },
            
            // Quick obstacles
            { type: 'spike', x: 300, y: 260, width: 40, height: 40 },
            { type: 'spike', x: 380, y: 260, width: 40, height: 40 },
            { type: 'spike', x: 460, y: 260, width: 40, height: 40 },
            
            ...generateGround(500, 300, 2),
            
            // Platform maze
            { type: 'block', x: 600, y: 250, width: 50, height: 50 },
            { type: 'spike', x: 650, y: 210, width: 40, height: 40 },
            { type: 'block', x: 700, y: 200, width: 50, height: 100 },
            { type: 'block', x: 750, y: 150, width: 50, height: 50 },
            { type: 'spike', x: 800, y: 260, width: 40, height: 40 },
            { type: 'spike', x: 840, y: 260, width: 40, height: 40 },
            
            ...generateGround(900, 300, 3),
            
            // Ship section
            { type: 'portal_ship', x: 1050, y: 200, width: 40, height: 100 },
            { type: 'portal_speed_vfast', x: 1100, y: 200, width: 40, height: 100 },
            ...generateGround(1150, 350, 5),
            { type: 'block', x: 1150, y: 50, width: 500, height: 50 },
            { type: 'spike', x: 1250, y: 310, width: 40, height: 40 },
            { type: 'spike', x: 1350, y: 90, width: 40, height: 40, rotation: Math.PI },
            { type: 'spike', x: 1450, y: 310, width: 40, height: 40 },
            { type: 'spike', x: 1550, y: 90, width: 40, height: 40, rotation: Math.PI },
            
            // Gravity flip
            { type: 'portal_gravity', x: 1650, y: 200, width: 40, height: 100 },
            ...generateGround(1700, 50, 3),
            { type: 'spike', x: 1800, y: 90, width: 40, height: 40, rotation: Math.PI },
            
            // Back to normal
            { type: 'portal_gravity', x: 1900, y: 200, width: 40, height: 100 },
            { type: 'portal_cube', x: 1950, y: 200, width: 40, height: 100 },
            { type: 'portal_speed_normal', x: 2000, y: 200, width: 40, height: 100 },
            
            ...generateGround(2050, 300, 4),
            
            // Final rush
            { type: 'spike', x: 2150, y: 260, width: 40, height: 40 },
            { type: 'orb_yellow', x: 2200, y: 200, width: 40, height: 40 },
            { type: 'spike', x: 2250, y: 260, width: 40, height: 40 },
            { type: 'spike', x: 2290, y: 260, width: 40, height: 40 },
            { type: 'orb_pink', x: 2350, y: 180, width: 40, height: 40 },
            
            ...generateGround(2400, 300, 3),
        ],
        length: 2700
    },
    {
        id: 'level_5',
        name: 'Base After Base',
        difficulty: 'harder',
        stars: 5,
        bpm: 165,
        backgroundColor: '#280a1a',
        groundColor: '#5c1a3a',
        objects: [
            // Intense start
            ...generateGround(0, 300, 2),
            { type: 'portal_speed_fast', x: 150, y: 200, width: 40, height: 100 },
            
            // Spike gauntlet
            { type: 'spike', x: 250, y: 260, width: 40, height: 40 },
            { type: 'spike', x: 310, y: 260, width: 40, height: 40 },
            { type: 'spike', x: 370, y: 260, width: 40, height: 40 },
            { type: 'spike', x: 430, y: 260, width: 40, height: 40 },
            
            ...generateGround(500, 300, 2),
            
            // Orb combo
            { type: 'orb_yellow', x: 550, y: 220, width: 40, height: 40 },
            { type: 'spike', x: 600, y: 260, width: 40, height: 40 },
            { type: 'orb_pink', x: 650, y: 180, width: 40, height: 40 },
            { type: 'spike', x: 700, y: 260, width: 40, height: 40 },
            { type: 'orb_yellow', x: 750, y: 200, width: 40, height: 40 },
            
            ...generateGround(800, 300, 2),
            
            // All modes section
            { type: 'portal_ball', x: 900, y: 200, width: 40, height: 100 },
            ...generateGround(950, 300, 2),
            { type: 'block', x: 950, y: 100, width: 150, height: 50 },
            { type: 'spike', x: 1000, y: 260, width: 40, height: 40 },
            { type: 'spike', x: 1000, y: 140, width: 40, height: 40, rotation: Math.PI },
            
            { type: 'portal_ufo', x: 1100, y: 200, width: 40, height: 100 },
            ...generateGround(1150, 350, 2),
            { type: 'block', x: 1150, y: 50, width: 200, height: 50 },
            { type: 'spike', x: 1200, y: 310, width: 40, height: 40 },
            { type: 'spike', x: 1250, y: 90, width: 40, height: 40, rotation: Math.PI },
            
            { type: 'portal_wave', x: 1350, y: 200, width: 40, height: 100 },
            ...generateGround(1400, 380, 2),
            { type: 'block', x: 1400, y: 20, width: 200, height: 50 },
            { type: 'block', x: 1450, y: 150, width: 50, height: 150 },
            
            { type: 'portal_ship', x: 1600, y: 200, width: 40, height: 100 },
            { type: 'portal_speed_vfast', x: 1650, y: 200, width: 40, height: 100 },
            ...generateGround(1700, 350, 3),
            { type: 'block', x: 1700, y: 50, width: 300, height: 50 },
            { type: 'spike', x: 1800, y: 90, width: 40, height: 40, rotation: Math.PI },
            { type: 'spike', x: 1900, y: 310, width: 40, height: 40 },
            
            // Final cube
            { type: 'portal_cube', x: 2000, y: 200, width: 40, height: 100 },
            { type: 'portal_speed_normal', x: 2050, y: 200, width: 40, height: 100 },
            
            ...generateGround(2100, 300, 2),
            
            // Final challenge
            { type: 'spike', x: 2200, y: 260, width: 40, height: 40 },
            { type: 'pad_red', x: 2250, y: 280, width: 50, height: 20 },
            { type: 'orb_blue', x: 2350, y: 150, width: 40, height: 40 },
            { type: 'spike', x: 2400, y: 60, width: 40, height: 40, rotation: Math.PI },
            
            ...generateGround(2450, 100, 2),
            { type: 'portal_gravity', x: 2500, y: 200, width: 40, height: 100 },
            
            ...generateGround(2550, 300, 3),
        ],
        length: 2850
    }
];

/**
 * Generate ground blocks
 */
function generateGround(startX, y, count) {
    const blocks = [];
    for (let i = 0; i < count; i++) {
        blocks.push({
            type: 'block',
            x: startX + i * 50,
            y: y,
            width: 50,
            height: 100
        });
    }
    return blocks;
}

/**
 * Get level by ID
 */
export function getLevelById(id) {
    return LEVELS.find(l => l.id === id);
}

/**
 * Get difficulty color
 */
export function getDifficultyColor(difficulty) {
    const colors = {
        'easy': '#00ff88',
        'normal': '#ffff00',
        'hard': '#ff8800',
        'harder': '#ff4444',
        'insane': '#ff00ff',
        'demon': '#ff0000'
    };
    return colors[difficulty] || '#ffffff';
}
