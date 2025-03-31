#ifdef GL_ES
precision highp float;
#endif

varying vec2 vTextureCoord;

uniform sampler2D uSampler;
uniform sampler2D uSampler2;
uniform float timeFactor;

void main() {
    // Usar a textura base sem modificações
    vec4 color = texture2D(uSampler, vTextureCoord);
    
    gl_FragColor = color;
} 