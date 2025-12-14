/**
 * Editor - Level editor core logic
 */
export class Editor {
    constructor() {
        this.objects = [];
        this.selectedObjects = [];
        this.clipboard = [];
        
        this.gridSize = 50;
        this.snapToGrid = true;
        
        this.undoStack = [];
        this.redoStack = [];
        this.maxUndoSteps = 50;
    }
    
    /**
     * Add object to level
     */
    addObject(obj) {
        this.saveState();
        this.objects.push(obj);
    }
    
    /**
     * Remove object from level
     */
    removeObject(obj) {
        this.saveState();
        const index = this.objects.indexOf(obj);
        if (index !== -1) {
            this.objects.splice(index, 1);
        }
    }
    
    /**
     * Remove objects at position
     */
    removeObjectsAt(x, y) {
        this.saveState();
        this.objects = this.objects.filter(obj =>
            !(x >= obj.x && x < obj.x + obj.width &&
              y >= obj.y && y < obj.y + obj.height)
        );
    }
    
    /**
     * Get object at position
     */
    getObjectAt(x, y) {
        return this.objects.find(obj =>
            x >= obj.x && x < obj.x + obj.width &&
            y >= obj.y && y < obj.y + obj.height
        );
    }
    
    /**
     * Select object
     */
    selectObject(obj) {
        if (!this.selectedObjects.includes(obj)) {
            this.selectedObjects.push(obj);
        }
    }
    
    /**
     * Deselect object
     */
    deselectObject(obj) {
        const index = this.selectedObjects.indexOf(obj);
        if (index !== -1) {
            this.selectedObjects.splice(index, 1);
        }
    }
    
    /**
     * Clear selection
     */
    clearSelection() {
        this.selectedObjects = [];
    }
    
    /**
     * Delete selected objects
     */
    deleteSelected() {
        if (this.selectedObjects.length === 0) return;
        
        this.saveState();
        this.objects = this.objects.filter(obj => !this.selectedObjects.includes(obj));
        this.selectedObjects = [];
    }
    
    /**
     * Copy selected objects
     */
    copySelected() {
        this.clipboard = this.selectedObjects.map(obj => ({ ...obj }));
    }
    
    /**
     * Paste clipboard
     */
    paste(offsetX = 50, offsetY = 0) {
        if (this.clipboard.length === 0) return;
        
        this.saveState();
        this.clearSelection();
        
        const newObjects = this.clipboard.map(obj => ({
            ...obj,
            x: obj.x + offsetX,
            y: obj.y + offsetY
        }));
        
        this.objects.push(...newObjects);
        this.selectedObjects = newObjects;
    }
    
    /**
     * Move selected objects
     */
    moveSelected(dx, dy) {
        if (this.selectedObjects.length === 0) return;
        
        this.saveState();
        for (const obj of this.selectedObjects) {
            obj.x += dx;
            obj.y += dy;
            
            if (this.snapToGrid) {
                obj.x = Math.round(obj.x / this.gridSize) * this.gridSize;
                obj.y = Math.round(obj.y / this.gridSize) * this.gridSize;
            }
        }
    }
    
    /**
     * Rotate selected objects
     */
    rotateSelected(angle = Math.PI / 2) {
        if (this.selectedObjects.length === 0) return;
        
        this.saveState();
        for (const obj of this.selectedObjects) {
            obj.rotation = (obj.rotation || 0) + angle;
        }
    }
    
    /**
     * Flip selected objects
     */
    flipSelected(horizontal = true) {
        if (this.selectedObjects.length === 0) return;
        
        this.saveState();
        for (const obj of this.selectedObjects) {
            if (horizontal) {
                obj.flipX = !obj.flipX;
            } else {
                obj.flipY = !obj.flipY;
            }
        }
    }
    
    /**
     * Save state for undo
     */
    saveState() {
        const state = JSON.stringify(this.objects);
        this.undoStack.push(state);
        
        if (this.undoStack.length > this.maxUndoSteps) {
            this.undoStack.shift();
        }
        
        // Clear redo stack when new action is performed
        this.redoStack = [];
    }
    
    /**
     * Undo last action
     */
    undo() {
        if (this.undoStack.length === 0) return false;
        
        const currentState = JSON.stringify(this.objects);
        this.redoStack.push(currentState);
        
        const previousState = this.undoStack.pop();
        this.objects = JSON.parse(previousState);
        this.clearSelection();
        
        return true;
    }
    
    /**
     * Redo last undone action
     */
    redo() {
        if (this.redoStack.length === 0) return false;
        
        const currentState = JSON.stringify(this.objects);
        this.undoStack.push(currentState);
        
        const nextState = this.redoStack.pop();
        this.objects = JSON.parse(nextState);
        this.clearSelection();
        
        return true;
    }
    
    /**
     * Clear all objects
     */
    clear() {
        this.saveState();
        this.objects = [];
        this.clearSelection();
    }
    
    /**
     * Export level data
     */
    export() {
        let maxX = 0;
        for (const obj of this.objects) {
            if (obj.x + obj.width > maxX) {
                maxX = obj.x + obj.width;
            }
        }
        
        return {
            objects: this.objects.map(obj => ({ ...obj })),
            length: maxX + 200
        };
    }
    
    /**
     * Import level data
     */
    import(data) {
        this.clear();
        if (data.objects) {
            this.objects = data.objects.map(obj => ({ ...obj }));
        }
    }
}
