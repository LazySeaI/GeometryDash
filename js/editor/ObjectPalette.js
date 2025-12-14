/**
 * Object Palette - Editor object selection panel
 */
export class ObjectPalette {
    constructor() {
        this.categories = [
            {
                name: 'Blocks',
                icon: '■',
                objects: [
                    { type: 'block', name: 'Block', width: 50, height: 50 },
                    { type: 'block_half', name: 'Half Block', width: 50, height: 25 },
                    { type: 'block_slope', name: 'Slope', width: 50, height: 50 }
                ]
            },
            {
                name: 'Hazards',
                icon: '▲',
                objects: [
                    { type: 'spike', name: 'Spike', width: 40, height: 40 },
                    { type: 'spike_small', name: 'Small Spike', width: 20, height: 20 },
                    { type: 'saw', name: 'Saw', width: 60, height: 60 }
                ]
            },
            {
                name: 'Portals',
                icon: '◎',
                objects: [
                    { type: 'portal_cube', name: 'Cube Portal', width: 40, height: 100 },
                    { type: 'portal_ship', name: 'Ship Portal', width: 40, height: 100 },
                    { type: 'portal_ball', name: 'Ball Portal', width: 40, height: 100 },
                    { type: 'portal_ufo', name: 'UFO Portal', width: 40, height: 100 },
                    { type: 'portal_wave', name: 'Wave Portal', width: 40, height: 100 },
                    { type: 'portal_gravity', name: 'Gravity Portal', width: 40, height: 100 },
                    { type: 'portal_speed_slow', name: 'Slow Portal', width: 40, height: 100 },
                    { type: 'portal_speed_normal', name: 'Normal Portal', width: 40, height: 100 },
                    { type: 'portal_speed_fast', name: 'Fast Portal', width: 40, height: 100 },
                    { type: 'portal_speed_vfast', name: 'V.Fast Portal', width: 40, height: 100 }
                ]
            },
            {
                name: 'Pads & Orbs',
                icon: '●',
                objects: [
                    { type: 'pad_yellow', name: 'Yellow Pad', width: 50, height: 20 },
                    { type: 'pad_pink', name: 'Pink Pad', width: 50, height: 20 },
                    { type: 'pad_red', name: 'Red Pad', width: 50, height: 20 },
                    { type: 'orb_yellow', name: 'Yellow Orb', width: 40, height: 40 },
                    { type: 'orb_pink', name: 'Pink Orb', width: 40, height: 40 },
                    { type: 'orb_red', name: 'Red Orb', width: 40, height: 40 },
                    { type: 'orb_blue', name: 'Blue Orb', width: 40, height: 40 }
                ]
            },
            {
                name: 'Decoration',
                icon: '★',
                objects: [
                    { type: 'deco_square', name: 'Square', width: 30, height: 30 },
                    { type: 'deco_circle', name: 'Circle', width: 30, height: 30 },
                    { type: 'deco_triangle', name: 'Triangle', width: 30, height: 30 },
                    { type: 'deco_star', name: 'Star', width: 30, height: 30 },
                    { type: 'deco_line', name: 'Line', width: 50, height: 5 }
                ]
            }
        ];
        
        this.selectedCategory = 0;
        this.selectedObject = 0;
        this.isOpen = true;
    }
    
    /**
     * Get current selected object data
     */
    getSelectedObject() {
        const category = this.categories[this.selectedCategory];
        return category.objects[this.selectedObject];
    }
    
    /**
     * Select next category
     */
    nextCategory() {
        this.selectedCategory = (this.selectedCategory + 1) % this.categories.length;
        this.selectedObject = 0;
    }
    
    /**
     * Select previous category
     */
    prevCategory() {
        this.selectedCategory = (this.selectedCategory - 1 + this.categories.length) % this.categories.length;
        this.selectedObject = 0;
    }
    
    /**
     * Select next object in current category
     */
    nextObject() {
        const category = this.categories[this.selectedCategory];
        this.selectedObject = (this.selectedObject + 1) % category.objects.length;
    }
    
    /**
     * Select previous object in current category
     */
    prevObject() {
        const category = this.categories[this.selectedCategory];
        this.selectedObject = (this.selectedObject - 1 + category.objects.length) % category.objects.length;
    }
    
    /**
     * Toggle palette visibility
     */
    toggle() {
        this.isOpen = !this.isOpen;
    }
    
    /**
     * Render palette
     */
    render(ctx, x, y, width, height) {
        if (!this.isOpen) return;
        
        // Background
        ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
        ctx.fillRect(x, y, width, height);
        
        // Border
        ctx.strokeStyle = '#00ff88';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, width, height);
        
        // Title
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('OBJECTS', x + width / 2, y + 25);
        
        // Category tabs
        const tabHeight = 30;
        const tabY = y + 40;
        const tabWidth = width / this.categories.length;
        
        for (let i = 0; i < this.categories.length; i++) {
            const isSelected = i === this.selectedCategory;
            const tabX = x + i * tabWidth;
            
            ctx.fillStyle = isSelected ? '#00ff88' : '#333333';
            ctx.fillRect(tabX + 2, tabY, tabWidth - 4, tabHeight);
            
            ctx.fillStyle = isSelected ? '#000000' : '#888888';
            ctx.font = '14px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(this.categories[i].icon, tabX + tabWidth / 2, tabY + 20);
        }
        
        // Objects in category
        const category = this.categories[this.selectedCategory];
        const objectY = tabY + tabHeight + 10;
        const objectHeight = 35;
        
        for (let i = 0; i < category.objects.length; i++) {
            const obj = category.objects[i];
            const isSelected = i === this.selectedObject;
            const itemY = objectY + i * objectHeight;
            
            // Background
            ctx.fillStyle = isSelected ? 'rgba(0, 255, 136, 0.3)' : 'transparent';
            ctx.fillRect(x + 5, itemY, width - 10, objectHeight - 5);
            
            if (isSelected) {
                ctx.strokeStyle = '#00ff88';
                ctx.lineWidth = 1;
                ctx.strokeRect(x + 5, itemY, width - 10, objectHeight - 5);
            }
            
            // Name
            ctx.fillStyle = isSelected ? '#00ff88' : '#888888';
            ctx.font = '14px Arial';
            ctx.textAlign = 'left';
            ctx.fillText(obj.name, x + 15, itemY + 22);
        }
        
        // Instructions
        ctx.fillStyle = '#666666';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Q/E: Category', x + width / 2, height - 35);
        ctx.fillText('↑↓: Object', x + width / 2, height - 20);
    }
}
