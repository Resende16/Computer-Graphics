# CG 2024/2025

## Group T08G07

## Project Notes

### 1. Sky-Sphere

#### 1.1 Criação de uma Esfera

Nesta secção, implementámos a classe `MySphere` para gerar uma esfera unitária centrada na origem. A classe recebe o número de `slices` (divisões longitudinais) e `stacks` (divisões latitudinais por hemisfério) como parâmetros no construtor. O método `initBuffers` calcula as posições dos vértices, os vetores normais correspondentes, e as coordenadas de textura (U/S e V/T) necessárias para mapear corretamente uma textura à superfície esférica, utilizando divisões angulares. Foi adicionada uma instância de `MySphere` à cena (`this.testSphere`) para testes, texturizada como o planeta Terra.

#### 1.2 Adição de Panoramas

Para adicionar o panorama, primeiro parametrizámos a classe `MySphere` adicionando um parâmetro opcional `invert` ao construtor. Quando `true`, este parâmetro inverte a ordem dos vértices nos índices e nega os vetores normais, tornando a esfera visível pelo interior. De seguida, criámos a classe `MyPanorama`, que no seu construtor recebe uma textura e instancia uma `MySphere` invertida. Um material `CGFappearance` com componente emissiva e a textura recebida é aplicado a esta esfera. No método `display` de `MyPanorama`, a esfera é transladada para a posição atual da câmara (`this.scene.camera.position`) antes de ser desenhada com um raio de 200 unidades, criando a ilusão de um fundo infinito. Finalmente, instanciámos `MyPanorama` em `MyScene`, carregando uma textura equirretangular, e chamámos o seu método `display` no início da função `display` da cena.

![Panorama1](screenshots/cg-t08g07-proj-1a.png)
<p align="center">Figure 1a: Panorama1</p>

![Panorama2](screenshots/cg-t08g07-proj-1b.png)
<p align="center">Figure 1b: Panorama2</p>

### 2. Edifício de Bombeiros

#### 2.1 Classe MyWindow

Nesta secção, foi criada a classe `MyWindow`, responsável pela representação de janelas através de texturas. Cada instância da `MyWindow` pode ser usada por múltiplos andares e módulos. A textura é aplicada sobre um retângulo plano, utilizando coordenadas de textura adequadas à imagem fornecida.

#### 2.2 Classe MyBuilding

A classe `MyBuilding` representa o edifício de bombeiros completo, composto por três módulos verticais adjacentes: dois laterais e um central mais alto. O módulo central também contém um heliporto no teto. 

![MyBuilding](screenshots/cg-t08g07-proj-2.PNG)
<p align="center">Figure 2: Edificio dos Bombeiros</p>

### 3. Árvores e Floresta

#### 3.1 Classe MyTree

A classe `MyTree` representa uma árvore com altura variável, podendo ser usada para criar florestas. A árvore é composta por um tronco e uma copa. O tronco é um cilindro com um retângulo superior para representar a base. 

![MyTree](screenshots/cg-t08g07-proj-3.PNG)
<p align="center">Figure 3: Floresta</p>

### 4. Helicóptero

#### 4.1 Classe MyHeli

A classe `MyHeli` representa um helicóptero feito com algumas figuras geométricas anteriores. O Helicóptero está inicializado no topo do edificio dos bombeiros, no heliponto, podendo ser controlado com as setas do teclado e podendo viajar por todo o plano. 

![MyHeli](screenshots/cg-t08g07-proj-4.PNG)
<p align="center">Figure 4: Helicóptero</p>

![MyHeli](screenshots/cg-t08g07-proj-5.PNG)
<p align="center">Figure 5: Helicóptero Controlável</p>

### 5. Água e Incêndio

#### 4.1 Classe MyLake e MyFire

A classe `MyLake` representa um lago feito com um retângulo plano e com uma textura de água. A classe `MyFire` representa um incêndio feito a partir de cones vermelhos a partir da classe `MyCone`. O incêndio está inicializado junto às árvores da floresta.

![MyLake](screenshots/cg-t08g07-proj-6.PNG)
<p align="center">Figure 6: Água e Incêndio</p>

