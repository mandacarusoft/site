# MandacaruSoft — Site institucional

Site institucional da MandacaruSoft, construído com React + Vite + Tailwind CSS.
A identidade visual (cores, formas e proporções) foi extraída diretamente da
logo oficial da marca — nenhuma paleta nova foi inventada.

## Paleta extraída da logo

| Papel                  | Cor       |
| ----------------------- | --------- |
| Verde principal (cacto) | `#0b2e22` |
| Laranja de destaque     | `#f7721d` |
| Laranja claro (gradiente do sol) | `#fdac6b` |
| Fundo neutro            | `#fdfcfa` |

## Estrutura do projeto

```text
src/
├── components/   # Header, Footer, Logo, Button, cards, etc.
├── sections/     # Hero, Soluções, Projetos, Sobre, Processo, CTA, Contato...
├── assets/       # Logo oficial da marca
├── hooks/        # useReveal (animações de scroll), useScrolled (header)
├── styles/       # index.css (Tailwind)
├── data/         # Conteúdo editável (nav, soluções, projetos, processo...)
├── App.jsx
└── main.jsx
```

Para editar textos, projetos ou links, altere apenas os arquivos em `src/data/`.

## Como rodar localmente

```bash
npm install
npm run dev
```

O site ficará disponível em `http://localhost:5173`.

## Build de produção

```bash
npm run build
```

Isso gera uma pasta `dist/` com o build estático, pronta para ser publicada em
qualquer servidor de arquivos estáticos.

Para conferir o build localmente antes do deploy:

```bash
npm run preview
```

## Deploy (Ubuntu + Nginx)

Arquitetura prevista:

```
Internet → mandacarusoft.com.br → Cloudflare → Servidor Ubuntu → Nginx → Build React
```

1. Gere o build: `npm run build`.
2. Envie o conteúdo da pasta `dist/` para o servidor, por exemplo em
   `/var/www/mandacarusoft/dist`.
3. Exemplo de configuração do Nginx (`/etc/nginx/sites-available/mandacarusoft`):

```nginx
server {
    listen 80;
    server_name mandacarusoft.com.br www.mandacarusoft.com.br;

    root /var/www/mandacarusoft/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

4. Ative o site e recarregue o Nginx:

```bash
sudo ln -s /etc/nginx/sites-available/mandacarusoft /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

5. Configure o certificado SSL (via Certbot ou pelo proxy da Cloudflare).

## Formulário de contato

O formulário em `src/sections/Contact.jsx` está estruturado para futuramente
enviar os dados (`nome`, `email`, `whatsapp`, `empresa`, `mensagem`) para uma
API Node.js — basta substituir o `console.log` dentro de `handleSubmit` por
uma chamada `fetch` para o endpoint desejado (ex: `POST /api/contato`).

## Redes sociais

Os links de GitHub, Instagram e LinkedIn em `src/data/nav.js` são
placeholders — atualize com as URLs reais da MandacaruSoft quando
disponíveis.
