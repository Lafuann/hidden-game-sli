import { Coordinate } from "../models/coordinate";

export class Renderer {
  /**
   * Renders the grid as a text block.
   */
  static renderGrid(grid: string[]): string {
    return grid.join("\n");
  }

  /**
   * Renders the grid with candidate locations marked with '$'.
   * Player starting symbol 'X' is preserved.
   */
  static renderGridWithCandidates(grid: string[], candidates: Coordinate[]): string {
    const renderedLines = grid.map((line, r) => {
      const rowNum = r + 1; // 1-indexed row number
      const chars = line.split("");
      for (let c = 0; c < chars.length; c++) {
        const colNum = c + 1; // 1-indexed col number
        const isCandidate = candidates.some(
          (coord) => coord.x === colNum && coord.y === rowNum
        );
        if (isCandidate && chars[c] !== "X") {
          chars[c] = "$";
        }
      }
      return chars.join("");
    });
    return renderedLines.join("\n");
  }
}
