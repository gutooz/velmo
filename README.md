# Velmo Black Landing Page

Landing page estática reformulada para Velmo Black, criada a partir da análise do site oficial de referência em 02/07/2026.

## Como executar

```powershell
python -m http.server 4173
```

Acesse:

```text
http://127.0.0.1:4173/
```

Também é possível abrir `index.html` diretamente no navegador, pois o projeto não depende de build.

## Arquivos principais

- `index.html`: estrutura, conteúdo, SEO, FAQ estruturado e links oficiais.
- `styles.css`: identidade visual, responsividade, animações e estados.
- `script.js`: menu mobile, abas, seletor de sabor, renderização dos combos, FAQ e galeria.
- `.backup-before-redesign/README.txt`: registro do backup inicial. A pasta original estava vazia.

## Pendências reais

- Inserir imagens oficiais autorizadas do produto, combos, galeria, formas de pagamento e selos realmente comprovados.
- Confirmar juridicamente alegações relacionadas a ANVISA, contraindicações e garantias antes de ampliar textos comerciais.
- Validar no checkout oficial se preços, frete e disponibilidade permanecem iguais.

## Validação feita

- Layout testado em 360px, 390px, 768px e 1440px.
- Sem rolagem horizontal nos viewports testados.
- Menu mobile, FAQ, abas, seletor de sabor e lightbox funcionando.
- Links de WhatsApp, política, termos e rastreamento preservados.
- Botões de checkout mantêm os domínios e IDs reais extraídos do site de referência.
