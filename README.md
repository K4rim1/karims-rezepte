# Karim’s Rezepte

Rezepte speichern, Koch-Videos von TikTok und Instagram übernehmen und Einkaufslisten mit ungefähren Preisen von Billa, Spar, Hofer, Lidl, Penny und dm erstellen. Die App läuft als Web-App, ist gratis und funktioniert auch offline.

**App-Adresse:** https://k4rim1.github.io/karims-rezepte/

## Aufs iPhone holen

1. Die Adresse in **Safari** öffnen.
2. Teilen-Symbol → **Zum Home-Bildschirm** → **Hinzufügen**. (Den Namen kannst du dort noch kürzen, falls er unter dem Symbol abgeschnitten wird.)
3. Ab jetzt immer über das neue Symbol öffnen. Safari und die Home-Bildschirm-App speichern Rezepte getrennt.

## So ist die App aufgebaut

Unten gibt es fünf Bereiche (schwebende Glas-Leiste im iOS-26/27-Stil, Hell- und Dunkelmodus):

- **Rezepte** – alle Rezepte als Karten mit Foto, Suche, Sortierung, **Favoriten** (Stern) und **Ordner** (z. B. „Meal Prep“). Ordner können Unterordner haben. Über das Sortieren-Symbol (oder Mehr → Ordner) wählst du die Ansicht: **Filterleiste** über allen Rezepten oder **Ordner wie im Explorer** – oben alle Ordner, reintippen, darin Unterordner und Rezepte, mit Zurück eine Ebene hoch. Automatische Ordner: unter 30 Minuten, noch nie / lange nicht gekocht, günstig, viel Eiweiß, am besten bewertet. Auf jeder Karte steht der **Preis pro Portion** (anteilig gerechnet, günstigster Laden); sortierbar nach „Günstigste zuerst“ und „Beste Bewertung“. Lang auf eine Karte drücken öffnet ein Schnellmenü. Mit **Auswählen** (oben) markierst du mehrere Rezepte und kannst sie auf einmal in einen Ordner verschieben (im Ordner: verschieben statt kopieren, auch in einen neuen Ordner), zu Favoriten machen, auf die nächsten freien Tage planen, in den Einkauf legen oder löschen – jeweils mit Rückgängig. Mit **+** holst du ein Rezept aus der Zwischenablage, fügst Text ein oder schreibst es selbst.
- **Entdecken** – mit der KI im Internet nach echten, gut bewerteten Rezepten suchen und mit einem Tipp übernehmen, oder **mit meinen Zutaten**: eingeben oder den **Kühlschrank fotografieren** (auch mehrere Fotos: Gefrierfach, Vorratsschrank) – die KI erkennt, was da ist, du hakst ab, was stimmt. Dann siehst du, welche Rezepte am besten passen und was fehlt, und kannst den Coach fragen, was du daraus kochen kannst.
- **Planer** – Wochenansicht Montag bis Sonntag. Rezepte (mit Portionen) oder Notizen wie „Essen gehen“ auf Tage legen. **Woche füllen** schlägt Rezepte vor, die du länger nicht gekocht hast (wählbar aus Ordner und mit Höchstpreis pro Portion). Oben stehen die Kosten der Woche, bei Rezepten mit „über Nacht“, „marinieren“ usw. erinnert der Vortag ans Vorbereiten. **Einkaufen** legt alle Zutaten der Woche auf die Einkaufsliste.
- **Einkauf** – oben die Rezepte mit ihren Portionen, darunter die zusammengerechneten Zutaten mit Preisen, sortiert nach Supermarkt. Bei jeder Zutat steht, für welches Rezept sie ist. Wischen nach rechts hakt ab, nach links verschiebt zu „Hast du daheim“. Gewürze und Kräuter stehen einzeln da.
- **Fitness** – Ernährungstagebuch und Training in einem (siehe unten).
- **Mehr** – übersichtliche Liste wie in den iPhone-Einstellungen (jede Zeile zeigt kurz den Stand und öffnet eine eigene Seite): Rezepte holen, Ordner, Darstellung, KI, Preise & Läden, Anleitungen für die Kurzbefehle (auch **iPhone-Timer** über die Uhr-App und **Einkaufsliste an Erinnerungen**), Ordner, KI, Supermärkte, **Sync zwischen Geräten** über ein privates GitHub-Repository, Backup mit Erinnerung.

**TikTok & Instagram ohne Kurzbefehl:** Im Video auf Teilen → Link kopieren → App öffnen → Geteiltes Rezept einfügen. Die App holt die Beschreibung samt Foto selbst (über die Gratis-Dienste r.jina.ai und images.weserv.nl, nur der öffentliche Link wird übergeben). Steht das Rezept nur im Video, kann Google Gemini ein gespeichertes Video auslesen (+ → Aus Fotos, Screenshots oder Video, bis 15 MB).

Im Rezept: Favorit, Planen, Einkaufen und Ordner mit einem Tipp. Portionen rechnen alle Mengen um. Zeitangaben in den Schritten („10 Minuten“) starten einen **Timer**, der **Kochmodus** zeigt Schritt für Schritt große Schrift samt der Zutaten für diesen Schritt (mit KI einmal pro Rezept genau zugeordnet – auch „würzen“, „die restlichen Zutaten“ und aufgeteilte Mengen wie „die Hälfte“; ohne KI nach Wortstamm; mit **Anpassen** legst du Zutaten und Text eines Schritts selbst fest), eine Vorschau auf den nächsten Schritt, kann vorlesen, die Schrift vergrößern und mehrere Rezepte parallel führen. Danach bewertest du mit Sternen und hältst Notizen fürs nächste Mal fest. Zutat lange drücken: nach dieser Zutat umrechnen („ich habe nur 350 g“), Ersatz per KI finden oder einzeln einkaufen. Nährwerte schätzt die KI auf Knopfdruck. **Als Link teilen** packt das Rezept in einen Link, den Freunde mit einem Tipp übernehmen. Eigene Rezepte schreibst du mit Foto, Zutatenzeilen (Menge + Zutat), Gruppen und Schritten; die Reihenfolge änderst du am Griff ⋮⋮. Unfertige Rezepte bleiben als Entwurf erhalten.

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
- **Günstigste Mischung** zeigt jede Zutat beim billigsten Laden; tippst du auf einen Laden, siehst du alles dort. Jeder Laden rechnet dabei die **ganze Liste**: Was es dort nicht gibt („woanders“), wird mit dem günstigsten anderen Laden ergänzt – so sind die Summen vergleichbar und die Mischung ist nie teurer als ein einzelner Laden.
- Die Preise kommen jeden Morgen automatisch von **heisse-preise.io**, einem Open-Source-Preisvergleich für österreichische Supermärkte. Es sind Richtwerte; die Zuordnung Produkt ↔ Zutat passiert über den Produktnamen. Prüfen kannst du sie unter https://k4rim1.github.io/karims-rezepte/preise-check.txt
- **Hofer, Lidl, Penny und dm** kommen jeden Morgen direkt von ihren Websites (hofer.at, lidl.at, penny.at, dm.at – dieselben öffentlichen Produktlisten, die auch die Websites anzeigen). Hofer, Lidl und Penny zeigen online nur einen Teil ihres Sortiments (Lidl vor allem Aktionen und Eigenmarken-Highlights, Penny rund 600 Produkte); was dort fehlt, steht als „woanders“. Für Hofer nimmt die App beim Rest den letzten bekannten Preis und zeigt dessen Datum. dm ist mit dem Lebensmittel-Sortiment dabei (rund 1.900 Produkte, viel Bio). **Billa** ist über heisse-preise.io tagesaktuell. **Spar** blockiert seit Herbst 2026 automatische Abfragen; dort gelten die letzten bekannten Preise mit Datum.
- **Läden wählen:** In der Einkaufsliste unter den Preisen auf **Läden** tippen und z. B. Billa ausschalten, wenn keiner in der Nähe ist – die günstigste Mischung rechnet dann nur noch mit den übrigen Läden.
- **Falsch zugeordnet?** Auf die Produktzeile unter einer Zutat tippen (✎). Dort schreibst du, wonach gesucht werden soll (z. B. „Essiggurken“ statt frischer Gurken) – mit eingerichteter KI sucht sie mit deiner Beschreibung mit. Du kannst ein bestimmtes Produkt antippen oder je Laden automatisch das günstigste nehmen; die App merkt sich das für diese Zutat, auch in den Rezeptkosten. „Zurück zur automatischen Zuordnung“ macht es rückgängig.
- Zutaten, die die App nicht kennt (z. B. Sriracha, Kapern, Reispapier), sucht sie unter allen rund 15.000 Lebensmitteln in **produkte.json** und markiert Treffer mit ≈. Mit eingerichteter KI-Erkennung übersetzt die KI solche Zutaten zuerst in übliche österreichische Produktnamen und schätzt den Preis, wenn gar nichts passt („KI-Schätzung“).

## Fitness: Ernährung & Training

Einmal unter **Fitness → Profil** Geschlecht, Geburtsjahr, Größe, Gewicht, Alltag und Ziel (abnehmen, halten, Muskeln aufbauen) eintragen. Die App rechnet daraus deinen Bedarf (Mifflin-St-Jeor-Formel): Kalorien, Eiweiß, Kohlenhydrate, Fett, Ballaststoffe und Wasser. Nach etwa zwei Wochen mit Einträgen und Wiegen lernt sie deinen **echten Verbrauch** aus Essen und Gewichtsverlauf (wie MacroFactor) und passt die Ziele an.

- **Heute** – Kalorien-Ring und Makros, Mahlzeiten, Wasser-Gläser, Training des Tages, Gewicht und Schritte. Mit den Pfeilen blätterst du durch frühere Tage, „Wie gestern“ übernimmt eine ganze Mahlzeit.
- **Essen eintragen** – **Foto** vom Teller oder von der Nährwerttabelle (die KI erkennt alles und schätzt die Mengen, du kannst die Gramm anpassen), **Beschreiben** („2 Semmeln mit Butter, Melange“), **Produkt suchen** und **Barcode** über Open Food Facts, **aus deinen Rezepten** – in **Portionen** (auch ¼, ½, ¾), in **Stücken** („Kuchen in 16 Stücke geteilt, 1 Stück gegessen“) oder in **Gramm** (Gewicht des ganzen Rezepts wird aus den Zutaten geschätzt oder von dir gewogen); die Aufteilung merkt sich die App pro Rezept. Nährwerte schätzt die KI einmal pro Rezept, **nur Kalorien** und „Zuletzt gegessen“. Im Rezept geht es auch über **⋯ → Gegessen eintragen**, im Planer geplante Gerichte stehen unter „Geplant“.
- **Training** – Sport eintragen (25 Sportarten inkl. Volleyball und Beachvolleyball, Verbrauch nach MET-Werten, beim Laufen/Gehen/Radfahren nach Tempo), Wochenplan mit Uhrzeiten (als Kalender-Datei mit Erinnerung exportierbar), **Workouts** mit Übungen, Sätzen und Wiederholungen (Vorlagen: Ganzkörper, Push/Pull/Beine, Zuhause), Workout-Logger mit den Werten vom letzten Mal, Pausen-Timer mit Ton und **Rekorden** (geschätztes 1RM). **Übungsvorschau** wie bei Hevy: Ein Workout antippen zeigt alle Übungen mit Bild, Sätzen und deinen letzten Werten; jede Übung hat eine Seite mit Bild (Start- und Endposition im Wechsel), beanspruchten Muskeln, Ausführungstipps und deinem Verlauf. Die Bilder stammen aus der offenen Übungsdatenbank wger.de (CC BY-SA, Urheber steht beim Bild) und bleiben nach dem ersten Laden offline verfügbar. Die KI erstellt auf Wunsch einen ganzen Plan.
- **Fortschritt** – geglätteter Gewichtstrend mit Prognose zum Zielgewicht, Kalorien und Eiweiß im Schnitt, Trainingsminuten pro Woche (WHO-Empfehlung 150 min).
- **Coach** (✦ oben rechts, auch im Planer) – ein Chat, der dein Profil, deine Einträge, dein Training, Essensplan, Einkaufsliste und Rezepte kennt. Er kann Dinge für dich erledigen: Essen oder Rezepte eintragen, Rezepte einplanen, neue Rezepte speichern, Artikel auf die Einkaufsliste setzen, Wasser, Sport, Gewicht, Trainingstermine und Workouts eintragen. Jede Aktion erscheint als Karte und passiert erst, wenn du **Eintragen/Speichern** tippst (mit ✎ vorher anpassen, danach rückgängig machen). **Andere Antwort**, Anschlussfragen und **Neues Gespräch** sind immer da; der Verlauf bleibt auf dem Gerät.
- KI-Trainingsplan und Foto-Erkennung lassen sich nachträglich korrigieren: „Was soll anders sein?“ bzw. „Etwas falsch erkannt?“.
- **Apple Health / Apple Watch** – eine Web-App darf Health nicht lesen. Ein Kurzbefehl mit Automation schickt Schritte, Aktivkalorien und Gewicht jeden Abend über den privaten Eingang (Anleitung unter Fitness → Profil).
- Alle Werte sind Richtwerte, kein ärztlicher Rat. Die App bleibt beim Abnehmen nie unter dem Grundumsatz.

## Wartung

- **Preise veraltet?** Auf GitHub im Repository **Actions → Kochbuch veröffentlichen → Run workflow**. GitHub pausiert tägliche Abläufe, wenn im Repository längere Zeit nichts passiert.
- **Backup:** In der App unter **Mehr → Backup speichern** (z. B. in iCloud Drive). Das Backup enthält Rezepte, Fotos, Ordner, Wochenplan und das Fitness-Tagebuch. Wenn du die App vom Home-Bildschirm löschst, sind auch die Rezepte weg.
- **Am PC:** Adresse in Chrome oder Edge öffnen → in der Adressleiste **App installieren**. Rezepte überträgst du mit Backup speichern / laden.
- Öffentlich ist nur der App-Code in diesem Repository. Rezepte und Einkaufslisten liegen nur auf deinem Gerät.
