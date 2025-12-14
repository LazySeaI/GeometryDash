/**
 * Icon definitions for character customization
 */

// Color palette for customization
export const COLORS = [
    '#00ff00', '#00ffff', '#ff00ff', '#ffff00',
    '#ff0000', '#0000ff', '#ff8800', '#88ff00',
    '#00ff88', '#0088ff', '#8800ff', '#ff0088',
    '#ffffff', '#cccccc', '#888888', '#444444',
    '#ff4444', '#44ff44', '#4444ff', '#ffff44',
    '#ff44ff', '#44ffff', '#ff8844', '#44ff88',
    '#8844ff', '#ff4488', '#88ff44', '#4488ff',
    '#ff6600', '#6600ff', '#00ff66', '#66ff00',
    '#0066ff', '#ff0066', '#339933', '#993399',
    '#999933', '#333399', '#993333', '#339999'
];

// Cube icon designs (draw functions)
export const CUBE_ICONS = [
    // Icon 0: Default square
    (ctx, x, y, size, primary, secondary) => {
        ctx.fillStyle = primary;
        ctx.fillRect(x, y, size, size);
        ctx.fillStyle = secondary;
        ctx.fillRect(x + size * 0.2, y + size * 0.2, size * 0.25, size * 0.25);
        ctx.fillRect(x + size * 0.55, y + size * 0.2, size * 0.25, size * 0.25);
    },
    // Icon 1: Cross pattern
    (ctx, x, y, size, primary, secondary) => {
        ctx.fillStyle = primary;
        ctx.fillRect(x, y, size, size);
        ctx.fillStyle = secondary;
        ctx.fillRect(x + size * 0.4, y + size * 0.1, size * 0.2, size * 0.8);
        ctx.fillRect(x + size * 0.1, y + size * 0.4, size * 0.8, size * 0.2);
    },
    // Icon 2: Diamond inside
    (ctx, x, y, size, primary, secondary) => {
        ctx.fillStyle = primary;
        ctx.fillRect(x, y, size, size);
        ctx.fillStyle = secondary;
        ctx.save();
        ctx.translate(x + size / 2, y + size / 2);
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-size * 0.25, -size * 0.25, size * 0.5, size * 0.5);
        ctx.restore();
    },
    // Icon 3: Circle inside
    (ctx, x, y, size, primary, secondary) => {
        ctx.fillStyle = primary;
        ctx.fillRect(x, y, size, size);
        ctx.fillStyle = secondary;
        ctx.beginPath();
        ctx.arc(x + size / 2, y + size / 2, size * 0.3, 0, Math.PI * 2);
        ctx.fill();
    },
    // Icon 4: Stripes
    (ctx, x, y, size, primary, secondary) => {
        ctx.fillStyle = primary;
        ctx.fillRect(x, y, size, size);
        ctx.fillStyle = secondary;
        for (let i = 0; i < 3; i++) {
            ctx.fillRect(x + size * 0.15 + i * size * 0.25, y + size * 0.1, size * 0.15, size * 0.8);
        }
    },
    // Icon 5: Corner triangles
    (ctx, x, y, size, primary, secondary) => {
        ctx.fillStyle = primary;
        ctx.fillRect(x, y, size, size);
        ctx.fillStyle = secondary;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + size * 0.4, y);
        ctx.lineTo(x, y + size * 0.4);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x + size, y + size);
        ctx.lineTo(x + size * 0.6, y + size);
        ctx.lineTo(x + size, y + size * 0.6);
        ctx.fill();
    },
    // Icon 6: X pattern
    (ctx, x, y, size, primary, secondary) => {
        ctx.fillStyle = primary;
        ctx.fillRect(x, y, size, size);
        ctx.strokeStyle = secondary;
        ctx.lineWidth = size * 0.15;
        ctx.beginPath();
        ctx.moveTo(x + size * 0.2, y + size * 0.2);
        ctx.lineTo(x + size * 0.8, y + size * 0.8);
        ctx.moveTo(x + size * 0.8, y + size * 0.2);
        ctx.lineTo(x + size * 0.2, y + size * 0.8);
        ctx.stroke();
    },
    // Icon 7: Frame
    (ctx, x, y, size, primary, secondary) => {
        ctx.fillStyle = secondary;
        ctx.fillRect(x, y, size, size);
        ctx.fillStyle = primary;
        ctx.fillRect(x + size * 0.15, y + size * 0.15, size * 0.7, size * 0.7);
    },
    // Icon 8: Four squares
    (ctx, x, y, size, primary, secondary) => {
        ctx.fillStyle = primary;
        ctx.fillRect(x, y, size, size);
        ctx.fillStyle = secondary;
        const s = size * 0.35;
        ctx.fillRect(x + size * 0.1, y + size * 0.1, s, s);
        ctx.fillRect(x + size * 0.55, y + size * 0.1, s, s);
        ctx.fillRect(x + size * 0.1, y + size * 0.55, s, s);
        ctx.fillRect(x + size * 0.55, y + size * 0.55, s, s);
    },
    // Icon 9: Star
    (ctx, x, y, size, primary, secondary) => {
        ctx.fillStyle = primary;
        ctx.fillRect(x, y, size, size);
        ctx.fillStyle = secondary;
        const cx = x + size / 2;
        const cy = y + size / 2;
        const spikes = 5;
        const outerRadius = size * 0.35;
        const innerRadius = size * 0.15;
        ctx.beginPath();
        for (let i = 0; i < spikes * 2; i++) {
            const radius = i % 2 === 0 ? outerRadius : innerRadius;
            const angle = (i * Math.PI / spikes) - Math.PI / 2;
            const px = cx + Math.cos(angle) * radius;
            const py = cy + Math.sin(angle) * radius;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    },
    // Icon 10: Arrow up
    (ctx, x, y, size, primary, secondary) => {
        ctx.fillStyle = primary;
        ctx.fillRect(x, y, size, size);
        ctx.fillStyle = secondary;
        ctx.beginPath();
        ctx.moveTo(x + size / 2, y + size * 0.15);
        ctx.lineTo(x + size * 0.8, y + size * 0.6);
        ctx.lineTo(x + size * 0.2, y + size * 0.6);
        ctx.fill();
        ctx.fillRect(x + size * 0.35, y + size * 0.5, size * 0.3, size * 0.35);
    },
    // Icon 11: Heart
    (ctx, x, y, size, primary, secondary) => {
        ctx.fillStyle = primary;
        ctx.fillRect(x, y, size, size);
        ctx.fillStyle = secondary;
        const cx = x + size / 2;
        const cy = y + size * 0.45;
        const s = size * 0.15;
        ctx.beginPath();
        ctx.moveTo(cx, cy + s * 2);
        ctx.bezierCurveTo(cx - s * 2.5, cy, cx - s * 2.5, cy - s * 2, cx, cy - s);
        ctx.bezierCurveTo(cx + s * 2.5, cy - s * 2, cx + s * 2.5, cy, cx, cy + s * 2);
        ctx.fill();
    }
];

// Ship icon designs
export const SHIP_ICONS = [
    // Icon 0: Default ship
    (ctx, x, y, size, primary, secondary) => {
        ctx.fillStyle = primary;
        ctx.beginPath();
        ctx.moveTo(x + size, y + size / 2);
        ctx.lineTo(x, y);
        ctx.lineTo(x + size * 0.3, y + size / 2);
        ctx.lineTo(x, y + size);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = secondary;
        ctx.fillRect(x + size * 0.1, y + size * 0.35, size * 0.3, size * 0.3);
    },
    // Icon 1: Jet
    (ctx, x, y, size, primary, secondary) => {
        ctx.fillStyle = primary;
        ctx.beginPath();
        ctx.moveTo(x + size, y + size / 2);
        ctx.lineTo(x + size * 0.2, y);
        ctx.lineTo(x, y + size * 0.3);
        ctx.lineTo(x, y + size * 0.7);
        ctx.lineTo(x + size * 0.2, y + size);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = secondary;
        ctx.beginPath();
        ctx.arc(x + size * 0.5, y + size / 2, size * 0.15, 0, Math.PI * 2);
        ctx.fill();
    },
    // Icon 2: Rocket
    (ctx, x, y, size, primary, secondary) => {
        ctx.fillStyle = primary;
        ctx.beginPath();
        ctx.moveTo(x + size, y + size / 2);
        ctx.lineTo(x + size * 0.3, y + size * 0.15);
        ctx.lineTo(x + size * 0.3, y + size * 0.85);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = secondary;
        ctx.fillRect(x, y + size * 0.3, size * 0.35, size * 0.4);
    }
];

// Ball icon designs
export const BALL_ICONS = [
    // Icon 0: Default ball
    (ctx, x, y, size, primary, secondary) => {
        ctx.fillStyle = primary;
        ctx.beginPath();
        ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = secondary;
        ctx.beginPath();
        ctx.arc(x + size / 2, y + size / 2, size * 0.25, 0, Math.PI * 2);
        ctx.fill();
    },
    // Icon 1: Ball with line
    (ctx, x, y, size, primary, secondary) => {
        ctx.fillStyle = primary;
        ctx.beginPath();
        ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = secondary;
        ctx.lineWidth = size * 0.1;
        ctx.beginPath();
        ctx.moveTo(x + size * 0.2, y + size / 2);
        ctx.lineTo(x + size * 0.8, y + size / 2);
        ctx.stroke();
    },
    // Icon 2: Ball with cross
    (ctx, x, y, size, primary, secondary) => {
        ctx.fillStyle = primary;
        ctx.beginPath();
        ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = secondary;
        ctx.lineWidth = size * 0.08;
        ctx.beginPath();
        ctx.moveTo(x + size * 0.25, y + size * 0.25);
        ctx.lineTo(x + size * 0.75, y + size * 0.75);
        ctx.moveTo(x + size * 0.75, y + size * 0.25);
        ctx.lineTo(x + size * 0.25, y + size * 0.75);
        ctx.stroke();
    }
];

// UFO icon designs
export const UFO_ICONS = [
    // Icon 0: Default UFO
    (ctx, x, y, size, primary, secondary) => {
        ctx.fillStyle = primary;
        ctx.beginPath();
        ctx.ellipse(x + size / 2, y + size * 0.6, size * 0.45, size * 0.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = secondary;
        ctx.beginPath();
        ctx.arc(x + size / 2, y + size * 0.45, size * 0.25, Math.PI, 0);
        ctx.fill();
    },
    // Icon 1: UFO with dome
    (ctx, x, y, size, primary, secondary) => {
        ctx.fillStyle = primary;
        ctx.beginPath();
        ctx.ellipse(x + size / 2, y + size * 0.65, size * 0.45, size * 0.15, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = secondary;
        ctx.beginPath();
        ctx.ellipse(x + size / 2, y + size * 0.45, size * 0.25, size * 0.2, 0, 0, Math.PI * 2);
        ctx.fill();
    }
];

// Wave icon designs
export const WAVE_ICONS = [
    // Icon 0: Default wave (diamond)
    (ctx, x, y, size, primary, secondary) => {
        ctx.fillStyle = primary;
        ctx.save();
        ctx.translate(x + size / 2, y + size / 2);
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-size * 0.35, -size * 0.35, size * 0.7, size * 0.7);
        ctx.restore();
        ctx.fillStyle = secondary;
        ctx.save();
        ctx.translate(x + size / 2, y + size / 2);
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-size * 0.15, -size * 0.15, size * 0.3, size * 0.3);
        ctx.restore();
    },
    // Icon 1: Wave with trail
    (ctx, x, y, size, primary, secondary) => {
        ctx.fillStyle = secondary;
        ctx.beginPath();
        ctx.moveTo(x, y + size / 2);
        ctx.lineTo(x + size * 0.3, y + size * 0.3);
        ctx.lineTo(x + size * 0.3, y + size * 0.7);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = primary;
        ctx.save();
        ctx.translate(x + size * 0.65, y + size / 2);
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-size * 0.25, -size * 0.25, size * 0.5, size * 0.5);
        ctx.restore();
    }
];

// Trail effects
export const TRAILS = {
    none: null,
    fire: { color: '#ff4400', particles: true },
    ice: { color: '#00ffff', particles: true },
    electric: { color: '#ffff00', particles: true },
    rainbow: { color: 'rainbow', particles: true },
    ghost: { color: '#ffffff', particles: false, fade: true }
};
