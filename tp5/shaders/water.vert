attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uNMatrix;
uniform sampler2D uSampler2; // waterMap.jpg
uniform float timeFactor; // Fator de tempo para animação

varying vec2 vTextureCoord;

void main() {
    // Animar as coordenadas de textura com base no tempo
    // Adicionamos um deslocamento sinusoidal que varia com o tempo
    vec2 movingCoords = aTextureCoord;
    
    // Deslocamento em X = uma função senoidal do tempo + coordenada original
    movingCoords.s = aTextureCoord.s + sin(timeFactor * 0.05) * 0.02;
    // Deslocamento em Y = uma função cossenoidal do tempo + coordenada original
    movingCoords.t = aTextureCoord.t + cos(timeFactor * 0.05) * 0.02;
    
    // Obter a cor do mapa de altura (waterMap) nas coordenadas de textura animadas
    vec4 heightColor = texture2D(uSampler2, movingCoords);
    
    // Calcular o deslocamento no eixo Y baseado no componente vermelho do mapa
    // Adicionamos uma oscilação temporal para aumentar o efeito de ondulação
    float heightDisplacement = heightColor.r * 0.2 + sin(timeFactor * 0.1 + aVertexPosition.x * 3.0) * 0.05;
    
    // Criar uma cópia da posição do vértice e aplicar o deslocamento no eixo Y
    vec3 displacedPosition = aVertexPosition;
    displacedPosition.y = displacedPosition.y + heightDisplacement;
    
    // Calcular a posição final do vértice com o deslocamento
    gl_Position = uPMatrix * uMVMatrix * vec4(displacedPosition, 1.0);

    // Passar as coordenadas de textura animadas para o fragment shader
    vTextureCoord = movingCoords;
} 