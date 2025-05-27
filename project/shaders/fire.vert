precision mediump float;

attribute vec3 a_position;
uniform float u_time;
uniform float u_offset;

uniform mat4 u_modelViewMatrix;
uniform mat4 u_projectionMatrix;

void main() {
    float wave = 0.1 * sin(6.0 * u_time + u_offset + a_position.x * 2.0);
    vec3 newPosition = a_position + vec3(0.0, wave, 0.0);
    gl_Position = u_projectionMatrix * u_modelViewMatrix * vec4(newPosition, 1.0);
}
