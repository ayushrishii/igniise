export const orbVertexShader = `
precision highp float;

attribute vec3 aPosition;
attribute float aSeed;
attribute float aTip;
attribute vec4 aColour;

uniform vec2 uSize;
uniform vec2 uCenter;
uniform vec2 uRotation;
uniform vec3 uPointer;
uniform float uTime;
uniform vec2 uEnter;
uniform vec4 uImpacts[4];
uniform vec3 uHitDirections[4];
uniform float uDebris;
uniform vec4 uBurst;
uniform vec3 uBurstDirection;
uniform vec2 uBurstRotation;
uniform float uBurstSpin;
uniform float uShell;
uniform float uCloud;
uniform float uBlur;
uniform float uDotSize;
uniform float uDotBrightness;
uniform vec3 uShade;
uniform vec3 uLight;
uniform vec3 uImpact;
uniform float uDpr;

varying vec3 vColour;
varying float vAlpha;
varying float vBlur;

mat3 rotateX(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c);
}

mat3 rotateY(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}

vec3 rotatePoint(vec3 point, vec2 rotation) {
  return rotateY(rotation.x) * rotateX(rotation.y) * point;
}

void main() {
  vec3 origin = aPosition;
  float pointSize = (1.7 + aSeed * 0.9) * uDpr * uDotSize;
  float alpha = 1.0;
  float blur = uBlur;
  float blush = 0.0;
  float shock = 0.0;
  float flight = 0.0;

  if (uDebris > 0.5) {
    flight = clamp((uTime - uBurst.x) / max(uBurst.z, 0.001), 0.0, 1.0);
    vec3 tangent = cross(normalize(uBurstDirection + vec3(0.001)), normalize(origin + vec3(0.002)));
    tangent = normalize(tangent + vec3(aSeed - 0.5, 0.35, 0.5 - aSeed) * 0.35);
    float speed = 0.35 + aSeed * 1.25;
    origin = rotatePoint(origin, uBurstRotation);
    origin += tangent * speed * flight * uBurst.w;
    origin += normalize(uBurstDirection + vec3(0.001)) * flight * 0.42;
    origin.y -= uBurst.w * flight * flight * 0.025;
    origin = rotateY(uBurstSpin * flight) * origin;
    pointSize = (1.2 + aSeed * 1.4) * uDpr;
    alpha *= (1.0 - exp(-flight * 30.0)) * (1.0 - smoothstep(0.62, 1.0, flight));
    if (uTime < uBurst.x || uTime > uBurst.x + uBurst.z) alpha = 0.0;
  } else {
    for (int i = 0; i < 4; i++) {
      float age = uTime - uImpacts[i].z;
      if (age >= 0.0 && age < 6.0) {
        float angularDistance = acos(clamp(dot(normalize(aPosition), normalize(uHitDirections[i])), -1.0, 1.0));
        float phase = angularDistance - age * 1.9;
        float wave = cos(phase * 15.0) * exp(-phase * phase / 0.055) * (1.0 - exp(-age * 45.0)) * exp(-age * 1.15) * uImpacts[i].w;
        shock += wave;
        blush += abs(wave);
      }
    }
    origin = normalize(origin) * (1.0 + shock * 0.13);
  }

  float entrance = mix(uEnter.x, uEnter.y, aColour.a);
  origin *= (0.78 + entrance * 0.22) * mix(1.0, 1.3, uShell);
  origin += sin(origin.x * 11.0 + origin.y * 7.0 + uTime * 0.7) * 0.006;
  float interior = (1.0 - step(aTip, 0.001)) * (1.0 - step(0.999, aTip));
  origin.xy += vec2(sin(aTip * 19.0 + uTime * 0.35), cos(aTip * 23.0 + uTime * 0.3)) * interior * 0.004;

  vec3 p = rotatePoint(origin, uRotation);
  float radiusScale = min(uSize.x * 0.29, uSize.y * 0.275);
  vec2 center = uSize * uCenter;
  vec2 cursor = (uPointer.xy - center) / max(radiusScale, 0.001);
  float d2 = dot((p.xy - cursor) * radiusScale, (p.xy - cursor) * radiusScale);
  float front = smoothstep(-0.1, 0.4, p.z);
  float hover = exp(-d2 / 6500.0) * uPointer.z * front;
  p.z -= hover * 0.09;

  if (uCloud > 0.5) {
    p.xy += vec2(sin(aSeed * 91.0 + uTime), cos(aSeed * 73.0 + uTime * 0.8)) * hover * 0.018;
    alpha *= hover * 0.32;
    pointSize *= 0.65;
  }

  float lighting = clamp(0.52 - p.x * 0.48 + p.y * 0.32, 0.08, 1.0);
  float edge = pow(max(1.0 - abs(p.z), 0.0), 3.0);
  float mottling = 0.5 + 0.5 * sin(aSeed * 127.0 + p.x * 13.0 + p.y * 9.0);
  float rimLight = edge * (0.35 + lighting * 0.65);
  float lowerRightShadow = smoothstep(-0.2, 0.95, p.x - p.y) * (1.0 - front);
  alpha *= (0.035 + rimLight * 0.95 + front * (0.16 + mottling * 0.25));
  alpha *= 1.0 - lowerRightShadow * 0.92;
  alpha *= entrance;
  alpha *= 1.0 + hover * front * 0.9;

  if (uShell > 0.5) {
    float visibility = step(0.76, fract(aSeed * 13.73));
    alpha *= visibility * 0.085;
    blur = max(blur, 1.3 - smoothstep(0.55, 1.3, p.z));
    pointSize *= 1.0 + blur * 2.2;
  }

  vec3 colour = mix(uShade, uLight, lighting) * aColour.rgb;
  colour = mix(colour, uImpact, clamp(blush * 0.45, 0.0, 1.0));
  colour = mix(colour, uLight, hover * 0.22);
  vColour = colour * uDotBrightness;
  vAlpha = alpha;
  vBlur = clamp(blur, 0.0, 1.0);

  vec2 screen = center + p.xy * radiusScale;
  gl_Position = vec4(screen.x / uSize.x * 2.0 - 1.0, 1.0 - screen.y / uSize.y * 2.0, 0.0, 1.0);
  gl_PointSize = max(0.0, pointSize);
}
`;

export const orbFragmentShader = `
precision highp float;

varying vec3 vColour;
varying float vAlpha;
varying float vBlur;

void main() {
  if (vAlpha < 0.003) discard;
  float distanceFromCenter = length(gl_PointCoord - 0.5);
  float core = 1.0 - smoothstep(0.25, 0.5, distanceFromCenter);
  float bokeh = exp(-distanceFromCenter * distanceFromCenter * 5.0) * (1.0 - smoothstep(0.35, 0.5, distanceFromCenter));
  float shape = mix(core, bokeh, vBlur);
  float alpha = vAlpha * shape;
  if (alpha < 0.003) discard;
  gl_FragColor = vec4(vColour * alpha, alpha);
}
`;
