# 3d-print-flow-math

Zero-dependency TypeScript formulas powering [Almighty's free browser 3D printing calculators](https://almighty.you/tools):

- **Stadium-capsule volumetric flow (`mm3/s`) & max safe speed (`mm/s`):** Exact rounded bead cross-section (`(w - h) * h + pi * (h / 2)^2`) used by OrcaSlicer, Bambu Studio, and PrusaSlicer.
- **Klipper `rotation_distance` & Marlin `M92` E-steps:** One-line extrusion calibration math.
- **Z-axis full-step magic layer heights:** Compute exact full-step layer heights (`TR8x8` = `0.04 mm` increments) bounded to `20%..75%` of nozzle diameter.

## Free Browser 3D Printing Calculators & Tools (Zero Upload)

- [3D Printer Calibration Calculator (Marlin E-steps, Klipper rotation_distance, flow rate & shrinkage)](https://almighty.you/3d-printer-calibration-calculator)
- [3D Print Speed & Max Volumetric Flow Calculator (mm3/s, 0.2 to 1.0 mm nozzles & magic layer heights)](https://almighty.you/3d-print-speed-calculator)
- [Online G-Code Viewer & Layer Toolpath Inspector](https://almighty.you/gcode-viewer)
- [Filament Spool Remaining Calculator (15 brand tare weights)](https://almighty.you/filament-spool-remaining-calculator)
- [3D Print Filament Weight & Cost Calculator](https://almighty.you/3d-print-cost-calculator)
- [Resin 3D Print Cost & Hollowing Savings Calculator](https://almighty.you/resin-print-cost-calculator)
- [3D Print Scale Calculator & STL Rescaler](https://almighty.you/3d-print-scale-calculator)
- [STL Splitter](https://almighty.you/stl-splitter) | [STL Mesh Repair](https://almighty.you/stl-repair) | [STEP to STL](https://almighty.you/step-to-stl)
- [All 125+ Free Browser 3D Tools](https://almighty.you/tools)

## Quick Usage

```ts
import {
  capsuleBeadAreaMm2,
  maxSafeSpeedMms,
  calibrateKlipperRotationDistance,
  magicLayerHeightsMm,
} from "./src/flow-math.ts";

// 0.4 mm nozzle, 0.20 mm layer height, 0.42 mm line width on a 21 mm3/s hotend
console.log("Bead area (mm2):", capsuleBeadAreaMm2(0.42, 0.2).toFixed(4)); // 0.0754
console.log("Max safe speed (mm/s):", Math.floor(maxSafeSpeedMms(0.42, 0.2, 21))); // 278

// Requested 100 mm, measured 98.5 mm extruded
console.log("New rotation_distance:", calibrateKlipperRotationDistance(22.678, 100, 98.5)); // 22.338

// Magic layer heights for a 0.4 mm nozzle on a TR8x8 leadscrew (1.8 deg motor)
console.log("Magic layers (mm):", magicLayerHeightsMm(0.4, 8, 200));
```

## Guides

- [3D Printing Filament Cost, Spool Tracking & Calibration Guide](https://almighty.you/blog/3d-printing-filament-cost-spool-tracking-and-calibration-guide)
- [Resin 3D Printing Miniatures: Scale, Hollowing & Cost Guide](https://almighty.you/blog/resin-3d-printing-miniatures-scale-hollowing-and-cost-guide)
- [Best 3D Printers & Filament for Cosplay Helmets and Props](https://almighty.you/blog/best-3d-printers-and-filament-for-cosplay-helmets-and-props)

## License

MIT
