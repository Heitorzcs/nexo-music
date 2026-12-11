# Publicar o NEXO MUSIC gratuitamente

O GitHub Pages hospeda este site estático gratuitamente em um repositório GitHub. Ele fornece HTTPS, então o login Google pode funcionar depois que a origem for cadastrada no Google Cloud.

## Publicação pelo navegador

1. Crie uma conta em [github.com](https://github.com/) ou entre na sua conta.
2. Clique em **New repository**.
3. Use um nome como `nexo-music`.
4. Escolha **Public** para usar o GitHub Free.
5. Crie o repositório.
6. Clique em **Add file → Upload files**.
7. Envie todos os arquivos desta pasta, incluindo `index.html`, `vip.css`, `portable-mode.css`, `portable-access.js`, `google-config.js`, `google-drive-sync.js`, `social-export.js` e `playlist-module.js`.
8. Clique em **Commit changes**.
9. Abra **Settings → Pages**.
10. Em **Build and deployment**, escolha **Deploy from a branch**.
11. Selecione a branch `main` e a pasta `/root`.
12. Clique em **Save**.
13. Aguarde o endereço aparecer. Ele será parecido com:

```text
https://SEU-USUARIO.github.io/nexo-music/
```

## Configurar o login Google no site publicado

No Google Cloud Console, abra a credencial OAuth do NEXO MUSIC e adicione esta origem JavaScript:

```text
https://SEU-USUARIO.github.io
```

Troque `SEU-USUARIO` pelo seu nome de usuário real. Depois, coloque o Client ID em `google-config.js` e envie o arquivo atualizado ao repositório.

Não inclua Client Secret no projeto. O Client ID de uma aplicação web é público por natureza.

## O que permanece gratuito

O GitHub Pages não cobra pela hospedagem dentro das regras do GitHub Free. O Google Drive usa o espaço da sua própria conta para salvar músicas. O domínio personalizado é opcional e normalmente custa dinheiro; use o endereço `github.io` para manter tudo gratuito.

## Limites práticos

O site é estático. A biblioteca local e as playlists ficam no navegador. O backup dos arquivos criados pode ser enviado ao seu Google Drive. O GitHub Pages não deve ser usado para armazenar músicas ou vídeos grandes.
