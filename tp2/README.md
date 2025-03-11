# CG 2024/2025

## Group T08G07

## TP 2 Notes

- No exercício 2, utilizando as figuras já criadas anteriormente, criamos um objeto `MyTangram`. Para isso, usamos tranformações geométricas como a translação e a rotação. No início tentamos fazer com scale e apenas um triângulo mas rapidamente percebemos que não era esse o objetivo e em vez disso usamos os três triângulos já criados anteriormente no TP1. Houve algumas dificuldades com o cálculo dos valores a utilizar, devido a diagonais, por exemplo. É de notar que adicionamos algumas cores só para as figuras se distinguirem melhor e que algumas figuras não estão tão visivéis por causa da aplicação de rotações (e consequentemente da luz que incide na figura), mas não nos preocupamos com isso

![MyTangram](screenshots/cg-t08g07-tp2-1.png)
<p align="center">Figure 1: Tangram</p>


- No exercicio 3, criamos um objeto MyUnitCube, que foi inicialmente criado na origem e sujeito a algumas translações. De seguida, foi posicionado por trás da figura Tangram, servindo como uma base. Como último requisito, ficou com o vértice superior esquerdo na origem (0,0,0). Foi também adicionado um botão de display, para escolher a visibilidade ou não do cubo, tal como já foi feito com o Tangram no exercicio 2.

![MyUnitCube](screenshots/cg-t08g07-tp2-2.png)
<p align="center">Figure 2: MyUnitCube</p>

- No exercicio 4, criamos uma classe MyQuad a partir da qual criamos também um objeto MyUnitCubeQuad. Este objeto é semelhante ao MyUnitCube do exercicio 3, porém construido de maneira diferente. No MyUnitCubeQuad, ao contrário do MyUnitCube, desenhamos face a face, com a ajuda da classe MyQuad. Também foi adicionado um botão de display, para escolher a visibilidade ou não do cubo, sendo possivel ver também a diferença entre os dois cubos.

![MyUnitCubeQuad](screenshots/cg-t08g07-tp2-3.png)
<p align="center">Figure 2: MyUnitCubeQuad</p>


