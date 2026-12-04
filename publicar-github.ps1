# Publica o Xerife TeleDisco no GitHub: código + README e, na página de Releases, o instalador e a versão
# portátil com NOMES FIXOS (Xerife-TeleDisco-Instalador.exe / Xerife-TeleDisco-Portatil.exe). Assim o link
#   https://github.com/<conta>/xerife-teledisco/releases/latest/download/Xerife-TeleDisco-Instalador.exe
# sempre aponta para a versão mais nova.
# Uso: rode build.bat antes e depois:  .\publicar-github.ps1
param([string]$Repo = "xerife-teledisco")
$ErrorActionPreference = "Continue"   # o gh escreve avisos no stderr; o PowerShell 5.1 trataria como erro
Set-Location $PSScriptRoot

$Versao = (Get-Content package.json -Raw -Encoding UTF8 | ConvertFrom-Json).version
$inst = "dist\Xerife-TeleDisco-$Versao-instalador.exe"
$port = "dist\Xerife-TeleDisco-$Versao-portatil.exe"
if (-not (Test-Path $inst) -or -not (Test-Path $port)) { "Faltam os .exe da versão $Versao em dist\ (rode build.bat)"; exit 1 }

# segurança: a chave do app e os dados de login nunca vão para o repositório
$proibidos = git ls-files 2>$null | Select-String -Pattern 'chave-api\.dat$|TeleDisco-dados|config\.json$|registro\.log$'
if ($proibidos) { "PARADO: arquivo sensível no git: $proibidos"; exit 1 }

gh auth status | Out-Null
$login = gh api user --jq .login
$id = gh api user --jq .id
"Conta: $login  |  versão $Versao"

if (-not (Test-Path ".git")) { git init -b main | Out-Null }
git config user.name "Xerife Tech"
git config user.email "$id+$login@users.noreply.github.com"   # e-mail privado do GitHub
git add -A
$proibidos = git diff --cached --name-only | Select-String -Pattern 'chave-api\.dat$|TeleDisco-dados|config\.json$|registro\.log$'
if ($proibidos) { "PARADO: arquivo sensível no commit: $proibidos"; exit 1 }
git diff --cached --quiet
if ($LASTEXITCODE -ne 0) { git commit -q -m "Xerife TeleDisco $Versao" -m "Telegram como HD ilimitado no Windows: unidade no Explorador, login por QR Code, sincronização, pastas = canais privados e vários computadores." }

$desc = "Transforme o Telegram em um HD ilimitado no Windows: unidade no Explorador, login por QR Code, pastas que viram canais privados, sincronização e vários PCs. Grátis e em português. Criado por Xerife Tech."
$existe = gh repo view "$login/$Repo" --json name 2>$null
if (-not $existe) {
    gh repo create "$login/$Repo" --public --source . --remote origin --description $desc --homepage "https://www.youtube.com/@xerifetech"
} elseif (-not (git remote 2>$null | Select-String origin)) {
    git remote add origin "https://github.com/$login/$Repo.git"
}
git push -u origin main

gh repo edit "$login/$Repo" --add-topic telegram --add-topic windows --add-topic cloud-storage --add-topic virtual-drive --add-topic electron --add-topic rclone --add-topic winfsp --add-topic backup --add-topic pt-br

# cópias com nome fixo para a Release
$tmp = Join-Path $env:TEMP "teledisco-release"
New-Item -ItemType Directory -Force $tmp | Out-Null
$a1 = Join-Path $tmp "Xerife-TeleDisco-Instalador.exe"; $a2 = Join-Path $tmp "Xerife-TeleDisco-Portatil.exe"
Copy-Item $inst $a1 -Force
Copy-Item $port $a2 -Force

$notas = @"
## Xerife TeleDisco $Versao

Transforme o Telegram em um **HD ilimitado** no Windows: uma letra de unidade no Explorador de Arquivos, com tudo guardado em um canal privado da sua própria conta.

**Downloads:**
- **Xerife-TeleDisco-Instalador.exe:** instala com atalho, inicia com o Windows e já instala o WinFsp.
- **Xerife-TeleDisco-Portatil.exe:** roda sem instalar; guarda os dados na pasta TeleDisco-dados ao lado do .exe.

Windows 10 e 11 (64 bits). Login por **QR Code** ou telefone, e o login fica salvo.

**Destaques:** unidade no Explorador sem limite de tamanho (arquivos grandes divididos em partes), sincronização de Mensagens Salvas, grupos e canais organizada por tipo, pastas que viram canais privados (e canais criados no celular viram pastas), vários computadores com a mesma unidade, ícones e miniaturas pré-carregados em segundo plano.

**Novidades da ${Versao}:** login salvo mais robusto (tenta de novo se o Telegram demorar), downloads internos de cache ocultos na tela, lista de pastas-canais alinhada e registro em arquivo (registro.log) para diagnóstico.

Se o Windows mostrar "O Windows protegeu o computador", clique em **Mais informações › Executar assim mesmo** (o programa não tem assinatura digital paga).

Criado por **Xerife Tech** · https://www.youtube.com/@xerifetech
"@
$tag = "v$Versao"
gh release view $tag --repo "$login/$Repo" 2>$null | Out-Null
if ($LASTEXITCODE -eq 0) { gh release upload $tag $a1 $a2 --repo "$login/$Repo" --clobber }
else { $nf = Join-Path $tmp "notas.md"; [IO.File]::WriteAllText($nf, $notas, (New-Object Text.UTF8Encoding $false)); gh release create $tag $a1 $a2 --repo "$login/$Repo" --title "Xerife TeleDisco $Versao" --notes-file $nf --latest }
Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue

"PRONTO: https://github.com/$login/$Repo"
"RELEASE: https://github.com/$login/$Repo/releases/tag/$tag"
"LINK1: https://github.com/$login/$Repo/releases/latest/download/Xerife-TeleDisco-Instalador.exe"
"LINK2: https://github.com/$login/$Repo/releases/latest/download/Xerife-TeleDisco-Portatil.exe"
