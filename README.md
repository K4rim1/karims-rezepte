# Karim’s Rezepte

Rezepte speichern, Koch-Videos von TikTok und Instagram übernehmen und Einkaufslisten mit ungefähren Preisen von Hofer, Lidl, Spar, Billa und Penny erstellen. Die App läuft als Web-App, ist gratis und funktioniert auch offline.

**App-Adresse:** https://k4rim1.github.io/karims-rezepte/

## Aufs iPhone holen

1. Die Adresse in **Safari** öffnen.
2. Teilen-Symbol → **Zum Home-Bildschirm** → **Hinzufügen**. (Den Namen kannst du dort noch kürzen, falls er unter dem Symbol abgeschnitten wird.)
3. Ab jetzt immer über das neue Symbol öffnen. Safari und die Home-Bildschirm-App speichern Rezepte getrennt.

## So ist die App aufgebaut

Unten gibt es fünf Bereiche (schwebende Glas-Leiste im iOS-26/27-Stil, Hell- und Dunkelmodus):

- **Rezepte** – alle Rezepte als Karten mit Foto, Suche, Sortierung, **Favoriten** (Stern) und **Ordner** (z. B. „Meal Prep“). Ordner können Unterordner haben. Über das Sortieren-Symbol (oder Mehr → Ordner) wählst du die Ansicht: **Filterleiste** über allen Rezepten oder **Ordner wie im Explorer** – oben alle Ordner, reintippen, darin Unterordner und Rezepte, mit Zurück eine Ebene hoch. Automatische Ordner: unter 30 Minuten, noch nie / lange nicht gekocht, günstig, viel Eiweiß, am besten bewertet. Auf jeder Karte steht der **Preis pro Portion** (anteilig gerechnet, günstigster Laden); sortierbar nach „Günstigste zuerst“ und „Beste Bewertung“. Lang auf eine Karte drücken öffnet ein Schnellmenü. Mit **+** holst du ein Rezept aus der Zwischenablage, fügst Text ein oder schreibst es selbst.
- **Entdecken** – mit der KI im Internet nach echten, gut bewerteten Rezepten suchen und mit einem Tipp übernehmen, oder **mit meinen Zutaten**: eingeben, was daheim ist, und sehen, welche Rezepte am besten passen und was fehlt.
- **Planer** – Wochenansicht Montag bis Sonntag. Rezepte (mit Portionen) oder Notizen wie „Essen gehen“ auf Tage legen. **Woche füllen** schlägt Rezepte vor, die du länger nicht gekocht hast (wählbar aus Ordner und mit Höchstpreis pro Portion). Oben stehen die Kosten der Woche, bei Rezepten mit „über Nacht“, „marinieren“ usw. erinnert der Vortag ans Vorbereiten. **Einkaufen** legt alle Zutaten der Woche auf die Einkaufsliste.
- **Einkauf** – oben die Rezepte mit ihren Portionen, darunter die zusammengerechneten Zutaten mit Preisen, sortiert nach Supermarkt. Bei jeder Zutat steht, für welches Rezept sie ist. Wischen nach rechts hakt ab, nach links verschiebt zu „Hast du daheim“. Gewürze und Kräuter stehen einzeln da.
- **Mehr** – Darstellung, Anleitungen für die Kurzbefehle (auch **iPhone-Timer** über die Uhr-App und **Einkaufsliste an Erinnerungen**), Ordner, KI, Supermärkte, **Sync zwischen Geräten** über ein privates GitHub-Repository, Backup mit Erinnerung.

**TikTok & Instagram ohne Kurzbefehl:** Im Video auf Teilen → Link kopieren → App öffnen → Geteiltes Rezept einfügen. Die App holt die Beschreibung samt Foto selbst (über die Gratis-Dienste r.jina.ai und images.weserv.nl, nur der öffentliche Link wird übergeben). Steht das Rezept nur im Video, kann Google Gemini ein gespeichertes Video auslesen (+ → Aus Fotos, Screenshots oder Video, bis 15 MB).

Im Rezept: Favorit, Planen, Einkaufen und Ordner mit einem Tipp. Portionen rechnen alle Mengen um. Zeitangaben in den Schritten („10 Minuten“) starten einen **Timer**, der **Kochmodus** zeigt Schritt für Schritt große Schrift samt der Zutaten für diesen Schritt, eine Vorschau auf den nächsten Schritt, kann vorlesen, die Schrift vergrößern und mehrere Rezepte parallel führen. Danach bewertest du mit Sternen und hältst Notizen fürs nächste Mal fest. Zutat lange drücken: nach dieser Zutat umrechnen („ich habe nur 350 g“), Ersatz per KI finden oder einzeln einkaufen. Nährwerte schätzt die KI auf Knopfdruck. **Als Link teilen** packt das Rezept in einen Link, den Freunde mit einem Tipp übernehmen. Eigene Rezepte schreibst du mit Foto, Zutatenzeilen (Menge + Zutat), Gruppen und Schritten; die Reihenfolge änderst du am Griff ⋮⋮. Unfertige Rezepte bleiben als Entwurf erhalten.

## Rezepte holen (TikTok, Instagram, Osta, Webseiten)

Die Schritt-für-Schritt-Anleitung steht in der App unter **Mehr → Rezepte holen**. Jede Aktion findest du in der Kurzbefehle-App über das Suchfeld unten („Aktionen suchen“) mit dem angegebenen Suchwort.

### Am einfachsten: „Rezept vom Bildschirm“ mit der Aktionstaste

1. Kurzbefehle → **+** → oben auf den Namen → **Umbenennen** → „Rezept vom Bildschirm“.
2. Aktionen: **Bildschirmfoto aufnehmen** → **Text aus Bild extrahieren** → (optional, ab iPhone 15 Pro) **Modell verwenden** mit der Anweisung aus der App → **In Zwischenablage kopieren** → **Mitteilung anzeigen**.
3. iPhone-Einstellungen → **Aktionstaste** → **Kurzbefehl** → „Rezept vom Bildschirm“. (Ohne Aktionstaste: Bedienungshilfen → Tippen → Auf Rückseite tippen.)

Benutzen: Beschreibung aufklappen → Aktionstaste → Karim’s Rezepte öffnen → **Geteiltes Rezept einfügen**. Erkannte Rezepte werden direkt gespeichert.

### Webseiten & Osta: „Rezept aus Webseite“

Liest Rezept und Foto aus einer Seite, die in Safari offen ist (Chefkoch, Rezeptblogs, geteilte Osta-Links). Aufbau: Details (ⓘ) → **Im Share-Sheet anzeigen** · **JavaScript auf Webseite ausführen** (Skript per Kopierknopf aus der App) · **In Zwischenablage kopieren** (Ergebnis von JavaScript) · **Mitteilung anzeigen**.

### Nur TikTok: „Rezept speichern“ über Teilen

Holt die Beschreibung über den TikTok-Link (oEmbed). TikTok schickt sie nicht mehr bei jedem Video mit – dann hilft die Aktionstaste.

## KI-Erkennung (optional)

Unter **Mehr → KI-Erkennung** kannst du einen eigenen, **kostenlosen** API-Schlüssel von **Google Gemini** eintragen: aistudio.google.com/apikey öffnen, mit dem Google-Konto anmelden, Schlüssel erstellen, einfügen, fertig. Neue Schlüssel beginnen mit „AQ.“. Ohne hinterlegte Zahlungsmethode bleibt das die Gratis-Stufe; ist das Tageslimit erreicht, kommt nur ein Hinweis, abgebucht wird nichts. Die App versucht der Reihe nach Gemini 3.5 Flash, 3.1 Flash-Lite, 3 Flash und die „latest“-Modelle und bleibt beim ersten, das für dein Konto freigeschaltet ist; schlägt der Test fehl, zeigt sie unter KI-Erkennung Googles Originalmeldung. Die Rezeptsuche im Internet liest dabei kostenlos Suchergebnis-Seiten (DuckDuckGo, ichkoche.at, EAT SMARTER, Chefkoch), weil die Google-Suche in der Gratis-Stufe der neuen Modelle nicht enthalten ist. Für Nutzer in der EU gelten laut Google auch in der Gratis-Stufe die Datenregeln der bezahlten Version. Alternativ geht ein kostenpflichtiger Schlüssel von **Claude** (platform.claude.com). Dann ordnet eine KI jeden eingefügten Text – auch unordentliche Rezepte von Freunden –, übersetzt auf Deutsch und rechnet Einheiten um. Zusätzlich kannst du Rezepte **aus Fotos oder Screenshots** holen (+ → Aus Fotos oder Screenshots) und gespeicherte Rezepte **mit KI überarbeiten** (im Rezept ⋯). Über **🌐** oben bei Rezepte sucht die KI im Internet nach echten, gut bewerteten Rezepten (mit Bewertung, Zeit und Quelle); **Übernehmen** liest die Seite und speichert das Rezept. Auch ein eingefügter Link zu einer Rezeptseite wird so gelesen. Mit Gemini ist das gratis, mit Claude kostet eine Suche meist wenige Cent. Der Schlüssel bleibt nur auf dem Gerät und kommt in kein Backup. Ohne Internet oder Schlüssel erkennt die App Rezepte wie bisher mit Regeln. Gratis-Alternative: der Schritt **Modell verwenden** (Apple Intelligence) in den Kurzbefehlen.

## Einkaufsliste und Preise

- Im Rezept die **Portionen** einstellen und **Einkaufen** tippen – oder im Planer **Einkaufen** für die ganze Woche. Die Portionen pro Rezept änderst du jederzeit oben in der Einkaufsliste.
- Gleiche Zutaten aus mehreren Rezepten werden zusammengezählt. Salz, Öl, Gewürze & Co. stehen unter „Hast du wahrscheinlich daheim“.
- **Günstigste Mischung** zeigt jede Zutat beim billigsten Laden; tippst du auf einen Laden, siehst du alles dort.
- Die Preise kommen jeden Morgen automatisch von **heisse-preise.io**, einem Open-Source-Preisvergleich für österreichische Supermärkte. Es sind Richtwerte; die Zuordnung Produkt ↔ Zutat passiert über den Produktnamen. Prüfen kannst du sie unter https://k4rim1.github.io/karims-rezepte/preise-check.txt
- **Hofer** kommt jeden Morgen direkt von hofer.at. Hofer zeigt online aber nur einen Teil des Sortiments (vor allem Milchprodukte, Fleisch, Brot, Fisch, Aktionen); für den Rest nimmt die App den letzten bekannten Hofer-Preis von heisse-preise.io und zeigt dessen Datum an. **Billa** ist tagesaktuell, **Spar** so aktuell wie heisse-preise.io. **Lidl** veröffentlicht seine normalen Preise nicht online (nur Flugblatt-Aktionen) und fehlt deshalb; **Penny** ist in den Daten nicht enthalten.
- Zutaten, die die App nicht kennt (z. B. Sriracha, Kapern, Reispapier), sucht sie unter allen rund 15.000 Lebensmitteln in **produkte.json** und markiert Treffer mit ≈. Mit eingerichteter KI-Erkennung übersetzt die KI solche Zutaten zuerst in übliche österreichische Produktnamen und schätzt den Preis, wenn gar nichts passt („KI-Schätzung“).

## Wartung

- **Preise veraltet?** Auf GitHub im Repository **Actions → Kochbuch veröffentlichen → Run workflow**. GitHub pausiert tägliche Abläufe, wenn im Repository längere Zeit nichts passiert.
- **Backup:** In der App unter **Mehr → Backup speichern** (z. B. in iCloud Drive). Das Backup enthält Rezepte, Fotos, Ordner und Wochenplan. Wenn du die App vom Home-Bildschirm löschst, sind auch die Rezepte weg.
- **Am PC:** Adresse in Chrome oder Edge öffnen → in der Adressleiste **App installieren**. Rezepte überträgst du mit Backup speichern / laden.
- Öffentlich ist nur der App-Code in diesem Repository. Rezepte und Einkaufslisten liegen nur auf deinem Gerät.
