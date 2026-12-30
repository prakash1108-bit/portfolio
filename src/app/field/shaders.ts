/*
 * LATENT SPACE — field shaders.
 *
 * All eight formations are computed procedurally *in the vertex shader* from a
 * per-point random seed. Nothing is precomputed on the CPU and no per-formation
 * position buffers exist: storing 8 formations x 40k points x 3 floats would be
 * ~15MB of attributes and would make morphing a CPU job.
 *
 * Instead the shader evaluates formation A and formation B for the same seed
 * and mixes them by uMix. Morphing between any two states is therefore free,
 * and the whole field is one draw call.
 */

export const FIELD_VERT = /* glsl */ `
precision highp float;

attribute vec3 aSeed;    // stable per-point randomness, 0..1

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

uniform float uTime;
uniform float uFormA;
uniform float uFormB;
uniform float uMix;
uniform float uReveal;      // 0 -> collapsed at origin, 1 -> full formation
uniform float uSize;
uniform float uOpacity;
uniform float uHeat;        // global heat floor

uniform vec3  uPointer;     // world-space pointer on the z=0 plane
uniform float uPointerOn;

uniform vec3  uQuery;       // query origin for the retrieval sequence
uniform float uGate;        // threshold radius
uniform float uGateOn;      // 0..1 blend of the gate's effect
uniform float uReject;      // 0..1 how far failed points have fallen
uniform float uDisperse;    // 0..1 outward blast (contact submit)

varying float vHeat;
varying float vAlpha;

const float TAU = 6.2831853;

vec3 hash33(vec3 p3) {
  p3 = fract(p3 * vec3(0.1031, 0.11369, 0.13787));
  p3 += dot(p3, p3.yxz + 19.19);
  return -1.0 + 2.0 * fract(vec3(p3.x + p3.y, p3.x + p3.z, p3.y + p3.z) * p3.zyx);
}

float snoise3(vec3 p) {
  const float K1 = 0.333333333;
  const float K2 = 0.166666667;
  vec3 i = floor(p + (p.x + p.y + p.z) * K1);
  vec3 d0 = p - (i - (i.x + i.y + i.z) * K2);
  vec3 e = step(vec3(0.0), d0 - d0.yzx);
  vec3 i1 = e * (1.0 - e.zxy);
  vec3 i2 = 1.0 - e.zxy * (1.0 - e);
  vec3 d1 = d0 - (i1 - K2);
  vec3 d2 = d0 - (i2 - K1);
  vec3 d3 = d0 - 0.5;
  vec4 h = max(0.6 - vec4(dot(d0, d0), dot(d1, d1), dot(d2, d2), dot(d3, d3)), 0.0);
  vec4 n = h * h * h * h * vec4(
    dot(d0, hash33(i)), dot(d1, hash33(i + i1)),
    dot(d2, hash33(i + i2)), dot(d3, hash33(i + 1.0))
  );
  return dot(vec4(31.316), n);
}

// Uniform-density point inside a sphere of radius r.
vec3 randSphere(vec3 s, float r) {
  float th = s.x * TAU;
  float ph = acos(clamp(2.0 * s.y - 1.0, -1.0, 1.0));
  float rr = r * pow(max(s.z, 0.0001), 0.33333);
  return vec3(rr * sin(ph) * cos(th), rr * sin(ph) * sin(th), rr * cos(ph));
}

/*
 * 0 diffuse   the unstructured cloud the site opens on
 * 1 orbit     a slow torus — 001 / SIGNAL
 * 2 topology  five stacked layer planes — 002, mirrors the real stack graph
 * 3 corpus    ~40 dense document clusters — 003
 * 4 ambient   a thin slab pushed to the back, so the DOM leads — 004
 * 5 drift     a long horizontal stream — 005 / TRAJECTORY
 * 6 pipeline  a channel with five constrictions — 006 / METHOD
 * 7 converge  a single dense mass — 007 / QUERY
 */
vec3 formation(float id, vec3 s) {
  if (id < 0.5) {
    return randSphere(s, 9.0) * vec3(1.35, 0.8, 1.0);
  } else if (id < 1.5) {
    float a = s.x * TAU;
    float b = s.y * TAU;
    float rr = 1.25 * sqrt(s.z);
    return vec3((4.6 + rr * cos(b)) * cos(a), rr * sin(b) * 0.75, (4.6 + rr * cos(b)) * sin(a));
  } else if (id < 2.5) {
    float layer = floor(s.x * 5.0);
    vec3 j = hash33(s * 37.0 + layer);
    return vec3(j.x * 6.8, (layer - 2.0) * 1.75 + j.y * 0.42, j.z * 3.2);
  } else if (id < 3.5) {
    float cid = floor(s.x * 40.0);
    vec3 c = hash33(vec3(cid * 1.37, 7.1, 3.3)) * vec3(8.6, 4.6, 4.0);
    return c + randSphere(hash33(s * 91.0 + cid) * 0.5 + 0.5, 0.62);
  } else if (id < 4.5) {
    vec3 j = hash33(s * 13.0);
    return vec3(j.x * 15.0, j.y * 6.5, -6.5 + abs(j.z) * 2.5);
  } else if (id < 5.5) {
    vec3 j = hash33(s * 19.0);
    float r = 1.9 * sqrt(s.y);
    float a = s.z * TAU;
    return vec3((s.x - 0.5) * 34.0, r * sin(a) * 0.62 + j.y * 0.3, r * cos(a));
  } else if (id < 6.5) {
    float x = (s.x - 0.5) * 20.0;
    // Five constrictions along the channel — the gates of the method section.
    float pinch = 0.3 + 0.7 * abs(sin(x * 0.7854));
    float r = 2.3 * pinch * sqrt(s.y);
    float a = s.z * TAU;
    return vec3(x, r * sin(a), r * cos(a));
  }
  return randSphere(s, 1.55);
}

void main() {
  vec3 pos = mix(formation(uFormA, aSeed), formation(uFormB, aSeed), uMix);

  // Continuous idle life. Cheap, GPU-side, never keyframed.
  float t = uTime * 0.12;
  pos += vec3(
    snoise3(pos * 0.13 + vec3(t, 0.0, 0.0)),
    snoise3(pos * 0.13 + vec3(0.0, t, 5.0)),
    snoise3(pos * 0.13 + vec3(9.0, 0.0, t))
  ) * 0.22;

  // ── Pointer proximity: points push away and run hot ──
  float pHot = 0.0;
  if (uPointerOn > 0.001) {
    vec2 toP = pos.xy - uPointer.xy;
    float dP = length(toP);
    float push = exp(-dP * dP * 0.11) * uPointerOn;
    pos.xy += normalize(toP + 0.0001) * push * 1.7;
    pHot = push;
  }

  // ── The gate: relevance by distance from the query vector ──
  float rel = 1.0;
  if (uGateOn > 0.001) {
    float d = length(pos - uQuery);
    rel = 1.0 - smoothstep(uGate * 0.82, uGate * 1.18, d);
    // Points that fail the threshold fall out of frame.
    pos.y -= (1.0 - rel) * uReject * 11.0;
  }
  float relevance = mix(1.0, rel, uGateOn);

  pos += normalize(pos + 0.0001) * uDisperse * 26.0;
  pos *= uReveal;

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;

  float depth = max(-mv.z, 0.1);
  gl_PointSize = clamp(uSize * (18.0 / depth), 0.6, 7.0);

  vHeat = clamp(max(max(pHot * 1.4, uHeat), mix(0.0, relevance, uGateOn)), 0.0, 1.0);
  vAlpha = uOpacity
    * uReveal
    * mix(1.0, mix(0.08, 1.0, relevance), uGateOn)
    * smoothstep(46.0, 12.0, depth);
}
`;

export const FIELD_FRAG = /* glsl */ `
precision highp float;

uniform vec3 uColdColor;
uniform vec3 uHeatColor;

varying float vHeat;
varying float vAlpha;

void main() {
  // Round, soft-edged points. Square points read as pixels, not particles.
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float edge = smoothstep(0.5, 0.12, d);

  vec3 c = mix(uColdColor, uHeatColor, vHeat);
  gl_FragColor = vec4(c, edge * vAlpha);
}
`;
