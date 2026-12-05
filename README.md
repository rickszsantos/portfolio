# Portfólio de Henrique Santos

Para ver o site, extraia o zip e abra o `index.html` no navegador.

## Pastas

```
index.html          estrutura das páginas
curriculo.pdf       arquivo do botão "Baixar currículo"
css/style.css       visual
css/fontes.css      fontes (não precisa editar)
js/projetos.js      projetos, vídeos, capas e resumos
js/formulario.js    ligação com o Google Forms
js/app.js           textos em português e inglês, menu e idioma
js/efeitos.js       scroll, projetos e envio do formulário
js/vidro.js         efeito de vidro
js/iniciar.js       inicia o site
img/                fundo.webp, foto.webp e as capas dos projetos (capa-*.webp)
videos/             seus vídeos
```

## Como colocar os vídeos

1. Exporte o vídeo em **MP4** (codec H.264), de preferência em 1280x720, na horizontal.
2. Copie o arquivo para a pasta `videos/`. Use nomes sem espaço e sem acento, como `airguard.mp4`.
3. Abra `js/projetos.js` em um editor de código.
4. No projeto certo, preencha `video:""` e `poster:""` (a capa):

```js
{video:"videos/airguard.mp4", poster:"img/capa-airguard.webp", repo:"https://github.com/rickszsantos/projeto_airguard",
```

5. Salve e recarregue a página.

Ao abrir um projeto, o vídeo começa a tocar sozinho.

### Capa dos projetos

A capa que aparece nos cartões fechados ou pequenos é o primeiro quadro do vídeo. Para gerar a imagem de um vídeo novo (precisa do ffmpeg):

```
ffmpeg -ss 0.3 -i videos/airguard.mp4 -frames:v 1 img/capa-airguard.webp
```

O `-ss 0.3` pula o primeiro instante, útil quando o vídeo começa com um quadro em branco (fade). Se deixar `poster:""` vazio, o site usa o primeiro quadro do próprio vídeo (ou a miniatura, no caso do YouTube).

Os três blocos de `PROJETOS` seguem a ordem da tela: AirGuard, NívelDev e Coleta+.

### Usando o YouTube

Cole o link do vídeo:

```js
{video:"https://youtu.be/CODIGO_DO_VIDEO", repo:"...",
```

O YouTube pode não tocar com o `index.html` aberto direto do computador. Teste com o site publicado.

### Se o vídeo não aparecer

- Confira se o nome é idêntico, inclusive maiúsculas e minúsculas.
- Confira se o arquivo está dentro de `videos/`.
- Confira se não apagou aspas ou vírgulas em `projetos.js`.
- Se aparecer o player, mas não tocar, exporte de novo em MP4 H.264.
- O GitHub recusa arquivos acima de 100 MB. Comprima o vídeo (o HandBrake faz isso) ou use o YouTube.

## Terceiro projeto

Em `js/projetos.js`, no terceiro bloco de `PROJETOS`, troque `titulo` e `resumo` (em `pt` e `en`), `repo` e `video`.
O texto dele é o terceiro item de `READMES` (português) e de `READMES_EN` (inglês), em resumo curto: o que é, funcionalidades, tecnologias e equipe. Aqui: cada linha fica entre aspas e termina com vírgula, menos a última.

## Currículo

Substitua o `curriculo.pdf` por outro com o mesmo nome. Os textos da página Currículo ficam em `js/app.js`
(`cvf` formação, `cve` experiência, `cvo` objetivo). As etiquetas de linguagens e ferramentas ficam no `index.html`.

## Formulário de contato

1. No Google Forms, crie as perguntas **Nome**, **E-mail** e **Mensagem**, sem exigir login.
2. No menu de três pontos, escolha **Gerar link preenchido**, escreva algo em cada campo e copie o link.
3. O link contém códigos como `entry.123456789`, um para cada campo.
4. Preencha `js/formulario.js`. Em `link`, use o endereço do formulário terminando em `/formResponse`
   (sem o que vem depois do `?`).
5. Envie uma mensagem de teste e confira se ela chegou nas respostas.

## Publicar

No GitHub Pages: envie todo o conteúdo desta pasta para um repositório e, em **Settings > Pages**,
publique a branch `main`. Não envie senhas nem arquivos `.env`.
