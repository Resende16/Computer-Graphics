# CG 2024/2025

## Group T08G07

## TP 4 Notes

Na parte 1 (exercícios 1, 2 e 3), exploramos a aplicação de texturas no tangram. Começamos por definir coordenadas de textura para cada peça, mapeando corretamente a imagem "tangram.png" para que cada peça ficasse com a cor correspondente. Enfrentamos alguns desafios, principalmente com o mapeamento preciso das coordenadas para cada forma geométrica, garantindo que cada peça extraísse exatamente a região de cor correta da textura. No caso do paralelogramo amarelo, tivemos que duplicar os texCoords para que a textura não ficasse dividida em dois triângulos. Outro obstáculo foi compreender a relação entre a posição dos vértices de cada peça e suas respectivas coordenadas de textura, especialmente quando se tratava de formas semelhantes como os triângulos pequenos e grandes. A implementação final permitiu que cada peça do tangram exibisse a cor correta da textura, mantendo a aparência visual do tangram original.

![MyTangram](screenshots/cg-t08g07-tp4-1.png)
<p align="center">Figure 1: Tangram</p>

