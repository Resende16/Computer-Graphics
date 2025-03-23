# CG 2024/2025

## Group T08G07

## TP 4 Notes

Na parte 1 (exercícios 1, 2 e 3), exploramos a aplicação de texturas no tangram. Começamos por definir coordenadas de textura para cada peça, mapeando corretamente a imagem "tangram.png" para que cada peça ficasse com a cor correspondente. Enfrentamos alguns desafios, principalmente com o mapeamento preciso das coordenadas para cada forma geométrica, garantindo que cada peça extraísse exatamente a região de cor correta da textura. No caso do paralelogramo amarelo, tivemos que duplicar os texCoords para que a textura não ficasse dividida em dois triângulos. Outro obstáculo foi compreender a relação entre a posição dos vértices de cada peça e suas respectivas coordenadas de textura, especialmente quando se tratava de formas semelhantes como os triângulos pequenos e grandes. A implementação final permitiu que cada peça do tangram exibisse a cor correta da textura, mantendo a aparência visual do tangram original.

![MyTangram](screenshots/cg-t08g07-tp4-1.png)
<p align="center">Figure 1: Tangram</p>

Na parte 2 (exercícios 4, 5, 6, 7), implementamos um cubo texturizado utilizando a classe MyUnitCubeQuad, que é construída a partir de seis instâncias de MyQuad dispostas para formar as faces do cubo. Aplicamos texturas diferentes em cada face (topo, base e laterais) para criar um bloco estilo Minecraft. Enfrentamos o desafio de manter a consistência na orientação das texturas, garantindo que cada face tivesse a textura corretamente aplicada. 

Implementamos também a opção de alternância entre filtragem LINEAR (suavizada) e NEAREST (pixelizada). Este recurso foi particularmente importante para as texturas de baixa resolução (16x16 pixels) do Minecraft, pois a filtragem LINEAR padrão causava um efeito desfocado indesejado nas texturas, enquanto a filtragem NEAREST mantém a estética pixelizada intencionalmente criada para o jogo. Adicionamos opções na interface gráfica para ativar/desativar o tipo de filtragem, permitindo a comparação visual dos diferentes resultados.

![MyCube](screenshots/cg-t08g07-tp4-2.png)
<p align="center">Figure 2: Minecraft Cube</p>