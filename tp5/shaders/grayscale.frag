#ifdef GL_ES
precision highp float;
#endif

varying vec2 vTextureCoord;
uniform sampler2D uSampler;

void main() {
    // Obter a cor original da textura
    vec4 color = texture2D(uSampler, vTextureCoord);
    
    // Calcular o valor de luminância (tons de cinza) usando a fórmula padrão
    // L = 0.299R + 0.587G + 0.114B
    float luminance = color.r * 0.299 + color.g * 0.587 + color.b * 0.114;
    
    // Criar uma nova cor onde todos os componentes RGB são iguais ao valor de luminância
    // Isso cria o efeito de tons de cinza, mantendo o canal alpha original
    vec4 grayscaleColor = vec4(luminance, luminance, luminance, color.a);
    
    // Aplicar a cor em tons de cinza
    gl_FragColor = grayscaleColor;
} 