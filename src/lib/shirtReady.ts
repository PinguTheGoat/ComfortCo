let markReady: () => void = () => {};

/** Resolves once the 3D shirt has been drawn for the first time (or has failed to load). */
export const shirtReady = new Promise<void>((resolve) => {
  markReady = resolve;
});

export function markShirtReady() {
  markReady();
}
