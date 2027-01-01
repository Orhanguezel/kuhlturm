-- =============================================================
-- FILE: 242_kuhlturm_tower_pages_de.sql
-- Kühlturm — dört Almanca kule sayfası kendi metnini alır (önceki metin ensotek.de ile aynıydı).
-- Değerler product_specs ve model kayıtlarından alınmıştır; kW = kcal/h x 1,163 / 1000. İdempotent.
-- =============================================================

SET NAMES utf8mb4;

UPDATE `product_i18n`
SET `title` = 'Geschlossener Kühlturm für sauberes Prozesswasser',
    `meta_title` = 'Geschlossener Kühlturm: Funktion, Baureihen, Auswahl',
    `meta_description` = 'Geschlossener Kühlturm mit Rohrschlange: Das Prozesswasser bleibt von der Luft getrennt. Baureihen CC CTP und CC DCTP, Leistungsbeispiel, Unterschied zum offenen Kühlturm.',
    `alt` = 'Geschlossener Kühlturm der Baureihe CC CTP / CC DCTP',
    `tags` = '["Geschlossener Kühlturm", "Rohrschlange", "Prozesskühlung"]',
    `specifications` = '{"Baureihen": "CC CTP (ein Ventilator), CC DCTP (zwei Ventilatoren)", "Modelle": "CC CTP-3C/3 bis CC CTP-6C/6; CC DCTP-5C/4 bis CC DCTP-6C/6", "Kühlprinzip": "indirekt: Prozesswasser in der Rohrschlange, Sprühwasser und Luft außen", "Leistungsbeispiel CC CTP-6C/6": "550 kW bei 94,6 m³/h, 35 auf 30 °C, Feuchtkugeltemperatur 22 °C", "Gehäuse": "glasfaserverstärkter Kunststoff (GFK)", "Typische Anwendungen": "Luftkompressoren, Induktionsöfen, Kältemaschinen"}',
    `description` = '<p>In einem geschlossenen Kühlturm fließt das Prozesswasser durch eine Rohrschlange und kommt nicht mit der Außenluft in Kontakt. Staub, Sauerstoff und Keime aus der Luft gelangen so nicht in den Kreislauf. Gekühlt wird von außen: Eine Pumpe sprüht Wasser auf die Rohre, ein Ventilator saugt Luft hindurch.</p>
<h2>Wann lohnt sich ein geschlossener Kühlturm?</h2>
<ul><li>Die gekühlte Maschine verträgt keine Ablagerungen, etwa ein Induktionsofen, ein Luftkompressor oder eine Kältemaschine.</li>
<li>Der Kreislauf soll mit Glykol oder aufbereitetem Wasser laufen, das nicht verdunsten darf.</li>
<li>Bei niedrigen Außentemperaturen soll die Anlage zeitweise ohne Sprühwasser arbeiten.</li>
</ul>
<p>Verträgt der Prozess den direkten Luftkontakt, ist ein <a href="/de/product/offene-kuehltuerme-einzelzelle-ctp-serie">offener Kühlturm</a> meist die einfachere Lösung: Er braucht keine Rohrschlange und keine zusätzliche Sprühpumpe.</p>
<h2>Baureihen und Leistung</h2>
<p>CC CTP hat einen Ventilator, CC DCTP zwei. Als Anhaltspunkt: Das Modell CC CTP-6C/6 kühlt 94,6 m³/h von 35 auf 30 °C und führt dabei 550 kW ab, gerechnet mit 22 °C Feuchtkugeltemperatur. Seine Grundfläche beträgt 2,1 × 3,0 m, das Betriebsgewicht 8.400 kg. Bei anderen Temperaturen ändert sich die Leistung.</p>
<h2>Winterbetrieb und Wartung</h2>
<p>Steht die Anlage bei Frost still, kann das Wasser in der Rohrschlange gefrieren und sie beschädigen. Üblich sind Glykol im Kreislauf, ein kleiner Dauerumlauf oder das Entleeren der Rohre. Das Sprühwasser bleibt ein offener Wasserkreis und muss überwacht und behandelt werden. Was Betreiber dabei beachten, steht unter <a href="/de/service/maintenance-repair">Kühlturm-Wartung</a>.</p>
<h2>Angaben für ein Angebot</h2>
<p>Wir benötigen Volumenstrom oder Kühlleistung, Ein- und Austrittstemperatur, das Medium samt Glykolanteil, den zulässigen Druckverlust und den Aufstellort. Eine Übersicht bietet die <a href="/de/library/erforderliche-daten-fuer-kuehlturm-auswahl">Checkliste zur Kühlturm-Auswahl</a>.</p>'
WHERE `product_id` = 'bbbb0001-2222-4222-8222-bbbbbbbb0001' AND `locale` = 'de';

UPDATE `product_i18n`
SET `title` = 'Offener Kühlturm mit einer Zelle (CTP)',
    `meta_title` = 'Offener Kühlturm CTP: 18 bis 700 m³/h, eine Zelle',
    `meta_description` = 'Offener Kühlturm aus GFK mit einer Zelle: 18 bis 700 m³/h, rund 105 bis 4.070 kW bei 35/30/25 °C. Mit Beispielmodellen, Abmessungen und Hinweisen zur Auswahl.',
    `alt` = 'Offener Kühlturm der CTP-Serie mit einer Zelle',
    `tags` = '["Offener Kühlturm", "Eine Zelle", "GFK-Kühlturm"]',
    `specifications` = '{"Baureihe": "CTP, eine Zelle", "Modelle": "CTP-1 bis CTP-35", "Wassermenge bei 35/30/25 °C": "18 bis 700 m³/h", "Kühlleistung bei 35/30/25 °C": "90.000 bis 3.500.000 kcal/h (rund 105 bis 4.070 kW)", "Ventilatordurchmesser": "630 bis 3.700 mm", "Gehäuse": "glasfaserverstärkter Kunststoff (GFK)"}',
    `description` = '<p>Die CTP-Serie umfasst offene Kühltürme mit einer Zelle und einem Ventilator. Sie kühlen je nach Modell 18 bis 700 m³ Wasser pro Stunde von 35 auf 30 °C, gerechnet mit 25 °C Feuchtkugeltemperatur. Das entspricht rund 105 bis 4.070 kW.</p>
<h2>So kühlt ein offener Kühlturm</h2>
<p>Das warme Wasser wird oben verteilt und rieselt über die Füllkörper. Der Ventilator saugt Luft von unten nach oben hindurch. Ein kleiner Teil des Wassers verdunstet und entzieht dem Rest die Wärme. Mehr dazu: <a href="/de/library/funktionsprinzip-offener-kuehlturm">Funktionsprinzip des offenen Kühlturms</a>.</p>
<h2>Beispiele aus der Serie</h2>
<table><thead><tr><th>Modell</th>
<th>Wassermenge</th>
<th>Grundfläche</th>
</tr>
</thead>
<tbody><tr><td>CTP-3C</td>
<td>50 m³/h</td>
<td>1,6 × 1,6 m</td>
</tr>
<tr><td>CTP-4C</td>
<td>70 m³/h</td>
<td>1,6 × 2,1 m</td>
</tr>
<tr><td>CTP-6</td>
<td>126 m³/h</td>
<td>2,1 × 3,0 m</td>
</tr>
</tbody></table>
<p>Alle Werte gelten für 35 °C Eintritt, 30 °C Austritt und 25 °C Feuchtkugeltemperatur.</p>
<h2>Die passende Größe finden</h2>
<p>Rechnen Sie mit der Feuchtkugeltemperatur Ihres Standorts, nicht mit dem Katalogwert. Je näher die gewünschte Kaltwassertemperatur an der Feuchtkugeltemperatur liegt, desto größer wird der Turm. Auf einem Dach zählt das Betriebsgewicht mit Wasser; beim CTP-6 sind das 4.200 kg. Welche Angaben wir benötigen, steht in der <a href="/de/library/erforderliche-daten-fuer-kuehlturm-auswahl">Checkliste zur Kühlturm-Auswahl</a>.</p>
<h2>Wann eine andere Bauart besser passt</h2>
<ul><li>Die Anlage soll bei einer Störung mit Teillast weiterlaufen: <a href="/de/product/offene-kuehltuerme-doppelzelle-dctp-serie">offener Kühlturm mit zwei Zellen</a>.</li>
<li>Das Prozesswasser darf nicht mit Luft in Kontakt kommen: <a href="/de/product/geschlossene-kuehltuerme-cc-ctp-cc-dctp">geschlossener Kühlturm</a>.</li>
</ul>'
WHERE `product_id` = 'bbbb0002-2222-4222-8222-bbbbbbbb0002' AND `locale` = 'de';

UPDATE `product_i18n`
SET `title` = 'Offener Kühlturm mit zwei Zellen (DCTP)',
    `meta_title` = 'Kühlturm mit zwei Zellen: DCTP, 100 bis 1.400 m³/h',
    `meta_description` = 'Offener Kühlturm mit zwei Zellen und zwei Ventilatoren: 100 bis 1.400 m³/h bei 35/30/25 °C. Vorteile bei Teillast und Wartung, Beispielmodelle, Platz- und Lastbedarf.',
    `alt` = 'Offener Kühlturm der DCTP-Serie mit zwei Zellen',
    `tags` = '["Offener Kühlturm", "Zwei Zellen", "GFK-Kühlturm"]',
    `specifications` = '{"Baureihe": "DCTP, zwei Zellen", "Modelle": "DCTP-3 bis DCTP-35", "Wassermenge bei 35/30/25 °C": "100 bis 1.400 m³/h", "Kühlleistung bei 35/30/25 °C": "500.000 bis 7.000.000 kcal/h (rund 580 bis 8.140 kW)", "Wassermenge bei 40/30/24 °C": "72 bis 1.050 m³/h", "Kühlleistung bei 40/30/24 °C": "720.000 bis 10.500.000 kcal/h (rund 840 bis 12.200 kW)", "Betriebsgewicht": "2.500 bis 45.000 kg", "Gehäuse": "glasfaserverstärkter Kunststoff (GFK)"}',
    `description` = '<p>Ein DCTP-Kühlturm verbindet zwei offene Kühlzellen mit je einem eigenen Ventilator. Die Serie deckt 100 bis 1.400 m³/h ab, wenn das Wasser bei 25 °C Feuchtkugeltemperatur von 35 auf 30 °C gekühlt wird.</p>
<h2>Was die zweite Zelle bringt</h2>
<ul><li><strong>Teillast:</strong> Bei geringem Bedarf oder kühler Witterung kann ein Ventilator abgeschaltet werden, wenn die Steuerung dafür ausgelegt ist.</li>
<li><strong>Störung:</strong> Fällt ein Ventilator aus, kühlt die andere Zelle mit verringerter Leistung weiter.</li>
<li><strong>Wartung:</strong> Arbeiten an Motor und Ventilator einer Zelle sind leichter einzuplanen, wenn die andere in Betrieb bleibt. Ob auch die Wasserseite getrennt absperrbar sein soll, legen Sie bei der Auslegung fest.</li>
</ul>
<h2>Zwei Modelle im Vergleich</h2>
<table><thead><tr><th></th>
<th>DCTP-24C</th>
<th>DCTP-26C</th>
</tr>
</thead>
<tbody><tr><td>Wassermenge</td>
<td>960 m³/h</td>
<td>1.060 m³/h</td>
</tr>
<tr><td>Grundfläche</td>
<td>4,9 × 9,6 m</td>
<td>5,4 × 9,6 m</td>
</tr>
<tr><td>Motorleistung</td>
<td>2 × 22 kW</td>
<td>2 × 30 kW</td>
</tr>
<tr><td>Betriebsgewicht</td>
<td>26.000 kg</td>
<td>33.000 kg</td>
</tr>
</tbody></table>
<p>Wassermengen bei 35/30/25 °C. Das Modell DCTP-26C kühlt rund 10 % mehr Wasser, braucht dafür aber 16 kW mehr Motorleistung und ein stärkeres Fundament.</p>
<h2>Aufstellung planen</h2>
<p>Beide Zellen brauchen freie Luftzufuhr und Platz für den Ventilatorausbau. Steht der Turm zu nah an einer Wand, saugt er die eigene feuchte Abluft wieder an. Hinweise dazu: <a href="/de/blog/kuehlturm-layout-industrieanlagen">Kühlturm-Layout für Industrieanlagen</a>.</p>
<p>Unter 700 m³/h kann ein <a href="/de/product/offene-kuehltuerme-einzelzelle-ctp-serie">Kühlturm mit einer Zelle</a> genügen. Reichen 1.400 m³/h nicht aus, folgt die <a href="/de/product/offene-kuehltuerme-dreifachzelle-tctp-serie">TCTP-Serie mit drei Zellen</a>.</p>'
WHERE `product_id` = 'bbbb0003-2222-4222-8222-bbbbbbbb0003' AND `locale` = 'de';

UPDATE `product_i18n`
SET `title` = 'Offener Kühlturm mit drei Zellen (TCTP)',
    `meta_title` = 'Kühlturm mit drei Zellen: TCTP, bis 2.080 m³/h',
    `meta_description` = 'Offener Kühlturm mit drei Zellen für große Wassermengen: 140 bis 2.080 m³/h bei 35/30/25 °C, rund 810 bis 12.100 kW. Mit Gewichten und Hinweisen zu Fundament und Regelung.',
    `alt` = 'Offener Kühlturm der TCTP-Serie mit drei Zellen',
    `tags` = '["Offener Kühlturm", "Drei Zellen", "GFK-Kühlturm"]',
    `specifications` = '{"Baureihe": "TCTP, drei Zellen", "Modelle": "TCTP-3 bis TCTP-35", "Wassermenge bei 35/30/25 °C": "140 bis 2.080 m³/h", "Kühlleistung bei 35/30/25 °C": "700.000 bis 10.400.000 kcal/h (rund 810 bis 12.100 kW)", "Wassermenge bei 40/30/24 °C": "110 bis 1.530 m³/h", "Kühlleistung bei 40/30/24 °C": "1.100.000 bis 15.300.000 kcal/h (rund 1.280 bis 17.800 kW)", "Leergewicht": "950 bis 11.500 kg", "Betriebsgewicht": "3.400 bis 60.000 kg", "Gehäuse": "glasfaserverstärkter Kunststoff (GFK)"}',
    `description` = '<p>Die TCTP-Serie ist für Werke mit großem Kühlwasserbedarf gedacht. Drei Zellen mit je einem Ventilator kühlen zusammen bis zu 2.080 m³/h von 35 auf 30 °C, gerechnet mit 25 °C Feuchtkugeltemperatur. Das sind rund 12.100 kW.</p>
<h2>Leistung bei zwei Auslegungspunkten</h2>
<table><thead><tr><th>Warmwasser / Kaltwasser / Feuchtkugel</th>
<th>Wassermenge</th>
<th>Kühlleistung</th>
</tr>
</thead>
<tbody><tr><td>35 / 30 / 25 °C</td>
<td>140 bis 2.080 m³/h</td>
<td>rund 810 bis 12.100 kW</td>
</tr>
<tr><td>40 / 30 / 24 °C</td>
<td>110 bis 1.530 m³/h</td>
<td>rund 1.280 bis 17.800 kW</td>
</tr>
</tbody></table>
<p>Der Vergleich zeigt, warum die Wassermenge allein nicht genügt: Bei 10 statt 5 Grad Abkühlung fließt weniger Wasser, der Turm führt aber mehr Wärme ab.</p>
<h2>Fundament und Transport</h2>
<p>Das größte Modell wiegt leer 11.500 kg und im Betrieb bis zu 60.000 kg. Für das Fundament gilt das Betriebsgewicht, für Transport und Kran das Leergewicht. Klären Sie Zufahrt und Kranstellplatz vor der Bestellung.</p>
<h2>Drei Stufen für wechselnde Last</h2>
<p>Mit passender Steuerung werden die Ventilatoren einzeln zu- und abgeschaltet. So folgt die Kühlung dem Bedarf, zum Beispiel wenn nicht alle Produktionslinien laufen. Mit Frequenzumrichtern lässt sich die Kaltwassertemperatur feiner regeln.</p>
<h2>Alternativen</h2>
<p>Bis 1.400 m³/h kommt auch die <a href="/de/product/offene-kuehltuerme-doppelzelle-dctp-serie">DCTP-Serie mit zwei Zellen</a> infrage. Soll ein bestehender großer Turm erhalten bleiben, prüfen Sie zuerst eine <a href="/de/service/modernization-retrofit">Kühlturm-Sanierung</a>. Die Angaben für eine Auslegung stehen in der <a href="/de/library/erforderliche-daten-fuer-kuehlturm-auswahl">Checkliste zur Kühlturm-Auswahl</a>.</p>'
WHERE `product_id` = 'bbbb0004-2222-4222-8222-bbbbbbbb0004' AND `locale` = 'de';
