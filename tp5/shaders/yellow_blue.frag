#ifdef GL_ES
precision highp float;
#endif

varying vec4 vPosition;

void main() {
    // Normalizar as coordenadas para o intervalo [0,1]
    // Dividir por w para obter a coordenada de perspectiva correta
    float normalizedY = (vPosition.y / vPosition.w + 1.0) / 2.0;
    
    // Amarelo na metade superior, azul na metade inferior
    if (normalizedY > 0.5) {
        gl_FragColor = vec4(1.0, 1.0, 0.0, 1.0); // Amarelo (RGB: 1,1,0)
    } else {
        gl_FragColor = vec4(0.0, 0.0, 1.0, 1.0); // Azul (RGB: 0,0,1)
    }
} 