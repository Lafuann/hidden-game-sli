import * as readline from "readline";
import { GridService } from "./grid.service";
import { ValidatorService } from "./validator.service";
import { MovementService } from "./movement.service";
import { Renderer } from "../utils/renderer";

export class GameService {
  private gridService: GridService;
  private validatorService: ValidatorService;
  private movementService: MovementService;

  constructor() {
    this.gridService = new GridService();
    this.validatorService = new ValidatorService(this.gridService);
    this.movementService = new MovementService(this.gridService, this.validatorService);
  }

  /**
   * Starts the CLI question prompt.
   */
  start(): void {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    console.log("=== Hidden Item Game ===\n");
    console.log("Grid Map:");
    console.log(Renderer.renderGrid(this.gridService.getGrid()));
    console.log("\nMasukkan jumlah langkah\n");

    rl.question("Up    : ", (upInput: string) => {
      rl.question("Right : ", (rightInput: string) => {
        rl.question("Down  : ", (downInput: string) => {
          const upSteps = parseInt(upInput.trim(), 10) || 0;
          const rightSteps = parseInt(rightInput.trim(), 10) || 0;
          const downSteps = parseInt(downInput.trim(), 10) || 0;

          console.log("\n### Input");
          console.log(`Up    : ${upSteps}`);
          console.log(`Right : ${rightSteps}`);
          console.log(`Down  : ${downSteps}\n`);

          const candidates = this.movementService.getCandidateLocations(
            upSteps,
            rightSteps,
            downSteps
          );

          console.log("### Output\n");
          console.log("Probable Item Locations\n");
          if (candidates.length === 0) {
            console.log("No probable locations found.");
          } else {
            candidates.forEach((coord, idx) => {
              console.log(`${idx + 1}. (${coord.x},${coord.y})`);
            });
          }

          console.log("\nGrid Visualisation:");
          console.log(Renderer.renderGridWithCandidates(this.gridService.getGrid(), candidates));

          rl.close();
        });
      });
    });
  }
}
