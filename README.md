# DG Mundo Digital 1.0

Sistema operacional leve, com cara de Windows 11, para PCs com cerca de 8 GB de RAM.
É baseado em **Debian 13 (trixie)** com **KDE Plasma**, todo em português do Brasil e com teclado ABNT2.

## O que vem nele

| Recurso | Detalhe |
|---|---|
| Visual | Barra de tarefas centralizada estilo Windows 11, tema escuro com destaque ciano, papel de parede e logo DG |
| Menu Iniciar | Ícone DG, com pesquisa, apps fixados, bandeja, relógio e o botão "mostrar área de trabalho" |
| Programas do Windows | Abrem pelo Wine (.exe de 32 e 64 bits) |
| Escritório | LibreOffice Writer, Calc e Impress, em pt-BR |
| Internet | Firefox ESR em pt-BR |
| Loja de apps | Discover + Flathub (Spotify, Discord, OBS, etc.) |
| Outros | Gerenciador de arquivos Dolphin, VLC, visualizador de PDF, captura de tela, calculadora e particionador |
| Instalador | Gráfico (Calamares) com a marca DG |
| Drivers | Wi-Fi Intel, Realtek e Atheros, vídeo AMD e microcódigo Intel/AMD |

## Como gerar a ISO (pelo GitHub, sem precisar de Linux)

1. Crie um repositório novo no GitHub, por exemplo `dg-mundo-digital`.
2. Envie esta pasta inteira para ele. A pasta `.github` é obrigatória, e o jeito mais seguro de enviá-la é pelo Git:
   ```bash
   cd dg-mundo-digital
   git init
   git add .
   git commit -m "DG Mundo Digital 1.0"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/dg-mundo-digital.git
   git push -u origin main
   ```
3. No GitHub, abra **Actions** e depois **Gerar ISO DG Mundo Digital**.
   O envio já dispara a build. Para gerar de novo, clique em **Run workflow**.
4. Espere de 40 a 90 minutos. Quando a build terminar, abra a execução e baixe o artefato **DG-Mundo-Digital-ISO**.
   O download vem em .zip; dentro dele está o arquivo `DG-Mundo-Digital-1.0-amd64.iso`.

> Se a build der erro, baixe o artefato **log-da-build** e mande as últimas linhas para correção.

## Como testar e instalar

1. **Teste primeiro numa máquina virtual** (VirtualBox: 4 GB de RAM, 2 núcleos, disco de 30 GB e EFI ativado).
2. Para gravar no pendrive, use o **Ventoy** (é só copiar a ISO para o pendrive) ou o **Rufus**.
3. Dê boot pelo pendrive. O sistema abre no modo Live, já logado:
   - usuário: `dg`
   - senha: `live`
4. Na área de trabalho, clique em **Instalar o DG Mundo Digital** e siga o instalador.

## Estrutura do projeto

```
build.sh                                  → configura e gera a ISO (live-build)
.github/workflows/gerar-iso.yml           → automação no GitHub Actions
config/package-lists/*.list.chroot        → lista de programas instalados
config/hooks/normal/9000-*.hook.chroot    → personalização (idioma, Wine, marca, instalador)
config/includes.chroot/                   → arquivos copiados para dentro do sistema
  usr/share/wallpapers/DGMundoDigital/     → papel de parede
  usr/share/plasma/look-and-feel/...      → tema e layout estilo Windows 11
  usr/share/icons/hicolor/*/apps/         → logo DG
  usr/local/bin/dg-primeiro-acesso        → aplica o visual no primeiro login
assets/                                   → arte original (SVG/PNG) do logo e do papel de parede
```

## Personalizar

- **Adicionar ou remover programas:** edite `config/package-lists/dg-mundo-digital.list.chroot`, com um pacote Debian por linha.
- **Trocar o papel de parede:** substitua as imagens em `config/includes.chroot/usr/share/wallpapers/DGMundoDigital/contents/images/` (mantenha os nomes `1920x1080.png` etc.) e também `usr/share/dg-mundo-digital/wallpaper.png`.
- **Trocar os apps fixados na barra:** edite a lista `launchers` em `.../contents/layouts/org.kde.plasma.desktop-layout.js`.
- **Mudar o fuso do modo Live:** troque `timezone=America/Manaus` no `build.sh`. O instalador pergunta o fuso de novo na instalação.

## Observação

O DG Mundo Digital não é o Windows: é um Linux com visual parecido. Programas simples do Windows costumam funcionar pelo Wine, mas programas pesados ou com antipirataria (alguns jogos, Photoshop recente, sistemas bancários com módulo de segurança) podem não abrir.
