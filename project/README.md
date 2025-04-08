# CG 2024/2025

## Group T08G07

## Project Notes

### 1. Sky-Sphere

#### 1.1 Criação de uma Esfera

Nesta secção, implementámos a classe `MySphere` para gerar uma esfera unitária centrada na origem. A classe recebe o número de `slices` (divisões longitudinais) e `stacks` (divisões latitudinais por hemisfério) como parâmetros no construtor. O método `initBuffers` calcula as posições dos vértices, os vetores normais correspondentes, e as coordenadas de textura (U/S e V/T) necessárias para mapear corretamente uma textura à superfície esférica, utilizando divisões angulares. Foi adicionada uma instância de `MySphere` à cena (`this.testSphere`) para testes, texturizada como o planeta Terra.
