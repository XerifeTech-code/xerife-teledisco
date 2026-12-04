<p align="center">
  <img src="assets/icon.png" width="128" alt="Logo do Xerife TeleDisco">
</p>

<h1 align="center">Xerife TeleDisco</h1>

<p align="center">
  <b>Transforme o Telegram em um HD ilimitado no Windows.</b><br>
  Uma letra de unidade no Explorador de Arquivos (ex.: <code>T:</code>), com tudo guardado em um canal privado da sua própria conta do Telegram.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/vers%C3%A3o-0.9.3-22E1FF?style=for-the-badge" alt="Versão 0.9.3">
  <img src="https://img.shields.io/badge/Windows-10%20%7C%2011-2B2B2B?style=for-the-badge&logo=windows" alt="Windows 10 e 11">
  <img src="https://img.shields.io/badge/idioma-pt--BR-3DFF9A?style=for-the-badge" alt="Português do Brasil">
  <img src="https://img.shields.io/badge/pre%C3%A7o-gr%C3%A1tis-FFD34D?style=for-the-badge" alt="Grátis">
</p>

<p align="center">
  <a href="../../releases/latest/download/Xerife-TeleDisco-Instalador.exe"><b>⬇ Baixar o instalador</b></a> &nbsp;·&nbsp;
  <a href="../../releases/latest/download/Xerife-TeleDisco-Portatil.exe"><b>⬇ Baixar a versão portátil</b></a> &nbsp;·&nbsp;
  <a href="https://www.youtube.com/@xerifetech">▶ Canal Xerife Tech</a>
</p>

![Xerife TeleDisco: Telegram vira um HD ilimitado no seu PC](docs/imagens/00-capa.png)

---

## Sumário
- [O que é](#o-que-é)
- [Download e instalação](#download-e-instalação)
- [Recursos](#recursos)
- [Tour com imagens](#tour-com-imagens)
- [Como funciona por dentro](#como-funciona-por-dentro)
- [Chave oficial do Telegram (API)](#chave-oficial-do-telegram-api)
- [Perguntas frequentes](#perguntas-frequentes)
- [Compilar a partir do código](#compilar-a-partir-do-código)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Segurança e privacidade](#segurança-e-privacidade)
- [Licença e créditos](#licença-e-créditos)

---

## O que é

O **Xerife TeleDisco** monta o Telegram como uma **unidade de disco** no Windows. Depois do login, aparece no Explorador a unidade **TeleDisco (T:)**, igual a um pendrive: você copia, abre, renomeia e apaga arquivos normalmente. Por trás, cada arquivo vira uma mensagem no canal privado **Xerife TeleDisco**, criado sozinho na sua conta.

O Telegram não limita o espaço total que você guarda, só o tamanho de cada arquivo (2 GB). O TeleDisco divide os arquivos maiores em partes automaticamente, então para você é **espaço ilimitado, sem limite de tamanho**.

![Tela principal com a unidade T: montada, 7.085 arquivos, 45 pastas e transferências em andamento](docs/imagens/01-unidade-montada.png)

## Download e instalação

| Arquivo | Para quem |
|---|---|
| [**Xerife-TeleDisco-Instalador.exe**](../../releases/latest/download/Xerife-TeleDisco-Instalador.exe) | Instala com atalho, inicia com o Windows e já instala o WinFsp |
| [**Xerife-TeleDisco-Portatil.exe**](../../releases/latest/download/Xerife-TeleDisco-Portatil.exe) | Roda sem instalar; guarda os dados na pasta `TeleDisco-dados` ao lado do .exe |

1. Baixe um dos arquivos acima (ou veja todas as versões em [Releases](../../releases)).
2. Se aparecer "O Windows protegeu o computador", clique em **Mais informações › Executar assim mesmo** (o programa não tem assinatura digital paga).
3. Se o Windows pedir permissão para instalar o **WinFsp** (driver que cria a letra de unidade), clique em **Sim**.
4. Escaneie o QR Code com o Telegram do celular. Pronto: a unidade aparece sozinha.

**Requisitos:** Windows 10 ou 11 (64 bits) e uma conta do Telegram.

## Recursos

- **Login fácil:** QR Code (padrão) ou número de telefone, com suporte a verificação em duas etapas. Nada de cadastro ou chave para configurar.
- **Login salvo:** entra sozinho ao abrir e depois de reiniciar o PC; sem internet, continua tentando sem perder o login.
- **Unidade no Explorador:** letra à sua escolha, montada automaticamente, com cache local dos arquivos abertos.
- **Arquivos de qualquer tamanho:** divididos em partes de até 2 GB sem você perceber.
- **Mover, renomear e copiar sem reenviar nada:** só o índice muda.
- **Sincronizar o que já está no Telegram:** traz arquivos de Mensagens Salvas, grupos e canais, organizados em Fotos, Vídeos, Músicas, Documentos, Programas, Compactados e Outros, sem ocupar espaço extra.
- **Pastas = canais privados:** cada pasta criada na unidade vira um canal privado, e cada canal privado criado no celular vira uma pasta. Funciona nos dois sentidos, inclusive renomear.
- **Vários computadores:** entre com a mesma conta em outro PC e a unidade aparece igual; as mudanças são mescladas, sem um PC apagar o trabalho do outro.
- **Ícones e miniaturas rápidos:** cache de carregamento e pré-carregamento em segundo plano das miniaturas de fotos, vídeos, PDFs, documentos e dos ícones de programas.
- **Bandeja do sistema:** fechar a janela não desmonta; o app fica rodando quietinho.
- **Registro em arquivo** (`registro.log`) para diagnóstico.

## Tour com imagens

| | |
|---|---|
| ![Login por QR Code](docs/imagens/02-login-qr-code.png) | ![Login por telefone](docs/imagens/03-login-telefone.png) |
| **Login por QR Code:** Telegram › Configurações › Dispositivos › Conectar dispositivo. | **Login por telefone:** código pelo app do Telegram ou SMS. |
| ![Entrando com o login salvo](docs/imagens/04-login-salvo.png) | ![Conversas para sincronizar](docs/imagens/05-sincronizar-conversas.png) |
| **Login salvo:** nas próximas vezes entra sozinho. | **Sincronizar:** escolha de onde trazer seus arquivos. |
| ![Pastas que viram canais privados](docs/imagens/06-pastas-canais.png) | ![Opções de cache e miniaturas](docs/imagens/07-opcoes-miniaturas.png) |
| **Pastas = canais privados**, com "Trazer de volta". | **Opções:** cache, miniaturas, iniciar com o Windows. |

![Registro do que o programa está fazendo](docs/imagens/08-registro.png)

> As imagens usam dados de exemplo.

## Como funciona por dentro

![Diagrama: Explorador, unidade local com rclone e WinFsp, motor do TeleDisco e canal privado no Telegram](docs/imagens/09-como-funciona.png)

```
Explorador do Windows ──► T: (WinFsp + rclone, cache local)
                              │ WebDAV em 127.0.0.1 (porta aleatória + token)
                              ▼
                     servidor próprio (src/webdav.js)
                       │ índice: pastas/arquivos → mensagens   (src/index-store.js)
                       ▼
                     Telegram — canal privado "Xerife TeleDisco"   (src/telegram.js, GramJS/MTProto)
```

- Cada arquivo vira uma mensagem (documento) no canal privado; acima de 1,9 GB é dividido em partes.
- O **índice** fica em `dados\indice.json` e também no canal (mensagem fixada). Num PC novo, o app acha o canal e restaura o índice; com dois PCs, os índices são mesclados em 3 vias.
- Leitura sob demanda: abrir um vídeo não baixa o arquivo inteiro. Para ícones e miniaturas, só o começo do arquivo é lido (e o pedaço do ícone nos `.exe`).
- O servidor local só aceita conexões de `127.0.0.1` com um token aleatório a cada montagem.

## Chave oficial do Telegram (API)

O Xerife TeleDisco é construído sobre a **API oficial do Telegram**, a mesma que o próprio Telegram disponibiliza publicamente para desenvolvedores criarem aplicativos (é assim que existem clientes alternativos, bots e ferramentas de backup).

Para usar essa API, o Telegram exige que cada aplicativo seja **registrado** no portal oficial de desenvolvedores, o [my.telegram.org](https://my.telegram.org) (*API development tools*). No registro, o Telegram fornece ao aplicativo uma chave própria, formada por dois valores:

| Valor | O que é |
|---|---|
| `api_id` | número que identifica o aplicativo perante o Telegram |
| `api_hash` | código secreto que acompanha o `api_id` |

O Xerife TeleDisco tem a **sua própria chave oficial**, registrada no my.telegram.org em nome do aplicativo "Xerife TeleDisco". Na prática, isso significa que:

- **A conexão é direta e oficial:** o programa conversa com os servidores do Telegram pelo protocolo oficial (MTProto, via a biblioteca [GramJS](https://github.com/gram-js/gramjs)), sem nenhum servidor intermediário.
- **Ele não se passa por outro aplicativo:** não usa chaves de aplicativos oficiais do Telegram (Android, iPhone, Desktop), o que é proibido pelos termos e pode levar ao bloqueio de contas.
- **A chave identifica o programa, não você:** ela não dá acesso a nenhuma conta. Cada pessoa entra com a própria conta (QR Code ou código do Telegram), e a sessão criada fica só no computador dela. No celular, em **Configurações › Dispositivos**, o login aparece como um dispositivo conectado e pode ser encerrado a qualquer momento.
- **Ela vai embutida nos `.exe` da página de Releases**, por isso quem baixa o programa só precisa fazer o login, sem configurar nada.

**Por que a chave não está neste repositório?** Os termos da API pedem que cada desenvolvedor mantenha o `api_hash` do seu aplicativo em sigilo. Se a chave ficasse pública, qualquer pessoa poderia usá-la em outros programas, e um uso abusivo poderia fazer o Telegram bloqueá-la, deixando o TeleDisco de todos sem funcionar. Por isso o arquivo `src/chave-api.dat` fica fora do git: quem compila a partir do código registra o próprio aplicativo no my.telegram.org e grava a sua chave (veja [Compilar a partir do código](#compilar-a-partir-do-código)).

> O Xerife TeleDisco usa a API oficial, mas não é um aplicativo feito pelo Telegram nem afiliado a ele.

## Perguntas frequentes

**É oficial? É seguro para a minha conta?** O programa usa a API oficial do Telegram com uma chave própria, registrada no portal de desenvolvedores do Telegram (veja [Chave oficial do Telegram](#chave-oficial-do-telegram-api)). Ele não é um app do Telegram, mas conecta do jeito que o Telegram permite e documenta.

**É grátis?** Sim. O espaço vem da sua conta do Telegram, que também é gratuita. Não precisa de Premium.

**Alguém além de mim vê meus arquivos?** Não. Eles ficam em canais privados da sua conta, sem link público. O programa não tem servidor próprio.

**Se eu desinstalar, perco os arquivos?** Não. Tudo continua no seu Telegram; instale de novo, entre com a mesma conta e a unidade volta igual.

**Para que não serve?** Para arquivos que mudam o tempo todo (banco de dados, jogo instalado). Use para guardar e consultar: fotos, vídeos, documentos, instaladores, cursos e backups.

**Precisa do WinFsp?** Ele já vem junto. Sem ele o app usa o modo nativo do Windows, limitado a 50 MB por arquivo.

## Compilar a partir do código

Precisa de **Node.js 20+** e Windows.

```powershell
git clone https://github.com/XerifeTech-code/xerife-teledisco.git
cd xerife-teledisco
npm install
```

1. **Chave do app no Telegram:** crie um app em [my.telegram.org](https://my.telegram.org) → *API development tools* e grave o seu `api_id`/`api_hash` (vai cifrado em `src/chave-api.dat`, que não fica no repositório):
   ```powershell
   node build/definir-chave.js <api_id> <api_hash>
   ```
   Não use chaves de aplicativos oficiais do Telegram (é contra os termos e pode bloquear contas).
2. **Programas de apoio** em `vendor/` (não ficam no repositório por serem binários):
   - `vendor/rclone.exe` — [rclone para Windows 64 bits](https://rclone.org/downloads/) (MIT)
   - `vendor/winfsp.msi` — [WinFsp 2.x](https://github.com/winfsp/winfsp/releases) (GPLv3 com exceção FLOSS)
3. Rodar e gerar:
   - `rodar.bat` — abre em modo desenvolvimento
   - `npm test` — testes (o teste de unidade real precisa do WinFsp)
   - `build.bat` — gera o instalador e o portátil em `dist\`

## Estrutura do projeto

| Pasta / arquivo | O que é |
|---|---|
| `main.js`, `preload.js` | processo principal do Electron, bandeja e ponte segura com a tela |
| `renderer/` | interface (HTML, CSS, JS) |
| `src/engine.js` | liga tudo: login, índice, servidor, montagem, sincronização |
| `src/telegram.js` | conexão com o Telegram (GramJS), envio e leitura em pedaços, cache de prévias |
| `src/webdav.js` | servidor WebDAV local que a unidade usa |
| `src/index-store.js` | índice de pastas e arquivos |
| `src/mount.js` | montagem com rclone + WinFsp (ou `net use`) |
| `src/sync.js`, `src/pastas.js` | sincronização de conversas e pastas = canais privados |
| `src/previas.js`, `src/miniaturas.js` | cache de carregamento e pré-carregador de ícones/miniaturas |
| `test/` | testes automáticos (`npm test`) |
| `build/` | ícone, script do instalador (WinFsp) e gravador da chave |
| `docs/imagens/` | imagens deste README |

Regra importante de código: nunca use `fs.*Sync` em letras de unidade no processo principal. Ele mesmo serve os arquivos da unidade e uma chamada síncrona trava tudo. Use `fs.promises`.

## Segurança e privacidade

- **Cada pessoa usa a própria conta.** Canal, índice e sessão ficam só no computador e na conta de quem usa.
- **Sessão cifrada pelo Windows** (DPAPI, via `safeStorage` do Electron). Perdeu o PC? Encerre a sessão no celular em Configurações › Dispositivos.
- **O programa nunca pede a senha da sua conta**, só o código do Telegram ou a senha de duas etapas, se você tiver.
- **Sem telemetria** e sem servidor da Xerife Tech no meio: o PC fala direto com o Telegram.
- Use com bom senso: o Telegram não foi criado como serviço de backup. Mantenha cópia do que é insubstituível em mais de um lugar.

## Licença e créditos

Gratuito para uso pessoal e no trabalho; veja [LICENCA.txt](LICENCA.txt). Não é afiliado ao Telegram.

Usa: [Electron](https://www.electronjs.org/), [GramJS](https://github.com/gram-js/gramjs) (MIT), [rclone](https://rclone.org/) (MIT) e [WinFsp](https://winfsp.dev/) (GPLv3 com exceção FLOSS; licença em `vendor/LICENSE-winfsp.txt`).

Criado por **Xerife Tech** · [youtube.com/@xerifetech](https://www.youtube.com/@xerifetech)
