/** What the 3D shirt needs for one scroll stop: cloth colour, placement and camera. */
export interface GarmentPose {
  colorHex: string;
  sheenHex: string;
  normalScale: number;
  /** Horizontal offset in world units. */
  shirtX: number;
  /** Base Y rotation in radians. */
  rotY: number;
  /** Base X tilt in radians. */
  rotX: number;
  /** Camera position [x, y, z]. */
  camPos: [number, number, number];
  /** Camera lookAt target [x, y, z]. */
  camTarget: [number, number, number];
}
