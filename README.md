# Bolos BWA

Site responsivo da bolaria **Bolos BWA**, com cardápio de bolos, busca, lista de desejos e pedido direto pelo WhatsApp.

Visual inspirado no tema Zingo: fundo marrom-chocolate, destaque em pêssego e fonte Nunito, com títulos na fonte Pacifico.

## Recursos

- Layout responsivo (celular, tablet e computador)
- Menus montados por JavaScript (menu principal em botões, submenu do Cardápio e rodapé)
- Banner com slides automáticos e foto de fundo
- Cardápio com filtro por categoria e fotos dos produtos
- Busca com rolagem até o produto encontrado e a mensagem "Produto não localizado"
- Lista de desejos (favoritos)
- Botão "Pedir pelo WhatsApp" em cada produto
- Modo escuro por padrão e versão clara para aparelhos configurados assim

## Estrutura

```
bolos-bwa/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   ├── banner.jpg
│   ├── cardapio-de-doces.jpg
│   └── bolo-*.jpg
└── README.md
```

## Como abrir

Não precisa instalar nada. Abra o `index.html` no navegador.

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub e envie todos os arquivos desta pasta.
2. No repositório, abra **Settings > Pages**.
3. Em **Source**, escolha **Deploy from a branch**, selecione a branch `main` e a pasta `/ (root)`.
4. Salve. Em alguns minutos o site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Como editar

Tudo fica no começo do arquivo `js/main.js`:

- **Número do WhatsApp:** constante `WHATS` (formato DDI + DDD + número, sem símbolos).
- **Produtos, preços e descrições:** lista `PRODUCTS`.
- **Fotos dos produtos:** objeto `IMGS` (coloque a imagem em `images/` e aponte o caminho).
- **Menu e rodapé:** listas `MENU` e `FOOT`.
- **Textos do banner:** lista `SLIDES`.
- **Textos do blog:** lista `POSTS`.

As cores ficam no começo do `css/style.css`, nas variáveis de `:root`.

## Créditos

Desenvolvido por [Saulo Programador](https://www.sauloprogramador.com.br).
