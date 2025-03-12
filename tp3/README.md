# CG 2024/2025

## Group T08G07

## TP 3 Notes

Na parte 1, fomos desafiados a utilizar os objetos MyTangram e MyUnitCube da última tp (tp2), fazendo algumas experiências de iluminação e estilização dos objetos. Posteriormente, declaramos as normais e criamos um novo material (Wood), adicionando à função initMaterials da cena. Por fim, aplicamos no MyTangram as várias cores diferentes para cada peça, tal como está na figura original em que nos baseamos para realizar o Tangram na tp2. Por fim, é também possivel personalizar a cor da peça do Tangram criada com o MyDiamond, sendo possivel escolher qualquer cor na Interface.

![MyTangram](screenshots/cg-t08g07-tp3-1.PNG)
<p align="center">Figure 1: UnitCube</p>

![MyTangram](screenshots/cg-t08g07-tp3-2.PNG)
<p align="center">Figure 2: Tangram</p>

No exercício 2, efetuamos a construção de um prisma com a classe MyPrism com número variável de slices e stacks (8 e 20 respetivamente, como pedido). Tivemos algumas dificuldades, nomeadamente na normalização das normais e na mudança que tivemos que fazer entre smooth e flat shading. Podemos observar que a iluminação obtida foi semelhante à do Constant Shading, dado que todos os vértices pertencentes a uma mesma face possuem normais idênticas.

![MyTangram](screenshots/cg-t08g07-tp3-3.png)
<p align="center">Figure 3: Prism</p>

No exercício 3, criamos a classe MyCylinder, tendo atenção com a simplificação dos vértices e de normais de modo a eliminar duplicados. Para além disso, as normais foram colocadas perpendiculares a cada aresta. Conseguimos observar que realmente as arestas foram suavizadas dando um aspeto curvo à superfície, obtendo assim o cilindro.

![MyTangram](screenshots/cg-t08g07-tp3-4.png)
<p align="center">Figure 4: Cylinder</p>