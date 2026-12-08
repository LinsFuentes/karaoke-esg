# Karaokê ESG

Catálogo digital de consulta de músicas da Escola Superior de Guerra. Projeto estático: HTML, CSS, JavaScript e JSON, sem banco de dados ou servidor de aplicação.

## Conteúdo

- `index.html`: página de consulta.
- `style.css`: identidade visual responsiva.
- `app.js`: pesquisa local por cantor, título ou código.
- `songs.json`: catálogo unificado extraído das listas PDF Nacional e Internacional.
- `assets/`: imagens fornecidas para a identidade visual.

O catálogo possui **9.610 registros**: 5.473 nacionais e 4.137 internacionais. Os campos são `category`, `att`, `artist`, `code`, `title` e `raw`. O campo `att` preserva a coluna ATT do PDF original. Os códigos são strings para manter zeros à esquerda.

**Observação sobre a fonte:** há um registro internacional (Celeste, código `26818`) cujo campo de música está vazio na tabela do PDF original. O registro foi mantido para não perder o código. Também foi preservada uma repetição existente na lista nacional (código `31558`), sem deduplicação automática.

## Publicar gratuitamente no GitHub Pages

1. Entre em https://github.com e crie um repositório novo, por exemplo `karaoke-esg`.
2. Deixe o repositório como **Public**. Não precisa adicionar README, licença ou `.gitignore` na criação.
3. Descompacte este projeto no computador.
4. Dentro do repositório, envie os arquivos e a pasta `assets` para a raiz. A estrutura deve ficar assim:

   ```text
   karaoke-esg/
   ├── index.html
   ├── style.css
   ├── app.js
   ├── songs.json
   └── assets/
       ├── fundo-tempo.webp
       ├── logo-esg-branco.webp
       └── esg-silhueta-cinza.webp
   ```

5. No GitHub, abra **Settings → Pages**.
6. Em **Build and deployment**, selecione **Deploy from a branch**.
7. Escolha a branch `main` e a pasta `/ (root)`, depois clique em **Save**.
8. Aguarde a publicação. O endereço será semelhante a `https://SEU-USUARIO.github.io/karaoke-esg/`.

## Atualizar o catálogo

Edite `songs.json` e mantenha cada música neste formato:

```json
{
  "category": "Nacionais",
  "att": "01",
  "artist": "CHICLETE COM BANANA",
  "code": "09517",
  "title": "POSSO SENTIR",
  "raw": "CHICLETE COM BANANA 09517 POSSO SENTIR"
}
```

O arquivo precisa continuar sendo um array JSON válido. Mantenha `code` como texto entre aspas. Depois de enviar a alteração ao GitHub, o Pages publica a nova versão automaticamente.

## Desempenho e uso no celular

A página baixa o JSON uma vez e faz a pesquisa no próprio navegador. O texto de busca é normalizado para aceitar diferenças de acentuação e maiúsculas/minúsculas. A lista mostra 60 resultados por vez e carrega mais sob demanda, evitando inserir milhares de cartões no celular de uma só vez.

Não há dependência de banco de dados, API ou serviço pago. A primeira abertura precisa baixar `songs.json`; depois, o navegador pode reaproveitar o cache. Para compartilhar, use o endereço publicado no QR Code.
