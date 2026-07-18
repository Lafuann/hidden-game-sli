import { DEFAULT_GRID } from "../constants";
import { Coordinate } from "../models/coordinate";

export class GridService {
  private grid: string[];

  constructor(grid: string[] = DEFAULT_GRID) {
    this.grid = grid;
  }

  getGrid(): string[] {
    return this.grid;
  }

  getWidth(): number {
    return this.grid[0]?.length || 0;
  }

  getHeight(): number {
    return this.grid.length;
  }

  getCell(x: number, y: number): string {
    // x (column) and y (row) are 1-indexed
    const r = y - 1;
    const c = x - 1;
    if (r < 0 || r >= this.getHeight() || c < 0 || c >= this.getWidth()) {
      return "#"; // Out of bounds is treated as obstacle
    }
    return this.grid[r][c];
  }

  findPlayerStart(): Coordinate | null {
    for (let r = 0; r < this.getHeight(); r++) {
      for (let c = 0; c < this.getWidth(); c++) {
        if (this.grid[r][c] === "X") {
          return { x: c + 1, y: r + 1 };
        }
      }
    }
    return null;
  }

  isClearPath(x: number, y: number): boolean {
    const char = this.getCell(x, y);
    return char === "." || char === "X";
  }
}
