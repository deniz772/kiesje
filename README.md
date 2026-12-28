# kiesje

Wat gaan we kijken? kiesje kiest een film of serie van je eigen streamingdiensten.

Een kleine webapp zonder server en zonder bouwstap: zet deze bestanden in een repo en zet GitHub Pages aan.
Je keuzes staan alleen op je eigen toestel.

- `index.html`: de pagina
- `style.css`: het uiterlijk, licht en donker
- `figures.js`: het bakje popcorn
- `titles.js`: de diensten, de genres en de vaste selectie titels
- `english.js`: de Engelse beschrijvingen bij die titels
- `app.js`: het rad, Ontdekken, je kijklijst, wat je gezien hebt en de instellingen
- `sw.js`: laat de app zonder internet werken; verhoog `CACHE` bij een nieuwe versie
- `manifest.webmanifest`, `icons/`, `fonts/`: voor het beginscherm

Het live aanbod komt van TMDB, met gegevens van JustWatch. Zet nooit een TMDB-sleutel in deze bestanden: die vul je in de app zelf in.
