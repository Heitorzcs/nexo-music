# Login Google e backup no Drive

Esta versão usa o Google Identity Services e a API do Google Drive. Os arquivos são enviados para o seu próprio Drive. O NEXO MUSIC não recebe sua senha e não guarda um client secret no navegador.

O modo recomendado é criar um projeto Google Cloud gratuito, configurar OAuth para uma aplicação web e informar apenas o Client ID no arquivo `google-config.js`.

## O que fica gratuito

O projeto não usa Firebase Storage. Desde setembro de 2024, o Cloud Storage for Firebase exige o plano Blaze para manter acesso ao bucket. Por isso, o NEXO MUSIC envia os arquivos para o seu Google Drive.

O armazenamento consumido é o espaço da sua conta Google Drive. As cotas da API e do seu Drive continuam valendo. Se a conta ficar sem espaço, novos uploads serão recusados pelo Google.

## 1. Criar o projeto Google Cloud

1. Abra [Google Cloud Console](https://console.cloud.google.com/).
2. Crie um projeto chamado `NEXO MUSIC`.
3. Abra **APIs e serviços → Biblioteca**.
4. Ative **Google Drive API**.
5. Abra **APIs e serviços → Tela de consentimento OAuth**.
6. Escolha **Externo** se você usar uma conta Google comum.
7. Informe o nome do app, seu e-mail e o e-mail de suporte.
8. Em **Escopos**, adicione o escopo do Drive solicitado pelo aplicativo. O projeto usa `drive.file`, que permite ao app acessar os arquivos criados por ele.
9. Em **Usuários de teste**, adicione o seu próprio endereço Gmail.

Enquanto o app estiver em teste, somente os usuários cadastrados nessa lista poderão autorizar o login.

## 2. Criar o Client ID

1. Vá para **APIs e serviços → Credenciais**.
2. Clique em **Criar credenciais → ID do cliente OAuth**.
3. Escolha **Aplicativo da Web**.
4. Em **Origens JavaScript autorizadas**, adicione exatamente o endereço usado para abrir o site.

Para usar no computador com o servidor deste pacote, adicione:

```text
http://localhost:5500
```

Se você publicar no GitHub Pages, adicione o endereço completo, por exemplo:

```text
https://SEU-USUARIO.github.io
```

Não coloque `/index.html` nessa lista. Não use `file://` como origem.

5. Crie a credencial.
6. Copie o Client ID que termina em `apps.googleusercontent.com`.

O Client ID não é uma senha. Ele pode aparecer no código do site. Nunca coloque um Client Secret neste projeto.

## 3. Colocar o Client ID no projeto

Abra `google-config.js` e troque:

```js
window.NEXO_GOOGLE_CLIENT_ID = 'COLE_SEU_CLIENT_ID_AQUI.apps.googleusercontent.com';
```

pelo seu Client ID real:

```js
window.NEXO_GOOGLE_CLIENT_ID = '1234567890-abc123.apps.googleusercontent.com';
```

## 4. Abrir o projeto localmente

Não abra `index.html` com duplo clique. O OAuth do Google precisa de uma origem web, como `http://localhost`.

No computador, abra o terminal dentro desta pasta e execute:

```bash
python3 -m http.server 5500
```

Depois acesse:

```text
http://localhost:5500
```

No Windows, se `python3` não existir, tente:

```bat
py -m http.server 5500
```

No primeiro acesso:

1. Abra a aba **Biblioteca**.
2. Toque em **Entrar com Google**.
3. Escolha sua conta.
4. Autorize o acesso aos arquivos criados pelo NEXO MUSIC.
5. Importe uma música e use **Sincronizar arquivos locais**.
6. Exporte um mix e use **Salvar este mix no Google Drive**.

## 5. Publicar sem pagar

Você pode publicar os arquivos estáticos no GitHub Pages:

1. Crie um repositório público no GitHub.
2. Envie todos os arquivos desta pasta, incluindo `google-config.js` já preenchido.
3. Abra **Settings → Pages**.
4. Escolha a branch principal e a pasta raiz.
5. Aguarde a criação do endereço `https://seu-usuario.github.io/nome-do-repositorio/`.
6. Adicione a origem `https://seu-usuario.github.io` nas credenciais OAuth.

Se o repositório for público, o Client ID ficará visível. Isso é esperado para um aplicativo web. O segredo nunca deve ser colocado no navegador.

## Limitações importantes

- O login Google dá acesso somente à conta que autorizar o app.
- O escopo `drive.file` limita o app aos arquivos criados por ele.
- O token de acesso fica apenas em memória e expira. Faça login novamente quando o Google pedir.
- A sincronização envia arquivos locais novos. Ela não baixa automaticamente toda a biblioteca do Drive para o dispositivo.
- A conversão MP3/WAV continua acontecendo no navegador antes do envio.
- O Drive armazena arquivos enviados. Ele não transforma links do YouTube em arquivos e o app não baixa áudio protegido de plataformas externas.

## Fontes oficiais

- [Login e autorização Google para aplicações web](https://developers.google.com/identity/oauth2/web/guides/use-token-model)
- [Upload de arquivos no Google Drive](https://developers.google.com/drive/api/guides/manage-uploads)
- [Preços do Firebase](https://firebase.google.com/pricing)
- [Mudança de cobrança do Cloud Storage for Firebase](https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024)
