/*
 * The field's entire public API.
 *
 * Section components never import OGL. They mutate this plain object — usually
 * from a ScrollTrigger onUpdate — and the render loop reads it once per frame.
 * Deliberately not React state: driving 40k points through a re-render at
 * 60fps would be absurd, and none of this belongs in the component tree.
 */

export const FORMATION = {
  diffuse: 0,
  orbit: 1,
  topology: 2,
  corpus: 3,
  ambient: 4,
  drift: 5,
  pipeline: 6,
  converge: 7,
} as const;

export type FormationName = keyof typeof FORMATION;

export interface FieldState {
  /** Formation being morphed from / to, and the 0–1 blend between them. */
  formA: number;
  formB: number;
  mix: number;

  /** Ignition. 0 collapses every point to the origin. */
  reveal: number;
  opacity: number;
  /** Global heat floor — lifts the whole field toward orange. */
  heat: number;

  /** Pointer position in normalized device coords, plus its influence. */
  pointerX: number;
  pointerY: number;
  pointerOn: number;

  /** Retrieval sequence. */
  queryX: number;
  queryY: number;
  queryZ: number;
  gate: number;
  gateOn: number;
  reject: number;

  /** Outward blast used once, on contact-form submit. */
  disperse: number;

  /** Camera. */
  camZ: number;
  camY: number;
  rotY: number;
}

export const field: FieldState = {
  formA: FORMATION.diffuse,
  formB: FORMATION.diffuse,
  mix: 0,
  reveal: 0,
  opacity: 1,
  heat: 0,
  pointerX: 0,
  pointerY: 0,
  pointerOn: 0,
  queryX: 0,
  queryY: 0,
  queryZ: 0,
  gate: 3,
  gateOn: 0,
  reject: 0,
  disperse: 0,
  camZ: 17,
  camY: 0,
  rotY: 0,
};

/**
 * Set the pair of formations currently being interpolated.
 * `t` is the 0–1 position between them, normally a ScrollTrigger progress.
 */
export function morph(from: FormationName, to: FormationName, t: number) {
  field.formA = FORMATION[from];
  field.formB = FORMATION[to];
  field.mix = t < 0 ? 0 : t > 1 ? 1 : t;
  requestRender();
}

/** Snap to a single formation with no interpolation. */
export function setFormation(name: FormationName) {
  field.formA = FORMATION[name];
  field.formB = FORMATION[name];
  field.mix = 0;
  requestRender();
}

/*
 * Under prefers-reduced-motion the render loop does not run. Anything that
 * changes the field's state asks for exactly one frame instead, so the
 * reduced-motion build still shows the correct static formation per section
 * without ever animating.
 */
let renderRequest = 0;
export function requestRender() {
  renderRequest++;
}
export function consumeRenderRequest(): number {
  const n = renderRequest;
  renderRequest = 0;
  return n;
}
