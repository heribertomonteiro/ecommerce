# E-commerce (Vue 3 + Vite + TypeScript)

Projeto front-end de um e-commerce em Vue 3 com TypeScript. Atualmente possui uma listagem simples de produtos e um carrinho, permitindo adicionar itens e visualizar quantidades.

## Tecnologias

- Vue 3
- Vite
- TypeScript
- Vue Router (dependência instalada)
- Pinia (dependência instalada)

## Estrutura (resumo)

- `src/App.vue`: tela principal (lista + carrinho)
- `src/components/`: componentes de UI (ex.: card de produto)
- `src/model/`: modelos (`Product`, `Category`, `Cart`)
- `src/router/`: rotas (quando aplicável)

## Pré-requisitos

- Node.js (conforme `package.json`: `^20.19.0 || >=22.12.0`)
- npm (ou outro gerenciador, mas os comandos abaixo usam npm)

## Como executar (passo a passo)

1) Instalar dependências:

```bash
npm install
```

2) Rodar em modo desenvolvimento (hot reload):

```bash
npm run dev
```

3) Abrir no navegador o endereço que o Vite mostrar no terminal (geralmente `http://localhost:5173`).

## Scripts úteis

### Checagem de tipos (TypeScript + Vue)

```bash
npm run type-check
```

### Build de produção

```bash
npm run build
```

### Visualizar o build localmente

```bash
npm run preview
```

### Lint/auto-fix

```bash
npm run lint
```

### Formatador

```bash
npm run format
```