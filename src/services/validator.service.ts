import { GridService } from "./grid.service";
import { Coordinate } from "../models/coordinate";

export class ValidatorService {
  private gridService: GridService;

  constructor(gridService: GridService) {
    this.gridService = gridService;
  }

  /**
   * Validates a movement path (Up -> Right -> Down) starting from a specific coordinate.
   * Returns the final coordinate if the path is completely valid, or null if it hits an obstacle or boundary.
   */
  validatePath(
    start: Coordinate,
    upSteps: number,
    rightSteps: number,
    downSteps: number
  ): Coordinate | null {
    let curX = start.x;
    let curY = start.y;

    // Up steps: y decreases (standard screen coordinate layout)
    for (let i = 0; i < upSteps; i++) {
      curY -= 1;
      if (!this.gridService.isClearPath(curX, curY)) {
        return null;
      }
    }

    // Right steps: x increases
    for (let i = 0; i < rightSteps; i++) {
      curX += 1;
      if (!this.gridService.isClearPath(curX, curY)) {
        return null;
      }
    }

    // Down steps: y increases
    for (let i = 0; i < downSteps; i++) {
      curY += 1;
      if (!this.gridService.isClearPath(curX, curY)) {
        return null;
      }
    }

    return { x: curX, y: curY };
  }
}
