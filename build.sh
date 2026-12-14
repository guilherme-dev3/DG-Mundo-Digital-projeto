#!/bin/bash
# Gera a ISO do DG Mundo Digital (rodar como root num Debian 13 / container debian:trixie)
set -euo pipefail
cd "$(dirname "$0")"

VERSAO="1.0"
NOME_ISO="DG-Mundo-Digital-${VERSAO}-amd64.iso"

lb clean --purge || true

lb config \
  --mode debian \
  --distribution trixie \
  --architectures amd64 \
  --linux-flavours amd64 \
  --archive-areas "main contrib non-free non-free-firmware" \
  --mirror-bootstrap "http://deb.debian.org/debian/" \
  --mirror-chroot "http://deb.debian.org/debian/" \
  --mirror-binary "http://deb.debian.org/debian/" \
  --security true \
  --updates true \
  --firmware-chroot true \
  --firmware-binary true \
  --debian-installer none \
  --binary-images iso-hybrid \
  --iso-application "DG Mundo Digital" \
  --iso-publisher "DG Mundo Digital" \
  --iso-volume "DG_MUNDO_DIGITAL" \
  --image-name "dg-mundo-digital" \
  --bootappend-live "boot=live components quiet splash locales=pt_BR.UTF-8 keyboard-layouts=br keyboard-model=abnt2 timezone=America/Manaus hostname=dg-mundo-digital username=dg"

lb build 2>&1 | tee build.log

ISO=$(ls -1 *.iso | head -n1)
mkdir -p saida
mv "$ISO" "saida/${NOME_ISO}"
(cd saida && sha256sum "${NOME_ISO}" > "${NOME_ISO}.sha256")
echo "ISO pronta: saida/${NOME_ISO}"
ls -lh saida/
