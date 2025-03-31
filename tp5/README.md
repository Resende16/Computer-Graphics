# CG 2024/2025

## Group T08G07

## TP 5 Notes

Na parte 1 (exercícios 1, 2 e 3), implementamos três shaders diferentes para modificar a aparência do bule. Primeiro, criamos um vertex e fragment shader para colorir o bule em função da posição na tela - amarelo na metade superior e azul na metade inferior. Utilizamos uma variável varying para passar a posição do vértice entre os shaders. Em seguida, modificamos o shader de animação existente para criar um efeito de translação sinusoidal no eixo X, cuja amplitude depende do scaleFactor da interface. Por fim, desenvolvemos um fragment shader para converter cores em tons de cinza, aplicando a fórmula padrão de luminância (L = 0.299R + 0.587G + 0.114B).

![YellowBlue](screenshots/cg-t08g07-tp5-1a.png)
<p align="center">Figure 1: YellowBlue</p>

![Grayscale](screenshots/cg-t08g07-tp5-1b.png)
<p align="center">Figure 2: Grayscale</p>

Na parte 2 (exercícios 4, 5, 6 e 7), criamos um efeito de água no plano utilizando shaders. Adaptamos os shaders texture2 para criar novos water shaders, substituindo as texturas por waterTex.jpg e waterMap.jpg. Modificamos o vertex shader para utilizar waterMap.jpg como mapa de altura, deslocando os vértices de acordo com valores da textura. Finalmente, criamos uma animação para simular ondulação da água, variando as coordenadas de textura em função do tempo para produzir um efeito realista de movimento ondulante.

![Water](screenshots/cg-t08g07-tp5-2.png)
<p align="center">Figure 3: Water Shader</p>