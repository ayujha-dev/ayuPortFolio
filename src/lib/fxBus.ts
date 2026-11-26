// Shared mutable runtime state for 60fps Canvas/SVG coordination without React re-renders
export const fxRuntimeState = {
  butterflies: [
    { x: -1000, y: -1000 },
    { x: -1000, y: -1000 },
  ],
  spotlight: { x: 0.5, y: 0.5 },
};
