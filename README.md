# Portfólio de Landing Pages

Três projetos front-end conceituais criados para demonstrar direção visual, responsividade e interações em landing pages de pequenos negócios.

**[Abrir a vitrine publicada](https://sana-dev-x.github.io/portfolio-landing-pages/)**

Links diretos: [FIO Barbearia](https://sana-dev-x.github.io/portfolio-landing-pages/#/barbearia) · [Mesa 12](https://sana-dev-x.github.io/portfolio-landing-pages/#/restaurante) · [PICO Sorveteria](https://sana-dev-x.github.io/portfolio-landing-pages/#/sorveteria)

## Demonstrações

| Projeto | Rota | Destaques |
| --- | --- | --- |
| Vitrine | `/#/` | Apresentação dos três estudos |
| FIO Barbearia | `/#/barbearia` | Serviços e simulador de agendamento, sem reservas reais |
| Mesa 12 | `/#/restaurante` | Cardápio com categorias acessíveis e download em texto |
| PICO Sorveteria | `/#/sorveteria` | Montador de copo com até três sabores e cálculo ilustrativo |

Todas as marcas, informações comerciais, preços e interações de simulação são fictícios. Não há backend, coleta de dados, checkout ou integração de agendamento.

## Executar localmente

Requisitos: Node.js 20.19+ ou 22.12+ e npm.

```bash
npm install
npm run dev
```

Abra o endereço informado pelo Vite. Para definir host e porta:

```bash
npm run dev -- --host 127.0.0.1 --port 7100
```

## Build de produção

```bash
npm run build
npm run preview
```

O build é gerado em `dist`. O projeto usa `base: './'` e roteamento por hash para funcionar em um subdiretório do GitHub Pages sem configuração de rewrite.

## Tecnologias

- React 19 e TypeScript
- Vite
- React Router com `HashRouter`
- Tailwind CSS e CSS responsivo próprio
- Lucide React
- Fontes locais: DM Sans, Barlow Condensed, Fraunces e Sora

## Publicação

O workflow em `.github/workflows/deploy.yml` compila e publica `dist` no GitHub Pages a cada push na branch `main`. Nas configurações do repositório, em **Pages → Build and deployment → Source**, selecione **GitHub Actions**.

## Créditos

As fotografias são usadas sob a licença Unsplash. Autores e links estão em [CREDITS.md](./CREDITS.md). As licenças das fontes são distribuídas pelos respectivos pacotes `@fontsource` no npm.
