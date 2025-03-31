#ifdef GL_ES
precision highp float;
#endif

varying vec2 vTextureCoord;

uniform sampler2D uSampler;  // waterTex.jpg
uniform sampler2D uSampler2; // waterMap.jpg
uniform float timeFactor;    // Fator de tempo para animação

void main() {
    // Obtém a cor da textura principal (waterTex) com as coordenadas animadas
    vec4 color = texture2D(uSampler, vTextureCoord);
    
    // Obtém a cor do mapa de altura (waterMap) com as coordenadas animadas
    vec4 map = texture2D(uSampler2, vTextureCoord);
    
    // Efeito de ondulação na cor baseado no mapa e no tempo
    float intensity = map.r;
    
    // Adiciona um efeito de cor especial para simular reflexos na água
    // Aumenta o azul e adiciona um pouco de brilho (branco) em algumas áreas
    if (intensity < 0.5) {
        // Áreas mais escuras ficam mais azuladas
        color.b *= 1.2;
        color.r *= 0.8;
        
        // Adiciona um efeito de reflexo baseado no tempo
        float highlight = sin(timeFactor * 0.05 + vTextureCoord.s * 10.0 + vTextureCoord.t * 8.0) * 0.1;
        if (highlight > 0.08) {
            color.rgb += vec3(highlight);
        }
    }
    
    gl_FragColor = color;
} 