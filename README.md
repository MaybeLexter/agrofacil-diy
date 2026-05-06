# 🌱 AgroFácil DIY

Web app educacional voltado para pequenos produtores rurais. Ensina a construir ferramentas e soluções de baixo custo diretamente no campo.

## Stack

- **Next.js 14** (App Router)
- **React 18**
- **Tailwind CSS**
- **Lucide React** (ícones)
- **TypeScript**

## Rodando localmente

```bash
# 1. Instale as dependências
npm install

# 2. Inicie o servidor de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

## Deploy no Vercel

1. Faça push do projeto para o GitHub
2. Importe o repositório no [Vercel](https://vercel.com)
3. Clique em **Deploy** — sem configuração adicional necessária

## Estrutura do projeto

```
agrofacil-diy/
├── app/
│   ├── globals.css       # Estilos globais + Google Fonts
│   ├── layout.tsx        # Root layout com metadata
│   └── page.tsx          # Página principal (hero + grid + modal)
├── components/
│   ├── Header.tsx        # Cabeçalho responsivo
│   ├── ToolCard.tsx      # Card de cada ferramenta
│   └── ToolModal.tsx     # Modal com materiais + passo a passo
├── lib/
│   └── data.ts           # Mock data das 10 ferramentas
├── tailwind.config.ts    # Paleta de cores customizada
└── package.json
```

## Ferramentas incluídas

1. Irrigação por gotejamento com garrafa PET
2. Composteira caseira em baldes
3. Estufa de baixo custo com canos de PVC e lona
4. Sementeira feita com rolos de papel higiênico
5. Armadilha ecológica para pragas
6. Sistema de captação de água da chuva
7. Minhocário vertical
8. Pulverizador manual adaptado
9. Nível de mangueira para curvas de nível
10. Espantalho sonoro com latinhas recicláveis
