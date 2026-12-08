/**
 * Zero-dependency 3D printing calibration & slicer math in TypeScript:
 * - OrcaSlicer / Bambu Studio / PrusaSlicer stadium-capsule bead cross-section & volumetric flow (mm3/s)
 * - Klipper rotation_distance & Marlin M92 E-steps calibration
 * - Z-axis leadscrew full-step magic layer heights
 * - Resin hollow-wall shell volume estimation from mesh surface area
 */

/** Stadium-capsule cross-sectional bead area (mm2) used by modern Slic3r/PrusaSlicer/OrcaSlicer engines. */
export function capsuleBeadAreaMm2(lineWidthMm: number, layerHeightMm: number): number {
  if (lineWidthMm <= 0 || layerHeightMm <= 0) return 0;
  if (lineWidthMm < layerHeightMm) return lineWidthMm * layerHeightMm;
  return (lineWidthMm - layerHeightMm) * layerHeightMm + Math.PI * Math.pow(layerHeightMm / 2, 2);
}

/** Required hotend volumetric flow rate (mm3/s) at a given linear print speed (mm/s). */
export function volumetricFlowMm3s(lineWidthMm: number, layerHeightMm: number, speedMms: number): number {
  return capsuleBeadAreaMm2(lineWidthMm, layerHeightMm) * Math.max(0, speedMms);
}

/** Maximum safe linear print speed (mm/s) before outrunning a hotend's max volumetric flow ceiling (mm3/s). */
export function maxSafeSpeedMms(lineWidthMm: number, layerHeightMm: number, maxHotendFlowMm3s: number): number {
  const area = capsuleBeadAreaMm2(lineWidthMm, layerHeightMm);
  return area > 0 ? maxHotendFlowMm3s / area : 0;
}

/** Calibrated Marlin M92 E-steps/mm from a requested extrusion test (e.g. 100 mm). */
export function calibrateMarlinEsteps(currentEsteps: number, requestedMm: number, actualExtrudedMm: number): number {
  if (actualExtrudedMm <= 0) return currentEsteps;
  return Number(((currentEsteps * requestedMm) / actualExtrudedMm).toFixed(2));
}

/** Calibrated Klipper extruder rotation_distance from a requested extrusion test. */
export function calibrateKlipperRotationDistance(
  currentRotationDistance: number,
  requestedMm: number,
  actualExtrudedMm: number,
): number {
  if (requestedMm <= 0) return currentRotationDistance;
  return Number(((currentRotationDistance * actualExtrudedMm) / requestedMm).toFixed(3));
}

/** Full-step Z magic layer heights within safe 20%..75% nozzle diameter bounds. */
export function magicLayerHeightsMm(nozzleMm: number, leadMm = 8, stepsPerRev = 200): number[] {
  const step = leadMm / stepsPerRev;
  const minH = nozzleMm * 0.2 - 1e-6;
  const maxH = nozzleMm * 0.75 + 1e-6;
  const out: number[] = [];
  for (let k = 1; k <= 40; k += 1) {
    const h = Number((k * step).toFixed(3));
    if (h >= minH && h <= maxH) out.push(h);
  }
  return out;
}
