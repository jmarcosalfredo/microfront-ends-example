# Microfrontends – Angular + Module Federation

Monorepo de estudo/portfólio demonstrando uma arquitetura de microfrontends com Angular 20 e Webpack Module Federation.

## Estrutura

```
microfrontends/
├── vendas/      # Host (shell) — porta 4200
├── produtos/    # Remote — porta 4201
└── grafico/     # Remote — porta 4202
```

- **vendas** é o host: carrega os remotes em tempo de execução e monta a aplicação final.
- **produtos** e **grafico** são remotes: módulos independentes, publicados e consumidos via Module Federation.

## Stack

- Angular 20
- Module Federation (`@angular-architects/module-federation`), stack Webpack (classic)
- Node.js LTS (recomendado `23.x`)

## Como rodar

Cada projeto é independente e precisa das suas próprias dependências instaladas.

```bash
# instala as dependências de cada app
cd vendas && npm install
cd ../produtos && npm install
cd ../grafico && npm install
```

Depois, em terminais separados, suba cada aplicação:

```bash
# terminal 1 — host
cd vendas
npm start

# terminal 2 — remote
cd produtos
npm start

# terminal 3 — remote
cd grafico
npm start
```

Acesse o host em `http://localhost:4200`.

## Portas

| Projeto  | Papel  | Porta |
|----------|--------|-------|
| vendas   | Host   | 4200  |
| produtos | Remote | 4201  |
| grafico  | Remote | 4202  |
