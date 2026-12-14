// Layout padrão do DG Mundo Digital — barra inferior centralizada, estilo Windows 11

// Papel de parede em todas as áreas de trabalho
var desktopsArray = desktopsForActivity(currentActivity());
for (var j = 0; j < desktopsArray.length; j++) {
    var d = desktopsArray[j];
    d.wallpaperPlugin = "org.kde.image";
    d.currentConfigGroup = ["Wallpaper", "org.kde.image", "General"];
    d.writeConfig("Image", "file:///usr/share/wallpapers/DGMundoDigital/");
}

// Barra de tarefas
var panel = new Panel;
panel.location = "bottom";
panel.height = 2 * Math.ceil(gridUnit * 2.5 / 2);
panel.floating = true;
panel.hiding = "none";

// Espaço flexível à esquerda — empurra o menu e os apps para o centro
panel.addWidget("org.kde.plasma.panelspacer");

// Menu Iniciar com o logo DG
var kickoff = panel.addWidget("org.kde.plasma.kickoff");
kickoff.currentConfigGroup = ["Shortcuts"];
kickoff.writeConfig("global", "Alt+F1");
kickoff.currentConfigGroup = ["General"];
kickoff.writeConfig("icon", "dg-mundo-digital");
kickoff.writeConfig("favoritesPortedToKAstats", "true");

// Pesquisa (como a lupa do Windows)
panel.addWidget("org.kde.milou");

// Apps fixados + janelas abertas (só ícones, como no Windows 11)
var tasks = panel.addWidget("org.kde.plasma.icontasks");
tasks.currentConfigGroup = ["General"];
tasks.writeConfig("launchers", [
    "applications:org.kde.dolphin.desktop",
    "applications:firefox-esr.desktop",
    "applications:org.kde.discover.desktop",
    "applications:org.kde.konsole.desktop",
    "applications:systemsettings.desktop"
]);

// Espaço flexível à direita
panel.addWidget("org.kde.plasma.panelspacer");

// Bandeja do sistema, relógio e "mostrar área de trabalho" (canto direito)
panel.addWidget("org.kde.plasma.systemtray");
var clock = panel.addWidget("org.kde.plasma.digitalclock");
clock.currentConfigGroup = ["Appearance"];
clock.writeConfig("showDate", "true");
clock.writeConfig("dateFormat", "shortDate");
panel.addWidget("org.kde.plasma.showdesktop");
