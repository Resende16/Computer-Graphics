# CG 2024/2025

## Group T08G07

## Project Notes

### 1. Sky-Sphere

#### 1.1 Criação de uma Esfera

Nesta secção, implementámos a classe `MySphere` para gerar uma esfera unitária centrada na origem. A classe recebe o número de `slices` (divisões longitudinais) e `stacks` (divisões latitudinais por hemisfério) como parâmetros no construtor. O método `initBuffers` calcula as posições dos vértices, os vetores normais correspondentes, e as coordenadas de textura (U/S e V/T) necessárias para mapear corretamente uma textura à superfície esférica, utilizando divisões angulares. Foi adicionada uma instância de `MySphere` à cena (`this.testSphere`) para testes, texturizada como o planeta Terra.

#### 1.2 Adição de Panoramas

Para adicionar o panorama, primeiro parametrizámos a classe `MySphere` adicionando um parâmetro opcional `invert` ao construtor. Quando `true`, este parâmetro inverte a ordem dos vértices nos índices e nega os vetores normais, tornando a esfera visível pelo interior. De seguida, criámos a classe `MyPanorama`, que no seu construtor recebe uma textura e instancia uma `MySphere` invertida. Um material `CGFappearance` com componente emissiva e a textura recebida é aplicado a esta esfera. No método `display` de `MyPanorama`, a esfera é transladada para a posição atual da câmara (`this.scene.camera.position`) antes de ser desenhada com um raio de 200 unidades, criando a ilusão de um fundo infinito. Finalmente, instanciámos `MyPanorama` em `MyScene`, carregando uma textura equirretangular, e chamámos o seu método `display` no início da função `display` da cena.

![Panorama1](screenshots/cg-t08g07-proj-2a.png)
<p align="center">Figure 1: Panorama1</p>

![Panorama2](screenshots/cg-t08g07-proj-2b.png)
<p align="center">Figure 2: Panorama2</p