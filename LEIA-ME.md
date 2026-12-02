# Site Dobefrio Ar Condicionado

Site estático (HTML + CSS + JS, sem dependências), pronto para publicar em qualquer hospedagem: Hostinger, Netlify, Vercel, cPanel e outras.

## Como publicar
1. Envie **todo o conteúdo desta pasta** para a raiz do domínio (`public_html` ou equivalente).
2. As URLs amigáveis (`/servicos/pmoc/`) funcionam porque cada página é uma pasta com `index.html`.
3. Configure `404.html` como página de erro, se a hospedagem pedir.
4. No Google Search Console, envie `https://www.dobefrio.space/sitemap.xml`.

> Se o domínio final for outro, troque `https://www.dobefrio.space` em todos os arquivos, inclusive no `sitemap.xml` e no `robots.txt`.

## Integrações já instaladas
- **Formulário LeadConnector**: o `<iframe>` está dentro de cada bloco `.form-embed` e o `form_embed.js` é carregado uma vez no fim de cada página com formulário. Ele aparece na Home (no hero e perto do fim), em Orçamento, Contato, todas as páginas de serviço, as páginas regionais, Sobre, Avaliações e nos artigos do blog.
- **Widget de chat**: o script está no fim de todas as páginas, entre os comentários `WIDGET DE CHAT`. O balão fica no canto inferior direito. A barra de CTA do celular deixa esse espaço livre (`--chat-safe` no CSS) e, no desktop, o botão flutuante de orçamento fica no canto esquerdo.

## Estrutura (27 páginas indexáveis)
- `/`: Home, "Ar Condicionado em Hortolândia"
- `/sobre/`, `/servicos/`, `/orcamento/`, `/avaliacoes/`, `/contato/`
- `/servicos/instalacao-de-ar-condicionado/`: página pilar
- `/servicos/pmoc/`, `/servicos/limpeza-e-manutencao-de-ar-condicionado/`, `/servicos/vrf-vrv/`, `/servicos/projetos-de-climatizacao/`
- `/blog/` e 3 artigos
- 12 páginas regionais `/ar-condicionado-em-{cidade}/`: Sumaré, Nova Odessa, Paulínia, Monte Mor, Campinas, Americana, Santa Bárbara d'Oeste, Cosmópolis, Indaiatuba, Valinhos, Elias Fausto e Jaguariúna (todas a até 30 km da sede)

## Conferir antes de publicar
- **Fotos reais**: as imagens são ilustrações em SVG. Troque por fotos reais de obras, equipe e fachada em WebP, com até cerca de 200 KB cada, mantendo os textos `alt`.
- **Logo**: o logo é um floco de neve provisório. Substitua pelo logo oficial no HTML do cabeçalho e do rodapé.
- **Avaliações**: os 3 depoimentos são avaliações reais do Google, publicadas sem nome. Para usar nome e foto, peça autorização aos clientes.
- **Nota no Google**: 4,2 com 126 avaliações (dez/2026). Atualize esses números de tempos em tempos.
- **Credenciais**: o site não cita certificações, garantias nem ART porque nenhuma foi encontrada nas fontes. Se a empresa tiver, vale incluir.
