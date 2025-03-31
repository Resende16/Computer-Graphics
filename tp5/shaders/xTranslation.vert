attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uNMatrix;
uniform float timeFactor;
uniform float normScale;

varying vec2 vTextureCoord;
uniform sampler2D uSampler2;

void main() {
    // Definindo um offset baseado em uma onda sinusoidal para o eixo X
    // normScale controla a amplitude da onda
    // O multiplicador 0.1 é usado para suavizar o efeito
    // sin(timeFactor) cria a oscilação entre -1 e 1
    vec3 offset = vec3(normScale * 0.1 * sin(timeFactor), 0.0, 0.0);
    
    // Aplicar o offset à posição do vértice
    vec3 newPosition = aVertexPosition + offset;
    
    // Passando a coordenada de textura para o fragment shader
    vTextureCoord = aTextureCoord;
    
    // Calculando a posição final do vértice
    gl_Position = uPMatrix * uMVMatrix * vec4(newPosition, 1.0);
} 