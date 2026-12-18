/** Shared, mutable scroll state. GSAP writes it; the Three.js loop reads it every frame. */
export type StoryState = {
  lid: number; // 0 closed .. 1 fully open
  ry: number; // laptop yaw (radians)
  rx: number; // laptop pitch
  px: number; // laptop x offset in "viewport units" (-1 left .. 1 right)
  py: number; // laptop y offset
  zoom: number; // 0 wide .. 1 close on the screen
  glow: number; // screen light intensity
  proj: number; // project index as a float; fractional part crossfades to the next
  wp: number; // wallpaper index as a float
  vis: number; // 1 visible .. 0 hidden
  mode: number; // 0 idle/hero, 1 about, 2 skills, 3 projects, 4 contact
};

export const story: StoryState = { lid: 0, ry: 0.5, rx: 0, px: 1.0, py: -0.05, zoom: 0, glow: 0.35, proj: 0, wp: 0, vis: 1, mode: 0 };
