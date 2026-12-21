GLOBAL TRANSPORT MANAGER (HYBRID EDITION) - Installation in 3 Saetzen
1) Lege index.html, manifest.json, sw.js und die drei icon-*.png in EINEN Ordner und starte dort einen lokalen Server
   (python3 -m http.server 8080) oder lade den Ordner zu GitHub Pages hoch - Chrome erlaubt Service Worker NICHT auf file://.
2) Oeffne die HTTPS- oder localhost-Adresse in Chrome auf dem Handy, waehle beim Start deine Region(en) und lass die Karten laden.
3) Tippe in Chrome auf die drei Punkte -> "Zum Startbildschirm hinzufuegen" / "App installieren"; danach startet die App auch ohne Netz.

SCHRITT FUER SCHRITT
1. Adresse am Handy oeffnen (HTTPS oder localhost).
2. Onboarding lesen, Region(en) ankreuzen (z. B. Mecklenburg-Vorpommern oder Berlin & Brandenburg), "Los geht's".
   Die Orte (Flughaefen, Bahnhoefe, ZOBs, Bezirke) sind in der App eingebaut; die Kartenkacheln laden gedrosselt im Hintergrund.
3. Menue (Burger-Symbol) -> "Karten verwalten": Fortschritt, Groesse und Speicherverbrauch ansehen, Kacheln nachladen oder loeschen.
4. Chrome-Menue -> "Zum Startbildschirm hinzufuegen". Ab jetzt offline spielbar (Spielstand + Karten liegen in IndexedDB).
5. Fuer Fernflug (z. B. BER -> JFK): Linie bauen -> Flugzeug -> JFK waehlen -> "Region herunterladen & verbinden".
6. Menue -> "Selbsttest" prueft Karte/IndexedDB, Flughafen-GPS, Zubringerbonus, Tag/Nacht & Dispatch, Speichern/Laden.

KEINE Werbung, KEIN Tracking, KEIN Abo. Externe Hosts: cdnjs (Leaflet, optional), tile.openstreetmap.org (Kacheln), router.project-osrm.org (Strassenrouten, optional).
