const QUESTIONS = [
  {
    "domain": "amg",
    "question": "Eine Apotheke stellt aus eigener Defektur täglich etwa 80 Packungen eines Hustensafts her und gibt sie nur in der eigenen Offizin ab. Welche Aussage zur Zulassung trifft zu?",
    "options": {
      "A": "Eine Zulassung ist erst ab etwa 200 abgabefertigen Packungen pro Tag nötig, darunter genügt eine Anzeige beim Gesundheitsamt.",
      "B": "Eine Zulassung ist nicht erforderlich, solange es höchstens 100 abgabefertige Packungen pro Tag sind und die Abgabe in der eigenen Apotheke erfolgt.",
      "C": "Eine Zulassung beim BfArM ist erforderlich, weil jedes im Voraus hergestellte Arzneimittel ein Fertigarzneimittel darstellt.",
      "D": "Eine Zulassung ist dann entbehrlich, wenn die Apotheke für jede Packung eine ärztliche Verschreibung vorliegen hat."
    },
    "answer": "B",
    "explanation": "Defekturarzneimittel unterliegen nach § 21 AMG nicht der Zulassungspflicht, wenn sie in einer Menge bis zu 100 abgabefertigen Packungen pro Tag in der Apotheke hergestellt und dort abgegeben werden. Eine Verschreibung ist für diese Ausnahme nicht Voraussetzung, und eine Zulassung beim BfArM wird nicht verlangt.",
    "id": 1
  },
  {
    "domain": "amg",
    "question": "Ein Nahrungsergänzungsmittel wirbt nicht mit Heilversprechen, enthält aber einen Wirkstoff, der den Blutdruck pharmakologisch messbar senkt. Wie ist das Produkt einzuordnen?",
    "options": {
      "A": "Als Medizinprodukt, weil es oral eingenommen wird und der Hersteller eine Gesundheitsangabe macht.",
      "B": "Als Lebensmittel, weil auf der Verpackung keine Krankheit und keine Heilung genannt werden.",
      "C": "Als Funktionsarzneimittel, da es pharmakologisch auf Körperfunktionen wirkt.",
      "D": "Als Kosmetikum, weil es nicht zur Behandlung einer bestimmten Erkrankung vorgesehen ist."
    },
    "answer": "C",
    "explanation": "Nach § 2 AMG gibt es neben dem Präsentationsarzneimittel das Funktionsarzneimittel. Entscheidend ist, dass ein Stoff pharmakologisch, immunologisch oder metabolisch wirkt. Ein Medizinprodukt wirkt dagegen hauptsächlich physikalisch, und die Etikettierung als Lebensmittel schützt nicht vor der Einstufung.",
    "id": 2
  },
  {
    "domain": "amg",
    "question": "Wer gilt nach dem AMG als pharmazeutischer Unternehmer?",
    "options": {
      "A": "Wer es unter eigenem Namen in den Verkehr bringt, auch ohne eigene Herstellung.",
      "B": "Die Bundesoberbehörde, die für das Arzneimittel die Zulassung erteilt hat.",
      "C": "Der Apotheker, der das Arzneimittel an den Patienten abgibt und die Beratung durchführt.",
      "D": "Wer ein Arzneimittel selbst im eigenen Betrieb herstellt und in Packungen abfüllt."
    },
    "answer": "A",
    "explanation": "Pharmazeutischer Unternehmer ist, wer das Arzneimittel unter seinem Namen in den Verkehr bringt. Dazu gehört auch ein Unternehmen, das die Herstellung an einen Lohnhersteller vergibt. Apotheker bei der Abgabe und Zulassungsbehörden sind keine pharmazeutischen Unternehmer.",
    "id": 3
  },
  {
    "domain": "amg",
    "question": "Ein Unternehmen will einen neuen monoklonalen Antikörper in der EU zulassen lassen. Welches Verfahren ist dafür vorgeschrieben?",
    "options": {
      "A": "Das Verfahren der gegenseitigen Anerkennung auf Grundlage einer Zulassung aus einem Drittstaat.",
      "B": "Das dezentrale Verfahren mit einem Referenzmitgliedstaat, der die Bewertung für alle übernimmt.",
      "C": "Das nationale Verfahren beim BfArM, weil der Antrag in Deutschland gestellt wird.",
      "D": "Das zentralisierte Verfahren über die EMA mit Entscheidung der EU-Kommission."
    },
    "answer": "D",
    "explanation": "Arzneimittel aus Biotechnologie sowie bestimmte Indikationsgebiete wie Krebs, Diabetes, HIV und seltene Leiden müssen zentral nach der Verordnung (EG) Nr. 726/2004 zugelassen werden. Die EMA bewertet, die Kommission entscheidet. Nationale und dezentrale Verfahren sind für diese Produkte nicht vorgesehen.",
    "id": 4
  },
  {
    "domain": "amg",
    "question": "Nach welcher Frist darf ein Generikum frühestens in den Verkehr gebracht werden, wenn das Referenzarzneimittel in der EU erstmals zugelassen wurde?",
    "options": {
      "A": "Zehn Jahre nach der Erstzulassung des Referenzarzneimittels, bei Zusatznutzen kann sie um ein Jahr verlängert werden.",
      "B": "Drei Jahre nach der Erstzulassung, sobald ein Bioäquivalenznachweis vorliegt und die nationale Behörde zustimmt.",
      "C": "Zwanzig Jahre nach der Erstzulassung, entsprechend der Laufzeit eines Patents auf den Wirkstoff.",
      "D": "Fünf Jahre nach der Erstzulassung, danach läuft noch der Patentschutz des Originals."
    },
    "answer": "A",
    "explanation": "In der EU gilt acht Jahre Datenschutz und zwei Jahre Marktschutz, insgesamt also zehn Jahre, mit einer möglichen Verlängerung um ein Jahr. Das Patent ist davon unabhängig und kann länger oder kürzer wirken. Der Bioäquivalenznachweis verkürzt diese Fristen nicht.",
    "id": 5
  },
  {
    "domain": "amg",
    "question": "Ein Arzneimittel erhält seine Zulassung und wird nach fünf Jahren zum ersten Mal verlängert. Wie lange gilt die Zulassung danach?",
    "options": {
      "A": "Drei Jahre, danach läuft sie aus, wenn die Packungsbeilage nicht aktualisiert wurde.",
      "B": "Unbefristet, außer bei einer behördlichen Anordnung zur Verlängerung.",
      "C": "Wieder fünf Jahre, danach muss die Verlängerung jeweils neu beantragt werden.",
      "D": "Zehn Jahre, dann folgt eine automatische Rücknahme ohne Antrag des Inhabers."
    },
    "answer": "B",
    "explanation": "Eine Zulassung gilt zunächst fünf Jahre. Nach der ersten Verlängerung ist sie unbefristet, außer die Behörde ordnet aus Gründen der Pharmakovigilanz eine weitere fünfjährige Verlängerung an. Die anderen Fristen kennt das Zulassungsrecht nicht.",
    "id": 6
  },
  {
    "domain": "amg",
    "question": "Ein Drogeriemarkt möchte Ibuprofen 400 mg Filmtabletten in sein Sortiment aufnehmen. Was gilt?",
    "options": {
      "A": "Das ist erlaubt, wenn ein Apotheker aus der Nachbarschaft die Abgabe telefonisch freigibt.",
      "B": "Das ist unzulässig, weil apothekenpflichtige Arzneimittel nur in Apotheken verkauft werden dürfen.",
      "C": "Das ist erlaubt, wenn der Markt eine Packungsbeilage beilegt und höchstens zehn Tabletten abgibt.",
      "D": "Das ist erlaubt, weil Ibuprofen 400 mg nicht verschreibungspflichtig ist und deshalb frei verkäuflich sein muss."
    },
    "answer": "B",
    "explanation": "Nach § 43 AMG dürfen apothekenpflichtige Arzneimittel nur in Apotheken in den Verkehr gebracht werden. Fehlende Verschreibungspflicht bedeutet nicht, dass ein Mittel freiverkäuflich ist. Weder eine Mengenbegrenzung noch eine telefonische Freigabe ändert daran etwas.",
    "id": 7
  },
  {
    "domain": "amg",
    "question": "Welche Aussage zur Selbstbedienung von Arzneimitteln ist richtig?",
    "options": {
      "A": "In der Freiwahl der Apotheke dürfen auch Arzneimittel mit Warnhinweis auf der Packung stehen, wenn ein Schild darauf hinweist.",
      "B": "Alle nicht verschreibungspflichtigen Arzneimittel dürfen in der Apotheke frei im Verkaufsraum stehen.",
      "C": "Selbstbedienung ist erlaubt, wenn der Kunde schriftlich bestätigt, die Packungsbeilage gelesen zu haben.",
      "D": "Apothekenpflichtige Arzneimittel sind der Selbstbedienung entzogen, freiverkäufliche dürfen in die Freiwahl."
    },
    "answer": "D",
    "explanation": "Nach § 52 AMG ist die Selbstbedienung für apothekenpflichtige Arzneimittel verboten, für freiverkäufliche erlaubt. Die Apotheke muss apothekenpflichtige Ware so platzieren, dass Kunden sie nicht selbst entnehmen können. Eine Bestätigung des Kunden hebt das Verbot nicht auf.",
    "id": 8
  },
  {
    "domain": "amg",
    "question": "In welcher Rechtsverordnung sind die verschreibungspflichtigen Stoffe und Zubereitungen aufgeführt?",
    "options": {
      "A": "In Anlage 1 der Arzneimittelverschreibungsverordnung (AMVV).",
      "B": "In der Anlage der Apothekenbetriebsordnung (ApBetrO) zu den Ausstattungspflichten.",
      "C": "In der Arzneimittelpreisverordnung (AMPreisV) im Abschnitt zur Rezeptur.",
      "D": "In den Anlagen I bis III des Betäubungsmittelgesetzes (BtMG)."
    },
    "answer": "A",
    "explanation": "Die Verschreibungspflicht wird nach § 48 AMG durch Rechtsverordnung festgelegt. Die AMVV enthält in Anlage 1 die Stoffe, für die sie gilt. BtMG, ApBetrO und AMPreisV regeln andere Bereiche.",
    "id": 9
  },
  {
    "domain": "amg",
    "question": "Nachts verlangt ein Asthmapatient dringend ein verschreibungspflichtiges Salbutamol-Dosieraerosol, ein Arzt ist nicht erreichbar. Was darf die Apotheke?",
    "options": {
      "A": "Die Abgabe verweigern, bis der Patient am nächsten Tag ein gültiges Rezept vorlegt, weil keine Notfallregelung besteht.",
      "B": "Eine Großpackung abgeben, wenn der Patient die Kosten selbst trägt, schriftlich zustimmt und den Notfall bestätigt.",
      "C": "Die kleinste Packung ohne Verschreibung abgeben, wenn die Anwendung dringend ist, und den Vorgang dokumentieren und die Verschreibung nachreichen lassen.",
      "D": "Erst nach telefonischer Zustimmung der Krankenkasse die Abgabe vornehmen und das Rezept danach entfallen lassen, weil der Notfall abgedeckt sei."
    },
    "answer": "C",
    "explanation": "Die AMVV erlaubt bei dringendem Bedarf und fehlender ärztlicher Erreichbarkeit die Abgabe ohne Verschreibung. Es wird die kleinste Packung abgegeben, die Abgabe dokumentiert und der Arzt informiert, die Verschreibung folgt nachträglich. Eine Zustimmung der Krankenkasse ist dafür nicht Voraussetzung.",
    "id": 10
  },
  {
    "domain": "amg",
    "question": "Welcher Apotheker braucht für die Herstellung von Rezepturarzneimitteln in seiner öffentlichen Apotheke keine Herstellungserlaubnis nach § 13 AMG?",
    "options": {
      "A": "Ein Apotheker, der Arzneimittel zum Export in Drittländer in großen Mengen herstellt.",
      "B": "Ein Apotheker, der als Lohnhersteller für ein pharmazeutisches Unternehmen Kapseln abfüllt.",
      "C": "Ein Apotheker, der im üblichen Apothekenbetrieb für eigene Patienten herstellt.",
      "D": "Ein Apotheker, der Tabletten in größeren Chargen für andere Apotheken im Umkreis herstellt."
    },
    "answer": "C",
    "explanation": "Nach § 13 Abs. 2 AMG ist für Apotheken im Rahmen des üblichen Betriebs keine Herstellungserlaubnis nötig. Wer für andere Betriebe, als Lohnhersteller oder für den Export in großem Umfang herstellt, braucht eine Erlaubnis.",
    "id": 11
  },
  {
    "domain": "amg",
    "question": "Wer gibt in einem Herstellungsbetrieb die Charge eines Fertigarzneimittels für den Verkehr frei?",
    "options": {
      "A": "Der Geschäftsführer, der die Chargenfreigabe nach kaufmännischer Prüfung der Lieferfähigkeit selbst unterschreibt.",
      "B": "Der Informationsbeauftragte, der die Unterlagen auf Übereinstimmung mit der genehmigten Fachinformation prüft.",
      "C": "Der Stufenplanbeauftragte, der die Charge nach der Risikobewertung für den Markt freigibt.",
      "D": "Die Sachkundige Person, die bestätigt, dass die Charge nach den Zulassungsunterlagen und den GMP-Regeln hergestellt und geprüft wurde."
    },
    "answer": "D",
    "explanation": "Die Sachkundige Person (§§ 14 und 15 AMG) bestätigt die Freigabe jeder Charge. Der Stufenplanbeauftragte kümmert sich um Arzneimittelrisiken, der Informationsbeauftragte um Werbung und Kennzeichnung. Der Geschäftsführer kann die fachliche Freigabe nicht ersetzen.",
    "id": 12
  },
  {
    "domain": "amg",
    "question": "Ein pharmazeutischer Unternehmer erhält zahlreiche Meldungen über unerwartete Leberschäden. Wer ist für Sammlung, Bewertung und Koordination dieser Meldungen verantwortlich?",
    "options": {
      "A": "Der Herstellungsleiter nach § 19 AMG.",
      "B": "Die Sachkundige Person nach § 14 AMG.",
      "C": "Der Informationsbeauftragte nach § 74a AMG.",
      "D": "Der Stufenplanbeauftragte nach § 63a AMG."
    },
    "answer": "D",
    "explanation": "Der Stufenplanbeauftragte sammelt und bewertet Meldungen über Arzneimittelrisiken und koordiniert nötige Maßnahmen. Der Informationsbeauftragte prüft Werbung und Fachinformationen, die Sachkundige Person gibt Chargen frei, und der Herstellungsleiter führt die Herstellung.",
    "id": 13
  },
  {
    "domain": "amg",
    "question": "Wer ist dafür verantwortlich, dass Kennzeichnung, Packungsbeilage und Fachinformation mit den zugelassenen Unterlagen übereinstimmen?",
    "options": {
      "A": "Der Leiter der Qualitätskontrolle im Herstellungsbetrieb.",
      "B": "Der Informationsbeauftragte des pharmazeutischen Unternehmers.",
      "C": "Der Stufenplanbeauftragte des Unternehmens.",
      "D": "Der Inhaber der Apotheke, in der das Arzneimittel abgegeben wird."
    },
    "answer": "B",
    "explanation": "Nach § 74a AMG achtet der Informationsbeauftragte darauf, dass die wissenschaftliche Information zu einem Arzneimittel mit der Zulassung übereinstimmt. Der Stufenplanbeauftragte bearbeitet Risiken, und die Apotheke verändert diese Angaben nicht.",
    "id": 14
  },
  {
    "domain": "amg",
    "question": "Welche Angaben gehören nach § 10 AMG auf die äußere Umhüllung eines Fertigarzneimittels?",
    "options": {
      "A": "Chargenbezeichnung und Verwendbarkeitsdatum.",
      "B": "Name des Großhändlers und Datum der Auslieferung.",
      "C": "Name des Prüflabors und Datum der letzten Chargenprüfung.",
      "D": "Hersteller des Wirkstoffs und Ablaufdatum der Zulassung."
    },
    "answer": "A",
    "explanation": "Zu den Pflichtangaben gehören unter anderem Bezeichnung, Zulassungsnummer, Chargenbezeichnung, Darreichungsform, Inhalt, Art der Anwendung und Verwendbarkeitsdatum. Angaben zu Großhändler, Prüflabor oder Wirkstoffhersteller sind nicht vorgeschrieben.",
    "id": 15
  },
  {
    "domain": "amg",
    "question": "Auf einer Packung steht „verwendbar bis 03.2027“. Bis wann darf sie abgegeben werden?",
    "options": {
      "A": "Bis einschließlich 01.03.2027, dem ersten Tag des genannten Monats.",
      "B": "Bis einschließlich 15.03.2027, der Monatsmitte nach Handelsbrauch.",
      "C": "Bis einschließlich 31.03.2027, dem letzten Tag des angegebenen Monats.",
      "D": "Bis einschließlich 30.04.2027, weil ein Monat Karenzzeit gewährt wird."
    },
    "answer": "C",
    "explanation": "Das Verwendbarkeitsdatum wird mit Monat und Jahr angegeben und gilt bis zum letzten Tag des Monats. Eine Karenzzeit oder Mitte-des-Monats-Regel gibt es nicht. Danach darf die Packung nicht mehr abgegeben werden.",
    "id": 16
  },
  {
    "domain": "amg",
    "question": "An wen richtet sich die Fachinformation nach § 11a AMG?",
    "options": {
      "A": "An die Krankenkassen, die über die Erstattung entscheiden.",
      "B": "An Ärzte, Apotheker und andere Angehörige der Heilberufe.",
      "C": "An Patienten, die das Arzneimittel einnehmen sollen.",
      "D": "An die Zulassungsbehörde, die den Inhalt abnimmt."
    },
    "answer": "B",
    "explanation": "Die Fachinformation richtet sich an Angehörige der Heilberufe und enthält die zugelassenen Angaben zu Anwendung, Dosierung, Wechselwirkungen und mehr. Patienten erhalten die Packungsbeilage, die in verständlicher Sprache gehalten ist.",
    "id": 17
  },
  {
    "domain": "amg",
    "question": "Beim Scannen des 2D-Codes einer verschreibungspflichtigen Packung meldet das securPharm-System, die Seriennummer sei bereits ausgebucht. Wie verhält sich die Apotheke richtig?",
    "options": {
      "A": "Packung nicht abgeben, Alarm klären, bei Verdacht Hersteller und Behörde melden.",
      "B": "Die Seriennummer auf einer anderen Packung scannen und die erste Packung wie üblich abgeben.",
      "C": "Die Packung abgeben und den Kunden bitten, sie bei Auffälligkeiten zurückzubringen.",
      "D": "Die Packung abgeben, weil ein gültiges Rezept vorliegt, und den Alarm später löschen."
    },
    "answer": "A",
    "explanation": "Nach der Delegierten Verordnung (EU) 2016/161 prüft die Apotheke bei der Abgabe die Echtheit und bucht die Pack-ID aus. Bei einem Alarm wird die Packung zurückgehalten, geprüft und ein möglicher Fälschungsverdacht gemeldet. Ein Rezept ändert daran nichts.",
    "id": 18
  },
  {
    "domain": "amg",
    "question": "Die AMK meldet einen Rückruf wegen einer lebensbedrohlichen Verunreinigung einer Charge. Was ist in der Apotheke zu tun?",
    "options": {
      "A": "Die Charge bis zum Verfalldatum abgeben und danach bei der Retoure melden.",
      "B": "Die Ware vernichten, ohne den Bestand zu dokumentieren oder den Großhändler zu informieren.",
      "C": "Die Charge weiter abgeben und die Kunden bei Rückfragen informieren.",
      "D": "Die Charge sofort sperren, getrennt lagern und abgegebene Packungen zurückholen."
    },
    "answer": "D",
    "explanation": "Bei einem Chargenrückruf wird die Ware sofort aus dem Verkehr genommen, getrennt gelagert und der Rückruf dokumentiert. Bereits abgegebene Packungen werden nach den Vorgaben der Meldung zurückgeholt. Weitergabe oder undokumentierte Vernichtung sind unzulässig.",
    "id": 19
  },
  {
    "domain": "amg",
    "question": "Was ist ein Rote-Hand-Brief?",
    "options": {
      "A": "Ein Rundschreiben der Apothekerkammer an alle Mitglieder zu Änderungen der Berufsordnung und der Fortbildungspflicht.",
      "B": "Eine wichtige Arzneimittelrisiko-Information des pharmazeutischen Unternehmers an Heilberufe, abgestimmt mit der zuständigen Behörde.",
      "C": "Eine behördliche Anordnung des BfArM, mit der ein Arzneimittel nach einem Stufenplanverfahren sofort vom Markt genommen wird.",
      "D": "Eine Preisliste der Hersteller für Arzneimittel mit Rabattvertrag nach § 130a SGB V."
    },
    "answer": "B",
    "explanation": "Der Rote-Hand-Brief informiert Ärzte und Apotheker über neu erkannte Risiken oder Qualitätsmängel. Er stammt vom Unternehmen und wird mit der Behörde abgestimmt. Ein Rückruf kann Inhalt sein, der Brief ist aber selbst keine behördliche Anordnung.",
    "id": 20
  },
  {
    "domain": "amg",
    "question": "Eine Apothekerin beobachtet eine verfärbte Charge von Tabletten mit auffälligem Geruch. Wohin meldet sie den Verdacht auf einen Qualitätsmangel?",
    "options": {
      "A": "An das Deutsche Institut für Normung, das Qualitätsnormen für Arzneimittel pflegt.",
      "B": "An den GKV-Spitzenverband, der die Meldung an die Krankenkassen weitergibt.",
      "C": "An den Gemeinsamen Bundesausschuss (G-BA), der Qualitätsmängel zentral erfasst.",
      "D": "An die Arzneimittelkommission der Deutschen Apotheker (AMK)."
    },
    "answer": "D",
    "explanation": "Verdachtsfälle auf Qualitätsmängel und Nebenwirkungen melden Apotheker an die AMK. Die AMK leitet sie weiter und löst bei Bedarf Maßnahmen aus. G-BA, GKV-Spitzenverband und Normungsinstitut sind dafür nicht zuständig.",
    "id": 21
  },
  {
    "domain": "amg",
    "question": "Ein Patient erleidet durch ein zugelassenes Fertigarzneimittel bei bestimmungsgemäßem Gebrauch einen erheblichen Schaden. Welche Aussage zur Haftung des pharmazeutischen Unternehmers nach § 84 AMG ist richtig?",
    "options": {
      "A": "Er haftet erst, wenn der Apotheker bei der Abgabe einen Fehler gemacht hat.",
      "B": "Er haftet erst, wenn dem Unternehmen grobe Fahrlässigkeit bei der Herstellung nachgewiesen wird.",
      "C": "Er haftet erst, wenn das Verfalldatum bei der Anwendung überschritten war.",
      "D": "Er haftet auch ohne Verschulden, wenn die Schäden über ein vertretbares Maß hinausgehen."
    },
    "answer": "D",
    "explanation": "§ 84 AMG regelt eine Gefährdungshaftung: Verschulden ist nicht nötig. Voraussetzung sind schädliche Wirkungen, die über das vertretbare Maß hinausgehen und ihre Ursache in der Entwicklung oder Herstellung haben, oder ein Fehler der Information. Abgabefehler oder Verfall sind nicht Bedingung.",
    "id": 22
  },
  {
    "domain": "amg",
    "question": "Wie muss ein pharmazeutischer Unternehmer seine Haftung nach dem AMG absichern?",
    "options": {
      "A": "Durch eine Deckungsvorsorge, etwa eine Haftpflichtversicherung.",
      "B": "Durch eine Hinterlegung des Produktpreises bei der Zulassungsbehörde.",
      "C": "Durch eine staatliche Garantie, die ab der Zulassung bereits besteht.",
      "D": "Durch einen Haftungsausschluss in der Packungsbeilage gegenüber dem Patienten."
    },
    "answer": "A",
    "explanation": "§ 94 AMG verlangt eine Deckungsvorsorge, die Schadensersatzansprüche sichert. Üblich ist eine Haftpflichtversicherung. Ein Haftungsausschluss in der Beilage ist nach dem AMG unwirksam, eine staatliche Garantie gibt es nicht.",
    "id": 23
  },
  {
    "domain": "amg",
    "question": "Eine neue Substanz wird erstmals an wenigen gesunden Freiwilligen geprüft, um Verträglichkeit und Pharmakokinetik zu untersuchen. Welcher Phase der klinischen Prüfung entspricht das?",
    "options": {
      "A": "Phase I.",
      "B": "Phase II.",
      "C": "Phase III.",
      "D": "Phase IV."
    },
    "answer": "A",
    "explanation": "Phase I ist die erste Anwendung am Menschen, meist an gesunden Freiwilligen, mit Fokus auf Verträglichkeit, Pharmakokinetik und Dosisfindung. In Phase II folgen Patienten, in Phase III größere Vergleichsstudien, Phase IV läuft nach der Zulassung.",
    "id": 24
  },
  {
    "domain": "amg",
    "question": "In welcher Phase wird die Wirksamkeit eines neuen Arzneimittels in einer großen, randomisierten und kontrollierten Patientenstudie vor der Zulassung belegt?",
    "options": {
      "A": "Phase II.",
      "B": "Phase IV.",
      "C": "Phase III.",
      "D": "Phase I."
    },
    "answer": "C",
    "explanation": "Phase III soll an einer großen Patientengruppe Wirksamkeit und Sicherheit im Vergleich zu Placebo oder Standardtherapie belegen und liefert die Hauptdaten für den Zulassungsantrag. Phase II sucht Dosis und erste Wirksamkeitszeichen, Phase IV beobachtet nach der Zulassung.",
    "id": 25
  },
  {
    "domain": "amg",
    "question": "Welche Voraussetzungen gelten für eine klinische Prüfung am Menschen?",
    "options": {
      "A": "Eine Zulassung des Prüfpräparats durch das BfArM, ohne die keine klinische Prüfung am Menschen begonnen werden darf.",
      "B": "Zustimmende Bewertung der Ethikkommission, Genehmigung nach der EU-Verordnung 536/2014, aufgeklärte Einwilligung und eine Probandenversicherung.",
      "C": "Eine Zustimmung des Sponsors und der Teilnehmer, die Genehmigung der Apothekerkammer ist dafür nicht nötig.",
      "D": "Die Genehmigung durch den Hausarzt und eine Einwilligung der Krankenkasse der Teilnehmer."
    },
    "answer": "B",
    "explanation": "Klinische Prüfungen von Arzneimitteln benötigen nach der Verordnung (EU) Nr. 536/2014 eine Genehmigung und eine positive Bewertung der Ethikkommission. Teilnehmer geben eine informierte Einwilligung, und es besteht eine Probandenversicherung. Eine Zulassung des Prüfpräparats ist gerade nicht Voraussetzung.",
    "id": 26
  },
  {
    "domain": "amg",
    "question": "Für welche Arzneimittel ist die staatliche Chargenprüfung nach § 32 AMG vorgesehen?",
    "options": {
      "A": "Für Zytostatika-Zubereitungen, die Apotheken in Eigenherstellung abgeben.",
      "B": "Für Impfstoffe, Sera, Blutzubereitungen und Allergene.",
      "C": "Für Tabletten, die mehr als einen Wirkstoff enthalten.",
      "D": "Für Betäubungsmittel in Fertigarzneiform, die verschrieben werden."
    },
    "answer": "B",
    "explanation": "Die staatliche Chargenprüfung vor Inverkehrbringen gilt für bestimmte biologische Arzneimittel wie Sera, Impfstoffe, Blutzubereitungen und Allergene. Sie erfolgt durch die zuständige Bundesoberbehörde, das Paul-Ehrlich-Institut.",
    "id": 27
  },
  {
    "domain": "amg",
    "question": "Welche Bundesoberbehörde ist unter anderem für Impfstoffe und Sera zuständig?",
    "options": {
      "A": "Das Robert Koch-Institut (RKI).",
      "B": "Das Bundesinstitut für Arzneimittel und Medizinprodukte (BfArM).",
      "C": "Das Bundesinstitut für Risikobewertung (BfR).",
      "D": "Das Paul-Ehrlich-Institut (PEI)."
    },
    "answer": "D",
    "explanation": "Das PEI ist für biomedizinische Arzneimittel wie Impfstoffe, Sera und Blutprodukte zuständig. Das BfArM betreut die meisten chemisch definierten Arzneimittel und Betäubungsmittel. RKI und BfR haben andere Aufgaben.",
    "id": 28
  },
  {
    "domain": "amg",
    "question": "Welche Aufgabe hat das Arzneibuch nach § 55 AMG?",
    "options": {
      "A": "Es regelt die Vergütung der Apotheken durch die gesetzlichen Krankenkassen.",
      "B": "Es legt die Preise und Handelsspannen der Arzneimittel im Großhandel fest.",
      "C": "Es beschreibt die Berufspflichten der Apotheker und der Kammermitglieder.",
      "D": "Es enthält anerkannte pharmazeutische Regeln zu Qualität und Prüfung von Arzneimitteln."
    },
    "answer": "D",
    "explanation": "Das Arzneibuch (Europäisches Arzneibuch mit deutschen Ergänzungen) sammelt die anerkannten pharmazeutischen Regeln zu Qualität und Prüfung. Preise und Vergütung sind Sache der AMPreisV und des SGB V, Berufspflichten Sache der Berufsordnung.",
    "id": 29
  },
  {
    "domain": "amg",
    "question": "Ein Erzeugnis erfüllt sowohl die Definition eines Arzneimittels als auch die eines anderen Produkts, etwa eines Lebensmittels. Welche Regel gilt im Zweifel?",
    "options": {
      "A": "Es wird nach dem Willen des Herstellers eingestuft, der die Kategorie frei wählen darf.",
      "B": "Es wird als Arzneimittel eingestuft und unterliegt dem AMG.",
      "C": "Es wird als Medizinprodukt eingestuft, weil das Medizinprodukterecht vorrangig gilt.",
      "D": "Es wird als Lebensmittel eingestuft, weil dieses Recht den Verbraucher weniger belastet."
    },
    "answer": "B",
    "explanation": "§ 2 Abs. 3a AMG ordnet Erzeugnisse, die sowohl unter die Arzneimitteldefinition als auch unter eine andere Definition fallen können, als Arzneimittel ein. Der Hersteller hat keine freie Wahl der Kategorie.",
    "id": 30
  },
  {
    "domain": "amg",
    "question": "Eine Nasenspülung mit physiologischer Meersalzlösung wirkt rein physikalisch durch Spülen und Befeuchten. Wie ist sie einzuordnen?",
    "options": {
      "A": "Als Arzneimittel, weil sie in der Apotheke verkauft wird und Salz enthält.",
      "B": "Als Kosmetikum, weil sie dem Wohlbefinden dient und keine Krankheit adressiert.",
      "C": "Als Medizinprodukt, da die Hauptwirkung nicht pharmakologisch oder metabolisch ist.",
      "D": "Als Lebensmittel, weil die Lösung aus natürlichen Bestandteilen besteht."
    },
    "answer": "C",
    "explanation": "Produkte, deren Hauptwirkung physikalisch ist und die einen medizinischen Zweck haben, sind Medizinprodukte nach MPDG und MDR. Arzneimittel wirken pharmakologisch, immunologisch oder metabolisch. Der Verkaufsort entscheidet die Einordnung nicht.",
    "id": 31
  },
  {
    "domain": "amg",
    "question": "Im Lager einer Apotheke wird eine Packung mit abgelaufenem Verwendbarkeitsdatum gefunden. Welche Aussage zur Rechtslage ist richtig?",
    "options": {
      "A": "Sie darf unentgeltlich an Kunden abgegeben werden, weil dann kein Handel stattfindet und kein Verkauf erfolgt.",
      "B": "Sie darf nicht mehr in den Verkehr gebracht werden, auch nicht verbilligt oder unentgeltlich, und ist getrennt zu lagern und zu entsorgen.",
      "C": "Sie darf mit Hinweis auf das abgelaufene Datum zum halben Preis abgegeben werden, sofern der Kunde darüber aufgeklärt wurde.",
      "D": "Sie darf noch drei Monate nach Ablauf abgegeben werden, wenn der Kunde zustimmt und die Packung unversehrt ist."
    },
    "answer": "B",
    "explanation": "§ 8 AMG verbietet das Inverkehrbringen von Arzneimitteln nach Ablauf des Verfalldatums. Das gilt auch für kostenlose Abgabe, denn Inverkehrbringen umfasst jede Abgabe an andere. Die Ware wird getrennt gelagert und fachgerecht entsorgt.",
    "id": 32
  },
  {
    "domain": "amg",
    "question": "Ein fahrender Händler bietet auf einem Wochenmarkt apothekenpflichtige Arzneimittel an. Wie ist das rechtlich zu beurteilen?",
    "options": {
      "A": "Zulässig, wenn die Waren aus einer zugelassenen Apotheke stammen und aufgelistet sind.",
      "B": "Zulässig, wenn der Händler eine Gewerbeanmeldung vorweisen kann.",
      "C": "Unzulässig, weil die Abgabe von Arzneimitteln im Reisegewerbe grundsätzlich untersagt ist.",
      "D": "Zulässig, wenn das Mittel nicht verschreibungspflichtig ist und ein Beratungsblatt ausliegt."
    },
    "answer": "C",
    "explanation": "§ 51 AMG untersagt das Feilbieten und die Abgabe von Arzneimitteln im Reisegewerbe, mit eng begrenzten Ausnahmen für bestimmte freiverkäufliche Mittel. Gewerbeanmeldung, fehlende Verschreibungspflicht oder Herkunft aus einer Apotheke ändern das nicht.",
    "id": 33
  },
  {
    "domain": "amg",
    "question": "Wer darf freiverkäufliche Arzneimittel im Einzelhandel außerhalb von Apotheken abgeben?",
    "options": {
      "A": "Approbierte Ärzte und Zahnärzte mit eigener Praxis im Rahmen ihrer Berufsausübung.",
      "B": "Jede volljährige Person, die ein Gewerbe angemeldet hat und einen Laden führt.",
      "C": "Pharmazeutisch-technische Assistenten mit mehrjähriger Berufserfahrung in einer Apotheke.",
      "D": "Wer die erforderliche Sachkenntnis nachweist, etwa durch eine Prüfung vor der IHK."
    },
    "answer": "D",
    "explanation": "Nach § 50 AMG braucht der Einzelhändler für freiverkäufliche Arzneimittel Sachkenntnis, nachgewiesen durch eine Prüfung oder eine passende Ausbildung. Ein Gewerbeschein allein reicht nicht, und die Abgabe ist nicht auf Ärzte oder PTA beschränkt.",
    "id": 34
  },
  {
    "domain": "amg",
    "question": "Ein Unternehmen kauft Arzneimittel von Herstellern und beliefert damit Apotheken, ohne selbst herzustellen. Welche Erlaubnis benötigt es?",
    "options": {
      "A": "Eine Apothekenbetriebserlaubnis nach dem Apothekengesetz.",
      "B": "Eine Herstellungserlaubnis nach § 13 AMG mit einer Sachkundigen Person.",
      "C": "Eine Großhandelserlaubnis nach § 52a AMG.",
      "D": "Eine Zulassung für das Handelsunternehmen durch das BfArM."
    },
    "answer": "C",
    "explanation": "Wer Arzneimittel im Großhandel vertreibt, braucht die Großhandelserlaubnis nach § 52a AMG und eine verantwortliche Person, die die Einhaltung der Guten Vertriebspraxis (GDP) sicherstellt. Herstellungserlaubnis und Apothekenerlaubnis sind andere Instrumente.",
    "id": 35
  },
  {
    "domain": "amg",
    "question": "Was kennzeichnet ein gefälschtes Arzneimittel im Sinne des AMG?",
    "options": {
      "A": "Ein Druckfehler in der Packungsbeilage, der die Dosierung betrifft.",
      "B": "Eine falsche Angabe zu Identität, Herkunft oder Vertriebsweg.",
      "C": "Ein parallel importiertes Arzneimittel mit angepasster Packung.",
      "D": "Ein Generikum, das ein anderer Hersteller als das Original herstellt."
    },
    "answer": "B",
    "explanation": "Fälschung bedeutet Täuschung über Identität, Herkunft oder Vertriebsweg. Ein Generikum oder ein parallel importiertes Arzneimittel ist rechtmäßig, und ein Druckfehler ist ein Qualitäts- oder Informationsmangel, aber keine Fälschung.",
    "id": 36
  },
  {
    "domain": "amg",
    "question": "Eine Apotheke bestellt für einen Patienten auf Rezept ein in Deutschland nicht zugelassenes, in einem anderen EU-Staat zugelassenes Arzneimittel. Ist das zulässig?",
    "options": {
      "A": "Nein, weil jede Abgabe ein in Deutschland zugelassenes Arzneimittel voraussetzt.",
      "B": "Ja, als Einzeleinfuhr für eine einzelne Person in geringer Menge.",
      "C": "Ja, auch als großer Vorrat für weitere Kunden, wenn der Preis günstiger ist.",
      "D": "Ja, aber mit Zustimmung des Herstellers und schriftlicher Erlaubnis des Patienten."
    },
    "answer": "B",
    "explanation": "§ 73 Abs. 3 AMG erlaubt den Einzelimport auf Bestellung einzelner Personen in geringen Mengen, wenn das Arzneimittel im Herkunftsland zugelassen ist und in Deutschland nicht verfügbar oder zugelassen. Ein Vorrat ist damit nicht gedeckt.",
    "id": 37
  },
  {
    "domain": "amg",
    "question": "Innerhalb welcher Frist muss ein pharmazeutischer Unternehmer einen Verdachtsfall einer schwerwiegenden Nebenwirkung grundsätzlich elektronisch melden?",
    "options": {
      "A": "Innerhalb von 15 Tagen nach Bekanntwerden.",
      "B": "Innerhalb von 3 Tagen nach Bekanntwerden.",
      "C": "Innerhalb von 90 Tagen nach Bekanntwerden.",
      "D": "Innerhalb von 30 Tagen nach Bekanntwerden."
    },
    "answer": "A",
    "explanation": "Schwerwiegende Verdachtsfälle sind innerhalb von 15 Tagen, nicht schwerwiegende innerhalb von 90 Tagen an die EudraVigilance-Datenbank zu melden. Die kürzeren und längeren Fristen der anderen Aussagen gelten nicht.",
    "id": 38
  },
  {
    "domain": "amg",
    "question": "Was bedeutet das auf der Packungsbeilage abgebildete umgekehrte schwarze Dreieck?",
    "options": {
      "A": "Das Arzneimittel unterliegt dem Betäubungsmittelrecht und darf ohne BtM-Rezept nicht abgegeben werden, auch nicht im Notdienst.",
      "B": "Das Arzneimittel ist verschreibungspflichtig und wird erst nach Vorlage einer ärztlichen Verschreibung abgegeben, auch im Notdienst.",
      "C": "Das Arzneimittel wurde im zentralisierten Verfahren zugelassen und ist in der gesamten EU gültig.",
      "D": "Das Arzneimittel unterliegt einer zusätzlichen Überwachung, Verdachtsfälle von Nebenwirkungen sollen besonders konsequent gemeldet werden."
    },
    "answer": "D",
    "explanation": "Das umgekehrte schwarze Dreieck kennzeichnet Arzneimittel unter zusätzlicher Überwachung, etwa neue Wirkstoffe. Fachkreise und Patienten sollen Verdachtsfälle von Nebenwirkungen melden. Mit Verschreibungs- oder Betäubungsmittelstatus hat es nichts zu tun.",
    "id": 39
  },
  {
    "domain": "amg",
    "question": "Wie lange gilt für ein Arzneimittel für seltene Leiden (Orphan Drug) in der EU grundsätzlich die Marktexklusivität?",
    "options": {
      "A": "Fünfzehn Jahre ab der Zulassung, unabhängig vom Patentschutz.",
      "B": "Fünf Jahre ab der Zulassung, danach ist ein Generikum möglich.",
      "C": "Zehn Jahre ab der Zulassung, bei Kinderstudien verlängerbar.",
      "D": "Zwei Jahre ab der Zulassung, danach beginnt der normale Unterlagenschutz."
    },
    "answer": "C",
    "explanation": "Orphan Drugs genießen in der EU zehn Jahre Marktexklusivität, die bei Vorlage eines pädiatrischen Prüfkonzepts um zwei Jahre verlängert werden kann. Kürzere oder längere Zeiträume sind für diesen Schutz nicht vorgesehen.",
    "id": 40
  },
  {
    "domain": "amg",
    "question": "Welche Aussage zum Zulassungsverfahren ist falsch?",
    "options": {
      "A": "Die Zulassung wird erteilt, wenn der Antragsteller den Marktbedarf belegt.",
      "B": "Die Zulassung wird versagt, wenn die pharmazeutische Qualität nicht ausreichend belegt ist.",
      "C": "Die Zulassung wird versagt, wenn die angegebene Wirksamkeit nicht ausreichend begründet ist.",
      "D": "Die Zulassung wird versagt, wenn das Nutzen-Risiko-Verhältnis ungünstig ist."
    },
    "answer": "A",
    "explanation": "Die Zulassung prüft Qualität, Wirksamkeit und Unbedenklichkeit (§ 25 AMG). Ein wirtschaftlicher Bedarf oder die Wirtschaftlichkeit sind keine Zulassungskriterien. Die Wirtschaftlichkeit wird erst später bei Erstattung und Preisbildung bewertet.",
    "id": 41
  },
  {
    "domain": "amg",
    "question": "Welcher Teil des CTD-Dossiers (Common Technical Document) enthält die Daten zur pharmazeutischen Qualität des Arzneimittels?",
    "options": {
      "A": "Modul 5, das die klinischen Studienberichte der Phasen I bis III darstellt.",
      "B": "Modul 1, das die regionalen Verwaltungsangaben und den Antragstext umfasst.",
      "C": "Modul 4, das die nichtklinischen Studienberichte zur Pharmakologie und Toxikologie enthält.",
      "D": "Modul 3."
    },
    "answer": "D",
    "explanation": "Das CTD ist in fünf Module gegliedert: 1 Verwaltung, 2 Zusammenfassungen, 3 Qualität, 4 nichtklinische Berichte, 5 klinische Berichte. Die Qualitätsdaten stehen in Modul 3.",
    "id": 42
  },
  {
    "domain": "amg",
    "question": "Welcher Nachweis ersetzt beim Zulassungsantrag für ein Generikum in der Regel eigene klinische Wirksamkeitsstudien?",
    "options": {
      "A": "Der Nachweis einer vollständigen Phase-III-Studie mit mindestens tausend Patienten.",
      "B": "Der Nachweis der Bioäquivalenz zum Referenzarzneimittel, meist durch eine Studie an Freiwilligen.",
      "C": "Der Nachweis, dass der Preis des Generikums unter dem Festbetrag liegt und Rabattverträge möglich sind.",
      "D": "Der Nachweis, dass die Packungsgröße und das Aussehen der Tabletten mit dem Original übereinstimmen."
    },
    "answer": "B",
    "explanation": "Generika berufen sich auf die Unterlagen des Referenzarzneimittels und zeigen nur Bioäquivalenz bei gleicher Zusammensetzung des Wirkstoffs. Preis, Aussehen und Packungsgröße sind keine Zulassungsvoraussetzungen, und eine komplette Phase-III-Studie ist nicht nötig.",
    "id": 43
  },
  {
    "domain": "amg",
    "question": "Wofür ist die Registrierung statt einer Zulassung nach § 38 AMG vorgesehen?",
    "options": {
      "A": "Für pflanzliche Arzneimittel, die mit einem Anwendungsgebiet beworben und klinisch geprüft sind.",
      "B": "Für Impfstoffe, die nach dem Infektionsschutzgesetz von den Ländern beschafft werden.",
      "C": "Für homöopathische Arzneimittel ohne Indikationsangabe in hoher Verdünnung.",
      "D": "Für Arzneimittel, die im Ausland zugelassen sind und einzeln importiert werden."
    },
    "answer": "C",
    "explanation": "Homöopathische Arzneimittel ohne Indikationsangabe werden registriert, nicht zugelassen. Nachweis von Wirksamkeit wird dabei nicht verlangt. Pflanzliche Mittel mit Indikation, Importe und Impfstoffe folgen anderen Wegen.",
    "id": 44
  },
  {
    "domain": "amg",
    "question": "Ein Apotheker will sich als Inhaber selbstständig machen. Bei welcher Stelle zeigt er den Betrieb von Arzneimittelabgabe und -herstellung an?",
    "options": {
      "A": "Bei der zuständigen Landesbehörde, in Brandenburg dem LAVG.",
      "B": "Bei der Landesapothekerkammer, die den Betrieb für die Behörde prüft und freigibt.",
      "C": "Beim Finanzamt, das die Anzeige an die Aufsicht weiterleitet.",
      "D": "Beim BfArM, das alle Betriebe im Bundesgebiet zentral registriert."
    },
    "answer": "A",
    "explanation": "Nach § 67 AMG sind Betriebe, die Arzneimittel herstellen oder abgeben, der zuständigen Landesbehörde anzuzeigen. Das BfArM ist keine Registrierungsstelle für Apotheken, und Kammer und Finanzamt nehmen die Anzeige nicht an die Stelle der Behörde.",
    "id": 45
  },
  {
    "domain": "amg",
    "question": "Welche Befugnisse hat die Überwachungsbehörde nach § 64 AMG bei der Inspektion einer Apotheke?",
    "options": {
      "A": "Einsicht in die Rezeptur, die Arbeitsunterlagen bleiben dem Inhaber vorbehalten.",
      "B": "Probenahme mit richterlichem Beschluss und im Beisein eines Rechtsanwalts.",
      "C": "Zutritt zu den Betriebsräumen, Einsicht in Unterlagen und Entnahme von Proben.",
      "D": "Zutritt erst nach mehrwöchiger Anmeldung und mit Zustimmung des Inhabers."
    },
    "answer": "C",
    "explanation": "Die Überwachung darf Betriebe zu üblichen Zeiten betreten, Unterlagen einsehen und Proben nehmen. Eine Voranmeldung oder ein richterlicher Beschluss sind dafür nicht nötig.",
    "id": 46
  },
  {
    "domain": "amg",
    "question": "Wann gilt ein Arzneimittel nach § 5 AMG als bedenklich?",
    "options": {
      "A": "Wenn das Arzneimittel teurer ist als der Festbetrag der gesetzlichen Krankenversicherung.",
      "B": "Wenn bei bestimmungsgemäßem Gebrauch schädliche Wirkungen unvertretbar sind.",
      "C": "Wenn bei einer Überdosierung gesundheitliche Schäden auftreten können.",
      "D": "Wenn das Arzneimittel ohne Verschreibung in der Apotheke abgegeben werden darf."
    },
    "answer": "B",
    "explanation": "Ein bedenkliches Arzneimittel liegt vor, wenn der Verdacht auf schädliche Wirkungen jenseits des Vertretbaren besteht. Der Preis, der Verschreibungsstatus und eine Überdosierungsgefahr sind dafür nicht entscheidend, denn viele wirksame Arzneimittel sind bei Überdosierung gefährlich.",
    "id": 47
  },
  {
    "domain": "amg",
    "question": "Wogegen richtet sich das Verbot zum Schutz vor Täuschung nach § 8 AMG?",
    "options": {
      "A": "Gegen Arzneimittel, die ein Hersteller in Staaten außerhalb der EU produzieren lässt.",
      "B": "Gegen Arzneimittel, deren Wirkstoff ein Patent hat und nicht freigegeben ist.",
      "C": "Gegen Arzneimittel mit irreführender Bezeichnung oder vorgetäuschter Wirkung.",
      "D": "Gegen Arzneimittel, deren Preis über dem Durchschnitt des Marktes liegt."
    },
    "answer": "C",
    "explanation": "§ 8 AMG verbietet Arzneimittel von minderer Qualität, mit abgelaufenem Verfalldatum oder mit irreführender Bezeichnung und Wirkungsangabe. Preisniveau, Produktionsstandort und Patentstatus gehören nicht zu den Täuschungstatbeständen.",
    "id": 48
  },
  {
    "domain": "amg",
    "question": "Welche Bundesoberbehörde ist für die Zulassung von Tierarzneimitteln in Deutschland zuständig?",
    "options": {
      "A": "Das Bundesinstitut für Risikobewertung (BfR), das die Zulassung aller Tierarzneimittel prüft.",
      "B": "Das Bundesinstitut für Arzneimittel und Medizinprodukte (BfArM), das alle Arzneimittel zulässt.",
      "C": "Das Robert Koch-Institut (RKI), das die Tiergesundheit überwacht.",
      "D": "Das Bundesamt für Verbraucherschutz und Lebensmittelsicherheit (BVL)."
    },
    "answer": "D",
    "explanation": "Für Tierarzneimittel ist das BVL die zuständige Bundesoberbehörde. Das BfArM ist für Humanarzneimittel zuständig, das RKI für Infektionskrankheiten des Menschen, und das BfR bewertet Risiken, erteilt aber keine Zulassungen.",
    "id": 49
  },
  {
    "domain": "amg",
    "question": "Welche Verordnung enthält die Regeln der Guten Herstellungspraxis (GMP) für Arzneimittel- und Wirkstoffhersteller in Deutschland?",
    "options": {
      "A": "Die Arzneimittel- und Wirkstoffherstellungsverordnung (AMWHV).",
      "B": "Die Arzneimittelpreisverordnung (AMPreisV) mit den Regeln zu Aufschlägen.",
      "C": "Die Apothekenbetriebsordnung (ApBetrO) mit den Regeln zu Rezeptur und Defektur.",
      "D": "Die Betäubungsmittel-Verschreibungsverordnung (BtMVV) mit Regeln zur Substitution."
    },
    "answer": "A",
    "explanation": "Die AMWHV setzt die GMP-Anforderungen für Herstellung, Prüfung und Lagerung um und gilt für Hersteller und Großhandel von Wirkstoffen. ApBetrO, AMPreisV und BtMVV regeln Apotheken, Preise und Betäubungsmittel.",
    "id": 50
  },
  {
    "domain": "amg",
    "question": "Wo können Patienten Verdachtsfälle von Nebenwirkungen selbst melden?",
    "options": {
      "A": "Beim BfArM oder PEI, bei Arzt, Apotheker oder Hersteller.",
      "B": "Beim behandelnden Arzt, der die Meldung an die Behörde weiterleitet.",
      "C": "Bei der Krankenkasse, die eine Meldepflicht gegenüber dem BfArM hat.",
      "D": "Bei der Landesapothekerkammer, die Meldungen zentral an die EMA schickt."
    },
    "answer": "A",
    "explanation": "Patienten können Verdachtsfälle direkt an BfArM oder PEI melden und sich zudem an Arzt, Apotheker oder Hersteller wenden. Die Krankenkasse und die Kammer sind keine Meldestellen im System der Pharmakovigilanz.",
    "id": 51
  },
  {
    "domain": "amg",
    "question": "Eine Tierärztin verschreibt einem Landwirt ein verschreibungspflichtiges Antibiotikum für sein Rind. Was muss die Apotheke beachten?",
    "options": {
      "A": "Die Abgabe ist an Tierhalter ganz untersagt, weil Apotheken Humanarzneimittel abgeben und keine Tierarzneimittel führen dürfen.",
      "B": "Die Abgabe ist zulässig, wenn der Landwirt eine Bescheinigung der Landwirtschaftskammer über seinen Tierbestand vorlegt.",
      "C": "Die Abgabe erfolgt nur auf eine tierärztliche Verschreibung oder einen Abgabebeleg, und es werden die Vorgaben der Tierarzneimittel-Regelungen beachtet.",
      "D": "Die Abgabe ist auch ohne tierärztliche Verschreibung möglich, wenn der Landwirt die Dosierung kennt und sie schriftlich bestätigt."
    },
    "answer": "C",
    "explanation": "Apotheken geben verschreibungspflichtige Tierarzneimittel nur auf Verschreibung oder tierärztlichen Abgabebeleg ab. Eine Bescheinigung der Kammer genügt nicht, und die Abgabe an Tierhalter ist nicht verboten.",
    "id": 52
  },
  {
    "domain": "amg",
    "question": "Ein Hersteller erhält die Zulassung für ein Arzneimittel und bringt es nach Zulassung zunächst nicht auf den Markt. Welche Aussage zur Anzeigepflicht ist richtig?",
    "options": {
      "A": "Der Inhaber muss bei Preisänderungen der Behörde einen Bericht vorlegen.",
      "B": "Der Inhaber muss erst nach fünf Jahren Änderungen an den Zulassungsunterlagen anzeigen.",
      "C": "Änderungen anzeigen, neue Sicherheitsdaten unverzüglich melden.",
      "D": "Der Inhaber muss Änderungen dann anzeigen, wenn die Packungsgröße verändert wird."
    },
    "answer": "C",
    "explanation": "Nach § 29 AMG sind Änderungen an den Zulassungsunterlagen anzuzeigen oder genehmigen zu lassen, und neue Erkenntnisse zu Risiken sind unverzüglich zu melden. Die Anzeigepflicht hängt nicht von Preisen oder Fristen von fünf Jahren ab.",
    "id": 53
  },
  {
    "domain": "amg",
    "question": "Welche Aussage zur Anwendungsbeobachtung (nichtinterventionelle Prüfung) nach der Zulassung ist richtig?",
    "options": {
      "A": "Sie darf an Kliniken stattfinden und erfordert die Zustimmung des Gemeinsamen Bundesausschusses.",
      "B": "Sie ist anzuzeigen und darf nicht dazu dienen, den Absatz zu fördern.",
      "C": "Sie darf ohne Anzeige durchgeführt werden, weil das Arzneimittel bereits zugelassen ist.",
      "D": "Sie ersetzt die klinische Prüfung der Phase III und wird vor der Zulassung durchgeführt."
    },
    "answer": "B",
    "explanation": "Nichtinterventionelle Prüfungen erfolgen nach der Zulassung ohne Eingriff in die Behandlung und sind nach § 67 Abs. 6 AMG anzuzeigen. Sie dienen der Datensammlung zur Sicherheit, nicht der Verkaufsförderung.",
    "id": 54
  },
  {
    "domain": "amg",
    "question": "Was gehört zu den Pflichten des Apothekers bei der Abgabe eines Fertigarzneimittels nach § 20 ApBetrO im Beratungsgespräch, soweit es das AMG berührt?",
    "options": {
      "A": "Die Information über Anwendung und Lagerung, soweit zur sicheren Anwendung nötig, und die Aufforderung, die Packungsbeilage zu lesen.",
      "B": "Die Pflicht, dem Kunden die Zulassungsnummer des Arzneimittels und die Chargenbezeichnung zu nennen.",
      "C": "Die Verpflichtung, jede Nebenwirkung aus der Fachinformation einzeln mit Häufigkeitsangabe und Gegenmaßnahme vorzulesen.",
      "D": "Die Pflicht, dem Kunden das Verwendbarkeitsdatum und die Chargennummer schriftlich zu bescheinigen."
    },
    "answer": "A",
    "explanation": "Die Apotheke informiert und berät so weit, wie es für die sichere Anwendung nötig ist. Eine vollständige Verlesung der Fachinformation, eine schriftliche Bescheinigung des Verfalldatums oder die Nennung der Zulassungsnummer werden nicht verlangt.",
    "id": 55
  },
  {
    "domain": "amg",
    "question": "Ein Hersteller möchte ein Arzneimittel mit bekanntem Wirkstoff für Kinder erstmals mit einer neuen Altersindikation versehen. Was ist dafür grundsätzlich nötig?",
    "options": {
      "A": "Eine Mitteilung an die Krankenkassen, die die Erstattung neu regeln.",
      "B": "Eine einfache Anzeige an die Apothekerkammer, die die Indikation freigibt.",
      "C": "Es genügt die Änderung der Packungsbeilage, wenn der Wirkstoff bekannt ist.",
      "D": "Ein Antrag auf Änderung der Zulassung mit belegenden Daten."
    },
    "answer": "D",
    "explanation": "Eine neue Indikation oder Altersgruppe ist eine zulassungspflichtige Änderung, die belegt werden muss. Die Beilage allein zu ändern, würde die Zulassungsgrundlage umgehen. Kammer und Krankenkassen sind nicht zuständig.",
    "id": 56
  },
  {
    "domain": "amg",
    "question": "Ein Händler importiert ein in Deutschland zugelassenes Arzneimittel aus einem anderen EU-Land, wo es günstiger angeboten wird, und verkauft es unter Beachtung der Vorgaben in Deutschland. Wie nennt man diesen Vorgang?",
    "options": {
      "A": "Parallelimport.",
      "B": "Lohnherstellung.",
      "C": "Defektur.",
      "D": "Einzelimport nach § 73 Abs. 3 AMG."
    },
    "answer": "A",
    "explanation": "Beim Parallelimport werden in der EU zugelassene Arzneimittel durch unabhängige Händler in einen anderen Mitgliedstaat verbracht. Der Einzelimport betrifft eine einzelne Bestellung, und Defektur und Lohnherstellung sind Herstellungsformen.",
    "id": 57
  },
  {
    "domain": "amg",
    "question": "Welche Angabe gehört bei einer in der Apotheke hergestellten Rezeptur nicht auf das Behältnis?",
    "options": {
      "A": "Art der Anwendung und die Gebrauchsanweisung.",
      "B": "Die Zulassungsnummer des Arzneimittels.",
      "C": "Name und Anschrift der abgebenden Apotheke.",
      "D": "Herstellungsdatum und Haltbarkeitsangabe der Zubereitung."
    },
    "answer": "B",
    "explanation": "Für Rezepturen gibt es keine Zulassung, daher entfällt die Zulassungsnummer. Name der Apotheke, Herstellungsdatum, Haltbarkeit und Anwendungsart gehören dagegen zur Kennzeichnung.",
    "id": 58
  },
  {
    "domain": "amg",
    "question": "Was beschreibt der Begriff „Charge“ nach dem AMG?",
    "options": {
      "A": "Die in einem einheitlichen Herstellungsgang erzeugte Menge eines Arzneimittels.",
      "B": "Die Packungsgröße eines Arzneimittels, die ein Hersteller einheitlich festlegt.",
      "C": "Die im Großhandel bevorratete Menge eines Arzneimittels in einem Lagerabschnitt.",
      "D": "Die Gesamtmenge eines Wirkstoffs, die ein Betrieb in einem Jahr erwirbt."
    },
    "answer": "A",
    "explanation": "Eine Charge ist die in einem Herstellungsvorgang erzeugte Menge, und jede Charge trägt eine Chargenbezeichnung. Sie ist damit auch Grundlage für Rückrufe.",
    "id": 59
  },
  {
    "domain": "amg",
    "question": "Welche Pflicht trifft den Zulassungsinhaber nach der Zulassung eines Arzneimittels hinsichtlich der Sicherheit?",
    "options": {
      "A": "Er muss ein Pharmakovigilanzsystem betreiben und Sicherheitsdaten laufend bewerten.",
      "B": "Er muss einmalig bei der Zulassung einen Sicherheitsbericht vorlegen.",
      "C": "Er muss Nebenwirkungen erst dann auswerten, wenn drei Meldungen vorliegen.",
      "D": "Er muss Sicherheitsdaten auf Anforderung der Krankenkassen bereitstellen."
    },
    "answer": "A",
    "explanation": "Der Zulassungsinhaber betreibt ein Pharmakovigilanzsystem, wertet Meldungen fortlaufend aus und erstellt aktualisierte Sicherheitsberichte. Eine Mindestzahl an Meldungen oder die Anfrage von Krankenkassen ist dafür nicht Bedingung.",
    "id": 60
  },
  {
    "domain": "amg",
    "question": "Der Verdacht auf eine Arzneimittelfälschung wird in der Lieferkette festgestellt. Was ist die richtige Reihenfolge der Schritte?",
    "options": {
      "A": "Packung ohne Dokumentation vernichten, damit sie nicht in Umlauf gelangt.",
      "B": "Packung zurückhalten, Behörde und Hersteller melden.",
      "C": "Packung selbst analysieren und bei Bestätigung dem Hersteller zurückgeben.",
      "D": "Packung abgeben, später dem Kunden mitteilen, dass sie auffällig war."
    },
    "answer": "B",
    "explanation": "Bei Fälschungsverdacht wird die Ware zurückgehalten und gemeldet. Eigene Analysen oder die Vernichtung ohne Dokumentation vernichten Beweismittel und sind nicht zulässig.",
    "id": 61
  },
  {
    "domain": "amg",
    "question": "Was ist bei der Abgabe eines nicht verschreibungspflichtigen, aber apothekenpflichtigen Arzneimittels zur Selbstmedikation nach den Vorgaben der Betriebsordnung und des AMG zu beachten?",
    "options": {
      "A": "Es wird nach Vorlage einer Krankenkassenkarte abgegeben, weil sonst keine Abrechnung möglich ist.",
      "B": "Es wird in Packungen abgegeben, die ein Verfalldatum von mehr als zwei Jahren besitzen und original verschlossen sind.",
      "C": "Es wird erst nach einer Information zur Anwendung abgegeben, und bei Anzeichen für einen Missbrauch kann die Abgabe verweigert werden.",
      "D": "Es wird Kunden über 18 Jahren mit schriftlicher Einverständniserklärung und Ausweiskontrolle abgegeben."
    },
    "answer": "C",
    "explanation": "Die Apotheke berät zur Anwendung und darf bei Missbrauchsverdacht die Abgabe ablehnen (§ 17 ApBetrO). Eine Krankenkassenkarte, ein Mindestverfalldatum oder eine schriftliche Einverständniserklärung sind nicht vorgeschrieben.",
    "id": 62
  },
  {
    "domain": "amg",
    "question": "Ein Patient bringt eine geöffnete, nicht benötigte Packung zurück in die Apotheke und bittet um Erstattung. Was gilt?",
    "options": {
      "A": "Die Apotheke darf die Packung nicht wieder abgeben, sondern entsorgt sie.",
      "B": "Die Packung darf nach Sichtprüfung wieder verkauft werden, wenn sie unbeschädigt wirkt.",
      "C": "Die Packung darf an ein Krankenhaus abgegeben werden, wenn es sie anfordert.",
      "D": "Die Packung darf an einen anderen Kunden abgegeben werden, wenn dieser zustimmt."
    },
    "answer": "A",
    "explanation": "Bereits ausgehändigte Arzneimittel dürfen wegen unklarer Lagerung und Manipulationsrisiko nicht erneut abgegeben werden. Die Apotheke entsorgt sie. Auch bei Zustimmung eines Dritten ist eine Wiedereinbringung nicht möglich.",
    "id": 63
  },
  {
    "domain": "amg",
    "question": "Was ist ein Referenzarzneimittel im Sinne des Zulassungsrechts?",
    "options": {
      "A": "Das preisgünstigste Arzneimittel mit gleichem Wirkstoff innerhalb einer Festbetragsgruppe.",
      "B": "Das Arzneimittel, das bei einer Indikation von den Fachgesellschaften zuerst empfohlen wird.",
      "C": "Ein zugelassenes Arzneimittel, auf dessen Unterlagen sich ein Generikum bezieht.",
      "D": "Das Arzneimittel mit dem höchsten Marktanteil bei den gesetzlichen Krankenkassen."
    },
    "answer": "C",
    "explanation": "Das Referenzarzneimittel ist ein bereits zugelassenes Arzneimittel, dessen Zulassungsunterlagen der Generikahersteller heranzieht, um Bioäquivalenz zu belegen. Preis, Marktanteil und Leitlinienempfehlung begründen diese Eigenschaft nicht.",
    "id": 64
  },
  {
    "domain": "amg",
    "question": "Ein Apotheker möchte ein im Ausland zugelassenes Arzneimittel zur Weitergabe an viele Kunden auf Vorrat importieren. Wie ist das zu beurteilen?",
    "options": {
      "A": "Zulässig, wenn die Menge die eines Monatsbedarfs der Stammkunden nicht übersteigt.",
      "B": "Unzulässig, der Einzelimport deckt nur einzelne Bestellungen ab.",
      "C": "Zulässig, wenn der Apotheker die Packungsbeilage ins Deutsche übersetzt.",
      "D": "Zulässig, wenn der Preis unter dem deutschen Preis liegt und der Großhandel zustimmt."
    },
    "answer": "B",
    "explanation": "Der Einzelimport nach § 73 Abs. 3 AMG gilt für bestimmte Bestellungen einzelner Personen. Ein Vorrat für viele Kunden wäre ein Inverkehrbringen ohne Zulassung. Preis und Übersetzung ändern daran nichts.",
    "id": 65
  },
  {
    "domain": "amg",
    "question": "Welche Aussage zur Verschreibungspflicht ist falsch?",
    "options": {
      "A": "Die Verschreibungspflicht kann für bestimmte Dosierungen oder Packungsgrößen entfallen.",
      "B": "Ein verschreibungspflichtiges Arzneimittel darf ohne Verschreibung im Ausnahmefall abgegeben werden.",
      "C": "Verschreibungspflichtig sind Arzneimittel, die in der AMVV aufgeführt sind.",
      "D": "Ein Arzneimittel ist verschreibungspflichtig, weil es in der Apotheke verkauft wird."
    },
    "answer": "D",
    "explanation": "Verschreibungspflicht und Apothekenpflicht sind verschiedene Kategorien. Ein Arzneimittel ist verschreibungspflichtig, wenn die AMVV es erfasst, nicht wegen des Verkaufsorts. Ausnahmen betreffen Notfälle und bestimmte Dosierungen oder Packungsgrößen.",
    "id": 66
  },
  {
    "domain": "amg",
    "question": "Welche Aussage zur Pharmakovigilanz ist richtig?",
    "options": {
      "A": "Sie erfasst und bewertet Arzneimittelrisiken laufend auch nach der Zulassung.",
      "B": "Sie beschreibt die Prüfung der Wirksamkeit im Rahmen der Phase-I-Studien.",
      "C": "Sie bezeichnet die Preisüberwachung der Arzneimittel durch die Krankenkassen.",
      "D": "Sie beschränkt sich auf die Kontrolle von Betäubungsmitteln in Apotheken."
    },
    "answer": "A",
    "explanation": "Pharmakovigilanz erfasst und bewertet Risiken auch nach der Zulassung, wenn die Anwendung breiter ist. Phase I, Betäubungsmittelkontrolle und Preisüberwachung sind andere Bereiche.",
    "id": 67
  },
  {
    "domain": "amg",
    "question": "Welche Stelle erlässt bei Gefahrenverdacht für Arzneimittel nach dem Stufenplan die Anordnungen bundesweit?",
    "options": {
      "A": "Das Gesundheitsamt der Gemeinde, in der die Apotheke liegt.",
      "B": "Der Spitzenverband der gesetzlichen Krankenkassen.",
      "C": "Die Landesapothekerkammer des Landes, in dem der Hersteller sitzt.",
      "D": "Die zuständige Bundesoberbehörde, etwa BfArM oder PEI."
    },
    "answer": "D",
    "explanation": "Der Stufenplan nach § 63 AMG regelt die Zusammenarbeit der Behörden. Bundesweite Maßnahmen ordnet die zuständige Bundesoberbehörde an, regionale Behörden wirken beim Vollzug mit. Kammer und Krankenkassen haben keine solche Befugnis.",
    "id": 68
  },
  {
    "domain": "amg",
    "question": "Ein neuer Wirkstoff wurde als Arzneimittel zugelassen. Der pharmazeutische Unternehmer möchte die Packungsbeilage kürzen, ohne die zugelassenen Angaben zu ändern. Was ist richtig?",
    "options": {
      "A": "Der Hersteller darf Nebenwirkungen streichen, die im Alltag selten gemeldet werden.",
      "B": "Der Hersteller darf Kürzungen vornehmen, wenn der Apotheker in der Beratung ergänzt.",
      "C": "Die Angaben müssen den zugelassenen Unterlagen entsprechen, Änderungen brauchen Anzeige oder Genehmigung.",
      "D": "Der Hersteller darf beliebig kürzen, solange der Patient die Hauptwirkungen versteht."
    },
    "answer": "C",
    "explanation": "Die Gebrauchsinformation folgt den genehmigten Unterlagen (§ 11 AMG). Änderungen bedürfen der Anzeige oder Genehmigung. Die Beratung in der Apotheke ersetzt die Beilage nicht, und seltene Nebenwirkungen müssen angegeben bleiben.",
    "id": 69
  },
  {
    "domain": "amg",
    "question": "Welche der folgenden Maßnahmen gehört zum Inverkehrbringen eines Arzneimittels im Sinne des AMG?",
    "options": {
      "A": "Die Lagerung im Betrieb des Herstellers vor der Freigabe der Charge.",
      "B": "Die Aufbewahrung eines Referenzmusters im Rückstellmusterlager.",
      "C": "Die Weitergabe von Prüfmustern innerhalb des Qualitätskontrolllabors.",
      "D": "Vorrätighalten zum Verkauf und Abgabe an andere, auch unentgeltlich."
    },
    "answer": "D",
    "explanation": "Inverkehrbringen umfasst Vorrätighalten zum Verkauf oder zur Abgabe, Feilhalten, Feilbieten und die Abgabe an andere. Die interne Lagerung, Prüfmuster im Labor und Rückstellmuster sind kein Inverkehrbringen.",
    "id": 70
  },
  {
    "domain": "apog_apobetro",
    "question": "Wie viele Filialapotheken darf ein Apotheker nach dem Apothekengesetz zusätzlich zu seiner Hauptapotheke höchstens betreiben?",
    "options": {
      "A": "Bis zu vier Filialapotheken im zulässigen Verbund",
      "B": "Bis zu zwei Filialapotheken im zulässigen räumlichen Verbund",
      "C": "Bis zu fünf Filialapotheken im räumlichen Verbund",
      "D": "Bis zu drei Filialapotheken im zulässigen räumlichen Verbund"
    },
    "answer": "D",
    "explanation": "Das ApoG erlaubt eine Hauptapotheke und bis zu drei Filialapotheken. Zwei, vier oder fünf Filialen entsprechen nicht der gesetzlichen Grenze.",
    "id": 71
  },
  {
    "domain": "apog_apobetro",
    "question": "Apothekerin Dr. Lenz betreibt eine Hauptapotheke in Potsdam und bereits drei Filialapotheken. Sie beantragt eine vierte Filiale und sagt, ein angestellter Filialleiter sei bereits vorgesehen. Wie ist die Rechtslage?",
    "options": {
      "A": "Die Filiale ist erlaubnisfähig, wenn ein approbierter Filialleiter sie in eigener Verantwortung führt und die Behörde zustimmt.",
      "B": "Die Filiale ist erlaubnisfähig, wenn die Betriebe im selben Landkreis liegen und der Verbund gemeldet wird.",
      "C": "Die vierte Filiale ist nicht erlaubnisfähig, da höchstens drei Filialen zulässig sind.",
      "D": "Die Filiale ist erlaubnisfähig, wenn die Apothekerkammer eine Ausnahme befürwortet."
    },
    "answer": "C",
    "explanation": "Die Höchstzahl von drei Filialen ist eine feste gesetzliche Grenze des Mehrbesitzes. Ein Filialleiter, die Lage im selben Kreis oder eine Stellungnahme der Kammer ändern daran nichts.",
    "id": 72
  },
  {
    "domain": "apog_apobetro",
    "question": "Wo müssen die Filialapotheken eines Verbundes nach dem ApoG räumlich liegen?",
    "options": {
      "A": "Im selben oder in einander benachbarten Kreisen oder kreisfreien Städten wie die Hauptapotheke",
      "B": "In derselben Gemeinde wie die Hauptapotheke oder in einer Nachbargemeinde",
      "C": "Im selben Bundesland, wobei die Behörde eine Höchstentfernung zur Hauptapotheke im Einzelfall festlegt",
      "D": "Innerhalb eines Umkreises von dreißig Kilometern um die Hauptapotheke"
    },
    "answer": "A",
    "explanation": "Das Gesetz knüpft an Kreise und kreisfreie Städte an: Die Filialen liegen im selben oder in einander benachbarten Kreisen oder kreisfreien Städten. Eine feste Kilometergrenze oder eine reine Landesgrenze gibt es nicht.",
    "id": 73
  },
  {
    "domain": "apog_apobetro",
    "question": "Eine Apothekenkette in der Rechtsform einer GmbH möchte in Cottbus eine öffentliche Apotheke eröffnen. Welche Aussage trifft zu?",
    "options": {
      "A": "Die Erlaubnis kann erteilt werden, wenn die GmbH einen Apotheker als Geschäftsführer bestellt.",
      "B": "Die Erlaubnis kann erteilt werden, wenn ein Apotheker mehr als die Hälfte der Anteile hält.",
      "C": "Die Erlaubnis kann nicht erteilt werden, weil nur approbierte Apotheker Inhaber einer Apotheke sein dürfen.",
      "D": "Die Erlaubnis kann erteilt werden, wenn die GmbH das Stammkapital nachweist."
    },
    "answer": "C",
    "explanation": "Das Fremdbesitzverbot verlangt, dass der Inhaber selbst Apotheker ist. Ein angestellter Geschäftsführer, Kapitalnachweise oder eine Anteilsmehrheit ersetzen das nicht.",
    "id": 74
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Gesellschaftsformen sind für den gemeinsamen Betrieb einer öffentlichen Apotheke durch mehrere Apotheker nach dem ApoG zulässig?",
    "options": {
      "A": "Die Partnerschaftsgesellschaft und die stille Gesellschaft mit Kapitalgebern",
      "B": "Die Kommanditgesellschaft, wenn die Kommanditisten ihre Einlage ohne Approbation leisten",
      "C": "Die GbR und die OHG, wenn alle Gesellschafter approbierte Apotheker sind",
      "D": "Die Aktiengesellschaft und die GmbH, sofern ein Apotheker die Geschäftsführung übernimmt"
    },
    "answer": "C",
    "explanation": "Zulässig sind nur die GbR und die OHG, und alle Gesellschafter müssen Apotheker mit Erlaubnis sein. Kapitalgesellschaften und Beteiligungen von Nicht-Apothekern widersprechen dem Fremdbesitzverbot.",
    "id": 75
  },
  {
    "domain": "apog_apobetro",
    "question": "Apotheker Brandt möchte die Leitung seiner Apotheke vollständig einem angestellten Apotheker übertragen und sich auf die Inhaberstellung beschränken. Wie ist das zu beurteilen?",
    "options": {
      "A": "Zulässig, wenn der Inhaber die Apotheke mindestens an zwei Tagen pro Woche besucht.",
      "B": "Zulässig, wenn die Apothekerkammer dem Arbeitsvertrag zugestimmt hat.",
      "C": "Unzulässig, denn der Erlaubnisinhaber muss die Apotheke persönlich in eigener Verantwortung leiten.",
      "D": "Zulässig, wenn der Angestellte eine schriftliche Vollmacht des Inhabers besitzt."
    },
    "answer": "C",
    "explanation": "Nach dem ApoG (§ 7) leitet der Inhaber die Apotheke persönlich und in eigener Verantwortung. Vollmacht, Besuchstage oder Kammerzustimmung ersetzen das nicht.",
    "id": 76
  },
  {
    "domain": "apog_apobetro",
    "question": "Eine Ärztin schlägt einem Apotheker vor, ihre Rezepte gegen eine monatliche Zahlung gezielt an seine Apotheke zu leiten. Wie ist das einzuordnen?",
    "options": {
      "A": "Es ist zulässig, solange der Patient die Apotheke frei wählen kann.",
      "B": "Es ist eine verbotene Absprache über die Zuweisung von Verschreibungen nach dem ApoG.",
      "C": "Es ist zulässig, wenn die Zahlung unter dem Betrag einer üblichen Bonusleistung bleibt.",
      "D": "Es ist als Honorar für ärztliche Beratung der Apotheke zulässig, wenn es schriftlich vereinbart wird."
    },
    "answer": "B",
    "explanation": "Das ApoG (§ 11) verbietet Absprachen zwischen Apothekern und Ärzten über die Zuweisung von Verschreibungen. Eine schriftliche Form oder ein geringer Betrag macht die Absprache nicht erlaubt.",
    "id": 77
  },
  {
    "domain": "apog_apobetro",
    "question": "Eine bestehende Präsenzapotheke in Eberswalde will zusätzlich Arzneimittel per Versand abgeben. Was ist erforderlich?",
    "options": {
      "A": "Eine Genehmigung des Bundesinstituts für Arzneimittel und Medizinprodukte für den jeweiligen Versandweg",
      "B": "Zusätzlich zur Betriebserlaubnis eine Erlaubnis zum Versandhandel nach dem ApoG",
      "C": "Keine weitere Erlaubnis, wenn die Apotheke bereits am Notdienst teilnimmt und Boten einsetzt",
      "D": "Eine Meldung an die Apothekerkammer, weil der Versand zur normalen Abgabe gehört und nicht gesondert erlaubt wird"
    },
    "answer": "B",
    "explanation": "Der Versandhandel setzt eine eigene Erlaubnis nach § 11a ApoG voraus, zusätzlich zur Betriebserlaubnis. Eine Kammermeldung, eine BfArM-Genehmigung oder ein Notdienst ersetzen sie nicht.",
    "id": 78
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Anforderung an den Versand von Arzneimitteln durch eine Apotheke nennt die ApBetrO?",
    "options": {
      "A": "Die Sendung muss innerhalb von fünf Werktagen nach Eingang der Bestellung versandt werden, sofern das Arzneimittel vorrätig ist.",
      "B": "Die Sendung muss innerhalb von zwei Werktagen nach Eingang der Bestellung versandt werden, sofern das Arzneimittel vorrätig ist.",
      "C": "Die Sendung muss spätestens nach vierzehn Tagen versandt werden, wenn der Kunde zustimmt und die Kosten übernimmt.",
      "D": "Die Sendung muss am selben Kalendertag der Bestellung versandt werden, sofern Rezept und Bestellung vorab vorliegen."
    },
    "answer": "B",
    "explanation": "Die ApBetrO verlangt, dass der Versand innerhalb von zwei Werktagen erfolgt, wenn das Arzneimittel vorrätig ist. Fünf Werktage oder vierzehn Tage sind zu lang, eine Lieferung am selben Tag wird nicht gefordert.",
    "id": 79
  },
  {
    "domain": "apog_apobetro",
    "question": "Wie groß muss die Gesamtfläche der Betriebsräume einer öffentlichen Apotheke nach der ApBetrO mindestens sein?",
    "options": {
      "A": "Mindestens 140 Quadratmeter",
      "B": "Mindestens 160 Quadratmeter",
      "C": "Mindestens 110 Quadratmeter",
      "D": "Mindestens 80 Quadratmeter"
    },
    "answer": "C",
    "explanation": "Die ApBetrO fordert für die Betriebsräume eine Gesamtfläche von mindestens 110 Quadratmetern. Die anderen Werte sind keine gesetzlichen Mindestmaße.",
    "id": 80
  },
  {
    "domain": "apog_apobetro",
    "question": "Wie groß muss die Offizin einer öffentlichen Apotheke nach der ApBetrO mindestens sein?",
    "options": {
      "A": "Mindestens 60 Quadratmeter",
      "B": "Mindestens 20 Quadratmeter",
      "C": "Mindestens 45 Quadratmeter",
      "D": "Mindestens 30 Quadratmeter"
    },
    "answer": "D",
    "explanation": "Für die Offizin nennt die ApBetrO eine Mindestfläche von 30 Quadratmetern. Sie ist ein Teil der insgesamt geforderten 110 Quadratmeter.",
    "id": 81
  },
  {
    "domain": "apog_apobetro",
    "question": "Eine Apotheke baut ihre Offizin um. Welche Anforderung gilt für die Gestaltung der Räume im Hinblick auf Beratungsgespräche?",
    "options": {
      "A": "Für die Beratung ist ein abgeschlossener Raum mit eigener Tür und Schallschutz vorgeschrieben.",
      "B": "Die Offizin muss Beratungsgespräche so ermöglichen, dass sie vertraulich geführt werden können.",
      "C": "Beratungsgespräche dürfen am Handverkaufstisch geführt werden, auch wenn Kunden direkt daneben warten.",
      "D": "Vertrauliche Beratung ist bei Betäubungsmitteln vorgeschrieben, bei anderen Arzneimitteln nicht."
    },
    "answer": "B",
    "explanation": "Die ApBetrO verlangt eine Gestaltung, die vertrauliche Gespräche ermöglicht, etwa mit Abstand oder Abschirmung. Ein eigener geschlossener Raum ist nicht verlangt, und die Vertraulichkeit gilt für alle Beratungen.",
    "id": 82
  },
  {
    "domain": "apog_apobetro",
    "question": "Wie viel Arzneimittelvorrat muss eine Apotheke nach der ApBetrO mindestens für den durchschnittlichen Bedarf bereithalten?",
    "options": {
      "A": "Den durchschnittlichen Bedarf eines Tages",
      "B": "Den durchschnittlichen Bedarf eines Quartals",
      "C": "Den durchschnittlichen Bedarf einer Woche",
      "D": "Den durchschnittlichen Bedarf eines Monats"
    },
    "answer": "C",
    "explanation": "Die Apotheke muss Arzneimittel in einer Menge vorrätig halten, die dem durchschnittlichen Bedarf einer Woche entspricht. Tages-, Monats- oder Quartalsvorräte stehen nicht im Gesetz.",
    "id": 83
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Pflicht ergibt sich aus § 2a der ApBetrO für den Apothekenleiter?",
    "options": {
      "A": "Er muss einen Qualitätsbeauftragten mit Hochschulabschluss in Betriebswirtschaft benennen.",
      "B": "Er muss ein Qualitätshandbuch bei der Aufsichtsbehörde hinterlegen und jährlich erneuern.",
      "C": "Er muss eine Zertifizierung nach einer ISO-Norm durch eine externe Prüfstelle nachweisen.",
      "D": "Er muss ein Qualitätsmanagementsystem einrichten und betreiben, das die Prozesse regelt."
    },
    "answer": "D",
    "explanation": "§ 2a ApBetrO verlangt ein Qualitätsmanagementsystem für die Apotheke. Eine externe Zertifizierung, die Hinterlegung bei der Behörde oder ein bestimmter Abschluss des Beauftragten sind nicht vorgeschrieben.",
    "id": 84
  },
  {
    "domain": "apog_apobetro",
    "question": "Vor der Herstellung einer Rezeptur prüft die Apothekerin die Verordnung auf Dosierung, Verträglichkeit und Haltbarkeit der Mischung. Wie nennt man diese Prüfung?",
    "options": {
      "A": "Chargenprüfung, die der Hersteller veranlasst",
      "B": "Plausibilitätsprüfung, die zu dokumentieren ist",
      "C": "Identitätsprüfung, die bei Wirkstoffen und Hilfsstoffen erfolgt",
      "D": "Defekturprüfung, die der Arzt vor der Verordnung vornimmt"
    },
    "answer": "B",
    "explanation": "Die Plausibilitätsprüfung nach der ApBetrO bewertet Dosierung, Applikation, Art und Menge der Bestandteile und Haltbarkeit und wird dokumentiert. Identitäts-, Defektur- und Chargenprüfung sind andere Vorgänge.",
    "id": 85
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Unterlagen gehören zur Herstellung eines Rezepturarzneimittels in der Apotheke?",
    "options": {
      "A": "Ein Analysenzertifikat des fertigen Rezepturarzneimittels von einem externen Labor",
      "B": "Eine Genehmigung der Behörde und eine Zulassungsnummer des Rezepturarzneimittels",
      "C": "Eine Herstellungsanweisung und ein Herstellungsprotokoll über die Herstellung",
      "D": "Das ärztliche Rezept mit dem Stempel der Apotheke und dem Abgabedatum als Herstellungsnachweis"
    },
    "answer": "C",
    "explanation": "Zur Rezeptur gehören eine Herstellungsanweisung und ein Protokoll der Herstellung. Eine Behördengenehmigung oder externe Analyse jeder Rezeptur wird nicht verlangt.",
    "id": 86
  },
  {
    "domain": "apog_apobetro",
    "question": "Wie viele abgabefertige Packungen darf eine Apotheke nach der ApBetrO im Rahmen der Defektur höchstens an einem Tag im Voraus herstellen?",
    "options": {
      "A": "Bis zu 100 Packungen",
      "B": "Bis zu 10 Packungen",
      "C": "Bis zu 50 Packungen",
      "D": "Bis zu 250 Packungen"
    },
    "answer": "A",
    "explanation": "Die Defektur ist die Herstellung im Voraus in Mengen bis zu 100 abgabefertigen Packungen pro Tag. Darüber hinaus wäre eine Herstellungserlaubnis nach dem AMG nötig.",
    "id": 87
  },
  {
    "domain": "apog_apobetro",
    "question": "Eine Apotheke stellt am Mittwoch 120 abgabefertige Packungen einer Hautcreme im Voraus her, um einen erwarteten Bedarf zu decken. Wie ist das zu beurteilen?",
    "options": {
      "A": "Die Herstellung ist als Defektur erlaubt, wenn die Creme an Stammkunden der Apotheke abgegeben wird.",
      "B": "Die Herstellung ist als Rezeptur erlaubt, weil ein Bedarf nachgewiesen wurde und die Behörde informiert ist.",
      "C": "Die Herstellung ist als Defektur erlaubt, wenn das Protokoll am selben Tag erstellt wird.",
      "D": "Die Menge übersteigt die Grenze von 100 Packungen pro Tag, daher ist eine Herstellungserlaubnis nötig."
    },
    "answer": "D",
    "explanation": "Defektur ist bis zu 100 Packungen am Tag zulässig. Bei 120 Packungen wird die Grenze überschritten, sodass eine Herstellungserlaubnis erforderlich ist. Ein Protokoll oder Stammkunden ändern das nicht.",
    "id": 88
  },
  {
    "domain": "apog_apobetro",
    "question": "Eine Apotheke stellt an drei aufeinanderfolgenden Tagen jeweils 90 abgabefertige Packungen eines Hustensirups im Voraus her. Was gilt?",
    "options": {
      "A": "Der Tageswert liegt unter der Grenze von 100 Packungen, die Defektur ist zulässig.",
      "B": "Die Defektur ist unzulässig, sobald mehr als 200 Packungen in einer Woche entstehen.",
      "C": "Die Defektur ist zulässig, wenn zwischen den Herstellungen mindestens ein Ruhetag liegt.",
      "D": "Die Summe von 270 Packungen überschreitet die Grenze, daher ist eine Herstellungserlaubnis nötig."
    },
    "answer": "A",
    "explanation": "Die Grenze von 100 Packungen gilt je Tag. Bei 3 x 90 = 270 Packungen verteilt auf drei Tage bleibt jeder Tag darunter. Eine Wochen- oder Gesamtgrenze nennt die ApBetrO nicht.",
    "id": 89
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Prüfung ist bei einem für die Rezeptur gelieferten Ausgangsstoff in der Apotheke selbst erforderlich?",
    "options": {
      "A": "Eine umfassende Prüfung nach den Parametern des Arzneibuchs in der Apotheke selbst, auch bei Zertifikat",
      "B": "Keine Prüfung, wenn der Lieferant ein Prüfzertifikat der Charge beigefügt hat",
      "C": "Eine Prüfung bei Stoffen, die als Wirkstoff in der Rezeptur dienen, nicht bei Hilfsstoffen",
      "D": "Die Prüfung der Identität der gelieferten Charge, auch bei vorliegendem Prüfzertifikat"
    },
    "answer": "D",
    "explanation": "Die Identität jedes Ausgangsstoffs muss in der Apotheke geprüft werden, ein Prüfzertifikat kann nur andere Prüfungen entbehrlich machen. Eine volle Arzneibuchprüfung wird nicht gefordert, und die Pflicht betrifft Wirk- wie Hilfsstoffe.",
    "id": 90
  },
  {
    "domain": "apog_apobetro",
    "question": "Ein Ausgangsstoff kommt mit einem Prüfzertifikat des Herstellers in die Apotheke. Was kann das Zertifikat nach der ApBetrO ersetzen?",
    "options": {
      "A": "Die Prüfungen insgesamt, sodass der Stoff ohne weitere Kontrolle in die Rezeptur gehen kann",
      "B": "Die Sichtprüfung auf Verpackung und Verfalldatum beim Wareneingang",
      "C": "Die Identitätsprüfung, die dann in Stichproben und nach Gefühl des Apothekers erfolgt",
      "D": "Weitere Prüfungen auf Reinheit, nicht aber die Identitätsprüfung in der Apotheke"
    },
    "answer": "D",
    "explanation": "Das Prüfzertifikat belegt Reinheit und Gehalt, die Identität muss die Apotheke selbst bestätigen. Eine völlige Befreiung von Kontrollen ist nicht vorgesehen.",
    "id": 91
  },
  {
    "domain": "apog_apobetro",
    "question": "In welchem Temperaturbereich sind Arzneimittel zu lagern, die laut Packungsangabe im Kühlschrank aufbewahrt werden müssen?",
    "options": {
      "A": "Zwischen 15 und 25 °C ohne Kontrolle der Lagertemperatur",
      "B": "Zwischen 2 und 8 °C mit dokumentierter Temperaturüberwachung",
      "C": "Zwischen 8 und 15 °C mit täglicher Anpassung der Raumluft",
      "D": "Zwischen 0 und 4 °C mit gelegentlicher Kontrolle der Anzeige"
    },
    "answer": "B",
    "explanation": "Kühlschrankware wird bei 2 bis 8 °C gelagert, und die Temperatur wird überwacht und dokumentiert. Die anderen Bereiche entsprechen nicht der Kühllagerung.",
    "id": 92
  },
  {
    "domain": "apog_apobetro",
    "question": "Bei der Inventur findet das Apothekenteam Packungen eines Antibiotikums mit abgelaufenem Verfalldatum im Regal. Wie ist zu verfahren?",
    "options": {
      "A": "Die Packungen sind zu kennzeichnen, getrennt von verkehrsfähiger Ware zu lagern und anschließend ordnungsgemäß zu entsorgen.",
      "B": "Die Packungen bleiben im Regal, wenn die Wirkstoffkonzentration im Labor nachgemessen und das Ergebnis dokumentiert wird.",
      "C": "Die Packungen dürfen bis zu drei Monate nach Ablauf mit einem Hinweis auf das Datum abgegeben werden.",
      "D": "Die Packungen dürfen an Ärzte als Praxisbedarf weitergegeben werden."
    },
    "answer": "A",
    "explanation": "Verfallene Arzneimittel sind abzusondern und zu entsorgen, sie dürfen nicht mehr abgegeben werden. Weder eine Übergangsfrist noch die Weitergabe an Praxen ist erlaubt.",
    "id": 93
  },
  {
    "domain": "apog_apobetro",
    "question": "Ein Kunde möchte eine Packung apothekenpflichtiger Schmerztabletten selbst aus dem offenen Regal der Freiwahl nehmen. Was gilt nach der ApBetrO?",
    "options": {
      "A": "Apothekenpflichtige Arzneimittel dürfen in der Freiwahl stehen, wenn eine Kamera die Ware sichert.",
      "B": "Apothekenpflichtige Arzneimittel dürfen im Selbstbedienungsbereich stehen, wenn der Preis ausgezeichnet ist.",
      "C": "Apothekenpflichtige Arzneimittel mit Warnhinweis dürfen in der Freiwahl stehen.",
      "D": "Apothekenpflichtige Arzneimittel dürfen nicht im Wege der Selbstbedienung abgegeben werden."
    },
    "answer": "D",
    "explanation": "Die ApBetrO verbietet die Selbstbedienung bei apothekenpflichtigen Arzneimitteln. Kamera, Preisschild oder Warnhinweis ändern das Verbot nicht.",
    "id": 94
  },
  {
    "domain": "apog_apobetro",
    "question": "Auf einem Rezept fehlt bei einem Kinderarzneimittel die Dosierungsangabe, und die Apothekerin vermutet einen Irrtum des Arztes. Was verlangt die ApBetrO?",
    "options": {
      "A": "Sie muss mit dem verordnenden Arzt Rücksprache halten, die Klärung dokumentieren und darf erst danach abgeben.",
      "B": "Sie gibt das Arzneimittel nach eigener Dosisschätzung ab und informiert den Arzt später.",
      "C": "Sie schickt die Eltern ohne Arzneimittel zurück, ohne den Arzt zu kontaktieren.",
      "D": "Sie gibt das Arzneimittel ab und trägt die Standarddosis aus der Fachinformation handschriftlich ein."
    },
    "answer": "A",
    "explanation": "Bei Irrtumsverdacht ist die Rückfrage beim Arzt vorgeschrieben, bevor abgegeben wird (§ 17 ApBetrO). Eigene Schätzung, nachträgliche Information oder eine Abweisung ohne Klärung erfüllen die Pflicht nicht.",
    "id": 95
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Regel gilt für die Dienstbereitschaft einer öffentlichen Apotheke?",
    "options": {
      "A": "Die Apotheke muss zu den von der Behörde festgelegten Zeiten dienstbereit sein und am Notdienst teilnehmen.",
      "B": "Die Apotheke muss an Sonntagen und Feiertagen während der gesamten Tageszeit geöffnet sein, auch ohne Notdienstplan.",
      "C": "Die Apotheke öffnet außerhalb der Öffnungszeit auf Anforderung eines Arztes.",
      "D": "Die Apotheke legt ihre Öffnungszeiten und Notdienste nach eigenem Ermessen ohne behördliche Vorgabe fest."
    },
    "answer": "A",
    "explanation": "Die Dienstbereitschaft und der Notdienst werden behördlich geregelt, und alle Apotheken beteiligen sich daran. Eine freie Festlegung oder eine pauschale Sonntagsöffnung ist nicht vorgesehen.",
    "id": 96
  },
  {
    "domain": "apog_apobetro",
    "question": "Apotheker Krause ist wegen einer Operation vier Wochen abwesend und lässt sich von einem approbierten Kollegen vertreten. Was gilt für diese Vertretung?",
    "options": {
      "A": "Die Vertretung durch einen Apotheker ist ohne Mitteilung an die Behörde auf Dauer möglich, auch über mehrere Jahre hinweg.",
      "B": "Die Vertretung ist zulässig, wenn der Vertreter selbst eine eigene Betriebserlaubnis besitzt.",
      "C": "Die Vertretung durch einen Apotheker ist begrenzt zulässig, bei längerer Dauer ist die Behörde zu beteiligen.",
      "D": "Die Vertretung ist unzulässig, weil der Inhaber seine Apotheke selbst anwesend leiten muss, auch bei Krankheit."
    },
    "answer": "C",
    "explanation": "Der Apothekenleiter darf sich bei Abwesenheit durch einen Apotheker vertreten lassen, bei längerer Vertretung bedarf es der Mitwirkung der Behörde. Eine Betriebserlaubnis des Vertreters ist nicht nötig.",
    "id": 97
  },
  {
    "domain": "apog_apobetro",
    "question": "Ein Apothekeninhaber verstirbt. Was gilt für die Apotheke nach dem ApoG?",
    "options": {
      "A": "Die Apotheke muss am Todestag schließen und darf auch durch einen Verwalter nicht weiterbetrieben werden.",
      "B": "Die Erlaubnis erlischt, die Erben dürfen die Apotheke befristet durch einen Apotheker als Verwalter weiterführen.",
      "C": "Die Erlaubnis geht auf die Erben über, auch wenn sie keine Apotheker sind, bis zur Erbscheinerteilung.",
      "D": "Die Erlaubnis bleibt bis zum Abschluss der Nachlassabwicklung bestehen, ohne dass es eines Verwalters bedarf, bis zur Neuvergabe."
    },
    "answer": "B",
    "explanation": "Die Erlaubnis ist personengebunden und erlischt mit dem Tod. Die Erben können jedoch für begrenzte Zeit (bis zu zwölf Monate) einen Verwalter einsetzen. Eine Übertragung an Nichtapotheker ist ausgeschlossen.",
    "id": 98
  },
  {
    "domain": "apog_apobetro",
    "question": "Eine Apotheke möchte ein Seniorenheim mit Arzneimitteln versorgen. Was verlangt das ApoG?",
    "options": {
      "A": "Einen schriftlichen Vertrag zwischen Apotheke und Heimträger, den die zuständige Behörde genehmigt",
      "B": "Eine Anzeige beim Gesundheitsamt, ein Vertrag mit dem Heimträger ist nicht erforderlich",
      "C": "Eine Vereinbarung, in der der Heimträger für die Zuweisung von Bewohnern Vorteile erhält",
      "D": "Einen mündlichen Rahmenvertrag, den die Heimleitung mit der Apotheke nach Bedarf ändern oder kurzfristig beenden kann"
    },
    "answer": "A",
    "explanation": "Die Heimversorgung setzt einen schriftlichen, genehmigten Vertrag voraus (§ 12a ApoG). Vorteile für den Heimträger wären eine unzulässige Absprache.",
    "id": 99
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Besonderheit gilt für eine Krankenhausapotheke nach dem ApoG?",
    "options": {
      "A": "Sie darf die Patienten der Umgebung versorgen, wenn der Krankenhausträger zustimmt und die Kammer informiert ist.",
      "B": "Sie benötigt keine Erlaubnis, weil sie dem Krankenhausträger untersteht und intern kontrolliert wird.",
      "C": "Sie wird von einem Facharzt für Pharmakologie geleitet, der einen Apotheker beauftragt.",
      "D": "Sie versorgt das eigene Krankenhaus oder Häuser mit Versorgungsvertrag und wird von einem Apotheker geleitet."
    },
    "answer": "D",
    "explanation": "Eine Krankenhausapotheke versorgt das Krankenhaus oder Häuser mit Versorgungsvertrag und steht unter apothekerlicher Leitung (§ 14 ApoG). Sie ist nicht für die Allgemeinheit gedacht und braucht eine Erlaubnis.",
    "id": 100
  },
  {
    "domain": "apog_apobetro",
    "question": "In einem abgelegenen Gebiet gibt es keine Apotheke. Welche Möglichkeit sieht das ApoG zur Sicherung der Versorgung vor?",
    "options": {
      "A": "Eine Zweigapotheke, die die zuständige Behörde zur Versorgung der Bevölkerung zulassen kann",
      "B": "Ein Arzneimittelautomat im Ärztehaus, der von der Praxis befüllt und gewartet wird",
      "C": "Eine Filialapotheke ohne Hauptapotheke unter Leitung einer erfahrenen PTA vor Ort",
      "D": "Ein Rezeptsammelschrank in einem Supermarkt ohne weitere behördliche Genehmigung"
    },
    "answer": "A",
    "explanation": "Das ApoG kennt die Zweigapotheke für Gebiete mit Versorgungslücke (§ 16 ApoG). Die anderen Lösungen sind nicht zulässig, besonders die Leitung durch eine PTA.",
    "id": 101
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Literatur muss die Apotheke zur Ausstattung nach der ApBetrO mindestens bereithalten?",
    "options": {
      "A": "Das Neue Rezeptur-Formularium, weil es die Arzneibuchmonographien in kurzer Form enthält",
      "B": "Das Europäische Arzneibuch in einer älteren Ausgabe, auch ohne die aktuellen Nachträge dazu",
      "C": "Das Europäische Arzneibuch und weitere Nachschlagewerke in der geltenden Fassung",
      "D": "Ein Lehrbuch der Pharmakologie und eine Preisliste des Großhandels"
    },
    "answer": "C",
    "explanation": "Die Apotheke muss das Arzneibuch und weitere Nachschlagewerke in der geltenden Fassung führen. Alte Ausgaben, das NRF allein oder eine Preisliste genügen nicht.",
    "id": 102
  },
  {
    "domain": "apog_apobetro",
    "question": "Der Hersteller ruft eine Charge eines Blutdruckmittels zurück. Welche Maßnahme ist in der Apotheke erforderlich?",
    "options": {
      "A": "Die Packungen werden im Warenlager belassen, bis der Großhandel eine Rückfrage zum Bestand stellt.",
      "B": "Die betroffenen Packungen sind unverzüglich auszusondern, getrennt zu lagern und der Rückruf ist zu dokumentieren.",
      "C": "Die Packungen werden erst nach Ablauf des Verfalldatums an den Hersteller zurückgesendet.",
      "D": "Die Packungen werden weiter abgegeben, wenn der Kunde darüber informiert wird und zustimmt."
    },
    "answer": "B",
    "explanation": "Bei Rückrufen sind betroffene Chargen unverzüglich zu sperren und die Maßnahme ist im Qualitätsmanagement zu dokumentieren. Weitere Abgabe oder Abwarten ist nicht zulässig.",
    "id": 103
  },
  {
    "domain": "apog_apobetro",
    "question": "Ein Mann bittet mehrfach in kurzer Zeit um große Mengen eines codeinhaltigen Hustensaftes und wirkt berauscht. Wie handelt die Apothekerin?",
    "options": {
      "A": "Sie verweigert die Abgabe bei begründetem Verdacht auf Missbrauch.",
      "B": "Sie gibt eine Packung pro Tag ab, ohne den Verdacht zu dokumentieren.",
      "C": "Sie gibt die Packungen ab und notiert den Namen für eine spätere Meldung.",
      "D": "Sie verweist ihn an eine andere Apotheke, weil sie selbst nicht zuständig sei."
    },
    "answer": "A",
    "explanation": "Bei begründetem Missbrauchsverdacht ist die Abgabe zu verweigern (§ 17 ApBetrO). Teilmengen oder ein Verweis an andere Apotheken lösen das Problem nicht.",
    "id": 104
  },
  {
    "domain": "apog_apobetro",
    "question": "Apotheker Hahn verkauft seine Apotheke in Brandenburg an der Havel an die Apothekerin Sommer. Was muss Frau Sommer für den Betrieb haben?",
    "options": {
      "A": "Eine eigene Betriebserlaubnis, denn die Erlaubnis ist an die Person gebunden.",
      "B": "Eine Meldung bei der Apothekerkammer genügt für die Übernahme.",
      "C": "Keine neue Erlaubnis, weil die Betriebserlaubnis an die Räume gebunden ist und mit ihnen übergeht.",
      "D": "Die Erlaubnis von Herrn Hahn gilt für sechs Monate zu ihren Gunsten weiter."
    },
    "answer": "A",
    "explanation": "Die Betriebserlaubnis ist personenbezogen, die Käuferin braucht daher ihre eigene Erlaubnis. Weder die Räume noch eine Übergangsfrist oder eine Kammermeldung ersetzen sie.",
    "id": 105
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Voraussetzung gehört zur Erteilung der Betriebserlaubnis einer Apotheke nach dem ApoG?",
    "options": {
      "A": "Das Bestehen einer Mindestzahl von Notdiensten in anderen Apotheken",
      "B": "Ein Studienabschluss in Betriebswirtschaft und ein Nachweis über Eigenkapital",
      "C": "Die Approbation als Apotheker und die erforderliche Zuverlässigkeit des Antragstellers",
      "D": "Eine Bürgschaft der Landesapothekerkammer in Höhe des Warenlagers"
    },
    "answer": "C",
    "explanation": "Zu den Voraussetzungen zählen unter anderem Approbation und Zuverlässigkeit sowie geeignete Räume. Betriebswirtschaftliche Abschlüsse oder Bürgschaften der Kammer sind nicht gefordert.",
    "id": 106
  },
  {
    "domain": "apog_apobetro",
    "question": "Ein Apotheker wird wegen Abrechnungsbetrugs rechtskräftig verurteilt. Welche Folge kann das für seine Betriebserlaubnis haben?",
    "options": {
      "A": "Die Erlaubnis erlischt am Tag des Urteils ohne behördliche Entscheidung.",
      "B": "Die Erlaubnis bleibt bestehen, weil die Strafe nichts mit der Berufsausübung zu tun hat.",
      "C": "Die Erlaubnis wird erst nach drei weiteren Verurteilungen entzogen.",
      "D": "Die Erlaubnis kann wegen fehlender Zuverlässigkeit widerrufen werden."
    },
    "answer": "D",
    "explanation": "Fehlende Zuverlässigkeit ist ein Grund für Rücknahme oder Widerruf der Erlaubnis. Das erfolgt durch behördliche Entscheidung, nicht automatisch, und nicht erst nach mehreren Verurteilungen.",
    "id": 107
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Anforderung gilt für die Betriebsräume einer öffentlichen Apotheke?",
    "options": {
      "A": "Sie dürfen gemeinsam mit einer Arztpraxis ohne bauliche Trennung genutzt werden.",
      "B": "Sie dürfen auch als Wohnraum des Inhabers dienen, wenn eine abschließbare Tür beide Bereiche voneinander trennt.",
      "C": "Sie müssen zusammenhängend, abgeschlossen und nach Lage, Größe und Einrichtung für den Betrieb geeignet sein.",
      "D": "Sie dürfen auf mehrere Gebäude verteilt sein, wenn der Weg unter 500 Metern liegt."
    },
    "answer": "C",
    "explanation": "Die ApBetrO verlangt zusammenhängende, abgeschlossene und geeignete Räume. Eine Verteilung auf mehrere Gebäude, die Mitnutzung durch eine Praxis oder eine Wohnnutzung sind nicht zulässig.",
    "id": 108
  },
  {
    "domain": "apog_apobetro",
    "question": "Apothekerin Wolf betreibt eine Hauptapotheke und zwei Filialapotheken. Wie viele weitere Filialen darf sie höchstens noch eröffnen?",
    "options": {
      "A": "Zwei weitere Filialen",
      "B": "Drei weitere Filialen",
      "C": "Eine weitere Filiale",
      "D": "Keine weitere Filiale"
    },
    "answer": "C",
    "explanation": "Erlaubt sind insgesamt bis zu drei Filialen neben der Hauptapotheke. Bei zwei bestehenden Filialen bleibt genau eine weitere übrig (3 - 2 = 1).",
    "id": 109
  },
  {
    "domain": "apog_apobetro",
    "question": "Wer darf eine Filialapotheke im Verbund leiten?",
    "options": {
      "A": "Ein approbierter Apotheker, der nicht zugleich die Hauptapotheke leitet und die Filiale in eigener Verantwortung führt",
      "B": "Ein Apothekerassistent, der die fachliche Aufsicht von der Hauptapotheke aus erhält",
      "C": "Der Inhaber der Hauptapotheke, der beide Betriebe im Wechsel persönlich leitet und beaufsichtigt",
      "D": "Eine erfahrene PTA, die der Inhaber schriftlich zur Leiterin der Filiale bestellt hat"
    },
    "answer": "A",
    "explanation": "Jede Filiale hat einen eigenen verantwortlichen Apotheker als Leiter, der nicht mit dem Leiter der Hauptapotheke identisch ist. PTA und Assistenten dürfen die Leitung nicht übernehmen.",
    "id": 110
  },
  {
    "domain": "apog_apobetro",
    "question": "Eine Apotheker-Inhaberin hat ihre Hauptapotheke in Frankfurt (Oder) und möchte eine Filiale in Potsdam eröffnen. Wie ist das zu beurteilen?",
    "options": {
      "A": "Die Filiale ist nicht zulässig, weil Frankfurt (Oder) und Potsdam weder dasselbe Gebiet bilden noch benachbart sind.",
      "B": "Die Filiale ist zulässig, wenn der Präsident der Apothekerkammer der Eröffnung schriftlich zustimmt.",
      "C": "Die Filiale ist zulässig, weil beide Städte im selben Bundesland Brandenburg liegen.",
      "D": "Die Filiale ist zulässig, wenn die Entfernung zwischen beiden Standorten unter 150 Kilometern liegt."
    },
    "answer": "A",
    "explanation": "Für den Filialverbund verlangt das ApoG die Lage im selben oder in einander benachbarten Kreisen oder kreisfreien Städten. Beide Städte sind kreisfrei, grenzen aber nicht aneinander.",
    "id": 111
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Aussage zum Mehrbesitz nach dem ApoG ist FALSCH?",
    "options": {
      "A": "Eine Filiale braucht einen eigenen verantwortlichen Apotheker als Leiter.",
      "B": "Die Filialen eines Verbundes dürfen in beliebigen Bundesländern liegen.",
      "C": "Die Filialen müssen im selben oder in benachbarten Kreisen oder Städten liegen.",
      "D": "Ein Apotheker darf neben der Hauptapotheke bis zu drei Filialen führen."
    },
    "answer": "B",
    "explanation": "Die räumliche Bindung an benachbarte Kreise oder kreisfreie Städte schließt beliebig verteilte Standorte aus. Die anderen drei Aussagen geben die gesetzlichen Regeln richtig wieder.",
    "id": 112
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Angaben müssen auf dem Etikett eines in der Apotheke hergestellten Rezepturarzneimittels stehen?",
    "options": {
      "A": "Name des Patienten, Datum der Herstellung und Telefonnummer der nächsten Notdienstapotheke",
      "B": "Name des Arztes, Abgabepreis nach Taxe und Pharmazentralnummer der verwendeten Rezeptur",
      "C": "Name und Anschrift der Apotheke, Art und Menge der Wirkstoffe, Gebrauchsanweisung und Haltbarkeit",
      "D": "Zulassungsnummer des Bundesinstituts, Chargennummer des Herstellers und Wirkstoffgehalt in Prozent"
    },
    "answer": "C",
    "explanation": "Rezepturarzneimittel sind nicht zugelassen und haben keine Herstellerchargen. Sie werden mit Apotheke, Wirkstoffen, Anwendungshinweis und Haltbarkeit gekennzeichnet.",
    "id": 113
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Angaben müssen auf einem Standgefäß mit einem Ausgangsstoff für die Rezeptur stehen?",
    "options": {
      "A": "Name des Stoffs, Chargenbezeichnung und Verfalldatum oder Nachprüfdatum",
      "B": "Zulassungsnummer, Name des Herstellers und Packungsgröße der Handelspackung",
      "C": "Name des Stoffs, Datum der letzten Reinigung und Name des Mitarbeiters",
      "D": "Name des Lieferanten, Einkaufspreis und Datum der Bestellung"
    },
    "answer": "A",
    "explanation": "Ein Standgefäß muss den Stoff eindeutig bezeichnen und Charge sowie Verfalldatum oder Nachprüfdatum zeigen, damit Verwechslungen und Verwendung abgelaufener Ware vermieden werden.",
    "id": 114
  },
  {
    "domain": "apog_apobetro",
    "question": "Eine PTA stellt unter Aufsicht eine Rezeptur her. Wer muss die Plausibilitätsprüfung der Verordnung durchführen?",
    "options": {
      "A": "Die PTA, wenn sie mindestens fünf Jahre Berufserfahrung hat",
      "B": "Ein Apotheker, der die Prüfung verantwortet und dokumentiert",
      "C": "Der Großhandel, der den Ausgangsstoff liefert",
      "D": "Der verordnende Arzt, bevor das Rezept in der Apotheke vorgelegt wird"
    },
    "answer": "B",
    "explanation": "Die Plausibilitätsprüfung ist Aufgabe des Apothekers. Die PTA darf unter Aufsicht herstellen, die Verantwortung für die Prüfung liegt aber beim Apotheker.",
    "id": 115
  },
  {
    "domain": "apog_apobetro",
    "question": "Was unterscheidet die Rezeptur nach der ApBetrO von der Defektur?",
    "options": {
      "A": "Die Rezeptur darf Salben umfassen, die Defektur ist auf feste Arzneiformen beschränkt.",
      "B": "Die Rezeptur wird für einen Patienten auf Verschreibung hergestellt, die Defektur im Voraus.",
      "C": "Die Rezeptur braucht eine Herstellungserlaubnis, die Defektur wird ohne Erlaubnis hergestellt.",
      "D": "Die Rezeptur wird im Voraus hergestellt, die Defektur auf ärztliche Einzelverordnung."
    },
    "answer": "B",
    "explanation": "Rezeptur ist Einzelanfertigung für den Bedarf eines Patienten, Defektur ist Vorratsherstellung bis zu 100 Packungen am Tag. Arzneiform oder Erlaubnis unterscheiden die beiden nicht.",
    "id": 116
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Angaben gehören in das Herstellungsprotokoll einer Rezeptur?",
    "options": {
      "A": "Name des Kunden, Preis laut Arzneitaxe und Zahl der abgegebenen Packungen",
      "B": "Name des Hausarztes, Versichertennummer und Datum der Genehmigung durch die Krankenkasse der Patientin",
      "C": "Zulassungsnummer, Datum der Freigabe durch das BfArM und Name des Großhändlers",
      "D": "Herstellungsdatum, Name der herstellenden Person, Chargen der Stoffe und eingewogene Mengen"
    },
    "answer": "D",
    "explanation": "Das Protokoll hält fest, wer wann was in welcher Menge und Charge hergestellt hat, damit die Herstellung nachvollziehbar bleibt. Versicherten- und Preisdaten gehören nicht dazu.",
    "id": 117
  },
  {
    "domain": "apog_apobetro",
    "question": "Die Waage im Labor einer Apotheke wird für Rezepturen eingesetzt. Was verlangt die ApBetrO?",
    "options": {
      "A": "Waagen werden ohne Kontrolle genutzt, wenn der Hersteller sie als genau bezeichnet.",
      "B": "Waagen werden nach dem Kauf einmal geprüft, weitere Kontrollen sind dem Inhaber freigestellt und nicht zu dokumentieren.",
      "C": "Analysenwaagen im Labor werden geprüft, die Waagen im Rezepturbereich bleiben ausgenommen.",
      "D": "Waagen und Messgeräte müssen geeignet, regelmäßig geprüft und kalibriert sein, die Prüfung ist zu dokumentieren."
    },
    "answer": "D",
    "explanation": "Geräte mit Einfluss auf die Qualität werden regelmäßig geprüft und kalibriert, die Ergebnisse werden festgehalten. Das gilt für alle für die Herstellung verwendeten Waagen.",
    "id": 118
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Sortimentserweiterung ist einer Apotheke neben Arzneimitteln nach der ApBetrO gestattet?",
    "options": {
      "A": "Lebensmittel nach Wahl des Inhabers, wenn sie im Kühlschrank der Apotheke gelagert werden",
      "B": "Apothekenübliche Waren wie Medizinprodukte, Mittel zur Gesundheitspflege und Körperpflege",
      "C": "Tabakwaren und Spirituosen, soweit der Inhaber dies der Behörde anzeigt",
      "D": "Waren des Einzelhandels, sofern der Umsatz mit Arzneimitteln überwiegt und sie angezeigt werden"
    },
    "answer": "B",
    "explanation": "Neben Arzneimitteln sind nur apothekenübliche Waren erlaubt, das sind Waren mit Bezug zu Gesundheit und Pflege. Ein beliebiges Warensortiment ist ausgeschlossen.",
    "id": 119
  },
  {
    "domain": "apog_apobetro",
    "question": "Ein Kunde mit Verdacht auf eine Harnwegsinfektion bittet um ein Antibiotikum ohne Rezept. Welche Verpflichtung ergibt sich aus der Beratungspflicht der ApBetrO?",
    "options": {
      "A": "Die Apotheke darf ein Antibiotikum aus Eigenbestand abgeben, wenn der Preis selbst bezahlt wird.",
      "B": "Die Apotheke darf eine Notfallpackung abgeben, wenn der Kunde schriftlich unterzeichnet.",
      "C": "Die Apotheke muss auf die Verschreibungspflicht hinweisen, die Abgabe ohne Rezept ablehnen und zum Arztbesuch raten.",
      "D": "Die Apotheke darf ein Antibiotikum abgeben, wenn die Beschwerden weniger als drei Tage bestehen."
    },
    "answer": "C",
    "explanation": "Antibiotika sind verschreibungspflichtig, die Apotheke berät, lehnt die Abgabe ohne Rezept ab und verweist an den Arzt. Eine Unterschrift, Beschwerdedauer oder Selbstzahlung ändern nichts.",
    "id": 120
  },
  {
    "domain": "apog_apobetro",
    "question": "Die Apotheke liefert per Botendienst ein Herz-Kreislauf-Arzneimittel an eine ältere Patientin. Was gilt für die Beratung?",
    "options": {
      "A": "Der Bote darf die Beratung nach einem Kurzlehrgang ohne pharmazeutische Ausbildung übernehmen.",
      "B": "Beratung ist beim Botendienst nicht nötig, weil der Bote das Arzneimittel überbringt und Fragen aufnimmt.",
      "C": "Beratung ist beim Botendienst Pflicht, wenn die Patientin einen Wunsch danach schriftlich äußert.",
      "D": "Die Beratung muss auch beim Botendienst sichergestellt sein, etwa durch telefonische Erreichbarkeit."
    },
    "answer": "D",
    "explanation": "Beim Botendienst muss die Information und Beratung gewährleistet bleiben, zum Beispiel über Telefon oder Telekommunikation durch pharmazeutisches Personal. Der Bote ersetzt dies nicht.",
    "id": 121
  },
  {
    "domain": "apog_apobetro",
    "question": "Eine Versandapotheke verschickt ein temperaturempfindliches Insulin. Welche Anforderung ergibt sich aus der ApBetrO?",
    "options": {
      "A": "Die Verpackung muss die Qualität und Wirksamkeit auf dem Transportweg erhalten.",
      "B": "Ein Kühlakku genügt, die Temperatur auf dem Transportweg muss nicht kontrolliert sein.",
      "C": "Die Versandart richtet sich nach dem Preis und nicht nach den Lagerbedingungen des Produkts.",
      "D": "Der Versand ist unzulässig, weil Insulin in der Offizin persönlich abgegeben werden muss."
    },
    "answer": "A",
    "explanation": "Die ApBetrO fordert beim Versand Verpackung und Transport, die die Qualität sichern. Für Kühlware heißt das eine Kühlkette, die Temperatur wird nicht dem Zufall überlassen.",
    "id": 122
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Beratung muss eine Versandapotheke anbieten?",
    "options": {
      "A": "Beratung in der Landessprache des Versandlandes, wenn die Apotheke im Ausland sitzt",
      "B": "Beratung durch pharmazeutisches Personal in deutscher Sprache und telefonische Erreichbarkeit",
      "C": "Beratung per Beipackzettel, die Apotheke ist telefonisch für Kunden nicht erreichbar",
      "D": "Beratung durch einen Callcenter-Mitarbeiter ohne pharmazeutische Ausbildung am Telefon, auch in englischer Sprache"
    },
    "answer": "B",
    "explanation": "Die Versandapotheke muss Information und Beratung durch pharmazeutisches Personal sicherstellen, in deutscher Sprache und telefonisch erreichbar. Ein reines Callcenter oder ein Beipackzettel genügt nicht.",
    "id": 123
  },
  {
    "domain": "apog_apobetro",
    "question": "Ein Mitarbeiter der Aufsichtsbehörde erscheint unangemeldet zur Apothekenrevision. Wie ist die Rechtslage?",
    "options": {
      "A": "Eine Revision ist nach schriftlicher Ankündigung zwei Wochen vorher zulässig, sonst nicht.",
      "B": "Die Behörde darf die Apotheke regelmäßig und auch unangekündigt prüfen, der Inhaber muss Zutritt gewähren.",
      "C": "Eine Revision findet außerhalb der Öffnungszeiten statt und erfordert das Einverständnis des Inhabers und eines Zeugen.",
      "D": "Eine Revision ist bei konkretem Verdacht einer Straftat zulässig und sonst ausgeschlossen."
    },
    "answer": "B",
    "explanation": "Apotheken stehen unter behördlicher Überwachung, die regelmäßig und auch ohne Ankündigung stattfinden darf. Voranmeldung oder Verdacht sind keine Voraussetzung.",
    "id": 124
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Bedingung gilt für die Bezeichnung \"Apotheke\"?",
    "options": {
      "A": "Sie ist Betrieben vorbehalten, die eine Betriebserlaubnis nach dem ApoG besitzen.",
      "B": "Sie darf auch von Drogerien verwendet werden, wenn ein Apotheker angestellt ist.",
      "C": "Sie darf frei verwendet werden, wenn die Behörde informiert wird.",
      "D": "Sie darf von einem Gesundheitsfachgeschäft geführt werden, wenn Arzneimittel verkauft werden."
    },
    "answer": "A",
    "explanation": "Die Bezeichnung Apotheke ist geschützt und steht nur Betrieben mit Erlaubnis zu. Der Verkauf von Arzneimitteln oder die Anstellung eines Apothekers genügt nicht.",
    "id": 125
  },
  {
    "domain": "apog_apobetro",
    "question": "Ein Apotheker hat die Betriebserlaubnis erhalten, eröffnet die Apotheke aber 15 Monate lang nicht. Welche Folge sieht das ApoG vor?",
    "options": {
      "A": "Die Erlaubnis erlischt erst nach zehn Jahren Nichtbetrieb der Apotheke ohne Anzeige.",
      "B": "Die Erlaubnis geht auf die Apothekerkammer über, die sie dann neu vergeben kann.",
      "C": "Die Erlaubnis erlischt, wenn die Apotheke nicht innerhalb eines Jahres nach Erteilung eröffnet wird.",
      "D": "Die Erlaubnis bleibt bestehen, solange der Inhaber Miete für die Räume zahlt und Steuern entrichtet."
    },
    "answer": "C",
    "explanation": "Das ApoG lässt die Erlaubnis erlöschen, wenn die Apotheke nicht binnen eines Jahres eröffnet wird. Mietzahlungen oder längere Fristen sind nicht vorgesehen.",
    "id": 126
  },
  {
    "domain": "apog_apobetro",
    "question": "Ein junger Apotheker beantragt die Betriebserlaubnis in einer Stadt, in der bereits vier Apotheken bestehen. Die Behörde sieht keinen Bedarf. Wie ist die Rechtslage?",
    "options": {
      "A": "Die Erlaubnis darf wegen fehlenden Bedarfs versagt werden, wenn bereits vier Apotheken bestehen.",
      "B": "Die Erlaubnis wird im Rahmen einer Quote je Einwohner vergeben, die die Kammer festlegt.",
      "C": "Eine Bedarfsprüfung gibt es nicht, die Erlaubnis ist bei erfüllten Voraussetzungen zu erteilen.",
      "D": "Die Erlaubnis darf erst erteilt werden, wenn eine bestehende Apotheke der Stadt schließt."
    },
    "answer": "C",
    "explanation": "In Deutschland gilt die freie Niederlassung für Apotheker, eine Bedarfs- oder Quotenprüfung findet nicht statt. Maßgeblich sind Approbation, Zuverlässigkeit und geeignete Räume.",
    "id": 127
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Rolle hat der Apothekenleiter bei der Qualitätssicherung nach der ApBetrO?",
    "options": {
      "A": "Er richtet das System für Rezeptur und Defektur ein, nicht für die Abgabe von Arzneimitteln.",
      "B": "Er überträgt die Verantwortung an die Apothekerkammer, die das System für den Betrieb führt und überwacht.",
      "C": "Er verantwortet das Qualitätsmanagementsystem und legt Zuständigkeiten, Abläufe und Dokumentation fest.",
      "D": "Er kann auf das System verzichten, wenn er weniger als zehn Mitarbeiter beschäftigt."
    },
    "answer": "C",
    "explanation": "Der Leiter ist für ein geeignetes Qualitätsmanagementsystem verantwortlich, das alle Bereiche der Apotheke abdeckt. Die Größe des Betriebs oder die Kammer ändern diese Pflicht nicht.",
    "id": 128
  },
  {
    "domain": "apog_apobetro",
    "question": "Wie sind verschreibungspflichtige Arzneimittel in der Apotheke nach der ApBetrO zu lagern?",
    "options": {
      "A": "In einem Raum der Apotheke, wobei eine gesonderte Sicherung nicht nötig ist",
      "B": "In der Freiwahl neben den apothekenpflichtigen Produkten, sortiert nach Preis",
      "C": "Frei zugänglich in der Offizin, damit Kunden sie selbst auswählen können",
      "D": "So, dass Unbefugte keinen Zugang haben und Verwechslungen vermieden werden"
    },
    "answer": "D",
    "explanation": "Rx-Arzneimittel liegen im nicht öffentlich zugänglichen Bereich und werden so gelagert, dass Verwechslungen ausgeschlossen werden. Eine Auswahl durch Kunden ist nicht erlaubt.",
    "id": 129
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Kontrolle ist beim Wareneingang eines Fertigarzneimittels in der Apotheke vorgesehen?",
    "options": {
      "A": "Eine Prüfung der Rechnung auf den richtigen Preis und die Skontofrist",
      "B": "Keine Prüfung, weil der Großhandel für die Qualität einsteht und haftet",
      "C": "Eine Gehaltsbestimmung der Charge im Apothekenlabor mit Dokumentation, bevor die Ware ins Regal kommt",
      "D": "Eine Prüfung auf äußere Unversehrtheit, Verfalldatum und Übereinstimmung mit der Bestellung"
    },
    "answer": "D",
    "explanation": "Beim Eingang sind die Ware, ihre Unversehrtheit und das Verfalldatum zu kontrollieren. Eine volle Analytik für Fertigarzneimittel ist nicht gefordert, ganz ohne Kontrolle darf aber nicht gelagert werden.",
    "id": 130
  },
  {
    "domain": "apog_apobetro",
    "question": "Was ist eine Voraussetzung für den Betrieb einer Apotheke in Bezug auf die Person des Erlaubnisinhabers?",
    "options": {
      "A": "Er muss Mitglied im Berufsverband der Apotheker sein und Beiträge entrichten.",
      "B": "Er muss geschäftsfähig und zuverlässig sein und die Approbation als Apotheker besitzen.",
      "C": "Er muss mindestens fünf Jahre als Filialleiter in einer Apotheke gearbeitet und Prüfungen bestanden haben.",
      "D": "Er muss die deutsche Staatsangehörigkeit besitzen und im Land gemeldet sein."
    },
    "answer": "B",
    "explanation": "Das ApoG verlangt Approbation, Geschäftsfähigkeit und Zuverlässigkeit. Berufserfahrung als Filialleiter, ein bestimmter Pass oder die Verbandsmitgliedschaft sind keine gesetzlichen Voraussetzungen.",
    "id": 131
  },
  {
    "domain": "apog_apobetro",
    "question": "Eine Apotheke verwendet Standgefäße mit Wirkstoffen, deren Etiketten durch Spritzer unleserlich geworden sind. Was ist zu tun?",
    "options": {
      "A": "Das Gefäß ist zu sperren, der Inhalt neu zu identifizieren oder zu entsorgen und das Etikett lesbar zu erneuern.",
      "B": "Das Gefäß wird mit einem handschriftlichen Zettel ohne Chargenangabe weiterverwendet.",
      "C": "Das Gefäß bleibt im Einsatz, wenn die Mitarbeiter den Stoff am Aussehen erkennen.",
      "D": "Das Gefäß wird mit dem Inhalt einer Handelspackung aufgefüllt, ohne die Charge zu notieren."
    },
    "answer": "A",
    "explanation": "Ohne eindeutige Kennzeichnung darf ein Stoff nicht verwendet werden. Er muss gesperrt und neu zugeordnet oder entsorgt werden, sodass die Verwechslungsgefahr ausgeschlossen ist.",
    "id": 132
  },
  {
    "domain": "apog_apobetro",
    "question": "Ein Apotheker möchte seine Offizin so gestalten, dass Kunden Arzneimittel aus den Regalen hinter dem Handverkaufstisch selbst entnehmen können. Wie ist das zu beurteilen?",
    "options": {
      "A": "Zulässig für Arzneimittel, die weniger als zehn Euro kosten und gut gekennzeichnet sind.",
      "B": "Unzulässig, denn apothekenpflichtige Arzneimittel müssen für Kunden unzugänglich sein.",
      "C": "Zulässig, wenn die Regale mit einer Kette oder einer Kamera gesichert werden und der Inhaber haftet.",
      "D": "Zulässig, wenn der Handverkaufstisch während der gesamten Öffnungszeit durch Personal besetzt bleibt."
    },
    "answer": "B",
    "explanation": "Apothekenpflichtige Arzneimittel dürfen nicht der Selbstbedienung zugänglich sein. Besetzung des Tisches, Sicherung durch eine Kette oder ein niedriger Preis ändern das nicht.",
    "id": 133
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Aussage über das Verhältnis von Betriebserlaubnis und Apothekenbetriebsräumen ist richtig?",
    "options": {
      "A": "Die Räume dürfen ohne Meldung verlegt werden, wenn sie in derselben Stadt bleiben und geeignet sind.",
      "B": "Die Behörde prüft die Räume bei der Erstbeantragung, spätere Kontrollen sind unzulässig.",
      "C": "Die Erlaubnis gilt für bestimmte Betriebsräume, wesentliche Änderungen sind der Behörde anzuzeigen.",
      "D": "Die Erlaubnis gilt unabhängig von den Räumen und kann an verschiedenen Orten gleichzeitig ausgeübt werden."
    },
    "answer": "C",
    "explanation": "Die Betriebserlaubnis bezieht sich auf bestimmte Räume, wesentliche Änderungen müssen angezeigt werden. Eine freie Verlegung oder ein Ausschluss späterer Kontrollen ist nicht vorgesehen.",
    "id": 134
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Pflicht hat der Apothekenleiter beim Personal nach der ApBetrO?",
    "options": {
      "A": "Er muss drei Apotheker gleichzeitig beschäftigen, die sich bei der Leitung abwechseln.",
      "B": "Er muss ausreichend geeignetes pharmazeutisches Personal beschäftigen und Aufsicht und Aufgaben regeln.",
      "C": "Er kann Aufgaben an Hilfskräfte ohne Ausbildung übertragen, wenn er sie einmal einweist.",
      "D": "Er darf auf pharmazeutisches Personal verzichten, wenn der Umsatz gering ist und er selbst anwesend bleibt."
    },
    "answer": "B",
    "explanation": "Der Apothekenleiter sorgt für genügend geeignetes pharmazeutisches Personal und regelt Aufsicht und Zuständigkeiten. Eine feste Mindestzahl von drei Apothekern ist nicht vorgeschrieben.",
    "id": 135
  },
  {
    "domain": "apog_apobetro",
    "question": "Ein Wirkstoff wurde in der Rezeptur verwendet, und eine spätere Reklamation betrifft die Charge. Welche Dokumentation hilft der Apotheke, die Herstellung zurückzuverfolgen?",
    "options": {
      "A": "Die Mitgliedsunterlagen der Apothekerkammer und der Versorgungswerke",
      "B": "Die Preisliste des Großhandels des betreffenden Monats mit den Einkaufskonditionen",
      "C": "Das Rezeptabrechnungsformular der Krankenkasse ohne Angaben zu den eingesetzten Chargen",
      "D": "Das Herstellungsprotokoll mit den Chargen der eingesetzten Ausgangsstoffe und den Herstellungsdaten"
    },
    "answer": "D",
    "explanation": "Das Protokoll mit Chargenangaben ermöglicht die Rückverfolgung. Preisliste, Kammerunterlagen oder Abrechnungsformulare enthalten diese Daten nicht.",
    "id": 136
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Aufgabe hat die Apothekerkammer im Verhältnis zur Betriebserlaubnis?",
    "options": {
      "A": "Sie übernimmt die Aufsicht der Landesbehörde und führt die Revisionen anstelle der Behörde durch.",
      "B": "Sie erteilt die Betriebserlaubnis selbst und entzieht sie bei Verstößen gegen die Berufsordnung des Landes.",
      "C": "Sie führt die Berufsaufsicht über ihre Mitglieder, die Betriebserlaubnis erteilt die Landesbehörde.",
      "D": "Sie legt die Zahl der zulässigen Apotheken je Stadt nach Einwohnerzahl fest."
    },
    "answer": "C",
    "explanation": "Die Kammer ist Berufsorganisation mit Berufsaufsicht, die Erlaubnis erteilt die zuständige Behörde des Landes. Eine Bedarfsplanung oder vollständige Übernahme der Aufsicht gibt es nicht.",
    "id": 137
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Anforderung gilt nach der ApBetrO für Arzneimittel, die ein Apotheker aus dem Verkehr nehmen muss, weil sie gefälscht oder beschädigt sind?",
    "options": {
      "A": "Sie dürfen mit Preisabschlag weiter abgegeben werden, wenn der Mangel rein optischer Art ist.",
      "B": "Sie sind sofort im Hausmüll zu entsorgen, ohne dass eine Aufzeichnung erfolgt oder eine Meldung nötig ist.",
      "C": "Sie sind zu kennzeichnen, getrennt von verkehrsfähiger Ware zu lagern und der Vorgang ist zu dokumentieren.",
      "D": "Sie werden an den nächsten Kunden mit einem Warnhinweis auf den Mangel ausgegeben."
    },
    "answer": "C",
    "explanation": "Mangelhafte oder gefälschte Ware wird gesperrt, gekennzeichnet und dokumentiert, bevor sie ordnungsgemäß entsorgt oder zurückgegeben wird. Eine weitere Abgabe ist verboten.",
    "id": 138
  },
  {
    "domain": "apog_apobetro",
    "question": "Ein Patient fragt in der Apotheke, ob die Apotheke verpflichtet ist, ihn bei der Abgabe eines Rezeptarzneimittels zu beraten. Was trifft zu?",
    "options": {
      "A": "Die Apotheke muss Information und Beratung gewährleisten, soweit sie zur Anwendung erforderlich sind.",
      "B": "Beratung ist bei Neuverordnungen für Kinder vorgeschrieben, bei Erwachsenen nicht.",
      "C": "Beratung ist freiwillig und bleibt dem Ermessen des Apothekers überlassen, wenn der Kunde ablehnt oder Zeitmangel besteht.",
      "D": "Beratung ist bei rezeptfreien Arzneimitteln Pflicht, bei Verschreibungen entfällt sie."
    },
    "answer": "A",
    "explanation": "§ 20 ApBetrO verpflichtet zur Information und Beratung, soweit nötig, bei Verschreibungen wie bei der Selbstmedikation. Sie ist keine reine Kann-Leistung.",
    "id": 139
  },
  {
    "domain": "apog_apobetro",
    "question": "Eine Kundin möchte seit drei Wochen täglich ein abschwellendes Nasenspray anwenden und bittet um eine weitere Packung. Welche Aufgabe hat die Apotheke im Rahmen der Beratungspflicht?",
    "options": {
      "A": "Sie klärt über die Risiken der Daueranwendung auf und rät bei anhaltenden Beschwerden zur ärztlichen Abklärung.",
      "B": "Sie lehnt die Abgabe ab und verweist die Kundin an die Notaufnahme, ohne zu beraten.",
      "C": "Sie empfiehlt ein stärkeres Spray derselben Substanzklasse in höherer Konzentration und längerer Anwendungsdauer.",
      "D": "Sie gibt ohne Hinweis ab, weil das Spray nicht verschreibungspflichtig ist und der Kunde es kennt."
    },
    "answer": "A",
    "explanation": "Bei Selbstmedikation prüft die Apotheke, ob sie vertretbar ist, informiert über Risiken und rät bei anhaltenden Beschwerden zum Arzt. Eine kommentarlose Abgabe oder eine Notaufnahme sind unangemessen.",
    "id": 140
  },
  {
    "domain": "apog_apobetro",
    "question": "Bei der Abgabe einer verschreibungspflichtigen Packung scannt die Apothekerin den Data-Matrix-Code. Was wird dabei im Rahmen der Fälschungsschutzrichtlinie geprüft?",
    "options": {
      "A": "Die Höhe der Zuzahlung und die Befreiung des Versicherten von der Zuzahlung",
      "B": "Die Echtheit des individuellen Erkennungsmerkmals und die Unversehrtheit des Erstöffnungsschutzes",
      "C": "Die Chargenreinheit des Wirkstoffs und die Ergebnisse der Stabilitätsprüfung",
      "D": "Die Gültigkeit der Zulassung und die Nummer der Herstellungserlaubnis des Betriebs"
    },
    "answer": "B",
    "explanation": "Nach der delegierten EU-Verordnung zum Fälschungsschutz wird bei der Abgabe das individuelle Erkennungsmerkmal verifiziert und der Erstöffnungsschutz kontrolliert. Zuzahlung, Zulassung oder Reinheitsdaten gehören nicht zur Verifizierung.",
    "id": 141
  },
  {
    "domain": "apog_apobetro",
    "question": "Ein Apotheker ist krank, und der Betrieb läuft vier Tage ohne Vertretung weiter, nur mit PTA. Wie ist das zu beurteilen?",
    "options": {
      "A": "Unzulässig, weil die apothekerliche Verantwortung sichergestellt sein muss und die PTA den Apotheker nicht ersetzt.",
      "B": "Zulässig, wenn der Inhaber telefonisch erreichbar bleibt und Rückfragen beantwortet.",
      "C": "Zulässig, weil PTA die apothekerlichen Aufgaben selbstständig wahrnehmen dürfen, wenn sie erfahren sind und der Inhaber informiert wurde.",
      "D": "Zulässig, wenn die Rezepturen in dieser Zeit ruhen und Rezepte nicht beliefert werden."
    },
    "answer": "A",
    "explanation": "Ohne anwesenden Apotheker fehlt die apothekerliche Verantwortung, eine Vertretung durch Apotheker ist nötig. Telefonische Erreichbarkeit oder das Ruhen der Rezeptur ersetzen sie nicht.",
    "id": 142
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Aussage über die Aufbewahrung von Ausgangsstoffen für Rezepturen ist richtig?",
    "options": {
      "A": "Sie sind in der Offizin auszustellen, damit Kunden und Personal sie sehen.",
      "B": "Sie dürfen mit Fertigarzneimitteln in einem Schrank stehen, wenn dieser verschlossen ist.",
      "C": "Sie brauchen bei Lagerung im Labor keine Kennzeichnung, weil der Raum nicht öffentlich und gesichert ist.",
      "D": "Sie sind getrennt von Fertigarzneimitteln und so zu lagern, dass Verwechslungen vermieden werden."
    },
    "answer": "D",
    "explanation": "Ausgangsstoffe werden getrennt, gekennzeichnet und geschützt gelagert. Eine Vermischung mit Fertigarzneimitteln, Ausstellung in der Offizin oder fehlende Kennzeichnung widersprechen der ApBetrO.",
    "id": 143
  },
  {
    "domain": "apog_apobetro",
    "question": "Ein Arzneimittel wird aus der Apotheke einem Heimbewohner über die Heimversorgung geliefert. Wer ist für die ordnungsgemäße Abgabe verantwortlich?",
    "options": {
      "A": "Der Heimträger, der die Arzneimittel nach Bedarf bestellt und an die Bewohner abgibt und dokumentiert",
      "B": "Der Krankenkassenverband, der die Lieferung steuert und überwacht",
      "C": "Die Pflegekraft des Heims, die die Beratung der Bewohner übernimmt",
      "D": "Die versorgende Apotheke, die an Qualität, Beratung und Dokumentation gebunden bleibt"
    },
    "answer": "D",
    "explanation": "Auch bei der Heimversorgung bleibt die Apotheke für Qualität und Beratung verantwortlich. Heimträger, Pflegekräfte oder Kassenverbände übernehmen diese Pflichten nicht.",
    "id": 144
  },
  {
    "domain": "apog_apobetro",
    "question": "Wann ist ein Rezept in der Apotheke vor der Abgabe nach der ApBetrO auf Unklarheiten zu prüfen?",
    "options": {
      "A": "Vor der Abgabe, damit offensichtliche Irrtümer oder Fehler vor der Belieferung geklärt werden",
      "B": "Bei Rezepten, die vor mehr als drei Tagen ausgestellt wurden und im Original vorliegen",
      "C": "Wenn der Patient die Prüfung ausdrücklich verlangt oder Zweifel äußert",
      "D": "Bei Betäubungsmitteln, weil dort Fehler häufiger vorkommen und schwerer wiegen"
    },
    "answer": "A",
    "explanation": "Die Prüfung der Verschreibung ist Teil jeder Abgabe. Sie ist weder auf Betäubungsmittel noch auf Patientenwunsch oder alte Rezepte beschränkt.",
    "id": 145
  },
  {
    "domain": "apog_apobetro",
    "question": "Eine Apotheke möchte die Plausibilitätsprüfung ihrer Rezeptur nicht dokumentieren, weil sie sie mündlich im Team abstimmt. Was gilt?",
    "options": {
      "A": "Die Dokumentation ist bei Verlangen des Patienten oder der Krankenkasse nötig.",
      "B": "Die Plausibilitätsprüfung muss dokumentiert werden, damit sie nachvollziehbar ist.",
      "C": "Die Dokumentation ist bei Rezepturen für Kinder nötig, bei Erwachsenen nicht.",
      "D": "Eine mündliche Abstimmung genügt, wenn mindestens zwei Personen beteiligt waren und dies protokolliert wird."
    },
    "answer": "B",
    "explanation": "Die Dokumentation der Prüfung ist Pflicht und nicht auf bestimmte Gruppen beschränkt. Eine mündliche Absprache ist nicht nachprüfbar.",
    "id": 146
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Aussage zum Verbot von Absprachen zwischen Ärzten und Apothekern ist richtig?",
    "options": {
      "A": "Zulässig sind Absprachen, wenn sie jährlich gegenüber der Kammer angezeigt werden.",
      "B": "Zulässig sind Absprachen, wenn der Arzt Verschreibungen für Pflegeheimpatienten zuweist und dies offenlegt.",
      "C": "Zulässig sind Absprachen, wenn sie für den Patienten mit niedrigeren Preisen verbunden sind.",
      "D": "Unzulässig sind Absprachen über die bevorzugte Zuweisung von Verschreibungen an eine Apotheke."
    },
    "answer": "D",
    "explanation": "Das Zuweisungsverbot im ApoG schützt die freie Apothekenwahl. Niedrigere Preise, besondere Patientengruppen oder eine Anzeige machen die Absprache nicht erlaubt.",
    "id": 147
  },
  {
    "domain": "apog_apobetro",
    "question": "Ein Apotheker führt neben seiner Apotheke in Brandenburg an der Havel einen Großhandel für Arzneimittel. Welche Anforderung des Apothekenrechts ist hierbei besonders zu beachten?",
    "options": {
      "A": "Die Apothekenerlaubnis schließt den Großhandel mit Arzneimitteln ein, wenn er angezeigt wird.",
      "B": "Der Großhandel ist erlaubnisfrei, wenn er im selben Gebäude liegt wie die Apotheke.",
      "C": "Der Großhandel darf ohne Erlaubnis betrieben werden, wenn Apotheken beliefert werden.",
      "D": "Apothekenbetrieb und Großhandel sind getrennte Tätigkeiten mit eigenen Erlaubnissen."
    },
    "answer": "D",
    "explanation": "Großhandel unterliegt einer eigenen Erlaubnispflicht nach dem AMG und ist von der Apothekenerlaubnis zu unterscheiden. Eine räumliche Nähe oder der Kundenkreis ändert nichts.",
    "id": 148
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Folge hat das Nichterfüllen der Anforderungen an die Betriebsräume bei der Revision?",
    "options": {
      "A": "Die Behörde kann eine Verwarnung aussprechen, weitere Schritte wie Anordnung oder Widerruf sind unzulässig.",
      "B": "Die Behörde darf keine Anordnung treffen, die Kammer allein ist für Mängel zuständig.",
      "C": "Die Behörde schließt die Apotheke sofort und endgültig, ohne vorherige Frist oder Verfahren.",
      "D": "Die Behörde kann Mängelbeseitigung anordnen und bei fortbestehenden Mängeln die Erlaubnis widerrufen."
    },
    "answer": "D",
    "explanation": "Bei Mängeln kann die Behörde Abhilfe anordnen und bei andauernden Verstößen die Erlaubnis widerrufen. Eine bloße Verwarnung oder ein sofortiger endgültiger Entzug ohne Verfahren entspricht nicht der Rechtslage.",
    "id": 149
  },
  {
    "domain": "apog_apobetro",
    "question": "Welche Aussage über Rezepturen in der Apotheke trifft zu?",
    "options": {
      "A": "Sie dürfen im Voraus für 200 Patienten hergestellt werden, wenn der Bedarf absehbar ist.",
      "B": "Sie werden unter Verantwortung des Apothekers nach einer Herstellungsanweisung hergestellt und vor der Abgabe geprüft.",
      "C": "Sie dürfen ohne Herstellungsanweisung nach Gefühl hergestellt werden, wenn der Apotheker erfahren ist.",
      "D": "Sie benötigen eine Zulassung wie ein Fertigarzneimittel, bevor sie abgegeben werden."
    },
    "answer": "B",
    "explanation": "Rezepturen folgen einer Herstellungsanweisung und werden geprüft und dokumentiert. Eine Zulassung ist nicht nötig, und eine Vorratsherstellung von 200 Packungen wäre keine Rezeptur.",
    "id": 150
  },
  {
    "domain": "btm",
    "question": "Welche Aussage zur Einteilung der Betäubungsmittel in den Anlagen des BtMG trifft zu?",
    "options": {
      "A": "Anlage I enthält die verschreibungsfähigen Stoffe, die auf dem BtM-Rezept verordnet werden dürfen",
      "B": "Anlage II umfasst Stoffe, die ohne besondere Erlaubnis im Handel frei erhältlich sind",
      "C": "Anlage III enthält verkehrs- und verschreibungsfähige Stoffe wie Morphin, Fentanyl und Methadon",
      "D": "Anlage III ist den nicht verkehrsfähigen Stoffen wie LSD und Psilocybin vorbehalten"
    },
    "answer": "C",
    "explanation": "Anlage I sind die nicht verkehrsfähigen Stoffe, Anlage II die verkehrsfähigen, aber nicht verschreibungsfähigen. Nur Anlage III erlaubt Verkehr und ärztliche Verschreibung auf dem BtM-Rezept.",
    "id": 151
  },
  {
    "domain": "btm",
    "question": "Welcher Stoff gehört zu den nicht verkehrsfähigen Betäubungsmitteln der Anlage I?",
    "options": {
      "A": "Methadon, das zur Substitution von Opioidabhängigen eingesetzt wird",
      "B": "Morphin, das als Fertigarzneimittel auf BtM-Rezept verordnet werden darf",
      "C": "Oxycodon, das als Retardtablette bei starken Schmerzen verordnet wird",
      "D": "LSD (Lysergsäurediethylamid), das weder verkehrs- noch verschreibungsfähig ist"
    },
    "answer": "D",
    "explanation": "Anlage I enthält Stoffe ohne anerkannten medizinischen Nutzen, mit Ausnahme besonderer behördlicher Erlaubnisse zu wissenschaftlichen Zwecken. Morphin, Methadon und Oxycodon stehen in Anlage III und sind verschreibungsfähig.",
    "id": 152
  },
  {
    "domain": "btm",
    "question": "Eine Patientin legt ein normales Kassenrezept über Tramadol-Tropfen vor. Wie ist vorzugehen?",
    "options": {
      "A": "Ein BtM-Rezept ist erforderlich, weil Tramadol ein Opioid der Anlage III ist",
      "B": "Das Rezept muss in der Apotheke auf ein BtM-Rezept umgeschrieben werden",
      "C": "Die Abgabe erfolgt erst nach Rückfrage beim BfArM, weil Opioide dort meldepflichtig sind",
      "D": "Die Abgabe ist möglich, da Tramadol kein Betäubungsmittel ist"
    },
    "answer": "D",
    "explanation": "Tramadol unterliegt der Verschreibungspflicht nach AMVV, nicht aber dem BtMG. Ein normales Rezept genügt, eine BtM-Dokumentation entfällt.",
    "id": 153
  },
  {
    "domain": "btm",
    "question": "Auf einem normalen Kassenrezept steht Tapentadol retard 100 mg. Was gilt?",
    "options": {
      "A": "Tapentadol ist verschreibungsfrei, das Rezept ist deshalb eine bloße Empfehlung des Arztes",
      "B": "Tapentadol ist ein Betäubungsmittel, daher ist ohne BtM-Rezept keine Abgabe zulässig",
      "C": "Retardtabletten sind von der BtM-Pflicht ausgenommen, die Abgabe ist damit ohne Weiteres erlaubt",
      "D": "Die Abgabe ist erlaubt, wenn die Krankenkasse die Kostenübernahme telefonisch bestätigt hat"
    },
    "answer": "B",
    "explanation": "Tapentadol steht in Anlage III BtMG, die Retardform ändert daran nichts. Die Apotheke darf es nur auf einem BtM-Rezept abgeben und muss bei einem Normalrezept den Arzt kontaktieren.",
    "id": 154
  },
  {
    "domain": "btm",
    "question": "Welches Arzneimittel erfordert für die Abgabe zu Lasten der Krankenkasse ein BtM-Rezept?",
    "options": {
      "A": "Pregabalin-Kapseln, die bei neuropathischen Schmerzen verordnet werden",
      "B": "Diazepam-Tabletten, die bei Angststörungen verordnet werden",
      "C": "Methylphenidat-Retardkapseln zur Behandlung von ADHS",
      "D": "Metamizol-Tropfen, die bei starken Schmerzen verordnet werden"
    },
    "answer": "C",
    "explanation": "Methylphenidat steht in Anlage III BtMG. Pregabalin, Diazepam und Metamizol sind verschreibungspflichtig, unterliegen aber nicht dem BtMG.",
    "id": 155
  },
  {
    "domain": "btm",
    "question": "Wie werden die drei Teile des BtM-Rezepts in Apotheke und Arztpraxis verwendet?",
    "options": {
      "A": "Die drei Teile gehen an die Apotheke, die Praxis behält lediglich eine Fotokopie",
      "B": "Teil I und Teil II gehen an die Apotheke, Teil III verbleibt als Beleg in der Praxis",
      "C": "Teil I bleibt in der Praxis, Teil II und Teil III erhält der Patient zur Vorlage in der Apotheke",
      "D": "Teil III erhält die Krankenkasse, Teil I und II verbleiben beim Patienten"
    },
    "answer": "B",
    "explanation": "Die Apotheke behält Teil I als Nachweis und rechnet mit Teil II ab. Die Praxis bewahrt Teil III auf, damit die Verschreibung dort nachprüfbar bleibt.",
    "id": 156
  },
  {
    "domain": "btm",
    "question": "Wie lange hat die Apotheke den Teil I eines beliebigen BtM-Rezepts aufzubewahren?",
    "options": {
      "A": "Zehn Jahre, wie es für steuerrelevante Buchungsunterlagen üblich ist",
      "B": "Ein Jahr, bis zur nächsten jährlichen Bestandsprüfung des Betäubungsmittelbestands",
      "C": "Drei Jahre, damit Verschreibung und Abgabe nachprüfbar bleiben",
      "D": "Fünf Jahre, entsprechend der Frist für Rechnungsbelege im Handelsrecht"
    },
    "answer": "C",
    "explanation": "Die BtMVV schreibt für Verschreibungsbelege, Karteikarten und Anforderungsscheine eine Aufbewahrungsfrist von drei Jahren vor. Andere Fristen gelten für Handels- und Steuerrecht, nicht für die BtM-Nachweisführung.",
    "id": 157
  },
  {
    "domain": "btm",
    "question": "Ein BtM-Rezept wurde am Montag, dem 2. März 2026 ausgestellt. Bis zu welchem Tag darf es spätestens beliefert werden?",
    "options": {
      "A": "Bis Montag, den 30. März 2026, entsprechend der Gültigkeit eines Kassenrezepts von 28 Tagen",
      "B": "Bis Montag, den 16. März 2026, entsprechend einer Gültigkeit von zwei Wochen",
      "C": "Bis Freitag, den 6. März 2026, entsprechend der Gültigkeit von fünf Werktagen",
      "D": "Bis Montag, den 9. März 2026, denn der Ausstellungstag plus sieben weitere Tage gelten"
    },
    "answer": "D",
    "explanation": "Das BtM-Rezept ist am Tag der Ausstellung und in den folgenden sieben Tagen gültig. Das normale Kassenrezept gilt dagegen 28 Tage, ein Privatrezept drei Monate.",
    "id": 158
  },
  {
    "domain": "btm",
    "question": "Welche Angabe muss ein BtM-Rezept zwingend enthalten?",
    "options": {
      "A": "Die Telefonnummer der Apotheke, in der das Rezept eingelöst werden soll, zur Rückfrage",
      "B": "Das Körpergewicht des Patienten in Kilogramm zur Kontrolle der Dosierung durch die Apotheke",
      "C": "Die Diagnose des Patienten als ICD-10-Schlüssel zur Prüfung der Indikation",
      "D": "Die Gebrauchsanweisung mit Einzel- und Tagesgabe oder den Hinweis auf eine schriftliche Anweisung"
    },
    "answer": "D",
    "explanation": "Die BtMVV fordert unter anderem Name und Anschrift des Patienten, Arzneimittelbezeichnung, Menge, Gebrauchsanweisung mit Einzel- und Tagesgabe sowie Angaben zum Arzt. Gewicht, Diagnose und Wunschapotheke gehören nicht dazu.",
    "id": 159
  },
  {
    "domain": "btm",
    "question": "Auf einem BtM-Rezept fehlt die Gebrauchsanweisung, alle übrigen Angaben sind vollständig. Wie verhält sich die Apothekerin richtig?",
    "options": {
      "A": "Sie ergänzt die Gebrauchsanweisung nach eigenem Ermessen anhand der Fachinformation des Präparats",
      "B": "Sie sendet das Rezept zur Ergänzung an das BfArM und gibt das Arzneimittel nicht ab",
      "C": "Sie hält Rücksprache mit dem Arzt und vermerkt die Ergänzung samt Rücksprache auf dem Rezept",
      "D": "Sie erfragt die Dosierung beim Patienten, trägt sie ein und gibt das Arzneimittel ab"
    },
    "answer": "C",
    "explanation": "Formale Mängel darf die Apotheke nach Rücksprache mit dem verschreibenden Arzt beheben, die Änderung ist zu vermerken und abzuzeichnen. Die Dosierung selbst zu bestimmen oder vom Patienten übernehmen zu lassen ersetzt die ärztliche Anweisung nicht.",
    "id": 160
  },
  {
    "domain": "btm",
    "question": "Wie viele verschiedene Betäubungsmittel darf ein Arzt im Regelfall innerhalb von 30 Tagen für denselben Patienten verschreiben?",
    "options": {
      "A": "Bis zu vier Betäubungsmittel, wenn sie auf getrennten BtM-Rezepten stehen",
      "B": "Bis zu zwei verschiedene Betäubungsmittel, jedes im Rahmen der jeweiligen Höchstmenge",
      "C": "Ein Betäubungsmittel, für ein zweites ist eine Genehmigung des BfArM erforderlich",
      "D": "Bis zu drei verschiedene Betäubungsmittel, wenn die Gesamtmenge im Rahmen bleibt"
    },
    "answer": "B",
    "explanation": "Die BtMVV begrenzt die Verschreibung für 30 Tage auf höchstens zwei verschiedene Betäubungsmittel und auf festgelegte Höchstmengen je Stoff. Ausnahmen sind nur mit besonderer Kennzeichnung auf dem Rezept möglich.",
    "id": 161
  },
  {
    "domain": "btm",
    "question": "Wie ist ein BtM-Rezept zu kennzeichnen, mit dem der Arzt die Höchstmenge in einem Ausnahmefall überschreitet?",
    "options": {
      "A": "Mit dem Buchstaben S, wie bei einer Substitutionsverschreibung",
      "B": "Mit dem Buchstaben A auf dem Rezept",
      "C": "Mit dem Buchstaben N, wie bei einer Notfall-Verschreibung",
      "D": "Mit dem Buchstaben H für Höchstmengenüberschreitung"
    },
    "answer": "B",
    "explanation": "Die Überschreitung einer Höchstmenge wird auf dem BtM-Rezept mit A gekennzeichnet. N steht für Notfall-Verschreibung und S für Substitution, einen Buchstaben H gibt es nicht.",
    "id": 162
  },
  {
    "domain": "btm",
    "question": "Ein Patient nimmt täglich dreimal 300 mg Morphin retard ein. Die Höchstmenge für Morphin beträgt 24.000 mg je 30 Tage. Der Arzt verordnet den Bedarf für 30 Tage. Was folgt daraus?",
    "options": {
      "A": "Der Bedarf beträgt 27.000 mg, die Überschreitung muss die Apotheke beim BfArM melden",
      "B": "Der Bedarf beträgt 18.000 mg und liegt unter der Höchstmenge, die Verschreibung ist regulär",
      "C": "Der Bedarf beträgt 24.000 mg und entspricht der Höchstmenge, eine Kennzeichnung entfällt",
      "D": "Der Bedarf liegt bei 27.000 mg und damit über der Höchstmenge, Kennzeichnung A ist nötig"
    },
    "answer": "D",
    "explanation": "Dreimal 300 mg ergeben 900 mg pro Tag, in 30 Tagen also 27.000 mg. Das übersteigt 24.000 mg, der Arzt muss die Überschreitung mit A kennzeichnen. Eine Meldung der Apotheke ist dafür nicht vorgesehen.",
    "id": 163
  },
  {
    "domain": "btm",
    "question": "Ein Patient erhält zweimal täglich 200 mg Morphin retard für 30 Tage. Die Höchstmenge beträgt 24.000 mg. Welche Aussage stimmt?",
    "options": {
      "A": "Der Bedarf liegt bei 24.000 mg und schöpft die Höchstmenge genau aus",
      "B": "Der Bedarf liegt bei 36.000 mg und überschreitet die Höchstmenge deutlich",
      "C": "Der Bedarf liegt bei 12.000 mg und damit innerhalb der Höchstmenge",
      "D": "Der Bedarf liegt bei 6.000 mg und erlaubt eine Verschreibung für 120 Tage"
    },
    "answer": "C",
    "explanation": "Zweimal 200 mg sind 400 mg pro Tag, mal 30 Tage ergibt 12.000 mg. Das ist die Hälfte der Höchstmenge. Die Verschreibung bleibt auf den Bedarf von 30 Tagen beschränkt.",
    "id": 164
  },
  {
    "domain": "btm",
    "question": "Nachts verordnet ein Notarzt Morphin-Ampullen auf einem normalen Rezept mit dem Vermerk Notfall-Verschreibung. Wie ist vorzugehen?",
    "options": {
      "A": "Die Apotheke darf beliefern und stellt das BtM-Rezept anschließend selbst aus",
      "B": "Die Abgabe ist unzulässig, solange kein reguläres BtM-Rezept vorliegt",
      "C": "Die Abgabe ist erlaubt, eine nachträgliche Vorlage entfällt bei bekannter Telefonnummer des Arztes",
      "D": "Die Apotheke darf beliefern und fordert das BtM-Rezept mit N unverzüglich beim Arzt nach"
    },
    "answer": "D",
    "explanation": "Bei einer Notfall-Verschreibung darf die Apotheke abgeben, der Arzt muss das ordnungsgemäße BtM-Rezept mit N unverzüglich nachreichen. Die Apotheke darf ein Rezept nie selbst ausstellen.",
    "id": 165
  },
  {
    "domain": "btm",
    "question": "Welche Menge darf auf eine Notfall-Verschreibung hin abgegeben werden?",
    "options": {
      "A": "Die vom Patienten gewünschte Menge, wenn er die Zuzahlung sofort entrichtet",
      "B": "Der Bedarf für 30 Tage, begrenzt durch die jeweilige Höchstmenge des Stoffes",
      "C": "Zwei Packungen der größten Packungsgröße, damit der Patient am Folgetag versorgt ist",
      "D": "Die Menge, die zur Überbrückung des Notfalls benötigt wird, in der Regel die kleinste Packung"
    },
    "answer": "D",
    "explanation": "Die Notfall-Verschreibung dient der Überbrückung bis zur regulären Verordnung. Deshalb gibt die Apotheke die Menge ab, die für die Überbrückung nötig ist, meist die kleinste Packung.",
    "id": 166
  },
  {
    "domain": "btm",
    "question": "Welche Wirkstoffe sind die Standard-Substitutionsmittel nach der BtMVV?",
    "options": {
      "A": "Tramadol, Tilidin und Codein",
      "B": "Methadon, Levomethadon und Buprenorphin",
      "C": "Naloxon, Naltrexon und Nalbuphin",
      "D": "Fentanyl, Oxycodon und Hydromorphon"
    },
    "answer": "B",
    "explanation": "Zur Substitution Opioidabhängiger werden Methadon, Levomethadon und Buprenorphin eingesetzt. Diamorphin ist Sonderfällen vorbehalten. Opioide zur Schmerztherapie sind keine Substitutionsmittel.",
    "id": 167
  },
  {
    "domain": "btm",
    "question": "Wie lange darf ein Substitutionsmittel zur eigenverantwortlichen Einnahme (Take-Home) im Regelfall höchstens verordnet werden?",
    "options": {
      "A": "Bis zu drei Tage, in begründeten Einzelfällen bis zu sieben Tage",
      "B": "Bis zu sieben Tage, in begründeten Einzelfällen bis zu 30 Tage",
      "C": "Bis zu 14 Tage, in begründeten Einzelfällen bis zu 60 Tage",
      "D": "Bis zu 30 Tage ohne besondere Begründung des Arztes"
    },
    "answer": "B",
    "explanation": "Die BtMVV erlaubt die Take-Home-Verordnung bis zu sieben Tagen, im begründeten Einzelfall bis zu 30 Tagen. Der Arzt muss die Voraussetzungen prüfen und dokumentieren.",
    "id": 168
  },
  {
    "domain": "btm",
    "question": "Wie wird die Verschreibung eines Substitutionsmittels auf dem BtM-Rezept gekennzeichnet?",
    "options": {
      "A": "Mit dem Buchstaben N, weil der Patient ohne Therapie gefährdet wäre",
      "B": "Mit dem Buchstaben T, weil die Mitgabe therapeutisch begründet ist",
      "C": "Mit dem Buchstaben A, weil die Höchstmenge ersetzt wird",
      "D": "Mit dem Buchstaben S"
    },
    "answer": "D",
    "explanation": "Substitutionsverschreibungen tragen auf dem BtM-Rezept den Buchstaben S. A kennzeichnet die Höchstmengenüberschreitung, N die Notfall-Verschreibung.",
    "id": 169
  },
  {
    "domain": "btm",
    "question": "Was bedeutet Sichtbezug eines Substitutionsmittels?",
    "options": {
      "A": "Der Patient entnimmt das Mittel aus einem frei zugänglichen Behältnis der Apotheke",
      "B": "Der Patient lässt sich das Mittel von einem Angehörigen in der Apotheke abholen",
      "C": "Der Patient erhält die Wochenration und zeigt sie bei der nächsten Kontrolle vor",
      "D": "Der Patient nimmt die verordnete Dosis unter Aufsicht von Arzt oder Apotheker ein"
    },
    "answer": "D",
    "explanation": "Beim Sichtbezug wird die Einnahme beaufsichtigt, damit Abzweigung und Missbrauch ausgeschlossen sind. Eine Apotheke kann diese Aufgabe nur im Rahmen einer ärztlichen Verschreibung und Absprache übernehmen.",
    "id": 170
  },
  {
    "domain": "btm",
    "question": "Wo darf Diamorphin zur Substitution schwerstabhängiger Patienten angewendet werden?",
    "options": {
      "A": "In Einrichtungen mit behördlicher Erlaubnis, zur Anwendung unter Aufsicht vor Ort",
      "B": "In Arztpraxen mit suchtmedizinischer Qualifikation, mit Mitgabe zum Wochenende",
      "C": "Zu Hause, als Wochenration, die über die Apotheke auf BtM-Rezept abgegeben wird",
      "D": "Im Handverkauf der Apotheke nach einem Beratungsgespräch mit dem Patienten"
    },
    "answer": "A",
    "explanation": "Diamorphin ist in Anlage III aufgeführt, wird aber in Einrichtungen mit besonderer Erlaubnis angewendet. Eine Mitgabe nach Hause ist ausgeschlossen. Die Apotheke beliefert diese Einrichtungen auf Anforderung.",
    "id": 171
  },
  {
    "domain": "btm",
    "question": "Ein Patient erhält 80 mg Methadon täglich. Der Arzt verordnet die Mitgabe für das Wochenende mit sieben Tagen Take-Home. Welche Gesamtmenge ist abzugeben?",
    "options": {
      "A": "480 mg Methadon, weil sechs Tagesdosen mitgegeben werden",
      "B": "560 mg Methadon, das sind sieben Tagesdosen zu je 80 mg",
      "C": "400 mg Methadon, weil Take-Home auf fünf Tage begrenzt ist",
      "D": "640 mg Methadon, weil acht Tagesdosen einschließlich des Ausstellungstags gelten"
    },
    "answer": "B",
    "explanation": "Sieben Tage mal 80 mg ergeben 560 mg. Ausstellungstag oder Wochenrhythmus verändern die verordnete Tagesmenge nicht.",
    "id": 172
  },
  {
    "domain": "btm",
    "question": "Wie sind Betäubungsmittel in der Apotheke zu lagern?",
    "options": {
      "A": "In einem Wertschutzschrank nach DIN EN 1143-1, Widerstandsgrad 0, fest verschlossen",
      "B": "In einer abschließbaren Schublade im Rezepturraum, deren Schlüssel am Schlüsselbund hängt",
      "C": "Im allgemeinen Giftschrank, gemeinsam mit den übrigen Gefahrstoffen der Apotheke",
      "D": "Im Kühlschrank der Apotheke, der abends durch ein Vorhängeschloss gesichert wird"
    },
    "answer": "A",
    "explanation": "Betäubungsmittel müssen gegen unbefugte Entnahme gesichert sein, üblich ist ein Wertschutzschrank mit Widerstandsgrad 0 nach DIN EN 1143-1, der bei geringem Gewicht fest verankert wird. Einfache Schubladen oder der Giftschrank genügen nicht.",
    "id": 173
  },
  {
    "domain": "btm",
    "question": "Wer trägt in der Apotheke die Verantwortung für Lagerung und Nachweisführung der Betäubungsmittel?",
    "options": {
      "A": "Die zuständige Apothekerkammer, die den Bestand in regelmäßigen Abständen prüft",
      "B": "Der Apothekenleiter, der Aufgaben an benannte Personen übertragen kann",
      "C": "Der Großhändler, der die Betäubungsmittel an die Apotheke liefert",
      "D": "Das BfArM, das den Bestand der Apotheken zentral verwaltet"
    },
    "answer": "B",
    "explanation": "Verantwortlich ist der Erlaubnisinhaber, also der Apothekenleiter. Er darf Aufgaben delegieren, bleibt aber für die Einhaltung verantwortlich.",
    "id": 174
  },
  {
    "domain": "btm",
    "question": "Wann sind Zugang und Abgang eines Betäubungsmittels in der Nachweisführung einzutragen?",
    "options": {
      "A": "Einmal pro Woche, jeweils am Freitag nach Geschäftsschluss",
      "B": "Gesammelt am Monatsende, zusammen für die Betäubungsmittel des Lagers",
      "C": "Unverzüglich nach der Bewegung, getrennt für jedes Betäubungsmittel",
      "D": "Erst bei der jährlichen Bestandsprüfung anhand der gesammelten Rezeptbelege"
    },
    "answer": "C",
    "explanation": "Die BtMVV verlangt die Nachweisführung für jedes Betäubungsmittel einzeln und zeitnah. Ein Sammeleintrag am Monatsende oder erst bei der Jahresprüfung widerspricht dieser Pflicht.",
    "id": 175
  },
  {
    "domain": "btm",
    "question": "Wie oft ist der Bestand der Betäubungsmittel in der Apotheke mit den Aufzeichnungen abzugleichen?",
    "options": {
      "A": "Täglich, durch zwei Mitarbeiter, mit Eintrag in ein gesondertes Prüfbuch",
      "B": "Mindestens einmal jährlich, in der Regel zum Jahresabschluss",
      "C": "Vierteljährlich, durch einen Beauftragten des zuständigen Landesamtes",
      "D": "Im Dreijahresrhythmus, im Rahmen der regulären Apothekenrevision"
    },
    "answer": "B",
    "explanation": "Die Bestandsprüfung erfolgt durch die Apotheke selbst mindestens einmal im Jahr. Sie gleicht den Sollbestand der Karteikarten mit dem tatsächlichen Bestand ab.",
    "id": 176
  },
  {
    "domain": "btm",
    "question": "Eine BtM-Karteikarte zeigt einen Anfangsbestand von 85 Tabletten. Es kommen 60 Tabletten durch eine Lieferung hinzu, danach werden 25 und 40 Tabletten abgegeben. Wie hoch ist der Sollbestand?",
    "options": {
      "A": "80 Tabletten",
      "B": "110 Tabletten",
      "C": "70 Tabletten",
      "D": "145 Tabletten"
    },
    "answer": "A",
    "explanation": "Rechnung: 85 plus 60 ergibt 145, davon die Abgaben 25 und 40 abgezogen ergeben 80. Dieser Sollbestand muss mit dem tatsächlichen Bestand im Schrank übereinstimmen.",
    "id": 177
  },
  {
    "domain": "btm",
    "question": "Bei der Bestandsprüfung fehlen drei Ampullen eines Betäubungsmittels ohne erkennbare Ursache. Wie ist vorzugehen?",
    "options": {
      "A": "Der Fehlbestand wird dem Großhändler als Lieferfehler reklamiert und im Betäubungsmittelbuch nicht erfasst",
      "B": "Der Fehlbestand wird intern vermerkt und bis zur nächsten Jahresprüfung geklärt",
      "C": "Der Fehlbestand wird unverzüglich der zuständigen Behörde gemeldet, bei Verdacht auf Diebstahl auch der Polizei",
      "D": "Der Fehlbestand wird erst gemeldet, wenn die Abweichung mehr als zehn Prozent des Bestands beträgt"
    },
    "answer": "C",
    "explanation": "Das Abhandenkommen von Betäubungsmitteln ist unverzüglich der zuständigen Behörde anzuzeigen. Eine Bagatellgrenze gibt es nicht, und eine bloße Reklamation beim Großhändler ersetzt die Meldung nicht.",
    "id": 178
  },
  {
    "domain": "btm",
    "question": "Wie bestellt die Apotheke Betäubungsmittel beim Großhandel?",
    "options": {
      "A": "Mit einer telefonischen Bestellung, die der Großhändler auf dem Lieferschein vermerkt",
      "B": "Mit einem BtM-Rezept, das der Apothekenleiter selbst ausstellt",
      "C": "Mit einem dreiteiligen BtM-Anforderungsschein, dessen Teil III in der Apotheke verbleibt",
      "D": "Mit einem normalen Bestellformular, das die Apotheke zusätzlich in der Karteikarte vermerkt"
    },
    "answer": "C",
    "explanation": "Bezug und Abgabe zwischen Betrieben laufen über amtliche dreiteilige Anforderungsscheine. Die Teile I und II gehen an den Lieferanten, Teil III bleibt beim Besteller.",
    "id": 179
  },
  {
    "domain": "btm",
    "question": "Wie wird ein verfallenes Betäubungsmittel in der Apotheke vernichtet?",
    "options": {
      "A": "Es wird dem Großhandel ohne eigene Dokumentation zur Entsorgung zurückgegeben, der Eintrag entfällt",
      "B": "Es wird in Gegenwart von zwei Zeugen unbrauchbar gemacht, darüber wird eine Niederschrift angefertigt",
      "C": "Es wird vom Apothekenleiter im Hausmüll entsorgt, der Eintrag im Betäubungsmittelbuch erfolgt später",
      "D": "Es wird in der Spüle aufgelöst, danach wird die Karteikarte ausgeglichen"
    },
    "answer": "B",
    "explanation": "Die Vernichtung geschieht so, dass eine Wiedergewinnung ausgeschlossen ist, im Beisein von zwei Zeugen. Die Niederschrift belegt den Vorgang und wird aufbewahrt.",
    "id": 180
  },
  {
    "domain": "btm",
    "question": "Ein Zahnarzt stellt ein BtM-Rezept über Methadon zur Substitution seines Patienten aus. Wie ist das zu beurteilen?",
    "options": {
      "A": "Zulässig, weil approbierte Zahnärzte dieselben Verschreibungsrechte wie Ärzte besitzen und die Substitution mit umfasst ist",
      "B": "Zulässig, wenn der Patient als Schmerzpatient mit Zahnschmerzen eingeordnet wird und der Zahnarzt die Gründe dokumentiert",
      "C": "Zulässig, wenn der Zahnarzt die Substitution im Rezept mit S kennzeichnet und die Dosierung genau angibt",
      "D": "Unzulässig, denn Zahnärzte verschreiben nur für zahnärztliche Zwecke, Substitution ist Suchtmedizinern vorbehalten"
    },
    "answer": "D",
    "explanation": "Zahnärzte dürfen Betäubungsmittel nur im Rahmen der zahnärztlichen Behandlung verschreiben. Die Substitution setzt eine suchtmedizinische Qualifikation von Ärzten voraus. Die Kennzeichnung S heilt den Mangel nicht.",
    "id": 181
  },
  {
    "domain": "btm",
    "question": "Was gilt für ein BtM-Rezept eines Tierarztes?",
    "options": {
      "A": "Es zeigt an, dass es für ein Tier bestimmt ist, mit Angaben zu Tierhalter und Tierart",
      "B": "Es wird wie das Rezept eines Humanmediziners behandelt, die Tierart ist nicht anzugeben",
      "C": "Es muss vom Amtstierarzt gegengezeichnet werden, bevor die Apotheke abgibt",
      "D": "Es ist gültig, wenn der Tierhalter selbst Arzt oder Zahnarzt ist"
    },
    "answer": "A",
    "explanation": "Tierärzte dürfen Betäubungsmittel für ihre Patienten verschreiben, das Rezept zeigt Tierart und Tierhalter an. Eine Gegenzeichnung des Amtstierarztes ist nicht erforderlich.",
    "id": 182
  },
  {
    "domain": "btm",
    "question": "Eine Hebamme legt ein BtM-Rezept über Pethidin für eine Gebärende vor. Wie ist zu verfahren?",
    "options": {
      "A": "Die Apotheke gibt ab, weil Hebammen für Geburten Arzneimittel der Anlage III verordnen dürfen",
      "B": "Die Apotheke gibt ab, wenn ein Arzt telefonisch zustimmt und das Rezept nachträglich gegenzeichnet",
      "C": "Die Apotheke gibt nicht ab, denn Betäubungsmittel dürfen nur Ärzte, Zahnärzte und Tierärzte im jeweiligen Bereich verschreiben",
      "D": "Die Apotheke gibt ab, wenn die Hebamme eine Zusatzqualifikation Schmerztherapie nachweist und das Rezept vollständig ist"
    },
    "answer": "C",
    "explanation": "Das Verschreibungsrecht für Betäubungsmittel liegt bei Ärzten, Zahnärzten und Tierärzten. Hebammen, Heilpraktiker und Apotheker sind davon ausgenommen, auch nicht mit Zusatzqualifikation.",
    "id": 183
  },
  {
    "domain": "btm",
    "question": "Darf ein Pflegeheim einen allgemeinen Vorrat an Betäubungsmitteln für seine Bewohner führen?",
    "options": {
      "A": "Nein, Bewohner erhalten Betäubungsmittel patientenindividuell auf einem eigenen BtM-Rezept",
      "B": "Ja, in Form eines Notfallkoffers wie im Rettungsdienst, den die Apotheke befüllt",
      "C": "Ja, wenn der Heimarzt einen Stationsbedarf auf BtM-Rezept verschreibt",
      "D": "Ja, bis zum Bedarf von zwei Wochen, wenn die Pflegedienstleitung den Schlüssel verwahrt"
    },
    "answer": "A",
    "explanation": "Ein Heimvorrat ist für Alten- und Pflegeheime nicht vorgesehen, Betäubungsmittel werden je Bewohner verschrieben. Bei Verstorbenen oder Therapieänderung bleibt der Bestand dem Bewohner zugeordnet.",
    "id": 184
  },
  {
    "domain": "btm",
    "question": "Wie bezieht eine Krankenhausstation Betäubungsmittel aus der Krankenhausapotheke?",
    "options": {
      "A": "Mit einem ärztlich unterschriebenen BtM-Anforderungsschein für den Stationsbedarf",
      "B": "Mit einem normalen Rezeptformular, das auf Station gesammelt wird",
      "C": "Mit einem einzelnen Rezept je Patient, das die Pflegekraft ausstellt",
      "D": "Mit einer formlosen Bestellung per E-Mail an die Krankenhausapotheke"
    },
    "answer": "A",
    "explanation": "Stationen fordern Betäubungsmittel auf einem BtM-Anforderungsschein an, den eine verschreibungsberechtigte Person unterschreibt. Die Station führt anschließend einen eigenen Nachweis.",
    "id": 185
  },
  {
    "domain": "btm",
    "question": "Wem darf die Apotheke ein verordnetes Betäubungsmittel aushändigen?",
    "options": {
      "A": "Dem Patienten persönlich, eine Beauftragung Dritter ist nicht vorgesehen",
      "B": "Dem Arzt, der das Arzneimittel anschließend an den Patienten weitergibt",
      "C": "Dem Patienten oder einer von ihm beauftragten Person, nachdem die Berechtigung geprüft wurde",
      "D": "Einer erwachsenen Person, die das Rezept vorlegt und sich mit einem Ausweis legitimiert"
    },
    "answer": "C",
    "explanation": "Die Apotheke darf Betäubungsmittel an den Patienten oder an Personen abgeben, die erkennbar in dessen Auftrag handeln, etwa Angehörige oder Boten. Sie prüft die Berechtigung und dokumentiert die Abgabe.",
    "id": 186
  },
  {
    "domain": "btm",
    "question": "Ein Patient benötigt Fentanyl-Pflaster 50 µg/h, Wechsel alle 72 Stunden. Wie viele Pflaster sind für 30 Tage nötig?",
    "options": {
      "A": "Sieben Pflaster",
      "B": "Zehn Pflaster",
      "C": "Fünfzehn Pflaster",
      "D": "Dreißig Pflaster"
    },
    "answer": "B",
    "explanation": "Rechnung: 30 Tage mal 24 Stunden ergeben 720 Stunden, geteilt durch 72 Stunden pro Pflaster sind zehn Pflaster. Die Höchstmenge für Fentanyl bleibt dabei zu beachten.",
    "id": 187
  },
  {
    "domain": "btm",
    "question": "Ein Arzt verordnet Oxycodon/Naloxon 40/20 mg retard, zweimal täglich eine Tablette, für 28 Tage. Wie viele Tabletten sind abzugeben?",
    "options": {
      "A": "112 Tabletten",
      "B": "56 Tabletten",
      "C": "84 Tabletten",
      "D": "28 Tabletten"
    },
    "answer": "B",
    "explanation": "Rechnung: zwei Tabletten pro Tag mal 28 Tage ergeben 56 Tabletten. Der Wirkstoffgehalt an Oxycodon beträgt dabei 56 mal 40 mg gleich 2.240 mg und liegt weit unter der Höchstmenge.",
    "id": 188
  },
  {
    "domain": "btm",
    "question": "Morphinlösung 20 mg/ml, Dosierung 15 mg alle 4 Stunden. Wie viel Milliliter Lösung entsprechen der Tagesdosis?",
    "options": {
      "A": "4,5 ml pro Tag",
      "B": "6,0 ml pro Tag",
      "C": "9,0 ml pro Tag",
      "D": "3,0 ml pro Tag"
    },
    "answer": "A",
    "explanation": "Alle 4 Stunden bedeutet sechs Gaben pro Tag, 6 mal 15 mg ergeben 90 mg. Bei 20 mg/ml sind das 4,5 ml. Über 30 Tage ergibt das 2.700 mg und liegt deutlich unter 24.000 mg.",
    "id": 189
  },
  {
    "domain": "btm",
    "question": "Ein Arzneimittel enthält 10 mg Methadon pro Milliliter Lösung. Die Tagesdosis beträgt 60 mg. Wie viel Milliliter sind für sieben Tage Take-Home abzufüllen?",
    "options": {
      "A": "36 ml Lösung",
      "B": "60 ml Lösung",
      "C": "42 ml Lösung",
      "D": "6 ml Lösung"
    },
    "answer": "C",
    "explanation": "Pro Tag werden 60 mg durch 10 mg/ml gleich 6 ml benötigt. Mal sieben Tage ergeben 42 ml. Die Menge entspricht 420 mg Methadon.",
    "id": 190
  },
  {
    "domain": "btm",
    "question": "Welches der folgenden Arzneimittel unterliegt der Betäubungsmittel-Verschreibungsverordnung?",
    "options": {
      "A": "Pantoprazol-Tabletten zur Magenprotektion bei Opioidtherapie",
      "B": "Gabapentin-Kapseln bei neuropathischen Schmerzen",
      "C": "Ibuprofen-Retardtabletten bei Rückenschmerzen",
      "D": "Oxycodon/Naloxon-Retardtabletten bei starken Schmerzen"
    },
    "answer": "D",
    "explanation": "Oxycodon steht in Anlage III BtMG, die Kombination mit Naloxon ändert nichts an der BtM-Pflicht. Gabapentin, Ibuprofen und Pantoprazol sind keine Betäubungsmittel.",
    "id": 191
  },
  {
    "domain": "btm",
    "question": "Auf einem BtM-Rezept erkennt die Apothekerin Schriftbild und Unterschrift als auffällig, die Praxis ist telefonisch nicht erreichbar. Was ist richtig?",
    "options": {
      "A": "Die Abgabe erfolgt in halber Menge, der Rest wird nach Klärung nachgereicht",
      "B": "Die Abgabe erfolgt wie üblich, weil die Prüfung der Echtheit dem Arzt obliegt",
      "C": "Abgabe zurückstellen, Echtheit klären, bei Fälschung die Polizei informieren",
      "D": "Die Abgabe erfolgt, das Rezept wird mit einem Vermerk Verdacht abgelegt"
    },
    "answer": "C",
    "explanation": "Die Apotheke trägt Verantwortung dafür, dass nur ordnungsgemäß verschriebene Betäubungsmittel abgegeben werden. Bei Zweifeln wird die Echtheit geklärt, bei Fälschung ist die Polizei zu informieren.",
    "id": 192
  },
  {
    "domain": "btm",
    "question": "Eine benachbarte Apotheke bittet kurzfristig um eine Packung Morphin-Tabletten. Wie ist die Weitergabe richtig zu regeln?",
    "options": {
      "A": "Über den Patienten, der die Packung mit einem normalen Rezept in der zweiten Apotheke abholt",
      "B": "Gegen einen BtM-Anforderungsschein der anfordernden Apotheke, mit Eintrag in beiden Nachweisen",
      "C": "Als kollegiale Hilfe mit einer formlosen Quittung, die in der Schublade abgelegt wird",
      "D": "Nach telefonischer Zusage des Amtsapothekers, ohne weitere Dokumentation"
    },
    "answer": "B",
    "explanation": "Die Abgabe zwischen Apotheken erfolgt mit amtlichem Anforderungsschein, damit der Verbleib nachweisbar ist. Beide Apotheken tragen Abgang und Zugang in ihre Karteikarten ein.",
    "id": 193
  },
  {
    "domain": "btm",
    "question": "Welche Aussage zur Anlage II BtMG trifft zu?",
    "options": {
      "A": "Sie enthält verkehrsfähige, aber nicht verschreibungsfähige Stoffe",
      "B": "Sie enthält die Stoffe, die auf BtM-Rezept zu Lasten der Krankenkasse verordnet werden",
      "C": "Sie enthält Stoffe, die nicht verkehrsfähig sind, wie LSD und Psilocybin",
      "D": "Sie enthält Stoffe, die ohne Erlaubnis in der Drogerie verkauft werden dürfen"
    },
    "answer": "A",
    "explanation": "Anlage II umfasst verkehrsfähige, aber nicht verschreibungsfähige Betäubungsmittel. Die verschreibungsfähigen stehen in Anlage III, die nicht verkehrsfähigen in Anlage I.",
    "id": 194
  },
  {
    "domain": "btm",
    "question": "Ein Patient im Hospiz benötigt häufig kurzfristig Betäubungsmittel gegen Schmerzdurchbrüche. Was sieht die BtMVV hierfür vor?",
    "options": {
      "A": "Ein Vorrat ist untersagt, die Gabe muss einzeln auf neuem BtM-Rezept erfolgen",
      "B": "Ein Vorrat ist zulässig, wenn die Pflegedienstleitung ihn selbst bestellt",
      "C": "Ein ärztlich verschriebener Notfallvorrat ist in Hospizen zulässig",
      "D": "Ein Vorrat darf von der Apotheke ohne Verschreibung im Hospiz hinterlegt werden"
    },
    "answer": "C",
    "explanation": "Für Hospize und die spezialisierte Palliativversorgung hat der Verordnungsgeber einen Notfallvorrat vorgesehen, den ein Arzt verschreibt und der dokumentiert wird. Ohne Verschreibung darf die Apotheke keinen Vorrat hinterlegen.",
    "id": 195
  },
  {
    "domain": "btm",
    "question": "Welche Aufgabe hat Teil II des BtM-Rezepts bei Verordnung zu Lasten einer gesetzlichen Krankenkasse?",
    "options": {
      "A": "Er verbleibt beim Patienten als Nachweis der Einnahme",
      "B": "Er dient der Abrechnung der Apotheke mit der Krankenkasse",
      "C": "Er wird an das BfArM zur zentralen Erfassung weitergeleitet",
      "D": "Er dient der Archivierung in der Praxis als Beleg des Arztes"
    },
    "answer": "B",
    "explanation": "Die Apotheke behält Teil I als Abgabebeleg und reicht Teil II zur Abrechnung ein. Teil III verbleibt in der Praxis, eine Weiterleitung an das BfArM ist nicht vorgesehen.",
    "id": 196
  },
  {
    "domain": "btm",
    "question": "Ein Patient bringt ein BtM-Rezept, das am Dienstag, dem 10. November 2026 ausgestellt wurde, am Mittwoch, dem 18. November 2026 vor. Was ist richtig?",
    "options": {
      "A": "Das Rezept ist verfallen, denn die Gültigkeit endete am Dienstag, dem 17. November 2026",
      "B": "Das Rezept ist noch gültig, weil die Frist von 28 Tagen des Kassenrezepts gilt",
      "C": "Das Rezept ist noch gültig, weil die Frist erst ab dem Tag der Vorlage in der Apotheke beginnt",
      "D": "Das Rezept ist noch gültig, weil acht Tage nach Ausstellung am 18. November enden"
    },
    "answer": "A",
    "explanation": "Ausstellungstag plus sieben Tage ergeben den 17. November als letzten Gültigkeitstag. Am 18. November ist die Verschreibung abgelaufen. Der Arzt muss ein neues BtM-Rezept ausstellen.",
    "id": 197
  },
  {
    "domain": "btm",
    "question": "Wie wirkt sich die Verschreibung für einen Patienten, der bereits ein anderes Betäubungsmittel erhält, auf die Anzahl der Stoffe aus?",
    "options": {
      "A": "Das zweite Betäubungsmittel muss von einem anderen Arzt auf eigenem Rezept stammen",
      "B": "Höchstens zwei verschiedene Betäubungsmittel in 30 Tagen, Ausnahmen mit Kennzeichnung",
      "C": "Die Verordnungen zählen getrennt, die Anzahl der Stoffe in 30 Tagen ist nicht beschränkt",
      "D": "Ein drittes Betäubungsmittel ist ohne Kennzeichnung zulässig, wenn die Menge gering bleibt"
    },
    "answer": "B",
    "explanation": "Die Begrenzung auf zwei Stoffe innerhalb von 30 Tagen bezieht sich auf den Patienten und die Verschreibung. Eine Überschreitung ist nur im begründeten Ausnahmefall mit Kennzeichnung möglich.",
    "id": 198
  },
  {
    "domain": "btm",
    "question": "Welche Folge hat ein Verschreibungsfehler, den die Apotheke nicht mehr klären kann, weil die Praxis geschlossen ist und die Schmerztherapie des Patienten gefährdet ist?",
    "options": {
      "A": "Die Apotheke ändert die Angaben selbst und gibt ab, der Arzt erfährt am nächsten Tag davon",
      "B": "Die Apotheke gibt eine Packung ab und trägt den Fehler auf der Karteikarte des Patienten ein",
      "C": "Bei Notfall hilft die Notfall-Verschreibung, sonst erfolgt keine Abgabe bis zur Klärung",
      "D": "Die Apotheke gibt ab und meldet den Fehler vierteljährlich dem zuständigen Landesamt"
    },
    "answer": "C",
    "explanation": "Wesentliche Mängel dürfen nur nach Rücksprache mit dem Arzt behoben werden. Liegt ein Notfall vor, steht die Notfall-Verschreibung zur Verfügung, die der Arzt später durch ein reguläres BtM-Rezept ersetzt.",
    "id": 199
  },
  {
    "domain": "btm",
    "question": "Welche Aussage zur Dokumentation der Herstellung einer Morphin-Kapselrezeptur in der Apotheke ist richtig?",
    "options": {
      "A": "Verbrauch des Ausgangsstoffs und Abgabe der Kapseln werden nachgewiesen",
      "B": "Die Rezeptur ist von der Nachweisführung ausgenommen, weil sie einem einzelnen Patienten dient",
      "C": "Es genügt der Eintrag im Rezepturprotokoll, die Karteikarte wird nicht geführt",
      "D": "Es wird die Abgabe erfasst, der Verbrauch des Ausgangsstoffs bleibt ohne Eintrag"
    },
    "answer": "A",
    "explanation": "Auch bei Rezepturen mit Betäubungsmitteln ist jeder Zu- und Abgang des Ausgangsstoffs nachzuweisen. Zusätzlich gelten die üblichen Rezepturdokumentationen der ApBetrO.",
    "id": 200
  },
  {
    "domain": "btm",
    "question": "Welche Aussage zur Abgabe von Betäubungsmitteln ohne Rezept in der Apotheke ist richtig?",
    "options": {
      "A": "Eine Abgabe ist im Handverkauf erlaubt, wenn der Patient dem Apotheker persönlich bekannt ist",
      "B": "Eine Abgabe ist erlaubt, wenn der Patient eine Packungsbeilage mit Dosierungsangabe vorlegt",
      "C": "Eine Abgabe ist erlaubt, wenn der Apotheker die Notwendigkeit nach Beratung selbst feststellt",
      "D": "Ohne gültige Verschreibung ist die Abgabe unzulässig, außer bei Notfall-Verschreibung"
    },
    "answer": "D",
    "explanation": "Betäubungsmittel der Anlage III dürfen nur gegen Verschreibung abgegeben werden. Die Notfall-Verschreibung ist die einzige vorgesehene Erleichterung, ein ordnungsgemäßes Rezept folgt später.",
    "id": 201
  },
  {
    "domain": "btm",
    "question": "Welche Folge hat die Abgabe von Betäubungsmitteln ohne Erlaubnis oder ohne gültige Verschreibung durch die Apotheke grundsätzlich?",
    "options": {
      "A": "Sie wird als Ordnungswidrigkeit mit einer Verwarnung durch die Apothekerkammer geahndet",
      "B": "Sie führt zu einer Rückforderung der Zuzahlung durch die Krankenkasse",
      "C": "Sie bleibt folgenlos, wenn die Abgabe in der Karteikarte vermerkt wurde",
      "D": "Sie kann nach dem BtMG als Straftat verfolgt werden und berufsrechtliche Folgen haben"
    },
    "answer": "D",
    "explanation": "Das BtMG enthält Strafvorschriften für den unerlaubten Verkehr mit Betäubungsmitteln. Zusätzlich drohen berufsrechtliche und apothekenrechtliche Folgen. Ein Eintrag in der Karteikarte heilt den Verstoß nicht.",
    "id": 202
  },
  {
    "domain": "btm",
    "question": "Welche Aussage zu Codein und Dihydrocodein in Husten- und Schmerzmitteln ist richtig?",
    "options": {
      "A": "Codein ist verschreibungsfrei und kann im Handverkauf abgegeben werden",
      "B": "Dihydrocodein ist ein Stoff der Anlage I und damit nicht verkehrsfähig",
      "C": "Codeinzubereitungen unterliegen unabhängig von der Dosis dem BtM-Rezept",
      "D": "Niedrig dosierte Zubereitungen sind ausgenommen, höhere Gehalte unterliegen dem BtMG"
    },
    "answer": "D",
    "explanation": "Codein und Dihydrocodein sind als Zubereitungen mit niedrigem Gehalt von der BtM-Pflicht ausgenommen, aber meist verschreibungspflichtig. Höhere Gehalte unterliegen der BtMVV.",
    "id": 203
  },
  {
    "domain": "btm",
    "question": "Welche Pflicht hat der Apotheker, wenn ein Patient mit BtM-Rezept erstmals auftaucht und die Dosierung ungewöhnlich hoch erscheint?",
    "options": {
      "A": "Er prüft die Plausibilität und hält bei Zweifeln Rücksprache mit dem Arzt",
      "B": "Er gibt unverändert ab, weil die ärztliche Dosierung nicht überprüft werden darf",
      "C": "Er lehnt die Belieferung ab, ohne den Arzt zu kontaktieren",
      "D": "Er halbiert die Dosis eigenmächtig und vermerkt die Änderung auf dem Rezept"
    },
    "answer": "A",
    "explanation": "Die Plausibilitätsprüfung gehört zu den Pflichten der Apotheke. Bei Zweifeln wird mit dem Arzt gesprochen, das Ergebnis wird auf dem Rezept vermerkt. Eigenmächtige Änderungen der Dosierung sind unzulässig.",
    "id": 204
  },
  {
    "domain": "btm",
    "question": "Welche Aussage über das Verhältnis von Zuzahlung und BtM-Rezept bei gesetzlich Versicherten stimmt?",
    "options": {
      "A": "Die Zuzahlung gilt wie bei anderen Arzneimitteln auch für Betäubungsmittel",
      "B": "Für Betäubungsmittel entfällt die Zuzahlung, weil sie als Notfallarzneimittel gelten",
      "C": "Die Zuzahlung wird vom Arzt in der Praxis kassiert, die Apotheke erhebt sie nicht",
      "D": "Die Zuzahlung beträgt bei Betäubungsmitteln pauschal das Doppelte"
    },
    "answer": "A",
    "explanation": "Die Zuzahlung richtet sich nach den Vorschriften des SGB V und dem Preis des Arzneimittels, nicht nach dem Formular. Befreiungen gelten nur für Versicherte mit Befreiungsausweis.",
    "id": 205
  },
  {
    "domain": "btm",
    "question": "Wie ist mit nicht verbrauchten Betäubungsmitteln eines Verstorbenen zu verfahren?",
    "options": {
      "A": "Angehörige können sie zur dokumentierten Vernichtung in der Apotheke abgeben",
      "B": "Die Apotheke nimmt die Betäubungsmittel in den eigenen Bestand auf und gibt sie wieder ab",
      "C": "Die Angehörigen entsorgen die Betäubungsmittel über den Hausmüll",
      "D": "Die Angehörigen dürfen die Betäubungsmittel an andere Patienten weitergeben"
    },
    "answer": "A",
    "explanation": "Nicht verbrauchte Betäubungsmittel eines Verstorbenen dürfen nicht weitergegeben werden. Die Apotheke kann sie annehmen und ordnungsgemäß vernichten, die Vernichtung wird dokumentiert.",
    "id": 206
  },
  {
    "domain": "btm",
    "question": "Ein Arzt möchte einen Praxisbedarf an Betäubungsmitteln beziehen. Welches Verfahren gilt?",
    "options": {
      "A": "Der Arzt bezieht die Betäubungsmittel direkt vom Hersteller ohne Apotheke",
      "B": "Der Arzt verwendet ein normales Kassenrezept auf den Namen der Praxis",
      "C": "Der Arzt bestellt telefonisch bei der Apotheke, die Karteikarte führt die Apotheke",
      "D": "Die Verschreibung erfolgt auf BtM-Rezept mit Kennzeichnung als Praxisbedarf"
    },
    "answer": "D",
    "explanation": "Der Praxisbedarf wird auf BtM-Rezept mit entsprechender Kennzeichnung angefordert. Die Praxis dokumentiert Bestand und Verbleib selbst.",
    "id": 207
  },
  {
    "domain": "btm",
    "question": "Wie ist eine Verschreibung für einen Patienten im Rahmen einer Notfall-Verschreibung zu beurteilen, wenn die Praxis das BtM-Rezept nicht nachreicht?",
    "options": {
      "A": "Die Apotheke erstattet dem Patienten den Preis und nimmt das Arzneimittel zurück",
      "B": "Die Apotheke legt die Notfall-Verschreibung ab, die Angelegenheit ist damit erledigt",
      "C": "Die Apotheke informiert die zuständige Behörde, weil das Rezept nachzureichen war",
      "D": "Die Apotheke ersetzt das fehlende Rezept durch einen eigenen Beleg"
    },
    "answer": "C",
    "explanation": "Die Notfall-Verschreibung ist eine zeitlich begrenzte Erleichterung. Bleibt das ordnungsgemäße Rezept aus, ist die zuständige Behörde zu unterrichten. Die Apotheke darf ein Rezept nicht selbst ersetzen.",
    "id": 208
  },
  {
    "domain": "btm",
    "question": "Eine Patientin mit Krebsschmerzen erhält Hydromorphon. Die Höchstmenge für Hydromorphon beträgt 5.000 mg je 30 Tage. Sie nimmt zweimal täglich 64 mg ein. Bleibt der Bedarf für 30 Tage innerhalb der Höchstmenge?",
    "options": {
      "A": "Ja, der Bedarf beträgt 3.840 mg und liegt unter 5.000 mg",
      "B": "Nein, der Bedarf beträgt 5.760 mg und liegt über der Höchstmenge",
      "C": "Ja, der Bedarf beträgt 1.920 mg und erlaubt eine Verordnung für 60 Tage",
      "D": "Nein, der Bedarf beträgt 7.680 mg und liegt weit über der Höchstmenge"
    },
    "answer": "A",
    "explanation": "Rechnung: 2 mal 64 mg sind 128 mg pro Tag, mal 30 Tage ergibt 3.840 mg. Das bleibt unter 5.000 mg. Die Verordnung ist ohne Kennzeichnung A möglich.",
    "id": 209
  },
  {
    "domain": "btm",
    "question": "Welche Pflicht gilt bei der Rücknahme von Betäubungsmitteln, die ein Patient nicht mehr benötigt, durch die Apotheke?",
    "options": {
      "A": "Sie werden dokumentiert angenommen und bis zur Vernichtung gesichert gelagert",
      "B": "Die Mittel werden ohne Dokumentation im normalen Arzneimittelbestand einsortiert",
      "C": "Die Mittel werden dem Patienten gegen Rückerstattung des Preises zurückgekauft",
      "D": "Die zurückgenommenen Mittel dürfen sofort an den nächsten Patienten abgegeben werden"
    },
    "answer": "A",
    "explanation": "Zurückgenommene Betäubungsmittel sind aus Gründen der Qualitätssicherung nicht erneut verkehrsfähig. Sie werden gesichert gelagert und ordnungsgemäß vernichtet, die Vorgänge werden dokumentiert.",
    "id": 210
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Auf welcher Grundlage wird die Verschreibungspflicht von Arzneimitteln festgelegt?",
    "options": {
      "A": "Durch die Zulassungsentscheidung des pharmazeutischen Unternehmers",
      "B": "Durch Beschluss der jeweiligen Landesapothekerkammer",
      "C": "Durch Rechtsverordnung nach § 48 AMG, die AMVV",
      "D": "Durch die Arzneimittelpreisverordnung für Fertigarzneimittel"
    },
    "answer": "C",
    "explanation": "§ 48 AMG ermächtigt das Ministerium, Stoffe der Verschreibungspflicht zu unterstellen. Die Liste steht in Anlage 1 der AMVV. Kammern und Hersteller entscheiden darüber nicht.",
    "id": 211
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Welches Gremium berät das Ministerium bei Änderungen der Verschreibungspflicht?",
    "options": {
      "A": "Der Sachverständigenausschuss beim BfArM",
      "B": "Die Deutsche Arzneibuch-Kommission",
      "C": "Die Zentrale Ethikkommission der Bundesärztekammer",
      "D": "Der Arzneimittelausschuss der Landesgesundheitsbehörden"
    },
    "answer": "A",
    "explanation": "Der Sachverständigenausschuss prüft Anträge auf Entlassung oder Unterstellung unter die Verschreibungspflicht und gibt Empfehlungen ab. Der Bundesrat muss einer Änderung der AMVV zustimmen.",
    "id": 212
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Wie lange ist ein T-Rezept ab dem Ausstellungsdatum gültig?",
    "options": {
      "A": "Sieben Tage",
      "B": "Sechs Tage",
      "C": "28 Tage",
      "D": "14 Tage"
    },
    "answer": "B",
    "explanation": "Das T-Rezept (§ 3a AMVV) ist ab Ausstellung sechs Tage gültig. Sieben Tage gelten für das BtM-Rezept, 28 Tage für normale Kassenverordnungen.",
    "id": 213
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Welche Wirkstoffe dürfen nur auf dem T-Rezept verordnet werden?",
    "options": {
      "A": "Isotretinoin, Acitretin und Bexaroten",
      "B": "Methotrexat, Leflunomid und Mycophenolat",
      "C": "Valproat, Topiramat und Carbamazepin",
      "D": "Thalidomid, Lenalidomid und Pomalidomid"
    },
    "answer": "D",
    "explanation": "Das T-Rezept gilt für die teratogenen Wirkstoffe Thalidomid, Lenalidomid und Pomalidomid. Auch andere teratogene Stoffe gehen auf normalem Rezept, mit eigenen Schwangerschaftsprogrammen.",
    "id": 214
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Welche Höchstmengen gelten für die Verordnung von Lenalidomid auf dem T-Rezept?",
    "options": {
      "A": "Vier Wochen für Männer, zwölf Wochen für Frauen im gebärfähigen Alter, bei Erstverordnung",
      "B": "Vier Wochen bei Frauen im gebärfähigen Alter, zwölf Wochen bei übrigen",
      "C": "Zwölf Wochen für Frauen im gebärfähigen Alter, vier Wochen für Kinder",
      "D": "Ein Monat bei Erstverordnung und drei Monate bei Folgeverordnung"
    },
    "answer": "B",
    "explanation": "Die AMVV begrenzt den Bedarf auf vier Wochen bei Frauen im gebärfähigen Alter und auf zwölf Wochen bei anderen Patienten.",
    "id": 215
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Was gilt seit 2020 für die Dosierungsangabe auf einer Verschreibung?",
    "options": {
      "A": "Die Dosierung ist freiwillig, solange die Packungsbeilage sie nennt und der Patient eingewiesen wurde",
      "B": "Die Dosierung muss auf der Verschreibung stehen oder der Hinweis Dj auf einen schriftlichen Dosierungsplan verweisen",
      "C": "Die Apotheke trägt die Dosierung bei der Abgabe auf dem Rezept ein und bestätigt sie per Stempel",
      "D": "Dj bedeutet, dass der Patient die Dosierung jährlich überprüfen lässt"
    },
    "answer": "B",
    "explanation": "Die Gebrauchsanweisung ist Pflicht. Alternativ vermerkt der Arzt Dj, wenn dem Patienten eine schriftliche Dosierungsanweisung vorliegt.",
    "id": 216
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Welche Angabe gehört zu den Pflichtangaben einer Verschreibung nach der AMVV?",
    "options": {
      "A": "Die Telefonnummer der Praxis",
      "B": "Die Wohnanschrift des Patienten",
      "C": "Der ICD-10-Code der Diagnose",
      "D": "Die Versichertennummer der Krankenkasse"
    },
    "answer": "A",
    "explanation": "Pflicht sind unter anderem Name, Berufsbezeichnung und Anschrift des Arztes mit Telefonnummer, Ausstellungsdatum, Name und Geburtsdatum des Patienten sowie Unterschrift. Anschrift des Patienten und Diagnose sind nicht verlangt.",
    "id": 217
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Wer darf ein Arzneimittel in einem dringenden Fall ohne Verschreibung abgeben?",
    "options": {
      "A": "Der PTA nach eigener Einschätzung der Lage",
      "B": "Der Apotheker, wenn der Arzt nicht erreichbar ist und die Behandlung nicht aufschiebbar ist",
      "C": "Die Apothekenleitung bei Zusage des Patienten, die Verordnung nachzureichen",
      "D": "Die Apotheke bei Patienten mit Dauermedikation auf Wunsch"
    },
    "answer": "B",
    "explanation": "Nach § 4 AMVV darf der Apotheker in begründeten dringenden Fällen abgeben, wenn der Arzt nicht erreichbar ist und die Therapie nicht aufschiebbar ist.",
    "id": 218
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Welche Pflicht besteht nach einer Abgabe im dringenden Fall?",
    "options": {
      "A": "Der Patient reicht die Verschreibung binnen 14 Tagen selbst nach",
      "B": "Der Arzt reicht die Verschreibung unverzüglich nach",
      "C": "Die Apotheke stellt eine eigene Verschreibung aus",
      "D": "Die Abgabe ist innerhalb von drei Monaten an die Kammer zu melden"
    },
    "answer": "B",
    "explanation": "Der Apotheker informiert den Arzt, der Arzt stellt die Verschreibung unverzüglich nachträglich aus. Die Apotheke dokumentiert den Fall.",
    "id": 219
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Welche Menge darf im dringenden Fall ohne Verschreibung abgegeben werden?",
    "options": {
      "A": "Die kleinste im Handel befindliche Packung",
      "B": "Die für zwei Wochen benötigte Menge der Dauertherapie",
      "C": "Die Packung nach Wahl des Patienten",
      "D": "Der Bedarf für einen Monat"
    },
    "answer": "A",
    "explanation": "Im Notfall wird nur die kleinste Handelspackung abgegeben, denn die Abgabe soll nur die Zeit bis zum Arztbesuch überbrücken.",
    "id": 220
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Ein Zahnarzt verschreibt einem Patienten ein verschreibungspflichtiges Antidepressivum. Wie reagiert die Apotheke?",
    "options": {
      "A": "Sie gibt ab, da Zahnärzte Rx wie Allgemeinärzte verschreiben dürfen und keine Einschränkung besteht",
      "B": "Sie klärt mit dem Zahnarzt, denn Zahnärzte verschreiben im Rahmen der zahnärztlichen Behandlung",
      "C": "Sie gibt ab und bittet den Patienten um eine Gegenzeichnung auf dem Rezept",
      "D": "Sie gibt ab und rechnet es als Privatrezept ab, weil Zahnärzte kein Kassenrezept ausstellen"
    },
    "answer": "B",
    "explanation": "Die Verschreibungsbefugnis der Zahnärzte ist auf die zahnärztliche Behandlung begrenzt. Ein Antidepressivum liegt außerhalb davon.",
    "id": 221
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Ein Heilpraktiker stellt ein Rezept für ein verschreibungspflichtiges Antibiotikum aus. Wie ist die Lage?",
    "options": {
      "A": "Die Abgabe ist als Privatrezept im Rahmen der Heilpraktikererlaubnis erlaubt",
      "B": "Die Abgabe ist mit Gegenzeichnung eines Arztes erlaubt",
      "C": "Die Abgabe ist für die kleinste Packung erlaubt",
      "D": "Heilpraktiker dürfen kein Rx verschreiben, die Abgabe ist unzulässig"
    },
    "answer": "D",
    "explanation": "Die Verschreibungsbefugnis liegt bei Ärzten, Zahnärzten und Tierärzten. Heilpraktiker können Rx nicht verordnen.",
    "id": 222
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Welche Farbe hat das Privatrezept in Deutschland?",
    "options": {
      "A": "Rosa",
      "B": "Grün",
      "C": "Blau",
      "D": "Gelb"
    },
    "answer": "C",
    "explanation": "Das Privatrezept ist blau, das Kassenrezept (Muster 16) rosa, das Grüne Rezept grün und das BtM-Rezept gelb.",
    "id": 223
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Was ist das Grüne Rezept?",
    "options": {
      "A": "Eine Verordnung zu Lasten der Rentenversicherung für Rehabilitationsleistungen und Heilmittel",
      "B": "Ein Rezept für ein Betäubungsmittel in der ambulanten Palliativversorgung zu Lasten der Krankenkasse",
      "C": "Eine ärztliche Empfehlung für ein nicht verschreibungspflichtiges Arzneimittel, die der Patient selbst bezahlt",
      "D": "Eine Verordnung für Hilfsmittel wie Inkontinenzprodukte oder Gehhilfen"
    },
    "answer": "C",
    "explanation": "Auf dem Grünen Rezept steht eine Empfehlung für ein OTC-Mittel, ohne Erstattungsanspruch. Es ist keine Verschreibung im Sinne der AMVV.",
    "id": 224
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Wie ist das Betäubungsmittelrezept beschaffen?",
    "options": {
      "A": "Gelb und dreiteilig, Teil III bleibt beim Arzt",
      "B": "Weiß und zweiteilig, mit Durchschlag für den Patienten",
      "C": "Rosa und einteilig, ohne Durchschlag",
      "D": "Blau und dreiteilig, mit Teilen für Patient und Kasse"
    },
    "answer": "A",
    "explanation": "Das BtM-Rezept ist gelb und dreiteilig. Der Teil III bleibt beim Arzt.",
    "id": 225
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Bis zu welcher Dosierung ist Ibuprofen zur oralen Anwendung ohne Verschreibung erhältlich?",
    "options": {
      "A": "Bis 400 mg je Einzeldosis und 1200 mg am Tag",
      "B": "Bis 600 mg je Einzeldosis und 2400 mg Tagesgesamtdosis",
      "C": "Bis 200 mg je Einzeldosis und 600 mg Tagesgesamtdosis",
      "D": "Bis 800 mg je Einzeldosis und 2400 mg Tagesgesamtdosis"
    },
    "answer": "A",
    "explanation": "Die AMVV entlässt Ibuprofen bis 400 mg Einzeldosis und 1200 mg Tagesdosis aus der Verschreibungspflicht. Darüber, zum Beispiel bei 600 mg, ist ein Rezept nötig.",
    "id": 226
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Welche Packungsmenge von Paracetamol ist nach der AMVV noch rezeptfrei?",
    "options": {
      "A": "Packungen mit höchstens 10 g Paracetamol",
      "B": "Packungen mit höchstens 20 g Paracetamol",
      "C": "Packungen mit höchstens 5 g Paracetamol",
      "D": "Packungen mit höchstens 50 g Paracetamol"
    },
    "answer": "A",
    "explanation": "Zum Schutz vor Überdosierung ist die rezeptfreie Packungsmenge auf 10 g begrenzt.",
    "id": 227
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Welche Aussage zu Notfallkontrazeptiva mit Levonorgestrel und Ulipristalacetat trifft zu?",
    "options": {
      "A": "Beide benötigen weiterhin ein Rezept des Gynäkologen",
      "B": "Levonorgestrel ist rezeptfrei, Ulipristal bleibt verschreibungspflichtig",
      "C": "Beide sind seit 2015 ohne Rezept in der Apotheke erhältlich",
      "D": "Ulipristal ist rezeptfrei, Levonorgestrel bleibt verschreibungspflichtig"
    },
    "answer": "C",
    "explanation": "Levonorgestrel und Ulipristalacetat wurden im März 2015 aus der Verschreibungspflicht entlassen. Beratung bleibt Pflicht.",
    "id": 228
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Wie wird Cannabis zu medizinischen Zwecken seit dem 1. April 2024 eingestuft?",
    "options": {
      "A": "Es bleibt Betäubungsmittel der Anlage III und braucht weiterhin ein BtM-Rezept in der Apotheke",
      "B": "Es ist kein Betäubungsmittel mehr, sondern wird nach dem Medizinal-Cannabisgesetz verschreibungspflichtig verordnet",
      "C": "Es ist rezeptfrei in der Apotheke erhältlich, wenn der Patient eine Indikation nennt",
      "D": "Es darf in Krankenhausapotheken abgegeben werden, in öffentlichen Apotheken ist es untersagt"
    },
    "answer": "B",
    "explanation": "Mit dem Medizinal-Cannabisgesetz wurde medizinisches Cannabis aus dem Betäubungsmittelrecht herausgenommen. Es ist verschreibungspflichtig, aber das BtM-Rezept entfällt.",
    "id": 229
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Wie wird Acitretin trotz seiner teratogenen Wirkung verordnet?",
    "options": {
      "A": "Auf dem T-Rezept in gleicher Weise wie Thalidomid und Lenalidomid",
      "B": "Auf dem BtM-Rezept mit festen Höchstmengen",
      "C": "Ohne Rezept in der Apotheke nach ausführlicher Beratung",
      "D": "Auf normalem Rezept mit Schwangerschaftsverhütungsprogramm"
    },
    "answer": "D",
    "explanation": "Das T-Rezept ist nur für Thalidomid, Lenalidomid und Pomalidomid vorgesehen. Acitretin wird mit Schutzmaßnahmen nach EU-Vorgaben auf normalem Rezept verordnet.",
    "id": 230
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Kann eine Verschreibung eines Arztes aus einem anderen EU-Mitgliedstaat in Deutschland eingelöst werden?",
    "options": {
      "A": "Nein, Verschreibungen aus dem Ausland sind in Deutschland ungültig",
      "B": "Ja, bei Pflichtangaben und plausibler Echtheit",
      "C": "Ja, jedoch muss ein deutscher Arzt gegenzeichnen",
      "D": "Ja, aber nach Genehmigung der Landesapothekerkammer"
    },
    "answer": "B",
    "explanation": "Nach EU-Recht werden Verschreibungen anderer Mitgliedstaaten anerkannt. Die Apotheke prüft Angaben und Plausibilität.",
    "id": 231
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Ein Arzt verschreibt eine Salbe mit einem verschreibungspflichtigen Wirkstoff als Rezeptur. Wie ist die Rezeptur eingestuft?",
    "options": {
      "A": "Sie ist rezeptfrei, weil die Apotheke selbst herstellt",
      "B": "Sie ist rezeptfrei bis zu einer Menge von 100 g",
      "C": "Die Verschreibungspflicht entfällt bei äußerlicher Anwendung",
      "D": "Verschreibungspflichtig, wenn der Wirkstoff es ist"
    },
    "answer": "D",
    "explanation": "Die Verschreibungspflicht hängt am Wirkstoff und der Zubereitung. Eine Rezeptur mit einem Rx-Stoff darf nur auf Verschreibung abgegeben werden.",
    "id": 232
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Welche Angabe muss ein verschreibungspflichtiges Fertigarzneimittel auf Behältnis und äußerer Umhüllung tragen?",
    "options": {
      "A": "Den Hinweis Verschreibungspflichtig",
      "B": "Den Hinweis Gegen ärztliche Bescheinigung",
      "C": "Den Hinweis Nicht für Kinder zugänglich aufbewahren als Pflichtangabe",
      "D": "Den Hinweis Zuzahlungspflichtig"
    },
    "answer": "A",
    "explanation": "§ 10 AMG verlangt die Kennzeichnung Verschreibungspflichtig. Ein Hinweis auf Zuzahlung ist nicht vorgesehen.",
    "id": 233
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Die Apotheke möchte auf einer Verschreibung die Stärke ändern, weil sie unleserlich ist. Wie ist vorzugehen?",
    "options": {
      "A": "Die Stärke selbst nach Gefühl ergänzen und den Patienten informieren",
      "B": "Die Verschreibung vernichten und neu ausstellen",
      "C": "Nach Rücksprache mit dem Arzt, mit Datum und Kürzel vermerkt",
      "D": "Die Stärke vom Patienten angeben lassen"
    },
    "answer": "C",
    "explanation": "Änderungen auf Verschreibungen sind nur nach Rücksprache mit dem Arzt zulässig und müssen dokumentiert werden.",
    "id": 234
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Wie viele Arzneimittel dürfen auf einem Muster-16-Formular verordnet werden?",
    "options": {
      "A": "Bis zu fünf (mit Zusatzblatt)",
      "B": "Bis zu zwei, wegen der Zeilenzahl",
      "C": "Bis zu drei",
      "D": "Bis zu zehn je Formular"
    },
    "answer": "C",
    "explanation": "Das Muster 16 hat drei Verordnungszeilen. Für mehr Arzneimittel sind weitere Formulare nötig.",
    "id": 235
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Wer darf verschreibungspflichtige Arzneimittel für Tiere verschreiben, die zur Lebensmittelgewinnung dienen?",
    "options": {
      "A": "Der Tierarzt, mit zusätzlichen Dokumentations- und Abgabevorschriften",
      "B": "Der Hausarzt des Tierhalters, soweit er Erfahrung mit Nutztieren hat",
      "C": "Der Apotheker nach pharmazeutischer Anamnese des Tierhalters",
      "D": "Der Tierheilpraktiker mit Erlaubnis nach Heilpraktikergesetz"
    },
    "answer": "A",
    "explanation": "Verschreibungen für Tiere stellen Tierärzte aus. Bei Tieren, die der Lebensmittelgewinnung dienen, gelten besondere Regeln.",
    "id": 236
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Wer muss einer Änderung der AMVV zustimmen?",
    "options": {
      "A": "Der Bundestag in dritter Lesung, weil die Änderung als Gesetz erfolgt",
      "B": "Die Bundesärztekammer, die die Verschreibungsregeln für Ärzte selbst festlegt",
      "C": "Der Gemeinsame Bundesausschuss durch Beschluss seiner Richtlinien",
      "D": "Der Bundesrat, die Änderung erfolgt durch Verordnung des Bundesministeriums"
    },
    "answer": "D",
    "explanation": "Verordnungen nach § 48 AMG bedürfen der Zustimmung des Bundesrates.",
    "id": 237
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Welche Einstufung trifft auf Loperamid 2 mg Hartkapseln in der üblichen Packung zu?",
    "options": {
      "A": "Verschreibungspflichtig und zusätzlich apothekenpflichtig",
      "B": "Betäubungsmittel der Anlage III mit BtM-Rezept",
      "C": "Freiverkäuflich und außerhalb von Apotheken erhältlich",
      "D": "Apothekenpflichtig ohne Verschreibungspflicht"
    },
    "answer": "D",
    "explanation": "Loperamid in kleinen Packungen ist OTC, bleibt aber apothekenpflichtig. Rx ist nur bei höherer Dosierung nötig.",
    "id": 238
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Welche Aussage zu Orlistat trifft zu?",
    "options": {
      "A": "Beide Stärken sind rezeptfrei",
      "B": "60 mg verschreibungspflichtig, 120 mg rezeptfrei",
      "C": "Beide Stärken sind verschreibungspflichtig",
      "D": "60 mg rezeptfrei, 120 mg verschreibungspflichtig"
    },
    "answer": "D",
    "explanation": "Die niedrige Stärke zur Gewichtsreduktion ist OTC, die höhere bleibt der Verschreibung vorbehalten.",
    "id": 239
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Eine Apothekerin hat bei einem Kunden den begründeten Verdacht, dass er ein Arzneimittel missbräuchlich verwenden will. Wie verhält sie sich nach der ApBetrO richtig?",
    "options": {
      "A": "Sie gibt das Arzneimittel ab und dokumentiert den Verdacht lediglich im Warenwirtschaftssystem.",
      "B": "Sie verweigert die Abgabe, weil der begründete Missbrauchsverdacht dies erlaubt und verlangt.",
      "C": "Sie gibt auf Wunsch des Kunden nur die kleinste Packung des Arzneimittels ab.",
      "D": "Sie verlangt vom Kunden eine schriftliche Erklärung über den Verwendungszweck und gibt dann ab."
    },
    "answer": "B",
    "explanation": "Die ApBetrO verlangt die Verweigerung der Abgabe bei begründetem Verdacht auf Missbrauch. Eine Teilmenge, eine bloße Dokumentation oder eine Erklärung des Kunden heben den Verdacht nicht auf.",
    "id": 240
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Der Verdacht auf ein gefälschtes Rezept besteht. Was ist die richtige Erstmaßnahme?",
    "options": {
      "A": "Den Arzt über die verifizierte Praxisnummer prüfen und die Abgabe zurückstellen",
      "B": "Die auf dem Rezept notierte Nummer anrufen und danach abgeben",
      "C": "Das Rezept belassen und die Abgabe auf eigene Verantwortung beschleunigen",
      "D": "Das Rezept dem Patienten zurückgeben und die Abgabe verweigern, ohne den Fall zu dokumentieren"
    },
    "answer": "A",
    "explanation": "Rückfragen gehören an die Praxis über eine unabhängig ermittelte Nummer, da die Nummer auf dem Rezept gefälscht sein kann.",
    "id": 241
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Welche Information enthält der E-Rezept-Token?",
    "options": {
      "A": "Die Diagnose und den Medikationsplan des Patienten",
      "B": "Das Rezept als unterschriebenes PDF",
      "C": "Die Abrechnungsnummer der Krankenkasse",
      "D": "Einen Zugangscode zum Abruf beim Fachdienst"
    },
    "answer": "D",
    "explanation": "Der Token ist ein Code, der die Verordnung im Fachdienst adressiert. Die Verordnungsdaten liegen nicht auf dem Papier.",
    "id": 242
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Welche Verschreibungsform gilt für die Verordnung von Methylphenidat?",
    "options": {
      "A": "Das Muster 16",
      "B": "Das BtM-Rezept nach der BtMVV",
      "C": "Das T-Rezept",
      "D": "Das Privatrezept ohne Formvorgaben"
    },
    "answer": "B",
    "explanation": "Methylphenidat unterliegt dem Betäubungsmittelrecht und wird auf dem gelben BtM-Rezept verordnet.",
    "id": 243
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Welche Verordnung regelt die Verschreibung von Betäubungsmitteln?",
    "options": {
      "A": "Die AMVV in Verbindung mit dem Apothekengesetz",
      "B": "Das Apothekengesetz mit der Betriebsordnung",
      "C": "Die Betäubungsmittel-Verschreibungsverordnung",
      "D": "Die Arzneimittelpreisverordnung mit Zuschlägen"
    },
    "answer": "C",
    "explanation": "Die BtMVV regelt BtM-Verschreibungen, die AMVV die übrigen Arzneimittel.",
    "id": 244
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Welche Vorschrift der AMVV regelt das T-Rezept?",
    "options": {
      "A": "§ 4 AMVV",
      "B": "§ 1 AMVV",
      "C": "§ 3a AMVV",
      "D": "§ 7 AMVV"
    },
    "answer": "C",
    "explanation": "§ 3a AMVV enthält die besonderen Vorgaben für Thalidomid, Lenalidomid und Pomalidomid. § 4 regelt die Abgabe im dringenden Fall.",
    "id": 245
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Wie wird der Sprechstundenbedarf einer Praxis verordnet?",
    "options": {
      "A": "Auf dem Rezept eines einzelnen Patienten mit dessen Namen",
      "B": "Auf gesonderter Verordnung für den Praxisbedarf",
      "C": "Auf dem Grünen Rezept für die Praxis",
      "D": "Auf dem BtM-Rezept mit dem Vermerk Praxis"
    },
    "answer": "B",
    "explanation": "Sprechstundenbedarf wird nicht für einen Patienten, sondern für den Bedarf der Praxis verordnet.",
    "id": 246
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Wer ist zur Ausstellung von Verschreibungen berechtigt?",
    "options": {
      "A": "Ärzte, Zahnärzte und für Tiere Tierärzte im Rahmen ihrer Berufsausübung",
      "B": "Heilpraktiker, Hebammen und Physiotherapeuten nach Zusatzqualifikation",
      "C": "Apotheker und PTA mit mehrjähriger Berufserfahrung in der Offizin",
      "D": "Psychologische Psychotherapeuten und Pflegefachkräfte nach Weiterbildung"
    },
    "answer": "A",
    "explanation": "Nur Ärzte, Zahnärzte und Tierärzte sind verschreibungsbefugt, jeweils im Rahmen ihres Berufs.",
    "id": 247
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Wie sind hormonale Kontrazeptiva (Pille) in Deutschland eingestuft?",
    "options": {
      "A": "Apothekenpflichtig, aber ohne Rezept erhältlich",
      "B": "Freiverkäuflich nach Beratung",
      "C": "Verschreibungspflichtig, Abgabe ohne Rezept nur im dringenden Fall",
      "D": "Verschreibungspflichtig für Minderjährige, rezeptfrei für Erwachsene"
    },
    "answer": "C",
    "explanation": "Orale Kontrazeptiva sind verschreibungspflichtig. Ausnahmen gibt es nur für die Notfallkontrazeption und den dringenden Fall.",
    "id": 248
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Welcher Grund begründet die Verschreibungspflicht eines Stoffes nach § 48 AMG?",
    "options": {
      "A": "Der hohe Preis des Wirkstoffs im Vergleich zu anderen Arzneimitteln",
      "B": "Die Herstellung im Ausland nach abweichenden Qualitätsstandards",
      "C": "Die Verfügbarkeit in Kliniken und Krankenhausapotheken des Landes",
      "D": "Die Gefährdung der Gesundheit bei Anwendung ohne ärztliche Überwachung"
    },
    "answer": "D",
    "explanation": "Stoffe werden der Verschreibung unterstellt, wenn sie bei Anwendung ohne ärztliche Überwachung die Gesundheit gefährden können.",
    "id": 249
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Welche Zuordnung gilt für Acetylsalicylsäure 500 mg Tabletten?",
    "options": {
      "A": "Verschreibungspflichtig mit Ausnahme kleiner Packungen",
      "B": "Apothekenpflichtig ohne Verschreibung",
      "C": "Betäubungsmittel der Anlage II mit BtM-Rezept",
      "D": "Freiverkäuflich im Supermarkt ohne Beratung"
    },
    "answer": "B",
    "explanation": "ASS 500 mg ist als OTC-Arzneimittel nur in Apotheken erhältlich, aber ohne Rezept.",
    "id": 250
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Auf einer Papierverordnung fehlt die Unterschrift des Arztes. Welche Folge hat das?",
    "options": {
      "A": "Sie ist gültig, wenn der Praxisstempel und das Ausstellungsdatum vorhanden sind",
      "B": "Sie gilt nach dem Ausstellungsdatum als gültig, wenn der Patient sie gegenzeichnet",
      "C": "Der Apotheker darf als Vertreter des Arztes die Unterschrift nachtragen und abgeben",
      "D": "Sie ist formal unvollständig, die Apotheke klärt den Mangel vor der Abgabe mit dem Arzt"
    },
    "answer": "D",
    "explanation": "Die Unterschrift gehört zu den Pflichtangaben. Fehlt sie, ist Rücksprache mit dem Arzt erforderlich.",
    "id": 251
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Am Sonntag im Notdienst bittet ein Patient mit bekannter Dauertherapie um ein vergessenes Betablocker-Präparat. Der Arzt ist nicht erreichbar. Wie handelt die Apotheke richtig?",
    "options": {
      "A": "Sie verweigert die Abgabe, da ohne Rezept nicht abgegeben wird",
      "B": "Kleinste Packung, Dokumentation, Verschreibung wird vom Arzt nachgefordert",
      "C": "Sie gibt die Packung für einen Monat ab und rechnet privat ab",
      "D": "Sie bittet den Patienten, am Montag das Rezept nachzubringen, und gibt sofort die normale Packung ab"
    },
    "answer": "B",
    "explanation": "Der dringende Fall nach § 4 AMVV erlaubt die Abgabe der kleinsten Packung bei nicht erreichbarem Arzt, mit Dokumentation und nachträglicher Verschreibung.",
    "id": 252
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Eine 35-jährige Patientin legt ein T-Rezept über Lenalidomid für acht Wochen vor. Was gilt?",
    "options": {
      "A": "Die Menge ist zulässig, da zwölf Wochen erlaubt sind und die Patientin erwachsen ist",
      "B": "Die Menge ist zulässig, wenn die Patientin den Termin bestätigt",
      "C": "Die Apotheke kürzt die Menge selbst und gibt ab",
      "D": "Die Menge übersteigt vier Wochen, die Apotheke klärt mit dem Arzt"
    },
    "answer": "D",
    "explanation": "Für Frauen im gebärfähigen Alter sind höchstens vier Wochen zulässig. Der Arzt muss die Verordnung korrigieren.",
    "id": 253
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Ein 55-jähriger Mann erhält ein T-Rezept über Pomalidomid für zehn Wochen. Ist das zulässig?",
    "options": {
      "A": "Nein, die Höchstmenge beträgt vier Wochen unabhängig von Alter und Geschlecht",
      "B": "Nein, höchstens sechs Tage dürfen verordnet werden",
      "C": "Ja, bei anderen Patienten sind bis zu zwölf Wochen erlaubt",
      "D": "Nein, T-Rezepte gelten bei Männern nicht"
    },
    "answer": "C",
    "explanation": "Bis zu zwölf Wochen sind bei Patienten ohne gebärfähiges Alter zulässig.",
    "id": 254
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Auf einem Privatrezept über Amoxicillin fehlt das Ausstellungsdatum. Wie geht die Apotheke vor?",
    "options": {
      "A": "Sie trägt das heutige Datum selbst ein und gibt danach ab",
      "B": "Sie gibt ab, da das Datum nicht wesentlich ist",
      "C": "Sie lehnt die Abgabe ab und behält das Rezept",
      "D": "Sie klärt mit dem Arzt und lässt das Datum ergänzen"
    },
    "answer": "D",
    "explanation": "Das Ausstellungsdatum ist Pflichtangabe. Ohne Datum kann Gültigkeit nicht beurteilt werden.",
    "id": 255
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Ein Kassenrezept über Ibuprofen-Saft 4 Prozent für ein Kind von 10 Jahren liegt vor. Wie ist es einzuordnen?",
    "options": {
      "A": "Verschreibungspflichtig und deshalb auf Kassenrezept für Kinder jeden Alters verordnungsfähig",
      "B": "Nicht verordnungsfähig, da nicht verschreibungspflichtige Arzneimittel von der Erstattung ausgeschlossen sind",
      "C": "Nicht verschreibungspflichtig, aber wegen des Alters unter 12 Jahren zu Lasten der GKV verordnungsfähig",
      "D": "Auf dem Grünen Rezept als Empfehlung ohne Erstattung möglich"
    },
    "answer": "C",
    "explanation": "Der Saft ist OTC, bei Kindern bis 12 Jahre aber zu Lasten der GKV verordnungsfähig.",
    "id": 256
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Ein Rezept lautet auf Amoxicillin 1000 mg N2, aber es fehlen Dosierungsangabe und Dj. Wie geht die Apotheke vor?",
    "options": {
      "A": "Rückfrage beim Arzt und Ergänzung mit Dokumentation",
      "B": "Abgabe mit der üblichen Dosierung nach Wissen des Apothekers",
      "C": "Abgabe ohne Rückfrage und Vermerk auf der Packung",
      "D": "Ablehnung der Abgabe ohne weitere Prüfung"
    },
    "answer": "A",
    "explanation": "Die Dosierung ist Pflicht oder muss durch Dj ersetzt werden. Fehlt sie, klärt die Apotheke mit dem Arzt.",
    "id": 257
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Eine Patientin schickt das Foto eines Papierrezepts per Messenger. Darf die Apotheke das Rx beliefern?",
    "options": {
      "A": "Nein, das Foto ersetzt die Verschreibung nicht, erforderlich ist das Original oder das E-Rezept",
      "B": "Ja, wenn das Original der Verschreibung später per Post nachgereicht wird",
      "C": "Ja, bei Stammkunden mit Kundenkarte und dokumentierter Vorgeschichte",
      "D": "Ja, wenn das Foto gut lesbar und das Datum aktuell ist, sowie die Unterschrift sichtbar bleibt"
    },
    "answer": "A",
    "explanation": "Ein Foto ist keine Verschreibung. Ohne Original oder E-Rezept ist die Abgabe nicht zulässig, außer im dringenden Fall.",
    "id": 258
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Wer stellt im Entlassmanagement die Verordnung aus und in welchem Umfang?",
    "options": {
      "A": "Der Hausarzt, für den Bedarf von bis zu 28 Tagen Therapie",
      "B": "Der Krankenhausarzt, für bis zu vier Wochen",
      "C": "Der Krankenhausarzt, für bis zu sieben Tage",
      "D": "Die Krankenhausapotheke, für sieben Tage"
    },
    "answer": "C",
    "explanation": "Im Entlassmanagement darf der Krankenhausarzt für bis zu sieben Tage verordnen, mit der kleinsten Packung.",
    "id": 259
  },
  {
    "domain": "amvv_verschreibung",
    "question": "Wie sind Antibiotika zur systemischen Anwendung eingestuft?",
    "options": {
      "A": "Verschreibungspflichtig nach Anlage 1 AMVV",
      "B": "Apothekenpflichtig ohne Rezept bei kleinen Packungen",
      "C": "Freiverkäuflich nach Beratung",
      "D": "Betäubungsmittel nach Anlage III"
    },
    "answer": "A",
    "explanation": "Systemische Antibiotika sind in Deutschland verschreibungspflichtig, aus Gründen der Resistenzvermeidung und Sicherheit.",
    "id": 260
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Welche Rechtsgrundlage regelt die einheitliche Preisbildung für Fertigarzneimittel in Apotheken?",
    "options": {
      "A": "Die Apothekenbetriebsordnung mit festen Handelsspannen je Packung",
      "B": "Das Heilmittelwerbegesetz mit Obergrenzen für Verkaufspreise",
      "C": "Die Gefahrstoffverordnung mit Preisvorgaben für den Großhandel",
      "D": "Die Arzneimittelpreisverordnung nach § 78 AMG"
    },
    "answer": "D",
    "explanation": "Die Preise für Rx-Fertigarzneimittel folgen der AMPreisV, die das Arzneimittelgesetz in § 78 ermöglicht. Die ApBetrO regelt den Betrieb, nicht die Preise. Das Heilmittelwerbegesetz betrifft Werbung.",
    "id": 261
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Ein Rx-Fertigarzneimittel hat einen Apothekeneinkaufspreis von 20,00 EUR. Rechnen Sie mit 3 Prozent Zuschlag, einem Festzuschlag von 9,00 EUR (Stand 1. Juli 2026) und 19 Prozent Umsatzsteuer. Wie hoch ist der Apothekenverkaufspreis?",
    "options": {
      "A": "29,60 EUR",
      "B": "35,22 EUR",
      "C": "33,40 EUR",
      "D": "33,51 EUR"
    },
    "answer": "B",
    "explanation": "Rechnung: 20,00 + 0,60 (3 Prozent) + 9,00 = 29,60 EUR netto. Darauf kommen 19 Prozent Umsatzsteuer: 29,60 mal 1,19 ergibt 35,22 EUR. Der Wert von 29,60 EUR ist der Nettopreis ohne Steuer, und die Steuer wird nicht nur auf den Einkaufspreis oder auf Einkaufspreis plus Zuschlag erhoben.",
    "id": 262
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Rx-Arzneimittel, Apothekeneinkaufspreis 45,00 EUR. Zuschlag 3 Prozent, Festzuschlag 9,00 EUR (Stand 1. Juli 2026), Umsatzsteuer 19 Prozent. Wie hoch ist der Apothekenverkaufspreis, gerundet auf Cent?",
    "options": {
      "A": "55,35 EUR",
      "B": "63,90 EUR",
      "C": "64,16 EUR",
      "D": "65,87 EUR"
    },
    "answer": "D",
    "explanation": "Netto: 45,00 + 1,35 + 9,00 = 55,35 EUR. Mit 19 Prozent Steuer ergibt sich 55,35 mal 1,19 = 65,87 EUR. Wird die Steuer nur auf den Einkaufspreis oder nur auf Einkaufspreis plus Zuschlag gerechnet, entstehen die falschen Werte, und der Nettobetrag enthält noch keine Steuer.",
    "id": 263
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Ein Rx-Fertigarzneimittel kostet in der Apotheke im Einkauf 80,00 EUR. Zuschlag 3 Prozent, Festzuschlag 9,00 EUR (Stand 1. Juli 2026), 19 Prozent Umsatzsteuer. Wie hoch ist der Verkaufspreis, gerundet?",
    "options": {
      "A": "91,40 EUR",
      "B": "108,77 EUR",
      "C": "106,60 EUR",
      "D": "107,06 EUR"
    },
    "answer": "B",
    "explanation": "Netto: 80,00 + 2,40 + 9,00 = 91,40 EUR. Brutto: 91,40 mal 1,19 = 108,77 EUR. Der Nettobetrag 91,40 EUR enthält noch keine Umsatzsteuer, und die Steuer gehört auch auf den Zuschlag und den Festzuschlag.",
    "id": 264
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Ein Rx-Arzneimittel kostet im Verkauf 34,45 EUR einschließlich 19 Prozent Umsatzsteuer. Welcher Nettobetrag ohne Steuer ist enthalten?",
    "options": {
      "A": "28,95 EUR",
      "B": "27,90 EUR",
      "C": "26,10 EUR",
      "D": "32,20 EUR"
    },
    "answer": "A",
    "explanation": "Der Bruttopreis wird durch 1,19 geteilt: 34,45 geteilt durch 1,19 ergibt 28,95 EUR. Wer 19 Prozent vom Bruttopreis abzieht, erhält 27,90 EUR und rechnet falsch, weil die Steuer vom Nettobetrag berechnet wurde. Der Satz von 7 Prozent gilt hier nicht.",
    "id": 265
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Ein gesetzlich Versicherter über 18 Jahre erhält ein Rx-Arzneimittel mit einem Apothekenverkaufspreis von 62,00 EUR. Wie hoch ist die gesetzliche Zuzahlung?",
    "options": {
      "A": "5,00 EUR",
      "B": "10,00 EUR",
      "C": "6,20 EUR",
      "D": "3,10 EUR"
    },
    "answer": "C",
    "explanation": "Die Zuzahlung beträgt 10 Prozent des Preises: 6,20 EUR. Sie liegt damit zwischen der Mindestzuzahlung von 5 EUR und der Höchstzuzahlung von 10 EUR. Fünf Prozent wären 3,10 EUR und gelten nicht.",
    "id": 266
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Ein Erwachsener erhält ein Arzneimittel zum Verkaufspreis von 34,45 EUR. Wie hoch ist die gesetzliche Zuzahlung?",
    "options": {
      "A": "5,00 EUR",
      "B": "3,45 EUR",
      "C": "10,00 EUR",
      "D": "6,89 EUR"
    },
    "answer": "A",
    "explanation": "Zehn Prozent von 34,45 EUR wären 3,45 EUR. Weil die Mindestzuzahlung 5 EUR beträgt, zahlt der Versicherte 5,00 EUR. Die Höchstgrenze von 10 EUR wird hier nicht erreicht.",
    "id": 267
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Ein Erwachsener erhält ein Arzneimittel zum Verkaufspreis von 140,00 EUR. Wie hoch ist die gesetzliche Zuzahlung?",
    "options": {
      "A": "10,00 EUR",
      "B": "14,00 EUR",
      "C": "5,00 EUR",
      "D": "7,00 EUR"
    },
    "answer": "A",
    "explanation": "Zehn Prozent wären 14,00 EUR, die Zuzahlung ist aber auf höchstens 10 EUR je Packung begrenzt. Die Mindestgrenze von 5 EUR spielt bei diesem Preis keine Rolle.",
    "id": 268
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Ein erwachsener Versicherter erhält ein Arzneimittel, das nur 3,80 EUR kostet. Wie viel muss er zuzahlen?",
    "options": {
      "A": "3,80 EUR, da die Zuzahlung den Preis nicht übersteigt",
      "B": "5,00 EUR, weil dies der gesetzliche Mindestbetrag je Packung ist",
      "C": "0,38 EUR als zehn Prozent vom Preis der Packung",
      "D": "1,90 EUR als hälftiger Preisanteil"
    },
    "answer": "A",
    "explanation": "Die Zuzahlung beträgt mindestens 5 EUR, jedoch nicht mehr als die Kosten des Arzneimittels. Bei einem Preis von 3,80 EUR zahlt der Versicherte daher den gesamten Preis. Die Apotheke rechnet dann keinen Rest mit der Krankenkasse ab.",
    "id": 269
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Das Festbetragsarzneimittel hat einen Festbetrag von 18,00 EUR, die Patientin wählt ein Präparat zum Preis von 22,50 EUR. Die Zuzahlung betrage hier 5,00 EUR. Was zahlt die Patientin insgesamt?",
    "options": {
      "A": "4,50 EUR, weil bei Mehrkosten die Zuzahlung entfällt",
      "B": "5,00 EUR, weil die Mehrkosten die Krankenkasse übernimmt",
      "C": "14,50 EUR aus Mehrkosten und doppelter Zuzahlung",
      "D": "9,50 EUR (Mehrkosten 4,50 EUR plus Zuzahlung 5,00 EUR)"
    },
    "answer": "D",
    "explanation": "Über dem Festbetrag trägt der Versicherte die Differenz von 4,50 EUR selbst. Zusätzlich fällt die gesetzliche Zuzahlung von 5,00 EUR an. Zusammen sind das 9,50 EUR.",
    "id": 270
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Ein Versicherter hat Bruttoeinnahmen zum Lebensunterhalt von 30.000 EUR im Jahr und ist nicht chronisch krank. Freibeträge bleiben unberücksichtigt. Wie hoch ist seine Belastungsgrenze?",
    "options": {
      "A": "600 EUR, also 2 Prozent der Bruttoeinnahmen",
      "B": "300 EUR, also 1 Prozent der Bruttoeinnahmen",
      "C": "1.200 EUR, also 4 Prozent der Bruttoeinnahmen",
      "D": "3.000 EUR, also 10 Prozent der Bruttoeinnahmen"
    },
    "answer": "A",
    "explanation": "Die Belastungsgrenze liegt bei 2 Prozent der jährlichen Bruttoeinnahmen zum Lebensunterhalt: 2 Prozent von 30.000 EUR sind 600 EUR. Für chronisch Kranke gilt 1 Prozent.",
    "id": 271
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Eine chronisch kranke Versicherte hat Bruttoeinnahmen von 24.000 EUR im Jahr (Freibeträge unberücksichtigt). Wie hoch ist ihre Belastungsgrenze?",
    "options": {
      "A": "480 EUR, also 2 Prozent der Bruttoeinnahmen",
      "B": "120 EUR, also 0,5 Prozent der Bruttoeinnahmen",
      "C": "240 EUR, also 1 Prozent der Bruttoeinnahmen",
      "D": "2.400 EUR, also 10 Prozent der Bruttoeinnahmen"
    },
    "answer": "C",
    "explanation": "Für Versicherte mit schwerwiegender chronischer Erkrankung liegt die Belastungsgrenze bei 1 Prozent der Bruttoeinnahmen. Das ergibt 240 EUR. Der Wert von 480 EUR gilt für Versicherte ohne diese Eigenschaft.",
    "id": 272
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Eine Patientin soll 90 Tabletten erhalten und nimmt dreimal täglich eine Tablette. Welche Normgröße nach der Packungsgrößenverordnung passt zur Therapiedauer?",
    "options": {
      "A": "N1, denn die Packung reicht für 10 Tage Behandlung",
      "B": "N3, denn die Packung reicht für 100 Tage Behandlung",
      "C": "N2, denn 90 Tabletten reichen für 30 Tage",
      "D": "Eine Klinikpackung ohne N-Kennzeichen"
    },
    "answer": "C",
    "explanation": "Bei dreimal einer Tablette täglich reichen 90 Tabletten für 30 Tage. N2 entspricht einer Behandlungsdauer von 30 Tagen, N1 von 10 Tagen und N3 von 100 Tagen.",
    "id": 273
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Die Apotheke gewährt der Krankenkasse bei einer Rx-Abgabe einen Abschlag von 2,00 EUR (Aufgabenwert). Der Verkaufspreis beträgt 34,45 EUR, die Zuzahlung 5,00 EUR. Was zahlt die Kasse?",
    "options": {
      "A": "29,45 EUR",
      "B": "32,45 EUR",
      "C": "24,45 EUR",
      "D": "27,45 EUR"
    },
    "answer": "D",
    "explanation": "Die Kasse zahlt den Verkaufspreis abzüglich Zuzahlung und Apothekenabschlag: 34,45 minus 5,00 minus 2,00 ergibt 27,45 EUR. Der Wert 29,45 EUR vergisst den Abschlag, 32,45 EUR vergisst die Zuzahlung.",
    "id": 274
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Ein Rx-Arzneimittel hat im Einkauf 20,00 EUR gekostet, der Nettoverkaufspreis beträgt 28,95 EUR, der Apothekenabschlag an die Kasse 2,00 EUR (Aufgabenwert). Wie hoch ist der Rohertrag der Apotheke?",
    "options": {
      "A": "6,95 EUR",
      "B": "8,95 EUR",
      "C": "10,95 EUR",
      "D": "4,95 EUR"
    },
    "answer": "A",
    "explanation": "Der Rohertrag ergibt sich aus Nettoverkaufspreis minus Einkaufspreis minus Abschlag: 28,95 minus 20,00 minus 2,00 gleich 6,95 EUR. Ohne Abschlag wären es 8,95 EUR.",
    "id": 275
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Ein Rx-Arzneimittel kostet 107,99 EUR einschließlich 19 Prozent Umsatzsteuer. Wie hoch ist der enthaltene Steuerbetrag?",
    "options": {
      "A": "17,24 EUR",
      "B": "20,52 EUR",
      "C": "7,56 EUR",
      "D": "90,75 EUR"
    },
    "answer": "A",
    "explanation": "Netto sind 107,99 geteilt durch 1,19, also 90,75 EUR. Die Steuer ist die Differenz von 17,24 EUR. 19 Prozent vom Bruttopreis (20,52 EUR) zu rechnen ist ein häufiger Fehler.",
    "id": 276
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Wie wird der Preis nicht verschreibungspflichtiger Arzneimittel in der Apotheke gebildet?",
    "options": {
      "A": "Es gilt derselbe Festzuschlag wie bei Rx-Fertigarzneimitteln",
      "B": "Der Hersteller schreibt den Verkaufspreis am Regal verbindlich vor",
      "C": "Die Landesapothekerkammer setzt den Preis jährlich fest",
      "D": "Die Apotheke legt den Preis von OTC-Arzneimitteln selbst fest"
    },
    "answer": "D",
    "explanation": "Die Preisbindung der AMPreisV gilt für Rx-Fertigarzneimittel. Bei OTC ist die Preisgestaltung der Apotheke überlassen. Der Hersteller kann nur eine unverbindliche Preisempfehlung geben.",
    "id": 277
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Gilt der Preis nach der Arzneimittelpreisverordnung auch für Rx-Arzneimittel, die Privatversicherte auf einem Privatrezept erhalten?",
    "options": {
      "A": "Ja, die Preisbindung gilt unabhängig vom Versicherungsstatus",
      "B": "Nein, bei Privatrezepten darf der Preis frei vereinbart werden",
      "C": "Nein, Privatversicherte zahlen den Herstellerabgabepreis zuzüglich Umsatzsteuer",
      "D": "Ja, aber mit einem doppelten Festzuschlag"
    },
    "answer": "A",
    "explanation": "Die AMPreisV gilt für Rx-Fertigarzneimittel, die in Deutschland abgegeben werden, auch für Privatversicherte. Die Zuzahlung gibt es dort aber nicht.",
    "id": 278
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Aus welchen Bestandteilen setzt sich der Apothekenverkaufspreis eines Rx-Fertigarzneimittels nach der AMPreisV zusammen?",
    "options": {
      "A": "Herstellerpreis, Großhandelsspanne, Apothekenabschlag und Zuzahlung",
      "B": "Einkaufspreis, Rezepturzuschlag, Notdienstgebühr und Retaxbetrag",
      "C": "Listenpreis, Kassenrabatt, Verwaltungspauschale und Zuzahlung",
      "D": "Einkaufspreis, Prozentzuschlag, Festzuschlag und Umsatzsteuer"
    },
    "answer": "D",
    "explanation": "Die Preisverordnung sieht vor: Einkaufspreis plus 3 Prozent plus einen festen Betrag je Packung, dazu die Umsatzsteuer. Abschlag und Zuzahlung betreffen die Abrechnung mit der Kasse.",
    "id": 279
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Welche Spanne gilt für die gesetzliche Zuzahlung zu Arzneimitteln?",
    "options": {
      "A": "5 Prozent des Preises, mindestens 2 EUR und höchstens 5 EUR",
      "B": "10 Prozent des Preises ohne Unter- und Obergrenze",
      "C": "20 Prozent des Preises, mindestens 5 EUR, höchstens 20 EUR",
      "D": "10 Prozent, mindestens 5 EUR, höchstens 10 EUR"
    },
    "answer": "D",
    "explanation": "Die Zuzahlung liegt bei 10 Prozent des Abgabepreises mit einer Untergrenze von 5 EUR und einer Obergrenze von 10 EUR, jedoch nicht über den Kosten des Mittels.",
    "id": 280
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Bei welchen Versicherten entfällt die Zuzahlung zu Arzneimitteln ohne weiteren Nachweis?",
    "options": {
      "A": "Bei Versicherten unter 18 Jahren",
      "B": "Bei Versicherten über 65 Jahren",
      "C": "Bei Studierenden in der Regelstudienzeit",
      "D": "Bei Versicherten mit Pflegegrad 1"
    },
    "answer": "A",
    "explanation": "Kinder und Jugendliche unter 18 Jahren sind von der Zuzahlung zu Arzneimitteln befreit. Ein höheres Alter oder ein niedriger Pflegegrad befreit nicht automatisch.",
    "id": 281
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Ein Versicherter hat seine Belastungsgrenze erreicht. Was folgt daraus?",
    "options": {
      "A": "Die Apotheke erstattet ihm die bereits gezahlten Zuzahlungen am Jahresende zurück",
      "B": "Er erhält eine Befreiung, die bis zum Ende des Folgejahres gilt",
      "C": "Er kann bei der Krankenkasse eine Befreiung für den Rest des Kalenderjahres beantragen",
      "D": "Die Zuzahlung sinkt für ein Jahr auf 5 EUR je Packung und Rezept"
    },
    "answer": "C",
    "explanation": "Nach Erreichen der Belastungsgrenze stellt die Krankenkasse eine Befreiung für das restliche Kalenderjahr aus. Erstattet wird nicht durch die Apotheke.",
    "id": 282
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Wer setzt die Festbeträge für Arzneimittel fest?",
    "options": {
      "A": "Der GKV-Spitzenverband, auf Grundlage der vom G-BA gebildeten Festbetragsgruppen",
      "B": "Das BfArM im Rahmen der Zulassungsentscheidung für das Arzneimittel",
      "C": "Das Bundesgesundheitsministerium per Rechtsverordnung je Quartal für alle Arzneimittel",
      "D": "Die einzelne Krankenkasse in Verhandlung mit dem Hersteller des Präparats"
    },
    "answer": "A",
    "explanation": "Der Gemeinsame Bundesausschuss bildet die Gruppen, der GKV-Spitzenverband legt die Beträge fest. Das BfArM ist für die Zulassung zuständig, nicht für die Erstattung.",
    "id": 283
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Was kennzeichnet eine Festbetragsgruppe der Stufe 1?",
    "options": {
      "A": "Arzneimittel mit pharmakologisch-therapeutisch vergleichbaren Wirkstoffen",
      "B": "Arzneimittel mit therapeutisch vergleichbarer Wirkung, besonders Kombinationen",
      "C": "Arzneimittel desselben Herstellers mit derselben Packungsgröße",
      "D": "Arzneimittel mit denselben Wirkstoffen"
    },
    "answer": "D",
    "explanation": "Stufe 1 fasst Arzneimittel mit denselben Wirkstoffen zusammen. Stufe 2 umfasst pharmakologisch-therapeutisch vergleichbare, besonders chemisch verwandte Wirkstoffe, Stufe 3 therapeutisch vergleichbare Wirkungen.",
    "id": 284
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Was kennzeichnet eine Festbetragsgruppe der Stufe 2?",
    "options": {
      "A": "Identische Wirkstoffe in unterschiedlichen Darreichungsformen",
      "B": "Therapeutisch vergleichbare Wirkung, besonders bei Kombinationen",
      "C": "Vergleichbare, besonders chemisch verwandte Wirkstoffe",
      "D": "Wirkstoffe, die vom selben Hersteller angeboten werden"
    },
    "answer": "C",
    "explanation": "Stufe 2 ist die Gruppe pharmakologisch-therapeutisch vergleichbarer Wirkstoffe. Identische Wirkstoffe gehören zu Stufe 1, vergleichbare Wirkungen und Kombinationen zu Stufe 3.",
    "id": 285
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Ein Versicherter wählt ein Arzneimittel, dessen Preis über dem Festbetrag liegt. Was gilt?",
    "options": {
      "A": "Die Kasse zahlt bis zum Festbetrag, der Versicherte trägt Mehrkosten und Zuzahlung",
      "B": "Die Kasse zahlt den vollen Preis, die Apotheke erhebt die Zuzahlung",
      "C": "Die Apotheke trägt die Differenz zum Festbetrag aus ihrem Rohertrag",
      "D": "Der verordnende Arzt haftet für die Differenz über den Festbetrag"
    },
    "answer": "A",
    "explanation": "Der Festbetrag ist die Obergrenze der Erstattung. Die Differenz darüber gehört zu den Mehrkosten, die der Versicherte selbst zahlt.",
    "id": 286
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Unter welcher Voraussetzung kann der GKV-Spitzenverband ein Arzneimittel von der Zuzahlung freistellen?",
    "options": {
      "A": "Wenn der Preis mindestens 10 Prozent unter dem Festbetrag liegt",
      "B": "Wenn der Preis 30 Prozent unter dem Festbetrag liegt",
      "C": "Wenn das Arzneimittel unter einem Rabattvertrag steht",
      "D": "Wenn der Preis der Packung unter 10 EUR liegt"
    },
    "answer": "B",
    "explanation": "Liegt der Abgabepreis mindestens 30 Prozent unter dem Festbetrag, kann das Mittel von der Zuzahlung freigestellt werden. Das schafft einen Anreiz für günstige Preise.",
    "id": 287
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Auf welcher Vorschrift beruhen Rabattverträge zwischen Krankenkassen und pharmazeutischen Unternehmern?",
    "options": {
      "A": "§ 129 Abs. 2 SGB V (Rahmenvertrag)",
      "B": "§ 35 SGB V (Festbeträge)",
      "C": "§ 130a Abs. 8 SGB V",
      "D": "§ 78 AMG (Preisbindung)"
    },
    "answer": "C",
    "explanation": "Rabattverträge werden nach § 130a Abs. 8 SGB V geschlossen. § 129 SGB V regelt den Rahmenvertrag und die Abgabe in der Apotheke, § 35 die Festbeträge.",
    "id": 288
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Wer schließt den Rahmenvertrag über die Arzneimittelversorgung nach § 129 SGB V ab?",
    "options": {
      "A": "Die Bundesapothekerkammer und die Bundesärztekammer",
      "B": "Der G-BA und die Kassenärztliche Bundesvereinigung",
      "C": "Das Bundesgesundheitsministerium und die Landesapothekerkammern",
      "D": "Der GKV-Spitzenverband und der Deutsche Apothekerverband"
    },
    "answer": "D",
    "explanation": "Der Rahmenvertrag regelt Einzelheiten der Abgabe und Abrechnung. Vertragspartner sind der GKV-Spitzenverband und der Deutsche Apothekerverband.",
    "id": 289
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Die Verordnung lautet auf einen Wirkstoff ohne Aut-idem-Kreuz, für die Kasse des Versicherten besteht ein Rabattvertrag. Was gibt die Apotheke ab?",
    "options": {
      "A": "Ein rabattbegünstigtes Arzneimittel der Kasse des Versicherten",
      "B": "Das günstigste Arzneimittel am Markt, unabhängig vom Vertrag",
      "C": "Das Originalpräparat gegen Zuzahlung des Versicherten",
      "D": "Zunächst nichts, sondern sie fragt den Arzt nach der Präparatewahl"
    },
    "answer": "A",
    "explanation": "Nach § 129 SGB V ist ein Rabattarzneimittel der Kasse abzugeben, wenn kein Austauschverbot besteht. Eine Rückfrage beim Arzt ist hier nicht nötig.",
    "id": 290
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Was bedeutet das Aut-idem-Kreuz auf einer Verordnung?",
    "options": {
      "A": "Die Apotheke soll auf das billigste Importarzneimittel wechseln",
      "B": "Die Apotheke darf das verordnete Präparat nicht austauschen",
      "C": "Die Verordnung gilt als Privatrezept ohne Erstattung",
      "D": "Die Apotheke muss den Arzt vor der Abgabe anrufen"
    },
    "answer": "B",
    "explanation": "Mit dem Kreuz wird die Substitution ausgeschlossen. Dann gilt das verordnete Präparat, sofern es lieferbar ist.",
    "id": 291
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Ein rabattbegünstigtes Arzneimittel ist nicht lieferbar. Wie geht die Apotheke vor?",
    "options": {
      "A": "Sie gibt ein beliebiges wirkstoffgleiches Präparat nach Wunsch des Patienten ab, ohne Dokumentation",
      "B": "Sie gibt eines der vier preisgünstigsten lieferbaren Arzneimittel ab und dokumentiert dies mit Sonderkennzeichen",
      "C": "Sie schickt den Patienten zur Neuausstellung der Verordnung zum Arzt zurück",
      "D": "Sie gibt das Originalpräparat zum Listenpreis ab, ohne Rücksicht auf den Preis"
    },
    "answer": "B",
    "explanation": "Nach dem Rahmenvertrag darf bei Nichtverfügbarkeit eines Rabattarzneimittels eines der vier preisgünstigsten abgegeben werden. Das Sonderkennzeichen schützt vor einer Retaxation.",
    "id": 292
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Wann darf die Apotheke wegen pharmazeutischer Bedenken vom Rabattarzneimittel abweichen?",
    "options": {
      "A": "Wenn der Patient die Farbe der Packung ablehnt und ein anderes Präparat wünscht",
      "B": "Wenn die Apotheke ein anderes wirkstoffgleiches Präparat vorrätig hat und es lieber abgibt",
      "C": "Wenn die Handelsspanne beim Rabattpräparat niedriger ist als beim Alternativpräparat",
      "D": "Bei einem konkreten, dokumentierten Grund im Einzelfall, etwa Unverträglichkeit eines Hilfsstoffs"
    },
    "answer": "D",
    "explanation": "Pharmazeutische Bedenken müssen konkret und begründet sein und werden mit Sonderkennzeichen dokumentiert. Wirtschaftliche oder Bequemlichkeitsgründe genügen nicht.",
    "id": 293
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Was bezeichnet der Begriff Retaxation?",
    "options": {
      "A": "Die Nachforderung der Zuzahlung beim Versicherten durch die Apotheke nach Abgabe bei Zahlungsverzug",
      "B": "Die nachträgliche Kürzung oder Absetzung der Vergütung für eine abgerechnete Verordnung durch die Krankenkasse",
      "C": "Die Rückbuchung von Herstellerrabatten an die Krankenkassen zum Jahresende",
      "D": "Die Preisprüfung des Großhandels bei der Lieferung an die Apotheke"
    },
    "answer": "B",
    "explanation": "Bei der Retaxation prüft die Kasse die Abrechnung und kürzt den Betrag, wenn Vorgaben nicht eingehalten wurden, bis hin zur Nullretaxation.",
    "id": 294
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Wie lange ist eine Verordnung zu Lasten der GKV für Arzneimittel nach dem Rahmenvertrag grundsätzlich gültig?",
    "options": {
      "A": "7 Tage ab Ausstellungsdatum",
      "B": "28 Tage ab Ausstellungsdatum",
      "C": "3 Monate ab Ausstellungsdatum",
      "D": "14 Tage ab Ausstellungsdatum"
    },
    "answer": "B",
    "explanation": "Rezepte der GKV sind 28 Tage gültig. Die 7 Tage gelten für das BtM-Rezept, nicht für die normale Kassenverordnung.",
    "id": 295
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Wie lange ist ein Entlassrezept eines Krankenhausarztes gültig?",
    "options": {
      "A": "28 Tage",
      "B": "Sieben Kalendertage",
      "C": "Ein Werktag",
      "D": "Drei Werktage"
    },
    "answer": "D",
    "explanation": "Beim Entlassmanagement ist die Verordnung drei Werktage gültig. Sie umfasst höchstens eine kleine Menge, bis zu sieben Tage Therapie.",
    "id": 296
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Wann sind nicht verschreibungspflichtige Arzneimittel zu Lasten der GKV verordnungsfähig?",
    "options": {
      "A": "Bei Versicherten ab dem 65. Lebensjahr nach ärztlicher Verordnung, wenn eine chronische Erkrankung besteht",
      "B": "Bei Schwangeren während der gesamten Schwangerschaft und in der Stillzeit nach ärztlicher Verordnung",
      "C": "Bei Versicherten mit Pflegegrad ab 2, wenn die Pflegekasse die Verordnung genehmigt hat",
      "D": "Bei Kindern bis 12 Jahre, bei Jugendlichen mit Entwicklungsstörungen bis 18 und nach der Ausnahmeliste der Arzneimittel-Richtlinie"
    },
    "answer": "D",
    "explanation": "Nach § 34 SGB V sind OTC-Arzneimittel grundsätzlich ausgeschlossen. Ausnahmen gelten für Kinder bis 12, Jugendliche mit Entwicklungsstörungen und die Liste der Arzneimittel-Richtlinie.",
    "id": 297
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Welches Arzneimittel ist als Lifestyle-Präparat von der Erstattung der GKV ausgeschlossen?",
    "options": {
      "A": "Ein Statin nach Herzinfarkt",
      "B": "Ein Protonenpumpenhemmer bei Refluxkrankheit",
      "C": "Ein Mittel bei erektiler Dysfunktion",
      "D": "Ein Antiepileptikum bei Epilepsie"
    },
    "answer": "C",
    "explanation": "§ 34 SGB V schließt Mittel aus, bei denen die Lebensqualität im Vordergrund steht, zum Beispiel bei erektiler Dysfunktion, Haarausfall oder Raucherentwöhnung.",
    "id": 298
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Wie werden Mehrkosten oberhalb des Festbetrags bei der Belastungsgrenze behandelt?",
    "options": {
      "A": "Sie zählen anteilig zur Belastungsgrenze mit",
      "B": "Sie zählen erst ab einem Betrag von 500 EUR mit",
      "C": "Sie zählen nicht zur Belastungsgrenze mit",
      "D": "Sie werden von der Kasse nachträglich erstattet"
    },
    "answer": "C",
    "explanation": "Zur Belastungsgrenze zählen nur gesetzliche Zuzahlungen. Mehrkosten über dem Festbetrag trägt der Versicherte zusätzlich.",
    "id": 299
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Welche Anforderungen stellt § 12 SGB V an Leistungen der Krankenversicherung?",
    "options": {
      "A": "Sie müssen ausreichend, zweckmäßig und wirtschaftlich sein und dürfen das Maß des Notwendigen nicht überschreiten",
      "B": "Sie müssen innovativ, wirksam und patientenorientiert sein und vom Versicherten gewünscht werden",
      "C": "Sie müssen preisgünstig, erprobt und vom G-BA vorab ausdrücklich zugelassen sein",
      "D": "Sie müssen ausreichend, zweckmäßig und im Höchstmaß qualitätsgesichert sein"
    },
    "answer": "A",
    "explanation": "Das Wirtschaftlichkeitsgebot verlangt ausreichende, zweckmäßige und wirtschaftliche Leistungen im notwendigen Maß.",
    "id": 300
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Ab wie vielen gleichzeitig angewendeten verordneten Arzneimitteln haben Versicherte Anspruch auf einen Medikationsplan nach § 31a SGB V?",
    "options": {
      "A": "Ab zwei",
      "B": "Ab fünf",
      "C": "Ab drei",
      "D": "Ab acht"
    },
    "answer": "C",
    "explanation": "Ab drei gleichzeitig angewendeten, verordneten Arzneimitteln besteht Anspruch auf einen Medikationsplan.",
    "id": 301
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Welche Leistung gehört zu den vergüteten pharmazeutischen Dienstleistungen für gesetzlich Versicherte?",
    "options": {
      "A": "Die telefonische Beratung zum Preisvergleich zwischen Apotheken",
      "B": "Die Lieferung am selben Tag in die Wohnung",
      "C": "Die erweiterte Medikationsberatung bei Polymedikation",
      "D": "Die Ausstellung einer ärztlichen Verordnung"
    },
    "answer": "C",
    "explanation": "Zu den pDL zählt die erweiterte Medikationsberatung bei Polymedikation. Botendienst oder Preisberatung sind keine pDL, und die Verordnung bleibt dem Arzt vorbehalten.",
    "id": 302
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Wozu dient der Fonds für Nacht- und Notdienste der Apotheken?",
    "options": {
      "A": "Er zahlt Apotheken eine Pauschale für Notdienste aus",
      "B": "Er finanziert den Großhandel bei Lieferengpässen und Rückrufen",
      "C": "Er erstattet den Apotheken Retaxationen der Kassen",
      "D": "Er übernimmt die Zuzahlungen sozial Schwacher"
    },
    "answer": "A",
    "explanation": "Aus dem Zuschlag je abgegebener Rx-Packung wird ein Fonds gespeist, aus dem Apotheken für Notdienste eine Pauschale erhalten.",
    "id": 303
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Wer gewährt wem den Apothekenabschlag nach § 130 SGB V?",
    "options": {
      "A": "Die Krankenkasse der Apotheke als Bonus je abgegebener Rabattpackung",
      "B": "Der Hersteller der Apotheke nach der Abgabe",
      "C": "Der Patient der Apotheke zusätzlich zur Zuzahlung",
      "D": "Die Apotheke der Krankenkasse, als fester Betrag je Packung"
    },
    "answer": "D",
    "explanation": "Die Apotheke gewährt der Krankenkasse einen Abschlag auf den Preis, damit sinken die Ausgaben der GKV.",
    "id": 304
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Wer gewährt den Herstellerabschlag nach § 130a SGB V?",
    "options": {
      "A": "Die Apotheke gegenüber dem pharmazeutischen Unternehmer",
      "B": "Der Großhandel gegenüber der Apotheke",
      "C": "Der Hersteller gegenüber der Krankenkasse",
      "D": "Der Arzt gegenüber der Krankenkasse"
    },
    "answer": "C",
    "explanation": "Der Herstellerabschlag ist ein gesetzlicher Rabatt, den die Hersteller den Kassen für Rx-Arzneimittel gewähren.",
    "id": 305
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Welche Stelle entscheidet im AMNOG-Verfahren über den Zusatznutzen eines neuen Arzneimittels?",
    "options": {
      "A": "Das BfArM im Rahmen der Zulassung auf Grundlage der Zulassungsstudien des Arzneimittels",
      "B": "Der GKV-Spitzenverband in eigener Entscheidung nach Preisverhandlungen",
      "C": "Der Gemeinsame Bundesausschuss auf Grundlage des Herstellerdossiers und der Nutzenbewertung",
      "D": "Die Arzneimittelkommission der deutschen Ärzteschaft nach Auswertung der Meldungen"
    },
    "answer": "C",
    "explanation": "Der G-BA beschließt die Nutzenbewertung, oft nach Prüfung durch das IQWiG. Auf dieser Basis wird der Erstattungsbetrag verhandelt.",
    "id": 306
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Ab wann gilt der verhandelte Erstattungsbetrag eines neuen Arzneimittels nach AMNOG?",
    "options": {
      "A": "Ab dem ersten Tag nach dem Marktzugang des Mittels",
      "B": "Ab dem 13. Monat nach Markteintritt",
      "C": "Ab dem siebten Monat nach Markteintritt",
      "D": "Ab dem Tag der Zulassung"
    },
    "answer": "C",
    "explanation": "Der Erstattungsbetrag gilt seit der Reform ab dem siebten Monat. Frühere Regelungen hatten den 13. Monat vorgesehen.",
    "id": 307
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Wie werden Rezepturarzneimittel preislich berechnet?",
    "options": {
      "A": "Nach der Preisverordnung mit Zuschlägen auf Einkaufspreise von Stoffen und Gefäßen und einem Arbeitspreis",
      "B": "Frei, weil Rezepturen nicht preisgebunden sind und die Apotheke den Preis selbst festlegt",
      "C": "Nach dem Preis eines ähnlichen Fertigarzneimittels mit gleichem Wirkstoff",
      "D": "Nach dem Zeitaufwand des Apothekers in Stunden, abgerechnet zum Stundensatz der Kammer"
    },
    "answer": "A",
    "explanation": "Auch Rezepturen unterliegen der AMPreisV. Sie setzt sich aus Stoffpreisen mit Zuschlägen, Gefäßpreis und Arbeitspreis zusammen.",
    "id": 308
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Was regelt die Hilfstaxe?",
    "options": {
      "A": "Die Höhe der Rabatte in Rabattverträgen zwischen Krankenkassen und Herstellern je Wirkstoff",
      "B": "Preise für Ausgangsstoffe und parenterale Zubereitungen bei der Abrechnung mit den Krankenkassen",
      "C": "Die Befreiung von der Zuzahlung bei Erreichen der Belastungsgrenze",
      "D": "Die Festbeträge für Fertigarzneimittel in Festbetragsgruppen"
    },
    "answer": "B",
    "explanation": "Die Hilfstaxe wird zwischen Apothekerverband und GKV-Spitzenverband vereinbart und gibt Preise für Stoffe und Zubereitungen vor.",
    "id": 309
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Darf eine Apotheke einem GKV-Versicherten bei Rx-Abgabe einen Bonus gewähren?",
    "options": {
      "A": "Ja, bis zu 1 EUR je Packung, wenn er offen ausgewiesen wird",
      "B": "Nein, Rx-Boni zu Lasten der GKV sind unzulässig",
      "C": "Ja, wenn der Rabatt auf dem Kassenbon steht",
      "D": "Ja, bei Kunden mit Kundenkarte"
    },
    "answer": "B",
    "explanation": "Rx-Boni für GKV-Versicherte sind verboten, damit Preisbindung und Gleichbehandlung gewahrt bleiben.",
    "id": 310
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Wer zieht die gesetzliche Zuzahlung ein?",
    "options": {
      "A": "Die Krankenkasse bucht sie später vom Konto des Versicherten ab, die Apotheke zieht nichts ein",
      "B": "Die Apotheke kassiert sie vom Versicherten und verrechnet sie bei der Abrechnung mit der Krankenkasse",
      "C": "Der Arzt erhebt sie bei der Verordnung und leitet sie an die Kasse weiter",
      "D": "Der Großhandel erhebt sie bei der Lieferung und verrechnet sie mit der Apotheke"
    },
    "answer": "B",
    "explanation": "Die Apotheke zieht die Zuzahlung ein und zieht sie bei der Abrechnung vom Erstattungsbetrag ab.",
    "id": 311
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Wen trifft ein Regress wegen unwirtschaftlicher Verordnung?",
    "options": {
      "A": "Die abgebende Apotheke",
      "B": "Den Versicherten",
      "C": "Den verordnenden Arzt",
      "D": "Den Hersteller des Präparats"
    },
    "answer": "C",
    "explanation": "Die Wirtschaftlichkeit der Verordnung wird beim Arzt geprüft, nicht bei der Apotheke.",
    "id": 312
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Auf einer Papierverordnung fehlt die Unterschrift des Arztes. Wie reagiert die Apotheke richtig?",
    "options": {
      "A": "Sie gibt ohne Änderung ab, da der Fehler die Apotheke nicht betrifft",
      "B": "Sie klärt den Mangel mit dem Arzt und dokumentiert die Ergänzung",
      "C": "Sie ergänzt die Unterschrift selbst mit ihrem Namen",
      "D": "Sie lehnt die Abgabe ab, ohne den Arzt zu fragen"
    },
    "answer": "B",
    "explanation": "Fehlende Pflichtangaben dürfen nur nach Rücksprache mit dem Arzt geheilt werden, sonst droht eine Retaxation.",
    "id": 313
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Welche Einlösewege gibt es für ein E-Rezept?",
    "options": {
      "A": "Über ein Fax mit Arztstempel, per E-Mail an die Apotheke oder durch Post der Krankenkasse",
      "B": "Über die elektronische Gesundheitskarte, per App-Zugangscode oder mit dem Papierausdruck des Tokens",
      "C": "Über eine telefonische Meldung mit Versichertennummer und Geburtsdatum",
      "D": "Über einen Zugangscode, den die Apotheke selbst ausstellt und im System einträgt"
    },
    "answer": "B",
    "explanation": "Das E-Rezept wird über die eGK, die App oder einen Papierausdruck des Token eingelöst. Fax und E-Mail sind keine zulässigen Wege.",
    "id": 314
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Seit wann ist das E-Rezept für verschreibungspflichtige Arzneimittel zu Lasten der GKV verpflichtend?",
    "options": {
      "A": "Seit dem 1. Juli 2023",
      "B": "Seit dem 1. Januar 2024",
      "C": "Seit dem 1. Januar 2025",
      "D": "Seit dem 1. Januar 2022"
    },
    "answer": "B",
    "explanation": "Die verbindliche Einführung für Rx-Arzneimittel in der GKV erfolgte zum 1. Januar 2024.",
    "id": 315
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Welche Verordnungen werden weiterhin auf Papier ausgestellt?",
    "options": {
      "A": "Rezepte für Antibiotika und Kinder",
      "B": "Rezepte für Rezepturen",
      "C": "BtM-Rezepte und T-Rezepte",
      "D": "Rezepte für Hilfsmittel"
    },
    "answer": "C",
    "explanation": "BtM- und T-Rezepte brauchen amtliche Formblätter und bleiben auf Papier.",
    "id": 316
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Was droht, wenn die Apotheke trotz Rabattvertrag ohne Grund ein teureres, nicht rabattiertes Präparat abgibt?",
    "options": {
      "A": "Der Arzt wird für die Mehrkosten der Abgabe haftbar gemacht",
      "B": "Die Krankenkasse kann die Vergütung kürzen oder absetzen",
      "C": "Der Versicherte muss eine Vertragsstrafe zahlen",
      "D": "Die Zuzahlung des Versicherten entfällt"
    },
    "answer": "B",
    "explanation": "Die Missachtung der Abgabevorgaben führt zur Retaxation. Der Schaden trifft die Apotheke.",
    "id": 317
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Welche Kriterien muss ein Arzneimittel für den Austausch gegen das verordnete erfüllen?",
    "options": {
      "A": "Gleicher Wirkstoff, gleicher Hersteller, gleiche Packungsgröße, gleicher Preis und gleiche Chargennummer",
      "B": "Ähnlicher Wirkstoff, gleiche Darreichungsform und gleicher Zulassungsstatus",
      "C": "Gleiche Stärke, gleiche Farbe der Packung und gleiche Chargengröße",
      "D": "Gleicher Wirkstoff, gleiche Stärke, passende Packung, austauschbare Form, gleiches Anwendungsgebiet"
    },
    "answer": "D",
    "explanation": "Austausch ist zulässig bei identischem Wirkstoff, gleicher Wirkstärke, vergleichbarer Packung, austauschbarer Darreichungsform und gleichem Anwendungsgebiet.",
    "id": 318
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Welchen Wert hat die Zuzahlung bei einem Arzneimittel zum Preis von 62,00 EUR für ein 16-jähriges Kind?",
    "options": {
      "A": "6,20 EUR als zehn Prozent des Preises der Packung",
      "B": "5,00 EUR als Mindestzuzahlung je Packung",
      "C": "3,10 EUR als hälftige Zuzahlung",
      "D": "Keine, Versicherte unter 18 Jahren sind befreit"
    },
    "answer": "D",
    "explanation": "Kinder und Jugendliche unter 18 sind von der Zuzahlung zu Arzneimitteln befreit.",
    "id": 319
  },
  {
    "domain": "ampreisv_sgb5",
    "question": "Wie wirkt sich ein hoher Apothekeneinkaufspreis bei Rx-Arzneimitteln auf den prozentualen Zuschlag aus?",
    "options": {
      "A": "Beide Zuschläge steigen im gleichen Verhältnis mit dem Einkaufspreis der Packung",
      "B": "Der Prozentzuschlag steigt mit dem Preis, der Festzuschlag bleibt gleich",
      "C": "Der Festzuschlag steigt, der prozentuale Zuschlag bleibt gleich",
      "D": "Beide Zuschläge sinken bei teuren Arzneimitteln"
    },
    "answer": "B",
    "explanation": "Der Prozentzuschlag wächst mit dem Preis, der Festzuschlag ist je Packung konstant.",
    "id": 320
  },
  {
    "domain": "sonstiges_recht",
    "question": "Welche Aussage zum Signalwort auf dem Etikett eines Gefahrstoffs nach der CLP-Verordnung trifft zu?",
    "options": {
      "A": "Achtung steht für die schwersten Gefahren, Gefahr für die leichteren Kategorien der Einstufung",
      "B": "Gefahr steht für schwerwiegende Kategorien, Achtung für weniger schwerwiegende",
      "C": "Beide Signalwörter sind gleichwertig, der Hersteller wählt nach Marketingziel",
      "D": "Das Signalwort richtet sich nach dem Preis und der Packungsgröße des Stoffs"
    },
    "answer": "B",
    "explanation": "Nach der CLP-Verordnung (EG) Nr. 1272/2008 gibt es genau zwei Signalwörter. Gefahr steht für die schwerwiegenderen Einstufungen, Achtung für die weniger schwerwiegenden. Ein Signalwort wird aus der Einstufung abgeleitet und nicht frei gewählt.",
    "id": 321
  },
  {
    "domain": "sonstiges_recht",
    "question": "Welche Gefahr zeigt das GHS-Piktogramm mit dem Totenkopf auf zwei gekreuzten Knochen?",
    "options": {
      "A": "Akute Toxizität der Kategorien 1 bis 3",
      "B": "Gesundheitsgefahr durch krebserzeugende oder erbgutverändernde Wirkung des Stoffs",
      "C": "Reizwirkung auf Haut und Augen sowie Sensibilisierung",
      "D": "Ätzwirkung auf Haut und Metalle"
    },
    "answer": "A",
    "explanation": "Der Totenkopf (GHS06) steht für akut toxische Stoffe der Kategorien 1 bis 3. Reizwirkungen und leichtere akute Toxizität erhalten das Ausrufezeichen, Ätzwirkung die Ätzwirkungs-Darstellung und CMR-Eigenschaften das Piktogramm Gesundheitsgefahr.",
    "id": 322
  },
  {
    "domain": "sonstiges_recht",
    "question": "Eine Chemikalie trägt das Piktogramm mit der Hand, die ein Metall und eine Fläche anätzt. Welche Eigenschaft wird damit angezeigt?",
    "options": {
      "A": "Akut tödliche Wirkung beim Einatmen, auch in kleinen Mengen",
      "B": "Leichte Hautreizung ohne bleibende Schäden",
      "C": "Brandfördernde Wirkung auf andere Stoffe",
      "D": "Ätzend auf der Haut und schädigend für die Augen"
    },
    "answer": "D",
    "explanation": "Das Piktogramm GHS05 kennzeichnet hautätzende Stoffe, Stoffe mit schwerer Augenschädigung und gegenüber Metallen korrosive Stoffe. Brandfördernde Stoffe haben ein eigenes Piktogramm, leichte Reizungen werden mit dem Ausrufezeichen gekennzeichnet.",
    "id": 323
  },
  {
    "domain": "sonstiges_recht",
    "question": "Für welche Eigenschaft steht das Piktogramm mit der Flamme über einem Kreis?",
    "options": {
      "A": "Selbstentzündlich an der Luft bei Raumtemperatur",
      "B": "Explosiv bei Schlag oder Reibung",
      "C": "Oxidierend, kann Brände fördern",
      "D": "Entzündbar durch niedrigen Flammpunkt"
    },
    "answer": "C",
    "explanation": "Die Flamme über einem Kreis (GHS03) kennzeichnet oxidierende Stoffe wie Peroxide oder Nitrate, die Brände fördern. Die einfache Flamme steht für entzündbare Stoffe, die explodierende Bombe für explosive Stoffe.",
    "id": 324
  },
  {
    "domain": "sonstiges_recht",
    "question": "Ethanol 96 Prozent trägt den H-Satz H225. Was bedeutet er?",
    "options": {
      "A": "Gesundheitsschädlich bei Verschlucken",
      "B": "Flüssigkeit und Dampf leicht entzündbar",
      "C": "Kann Brand verursachen, oxidierend",
      "D": "Verursacht schwere Verätzungen der Haut"
    },
    "answer": "B",
    "explanation": "H225 steht für leicht entzündbare Flüssigkeit und Dampf. Bei Ethanol 96 Prozent liegt der Flammpunkt unter 23 Grad Celsius. H2-Sätze betreffen physikalische Gefahren, H3-Sätze Gesundheitsgefahren.",
    "id": 325
  },
  {
    "domain": "sonstiges_recht",
    "question": "Was ist der Unterschied zwischen H-Sätzen und P-Sätzen auf einem Gefahrstoffetikett?",
    "options": {
      "A": "H-Sätze beschreiben die Gefahr, P-Sätze nennen Sicherheitshinweise",
      "B": "H-Sätze nennen Sicherheitsmaßnahmen, P-Sätze beschreiben die Gefahr des Stoffs",
      "C": "H-Sätze gelten für Privatverbraucher, P-Sätze für Fachkreise",
      "D": "H-Sätze betreffen die Lagerung, P-Sätze die Herstellerangaben"
    },
    "answer": "A",
    "explanation": "H steht für Hazard (Gefahrenhinweis), P für Precaution (Sicherheitshinweis). P-Sätze sind in Vorsorge, Reaktion, Aufbewahrung und Entsorgung gegliedert. Beide Gruppen gelten für Verbraucher und für gewerbliche Anwender.",
    "id": 326
  },
  {
    "domain": "sonstiges_recht",
    "question": "Welcher P-Satz bedeutet sinngemäß: Schutzhandschuhe, Schutzkleidung, Augenschutz tragen?",
    "options": {
      "A": "P102",
      "B": "P301",
      "C": "P280",
      "D": "P501"
    },
    "answer": "C",
    "explanation": "P280 fordert das Tragen von Schutzhandschuhen, Schutzkleidung und Augenschutz. P102 bedeutet, dass der Stoff nicht in die Hände von Kindern gelangen darf, P501 betrifft die Entsorgung, P301 die Reaktion bei Verschlucken.",
    "id": 327
  },
  {
    "domain": "sonstiges_recht",
    "question": "Wie viele Abschnitte hat ein Sicherheitsdatenblatt nach der europäischen REACH-Verordnung?",
    "options": {
      "A": "8 Abschnitte",
      "B": "12 Abschnitte",
      "C": "20 Abschnitte",
      "D": "16 Abschnitte"
    },
    "answer": "D",
    "explanation": "Das Sicherheitsdatenblatt ist in 16 Abschnitte gegliedert, die von der Stoffidentifikation über die Gefahren bis zu Transport und Regulierungsinformationen reichen. Die Apotheke nutzt es für Betriebsanweisung und Unterweisung.",
    "id": 328
  },
  {
    "domain": "sonstiges_recht",
    "question": "Was ist die Aufgabe einer Betriebsanweisung nach der Gefahrstoffverordnung?",
    "options": {
      "A": "Sie informiert arbeitsplatzbezogen über Gefahren und Schutzmaßnahmen",
      "B": "Sie dokumentiert den Preis und die Lieferantenbewertung des Gefahrstoffs im Einkauf",
      "C": "Sie ersetzt die Gefährdungsbeurteilung des Arbeitgebers bei geringen Mengen",
      "D": "Sie wird vom Hersteller des Stoffs für die Behörde erstellt"
    },
    "answer": "A",
    "explanation": "Die Betriebsanweisung wird vom Arbeitgeber erstellt und beschreibt Gefahren, Schutzmaßnahmen, Verhalten bei Störungen und Erste Hilfe. Sie baut auf der Gefährdungsbeurteilung auf, ersetzt sie aber nicht.",
    "id": 329
  },
  {
    "domain": "sonstiges_recht",
    "question": "In welchem Abstand müssen Beschäftigte nach der Gefahrstoffverordnung mindestens unterwiesen werden?",
    "options": {
      "A": "Einmalig zu Beginn des Arbeitsverhältnisses mit schriftlicher Bestätigung",
      "B": "Alle fünf Jahre bei der Betriebsprüfung durch die Behörde",
      "C": "Bei jedem Wechsel des Lieferanten für Gefahrstoffe",
      "D": "Vor Aufnahme der Tätigkeit und danach mindestens jährlich"
    },
    "answer": "D",
    "explanation": "Die Unterweisung erfolgt vor Aufnahme der Tätigkeit und danach mindestens jährlich mündlich anhand der Betriebsanweisung. Sie wird dokumentiert.",
    "id": 330
  },
  {
    "domain": "sonstiges_recht",
    "question": "Wann muss die Gefährdungsbeurteilung für Tätigkeiten mit Gefahrstoffen vorliegen?",
    "options": {
      "A": "Erst nach dem ersten Arbeitsunfall oder einer Beinahe-Meldung im Betrieb",
      "B": "Nach Ablauf des ersten Jahres der Tätigkeit",
      "C": "Vor Aufnahme der Tätigkeit, bei Änderungen wird sie aktualisiert",
      "D": "Wenn die Behörde sie anfordert"
    },
    "answer": "C",
    "explanation": "Die Gefährdungsbeurteilung ist Pflicht vor Beginn der Tätigkeit und muss bei neuen Erkenntnissen oder Änderungen angepasst werden. Sie ist Voraussetzung für Schutzmaßnahmen und Betriebsanweisung.",
    "id": 331
  },
  {
    "domain": "sonstiges_recht",
    "question": "Was bedeutet die Substitutionsprüfung nach der Gefahrstoffverordnung?",
    "options": {
      "A": "Die Apotheke tauscht Gefahrstoffe bei Preisunterschieden regelmäßig gegen günstigere Produkte aus",
      "B": "Der Arbeitgeber prüft, ob ein weniger gefährlicher Stoff oder ein sichereres Verfahren möglich ist",
      "C": "Der Hersteller ersetzt den Stoff auf Anfrage der Apotheke durch ein Generikum",
      "D": "Die Krankenkasse prüft die Ersetzbarkeit des Stoffs im Auftrag der Behörde"
    },
    "answer": "B",
    "explanation": "Die Substitutionsprüfung gehört zum Rangfolgeprinzip der Schutzmaßnahmen: Ersatz vor technischen, organisatorischen und persönlichen Maßnahmen. Wirtschaftliche Gründe sind nicht gemeint.",
    "id": 332
  },
  {
    "domain": "sonstiges_recht",
    "question": "Ein Apothekenmitarbeiter füllt eine Lösung mit Gefahrstoffeigenschaft in eine leere Getränkeflasche. Wie ist das zu bewerten?",
    "options": {
      "A": "Zulässig, wenn die Flasche zuvor gründlich gespült und getrocknet wurde",
      "B": "Unzulässig, weil Verwechslungen mit Lebensmitteln entstehen können",
      "C": "Zulässig, wenn die Flasche in einem verschlossenen Schrank steht",
      "D": "Zulässig, wenn der Inhalt mit einem Kugelschreiber beschriftet wird"
    },
    "answer": "B",
    "explanation": "Die Gefahrstoffverordnung verbietet die Abfüllung in Behältnisse, die zu Verwechslungen mit Lebensmitteln führen können. Beschriftung oder Standort ändern daran nichts.",
    "id": 333
  },
  {
    "domain": "sonstiges_recht",
    "question": "Welche Angaben gehören auf das Etikett eines selbst abgefüllten Gefahrstoffs?",
    "options": {
      "A": "Produktidentifikator, Piktogramme, Signalwort sowie H- und P-Sätze",
      "B": "Der Name des Stoffs in Handschrift mit Datum der Abfüllung und Name des Abfüllenden",
      "C": "Preis, Lieferant und Bestelldatum",
      "D": "Die Telefonnummer der Krankenkasse"
    },
    "answer": "A",
    "explanation": "Das Etikett muss den Produktidentifikator, das Signalwort, die Piktogramme sowie H- und P-Sätze zeigen, sodass der Nutzer die Gefahr erkennt. Preis und Lieferant gehören nicht dazu.",
    "id": 334
  },
  {
    "domain": "sonstiges_recht",
    "question": "Ein Medizinprodukt unterscheidet sich von einem Arzneimittel vor allem durch welche Eigenschaft?",
    "options": {
      "A": "Es darf in Krankenhäusern bei stationären Patienten angewendet werden und nicht in Apotheken",
      "B": "Es wird ohne Gebrauchsanweisung an die Patienten abgegeben",
      "C": "Die Hauptwirkung ist nicht pharmakologisch, immunologisch oder metabolisch",
      "D": "Es benötigt eine Zulassung nach dem Arzneimittelgesetz"
    },
    "answer": "C",
    "explanation": "Medizinprodukte wirken hauptsächlich physikalisch oder mechanisch, nicht durch pharmakologische, immunologische oder metabolische Mittel. Grundlage ist die EU-Verordnung 2017/745 (MDR), im deutschen Recht ergänzt durch das Medizinprodukterecht-Durchführungsgesetz.",
    "id": 335
  },
  {
    "domain": "sonstiges_recht",
    "question": "Woran erkennt man, dass ein Medizinprodukt in der EU in Verkehr gebracht werden darf?",
    "options": {
      "A": "An der Zulassungsnummer des Bundesinstituts für Arzneimittel und Medizinprodukte",
      "B": "An der Pharmazentralnummer (PZN) auf der Packung",
      "C": "An einem Stempel der Apothekerkammer",
      "D": "An der CE-Kennzeichnung nach der Medizinprodukteverordnung"
    },
    "answer": "D",
    "explanation": "Die CE-Kennzeichnung bestätigt die Konformität nach der MDR. Die PZN dient der Identifikation in der Apotheke und besagt nichts über die Verkehrsfähigkeit.",
    "id": 336
  },
  {
    "domain": "sonstiges_recht",
    "question": "Welche Aussage zur Risikoklassifizierung von Medizinprodukten ist richtig?",
    "options": {
      "A": "Die Klassen reichen von A bis F und richten sich nach dem Preis des Produkts",
      "B": "Klassen I für geringes bis III für hohes Risiko, dazwischen IIa und IIb",
      "C": "Es gibt zwei Klassen, steril und unsteril",
      "D": "Die Klasse ergibt sich aus der Packungsgröße"
    },
    "answer": "B",
    "explanation": "Nach der MDR gibt es die Klassen I, IIa, IIb und III. Die Einstufung richtet sich nach Risiko, Anwendungsdauer und Invasivität. Hohe Klassen erfordern strengere Konformitätsbewertung.",
    "id": 337
  },
  {
    "domain": "sonstiges_recht",
    "question": "Bei einem Medizinprodukt tritt ein schwerwiegender Vorfall auf, der zu einer Verletzung eines Patienten geführt hat. Welche Stelle ist für die Meldung in Deutschland zuständig?",
    "options": {
      "A": "Die Krankenkasse des betroffenen Patienten oder seine Haftpflichtversicherung",
      "B": "Der Gemeinsame Bundesausschuss in Berlin",
      "C": "Das Bundesinstitut für Arzneimittel und Medizinprodukte",
      "D": "Die Landesapothekerkammer als zentrale Meldestelle"
    },
    "answer": "C",
    "explanation": "Schwerwiegende Vorkommnisse mit Medizinprodukten werden dem BfArM gemeldet. Die Kammer kann Ansprechpartner sein, die Meldung selbst erfolgt aber beim Bundesinstitut.",
    "id": 338
  },
  {
    "domain": "sonstiges_recht",
    "question": "Welche Aussage zur Werbung für verschreibungspflichtige Arzneimittel nach dem Heilmittelwerbegesetz ist richtig?",
    "options": {
      "A": "Außerhalb der Fachkreise unzulässig, gegenüber Ärzten und Apothekern erlaubt",
      "B": "Sie ist gegenüber Laien erlaubt, wenn ein Hinweis auf den behandelnden Arzt beigefügt wird",
      "C": "Sie ist auch in Fachzeitschriften unzulässig",
      "D": "Sie ist erlaubt, wenn der Preis genannt wird"
    },
    "answer": "A",
    "explanation": "Das Heilmittelwerbegesetz verbietet die Publikumswerbung für verschreibungspflichtige Arzneimittel. Gegenüber Fachkreisen wie Ärzten und Apothekern ist Fachwerbung zulässig, dort gelten aber Pflichtangaben.",
    "id": 339
  },
  {
    "domain": "sonstiges_recht",
    "question": "Eine Apotheke veröffentlicht auf ihrer Webseite ein Dankschreiben eines Kunden für ein nicht verschreibungspflichtiges Arzneimittel. Wie ist das zu beurteilen?",
    "options": {
      "A": "Zulässig, wenn der Kunde schriftlich zugestimmt hat und der Text unverändert bleibt",
      "B": "Zulässig, solange der Name des Kunden fehlt",
      "C": "Zulässig, wenn das Arzneimittel apothekenpflichtig ist",
      "D": "Unzulässig, weil außerhalb der Fachkreise nicht mit Dankschreiben geworben werden darf"
    },
    "answer": "D",
    "explanation": "Das Heilmittelwerbegesetz untersagt außerhalb der Fachkreise Werbung mit Dank-, Anerkennungs- und Empfehlungsschreiben. Zustimmung oder Anonymisierung ändern daran nichts.",
    "id": 340
  },
  {
    "domain": "sonstiges_recht",
    "question": "Eine Apotheke legt jedem Kunden, der ein verschreibungspflichtiges Arzneimittel einlöst, einen Einkaufsgutschein bei. Wie ist das zu beurteilen?",
    "options": {
      "A": "Zulässig, wenn der Gutschein erst im nächsten Quartal einlösbar ist und nicht übertragbar ist",
      "B": "Zulässig, wenn der Wert unter 10 Euro liegt",
      "C": "Unzulässig, weil Werbegaben bei Rx-Arzneimitteln wegen der Preisbindung verboten sind",
      "D": "Zulässig, wenn der Gutschein für Kosmetik gilt"
    },
    "answer": "C",
    "explanation": "Zuwendungen und Werbegaben im Zusammenhang mit verschreibungspflichtigen Arzneimitteln sind wegen der Preisbindung unzulässig. Zeitliche Verschiebung, geringer Wert oder Warengruppe heilen den Verstoß nicht.",
    "id": 341
  },
  {
    "domain": "sonstiges_recht",
    "question": "Welcher Pflichthinweis ist bei der Werbung für Arzneimittel im Fernsehen und Radio erforderlich?",
    "options": {
      "A": "Der Hinweis auf den Preis und das Herstellungsland des Arzneimittels",
      "B": "Der Hinweis auf die Zulassungsnummer des Medikaments",
      "C": "Der Hinweis auf die Rabattverträge der Krankenkassen",
      "D": "Hinweis auf Packungsbeilage, Arzt und Apotheker"
    },
    "answer": "D",
    "explanation": "Bei Werbung für Arzneimittel im Fernsehen oder Hörfunk ist der gesetzliche Pflichthinweis zu Risiken und Nebenwirkungen sowie zum Arzt oder Apotheker vorgeschrieben. Preis oder Zulassungsnummer sind nicht gefordert.",
    "id": 342
  },
  {
    "domain": "sonstiges_recht",
    "question": "Welche Werbeaussage für ein freiverkäufliches Arzneimittel wäre irreführend?",
    "options": {
      "A": "Das Mittel kann bei Erkältungsbeschwerden angewendet werden",
      "B": "Das Mittel heilt Erkältungen in einem Tag, sicher und garantiert",
      "C": "Das Mittel enthält einen Pflanzenextrakt, wie in der Packungsbeilage beschrieben",
      "D": "Das Mittel ist in der Apotheke erhältlich"
    },
    "answer": "B",
    "explanation": "Garantierte Heilversprechen und unbelegte Erfolgsaussagen sind nach dem Heilmittelwerbegesetz irreführend. Zulässig sind sachliche, belegbare Angaben.",
    "id": 343
  },
  {
    "domain": "sonstiges_recht",
    "question": "Darf mit einer Verlosung für Arzneimittel geworben werden, bei der ein Gewinn von der Abnahme des Arzneimittels abhängt?",
    "options": {
      "A": "Nein, Verlosungen sind unzulässig, wenn sie zur unzweckmäßigen Anwendung verleiten",
      "B": "Ja, wenn das Arzneimittel freiverkäuflich ist und die Gewinne gering ausfallen",
      "C": "Ja, wenn der Gewinn unter 50 Euro liegt",
      "D": "Ja, wenn die Verlosung bei der Apothekerkammer angezeigt wurde"
    },
    "answer": "A",
    "explanation": "Das Heilmittelwerbegesetz verbietet Preisausschreiben und Verlosungen, die zu einer unzweckmäßigen Anwendung von Arzneimitteln verleiten. Auch bei freiverkäuflichen Arzneimitteln ist dies unzulässig.",
    "id": 344
  },
  {
    "domain": "sonstiges_recht",
    "question": "Wer ist von der ärztlichen Schweigepflicht des Strafgesetzbuchs erfasst?",
    "options": {
      "A": "Approbierte Ärzte und Zahnärzte sowie Apotheker mit eigener Betriebserlaubnis",
      "B": "Approbierte Apotheker, nicht aber angestellte Mitarbeiter",
      "C": "Pharmazeutisch-technische Assistenten, aber keine Apotheker",
      "D": "Auch Apotheker und ihre berufsmäßigen Gehilfen, etwa PTA"
    },
    "answer": "D",
    "explanation": "Nach dem Strafgesetzbuch (§ 203) unterliegen Apotheker und ihre berufsmäßig tätigen Gehilfen der Schweigepflicht. Unbefugtes Offenbaren von Patientengeheimnissen ist strafbar.",
    "id": 345
  },
  {
    "domain": "sonstiges_recht",
    "question": "In welcher Situation darf ein Apotheker Patientendaten offenbaren, ohne sich strafbar zu machen?",
    "options": {
      "A": "Bei Einwilligung des Patienten oder bei rechtfertigendem Notstand",
      "B": "Wenn der Arbeitgeber die Daten für die Personalakte verlangt",
      "C": "Wenn ein Nachbar des Patienten in der Apotheke danach fragt",
      "D": "Wenn ein Pharmavertreter sie für eine Marktforschung erbittet"
    },
    "answer": "A",
    "explanation": "Die Schweigepflicht entfällt bei Einwilligung des Betroffenen, bei gesetzlichen Offenbarungspflichten oder bei rechtfertigendem Notstand. Anfragen von Dritten ohne Rechtsgrundlage rechtfertigen keine Weitergabe.",
    "id": 346
  },
  {
    "domain": "sonstiges_recht",
    "question": "Zu welcher Datenkategorie gehören Rezept- und Gesundheitsdaten nach der Datenschutz-Grundverordnung?",
    "options": {
      "A": "Zu den öffentlichen Daten, die nach Einwilligung des Arztes weitergegeben werden dürfen",
      "B": "Zu den besonderen Kategorien personenbezogener Daten nach Art. 9",
      "C": "Zu den Handelsdaten ohne Personenbezug",
      "D": "Zu den Daten ohne besonderen Schutz, wenn die Apotheke sie erhebt"
    },
    "answer": "B",
    "explanation": "Gesundheitsdaten sind besondere Kategorien personenbezogener Daten nach Art. 9 DSGVO. Ihre Verarbeitung erfordert eine Rechtsgrundlage und technische sowie organisatorische Schutzmaßnahmen.",
    "id": 347
  },
  {
    "domain": "sonstiges_recht",
    "question": "Welche Kammer ist für die Berufsordnung der Apotheker in Brandenburg zuständig?",
    "options": {
      "A": "Die Bundesvereinigung Deutscher Apothekerverbände als eingetragener Verein",
      "B": "Das Bundesministerium für Gesundheit in Berlin",
      "C": "Die Landesapothekerkammer Brandenburg",
      "D": "Der Gemeinsame Bundesausschuss"
    },
    "answer": "C",
    "explanation": "Berufsordnung und Berufsaufsicht der Apotheker liegen bei den Landesapothekerkammern. In Brandenburg ist das die Landesapothekerkammer Brandenburg, deren Mitglieder die Apotheker des Landes sind.",
    "id": 348
  },
  {
    "domain": "sonstiges_recht",
    "question": "Welche Pflicht ergibt sich aus der Berufsordnung der Apotheker?",
    "options": {
      "A": "Fortbildung und Beratungspflicht gegenüber Patienten",
      "B": "Mindestumsatz der Apotheke je Quartal",
      "C": "Sonntagsöffnung mit Notdienstpflicht an jedem Wochenende",
      "D": "Mitgliedschaft im Verband der Pharmagroßhändler"
    },
    "answer": "A",
    "explanation": "Die Berufsordnung verpflichtet Apotheker unter anderem zur Fortbildung, zur Verschwiegenheit, zur Beratung und zur Wahrung der Unabhängigkeit. Umsatzvorgaben enthält sie nicht.",
    "id": 349
  },
  {
    "domain": "sonstiges_recht",
    "question": "Welches Gesetz regelt den Verkehr mit gefährlichen Stoffen und Gemischen in Deutschland allgemein?",
    "options": {
      "A": "Das Betäubungsmittelgesetz mit der Betäubungsmittel-Verschreibungsverordnung",
      "B": "Das Chemikaliengesetz mit Gefahrstoffverordnung und CLP-Verordnung",
      "C": "Das Sozialgesetzbuch Fünftes Buch",
      "D": "Das Infektionsschutzgesetz"
    },
    "answer": "B",
    "explanation": "Das Chemikaliengesetz schützt Mensch und Umwelt vor schädlichen Einwirkungen gefährlicher Stoffe. Die Gefahrstoffverordnung konkretisiert den Umgang, die CLP-Verordnung regelt Einstufung und Kennzeichnung.",
    "id": 350
  },
  {
    "domain": "sonstiges_recht",
    "question": "Welche Voraussetzung gilt für die Abgabe bestimmter besonders gefährlicher Chemikalien nach der Chemikalien-Verbotsverordnung?",
    "options": {
      "A": "Eine Zulassung durch die Krankenkasse",
      "B": "Ein Rezept im Sinne der Arzneimittelverschreibungsverordnung",
      "C": "Ein Nachweis des Wohnorts im Bundesland der Apotheke",
      "D": "Sachkunde des Abgebenden und Dokumentation der Abgabe"
    },
    "answer": "D",
    "explanation": "Für die Abgabe bestimmter gefährlicher Stoffe verlangt die Chemikalien-Verbotsverordnung Sachkunde, Abgabeaufzeichnungen und Prüfungen der Erwerber. Apotheker haben die Sachkunde durch ihr Studium.",
    "id": 351
  },
  {
    "domain": "sonstiges_recht",
    "question": "Wie lautet die Rechtsgrundlage für die Einstufung und Kennzeichnung von Stoffen und Gemischen in der EU?",
    "options": {
      "A": "Die Arzneimittelverschreibungsverordnung",
      "B": "Die Betäubungsmittel-Verschreibungsverordnung",
      "C": "Die CLP-Verordnung (EG) Nr. 1272/2008",
      "D": "Die Apothekenbetriebsordnung"
    },
    "answer": "C",
    "explanation": "Die CLP-Verordnung setzt das weltweite Einstufungssystem GHS in der EU um. AMVV und BtMVV betreffen Verschreibungen, die ApBetrO den Apothekenbetrieb.",
    "id": 352
  },
  {
    "domain": "sonstiges_recht",
    "question": "Welche Aussage zu einer Gefahrstoffkennzeichnung mit dem Ausrufezeichen ist richtig?",
    "options": {
      "A": "Tödliche Wirkung beim Einatmen von Dämpfen und Stäuben in kleinen Mengen",
      "B": "Entzündbarkeit von Gasen und Aerosolen",
      "C": "Schwere Umweltschäden für Gewässer",
      "D": "Reizwirkung, Hautsensibilisierung und akute Toxizität der Kategorie 4"
    },
    "answer": "D",
    "explanation": "Das Ausrufezeichen (GHS07) kennzeichnet weniger schwerwiegende Gefahren wie Reizung, Hautsensibilisierung und akute Toxizität der Kategorie 4. Tödliche Wirkung wird mit dem Totenkopf, Umweltgefahr mit dem Baum und dem toten Fisch gekennzeichnet.",
    "id": 353
  },
  {
    "domain": "sonstiges_recht",
    "question": "Welche Aufbewahrung gilt für sehr giftige und giftige Stoffe in der Apotheke?",
    "options": {
      "A": "Offen im Regal der Offizin bei den frei zugänglichen Artikeln der Selbstmedikation",
      "B": "Getrennt, verschlossen und vor dem Zugriff Unbefugter geschützt",
      "C": "Zusammen mit Lebensmitteln im Kühlschrank",
      "D": "Im Keller ohne Kennzeichnung"
    },
    "answer": "B",
    "explanation": "Giftige Stoffe müssen deutlich gekennzeichnet, getrennt und gesichert aufbewahrt werden. Unbefugte, insbesondere Kinder, dürfen keinen Zugriff haben.",
    "id": 354
  },
  {
    "domain": "sonstiges_recht",
    "question": "Welche Aussage zur Beschäftigung von Jugendlichen mit Gefahrstoffen ist richtig?",
    "options": {
      "A": "Sie ist wie bei Erwachsenen zulässig, wenn die Aufsicht anwesend ist",
      "B": "Sie ist im Praktikum ohne Unterweisung erlaubt",
      "C": "Sie unterliegt besonderen Beschränkungen des Jugendarbeitsschutzes",
      "D": "Sie ist erlaubt, wenn die Eltern zustimmen"
    },
    "answer": "C",
    "explanation": "Jugendliche dürfen mit bestimmten Gefahrstoffen nur eingeschränkt oder unter Aufsicht arbeiten. Eine Zustimmung der Eltern hebt diese Beschränkung nicht auf.",
    "id": 355
  },
  {
    "domain": "sonstiges_recht",
    "question": "Was gilt nach dem Heilmittelwerbegesetz für Werbung, die sich an Kinder unter 14 Jahren richtet?",
    "options": {
      "A": "Außerhalb der Fachkreise unzulässig, wenn sie überwiegend Kinder anspricht",
      "B": "Sie ist zulässig, wenn Eltern beim Anschauen anwesend sind und zustimmen",
      "C": "Sie ist zulässig, wenn ein Zeichentrick-Charakter verwendet wird",
      "D": "Sie ist zulässig, wenn das Mittel apothekenpflichtig ist"
    },
    "answer": "A",
    "explanation": "Das Heilmittelwerbegesetz verbietet die Arzneimittelwerbung, die sich ausschließlich oder überwiegend an Kinder unter 14 Jahren richtet. Zeichentrickfiguren oder Elternbegleitung ändern daran nichts.",
    "id": 356
  },
  {
    "domain": "sonstiges_recht",
    "question": "Wie ist die Zugabe eines Taschentuchs mit Apothekenaufdruck zu einem freiverkäuflichen Arzneimittel zu beurteilen?",
    "options": {
      "A": "Unzulässig, weil Zugaben bei Arzneimitteln verboten sind",
      "B": "Unzulässig, wenn das Mittel apothekenpflichtig ist",
      "C": "Zulässig, wenn es eine geringwertige Kleinigkeit ist",
      "D": "Zulässig, wenn der Wert bei mehreren Euro liegt"
    },
    "answer": "C",
    "explanation": "Das Heilmittelwerbegesetz erlaubt geringwertige Kleinigkeiten und handelsübliche Nebenleistungen. Größere Zuwendungen oder Zugaben bei Rx-Arzneimitteln sind unzulässig.",
    "id": 357
  },
  {
    "domain": "sonstiges_recht",
    "question": "Welche Aussage zum Zeugnisverweigerungsrecht von Apothekern in einem Strafverfahren ist richtig?",
    "options": {
      "A": "Apotheker müssen Fragen der Polizei zu Kunden bei einem Ermittlungsverfahren beantworten",
      "B": "Apotheker dürfen über Anvertrautes das Zeugnis verweigern, solange keine Entbindung vorliegt",
      "C": "Apotheker haben ein Zeugnisverweigerungsrecht bei freiverkäuflichen Arzneimitteln",
      "D": "Apotheker haben kein Zeugnisverweigerungsrecht, weil sie keine Ärzte sind"
    },
    "answer": "B",
    "explanation": "Die Strafprozessordnung gewährt Apothekern ein Zeugnisverweigerungsrecht über das, was ihnen in dieser Eigenschaft anvertraut wurde. Eine wirksame Entbindung durch den Patienten hebt es auf.",
    "id": 358
  },
  {
    "domain": "sonstiges_recht",
    "question": "Welches Dokument gibt dem Arbeitgeber die Übersicht über alle Gefahrstoffe im Betrieb?",
    "options": {
      "A": "Das Betäubungsmittelbuch",
      "B": "Das Prüfbuch der Apothekenwaage",
      "C": "Das Verzeichnis der Rabattverträge",
      "D": "Das Gefahrstoffverzeichnis"
    },
    "answer": "D",
    "explanation": "Das Gefahrstoffverzeichnis führt alle im Betrieb verwendeten Gefahrstoffe mit Einstufung, Mengen und Arbeitsbereichen auf. Das Betäubungsmittelbuch dokumentiert dagegen Zu- und Abgänge von Betäubungsmitteln.",
    "id": 359
  },
  {
    "domain": "sonstiges_recht",
    "question": "Wozu dient die Zweckbestimmung eines Produkts bei der Abgrenzung zwischen Arzneimittel und Medizinprodukt?",
    "options": {
      "A": "Sie bestimmt, ob die Hauptwirkung pharmakologisch oder physikalisch ist",
      "B": "Sie bestimmt den Preis des Produkts im Großhandel und in der Apotheke vor Ort",
      "C": "Sie bestimmt das Herstellungsland des Produkts und die Zollklasse bei der Einfuhr",
      "D": "Sie legt die Chargengröße und die Verpackungsart des Produkts im Voraus fest"
    },
    "answer": "A",
    "explanation": "Bei Abgrenzungsfragen zählt, wie die Hauptwirkung erreicht wird. Nasensprays mit Meerwasser wirken zum Beispiel physikalisch und sind Medizinprodukte, wirkstoffhaltige Sprays sind Arzneimittel.",
    "id": 360
  },
  {
    "domain": "sonstiges_recht",
    "question": "Welche Verpflichtung hat ein Hersteller eines Medizinprodukts nach der Medizinprodukteverordnung zusätzlich zur CE-Kennzeichnung?",
    "options": {
      "A": "Er muss das Produkt Apotheken zum Selbstkostenpreis anbieten, um die Versorgung zu sichern",
      "B": "Er muss auf die Gebrauchsanweisung bei Produkten für Laien verzichten",
      "C": "Er muss ein Qualitätsmanagement betreiben und das Produkt überwachen",
      "D": "Er muss die Krankenkassen zur Erstattung verpflichten"
    },
    "answer": "C",
    "explanation": "Hersteller müssen ein Qualitätsmanagement führen, klinisch bewerten und Marktbeobachtung betreiben. Eine Verpflichtung der Krankenkassen zur Erstattung ergibt sich daraus nicht.",
    "id": 361
  },
  {
    "domain": "sonstiges_recht",
    "question": "Eine PTA gibt Informationen über die Medikation eines Patienten an dessen Arbeitgeber weiter, der telefonisch danach fragt. Welche Folge hat das?",
    "options": {
      "A": "Es ist zulässig, weil der Arbeitgeber ein Recht auf Auskunft über Fehlzeiten hat",
      "B": "Es ist ein unbefugtes Offenbaren und kann strafbar sein",
      "C": "Es ist zulässig, wenn die PTA vorher den Namen des Anrufers notiert",
      "D": "Es ist zulässig, wenn die Information mündlich erfolgt"
    },
    "answer": "B",
    "explanation": "Auskünfte an den Arbeitgeber ohne Einwilligung verletzen die Schweigepflicht. Die Form der Weitergabe oder die Notiz des Namens ändert daran nichts.",
    "id": 362
  },
  {
    "domain": "sonstiges_recht",
    "question": "Welche Aussage zum Verbot der Fernbehandlung in der Werbung ist richtig?",
    "options": {
      "A": "Sie ist in Apotheken ohne weitere Einschränkung zulässig, wenn sie sachlich bleibt",
      "B": "Sie ist verboten, wenn sie Fotos von Ärzten enthält",
      "C": "Sie ist erlaubt, wenn sie im Internet erscheint",
      "D": "Sie ist zulässig, wenn nach fachlichem Standard kein persönlicher Kontakt nötig ist"
    },
    "answer": "D",
    "explanation": "Das Heilmittelwerbegesetz erlaubt die Werbung für Fernbehandlung nur, wenn nach den fachlichen Standards ein persönlicher ärztlicher Kontakt nicht erforderlich ist. Das Medium ist unerheblich.",
    "id": 363
  },
  {
    "domain": "sonstiges_recht",
    "question": "Was beschreibt der H-Satz H300?",
    "options": {
      "A": "Lebensgefahr bei Verschlucken",
      "B": "Gesundheitsschädlich beim Einatmen",
      "C": "Kann die Atemwege reizen",
      "D": "Sehr giftig für Wasserorganismen"
    },
    "answer": "A",
    "explanation": "H300 bedeutet tödlich bei Verschlucken und gehört zur akuten Toxizität der Kategorien 1 und 2. H302 bedeutet gesundheitsschädlich bei Verschlucken, H335 reizt die Atemwege, H400 betrifft Wasserorganismen.",
    "id": 364
  },
  {
    "domain": "sonstiges_recht",
    "question": "Welche Bedeutung hat der H-Satz H224 im Vergleich zu H225?",
    "options": {
      "A": "Nicht entzündbare Flüssigkeiten ohne Flammpunkt, die sich bei Wärme zersetzen",
      "B": "Flüssigkeiten mit hohem Flammpunkt über 60 Grad Celsius",
      "C": "Flüssigkeiten, die beim Erhitzen Wasser abspalten",
      "D": "Extrem entzündbare Flüssigkeit mit sehr niedrigem Siedepunkt"
    },
    "answer": "D",
    "explanation": "H224 bedeutet Flüssigkeit und Dampf extrem entzündbar, etwa mit Flammpunkt unter 23 Grad und Siedepunkt bis 35 Grad Celsius. H225 gilt bei höherem Siedepunkt, H226 bei Flammpunkt von 23 bis 60 Grad.",
    "id": 365
  },
  {
    "domain": "sonstiges_recht",
    "question": "Wie ist die Arbeit einer schwangeren Apothekerin mit krebserzeugenden Gefahrstoffen zu beurteilen?",
    "options": {
      "A": "Der Arbeitgeber muss die Gefährdung beurteilen und Tätigkeiten untersagen",
      "B": "Sie ist wie bei anderen Beschäftigten zulässig, wenn die Räume gut belüftet sind",
      "C": "Sie ist zulässig, wenn die Schwangere schriftlich einwilligt",
      "D": "Sie ist zulässig, wenn doppelte Schutzhandschuhe getragen werden"
    },
    "answer": "A",
    "explanation": "Das Mutterschutzgesetz verpflichtet den Arbeitgeber zur Gefährdungsbeurteilung und zu Schutzmaßnahmen. Tätigkeiten mit bestimmten Gefahrstoffen sind für Schwangere nicht zulässig, Einwilligung und Handschuhe genügen nicht.",
    "id": 366
  },
  {
    "domain": "sonstiges_recht",
    "question": "Welche Stelle ist in Brandenburg für die Überwachung der Apotheken zuständig?",
    "options": {
      "A": "Die Bundesapothekerkammer als zentrale Aufsichtsbehörde der Länder",
      "B": "Die nach Landesrecht zuständige Behörde mit amtlichen Revisionen",
      "C": "Der Spitzenverband der gesetzlichen Krankenversicherung",
      "D": "Die Industrie- und Handelskammer des Landes"
    },
    "answer": "B",
    "explanation": "Die Überwachung der Apotheken ist Landesaufgabe und erfolgt durch die zuständige Landesbehörde mit amtlichen Apothekenrevisionen. Kammern üben Berufsaufsicht aus, ersetzen aber die Aufsichtsbehörde nicht.",
    "id": 367
  },
  {
    "domain": "sonstiges_recht",
    "question": "Welche Pflicht trifft den Betreiber eines Medizinprodukts nach der Medizinprodukte-Betreiberverordnung?",
    "options": {
      "A": "Austausch der Geräte nach spätestens drei Jahren Betriebsdauer",
      "B": "Meldung der Verkaufspreise an das Finanzamt in jedem Quartal",
      "C": "Einweisung der Anwender sowie Wartung und Kontrollen",
      "D": "Registrierung der Kunden bei der Krankenkasse"
    },
    "answer": "C",
    "explanation": "Betreiber müssen Anwender einweisen, Geräte instand halten und vorgeschriebene Kontrollen durchführen, etwa messtechnische Kontrollen. Feste Austauschfristen oder Preismeldungen sind nicht vorgesehen.",
    "id": 368
  },
  {
    "domain": "sonstiges_recht",
    "question": "Ein Produkt wird als Medizinprodukt vertrieben, wirkt aber überwiegend pharmakologisch. Wie ist es einzuordnen?",
    "options": {
      "A": "Als Medizinprodukt, weil die Kennzeichnung des Herstellers maßgeblich bleibt",
      "B": "Als Kosmetikum, weil es auf die Haut aufgetragen wird",
      "C": "Als Arzneimittel, weil die Hauptwirkung pharmakologisch ist",
      "D": "Als Lebensmittel, weil es keine Zulassung hat"
    },
    "answer": "C",
    "explanation": "Maßgeblich ist die tatsächliche Hauptwirkung, nicht die Bezeichnung des Herstellers. Pharmakologisch wirkende Produkte gelten als Arzneimittel und benötigen eine Zulassung.",
    "id": 369
  },
  {
    "domain": "sonstiges_recht",
    "question": "Welche Information aus dem Sicherheitsdatenblatt hilft im Notfall nach einem Hautkontakt mit einem ätzenden Stoff?",
    "options": {
      "A": "Der Abschnitt Angaben zum Transport",
      "B": "Der Abschnitt Angaben zur Entsorgung",
      "C": "Der Abschnitt Regulatorische Informationen",
      "D": "Der Abschnitt Erste-Hilfe-Maßnahmen"
    },
    "answer": "D",
    "explanation": "Im Sicherheitsdatenblatt beschreibt der Abschnitt Erste-Hilfe-Maßnahmen das Vorgehen bei Haut- und Augenkontakt sowie Verschlucken. Transport und Entsorgung sind für die Soforthilfe nicht relevant.",
    "id": 370
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Eine Apotheke stellt auf die Verschreibung eines Arztes für einen einzelnen Patienten eine Hydrocortisoncreme her. Wie wird diese Herstellung rechtlich eingeordnet?",
    "options": {
      "A": "Als Defektur, weil die Creme in den Räumen der Apotheke angefertigt und anschließend abgegeben wird",
      "B": "Als Großherstellung, für die eine eigene Herstellungserlaubnis nötig ist",
      "C": "Als Prüfpräparat, das vorab bei der Behörde angezeigt werden muss",
      "D": "Als Rezeptur, also Herstellung eines Arzneimittels im Einzelfall auf Anforderung"
    },
    "answer": "D",
    "explanation": "Eine Rezeptur ist ein Arzneimittel, das in der Apotheke für einen bestimmten Patienten auf ärztliche Verschreibung oder Kundenwunsch hergestellt wird. Die Defektur dagegen wird im Voraus für mehrere Abgaben hergestellt. Eine Herstellungserlaubnis wie in der Industrie ist für die Rezeptur nicht erforderlich.",
    "id": 371
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Wie viele abgabefertige Packungen darf eine Apotheke als Defekturarzneimittel an einem Tag im Voraus herstellen?",
    "options": {
      "A": "Bis zu 100 abgabefertige Packungen an einem Tag",
      "B": "Bis zu 10 Packungen innerhalb einer Woche",
      "C": "Bis zu 500 Packungen innerhalb eines Monats",
      "D": "Bis zu 1000 Packungen innerhalb eines Jahres"
    },
    "answer": "A",
    "explanation": "Die Apothekenbetriebsordnung begrenzt die Defektur mengenmäßig auf bis zu 100 abgabefertige Packungen pro Tag. Die genannten Wochen-, Monats- und Jahresgrenzen gibt es in dieser Form nicht. Wird mehr hergestellt, gilt es als Herstellung im größeren Umfang.",
    "id": 372
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Unter welcher zusätzlichen Voraussetzung darf eine Apotheke ein Arzneimittel als Defektur im Voraus herstellen?",
    "options": {
      "A": "Das Arzneimittel besitzt eine Zulassung des Bundesinstituts für Arzneimittel und Medizinprodukte",
      "B": "Das Arzneimittel wird in der Apotheke regelmäßig ärztlich verschrieben",
      "C": "Ein Großhändler hat die Ausgangsstoffe vorab mit einer Freigabe beliefert",
      "D": "Die Landesbehörde hat die Herstellungsanweisung zuvor schriftlich genehmigt"
    },
    "answer": "B",
    "explanation": "Defekturarzneimittel dürfen im Voraus hergestellt werden, wenn sie in der Apotheke regelmäßig verschrieben werden und dort in Mengen bis zur gesetzlichen Grenze abgegeben werden. Eine Zulassung wird für Defekturen nicht verlangt, auch eine Genehmigung der Herstellungsanweisung durch die Behörde ist nicht vorgesehen.",
    "id": 373
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Bei der Plausibilitätsprüfung einer Rezeptur hat der Apotheker Zweifel an der verschriebenen Dosierung. Wie geht er vor?",
    "options": {
      "A": "Er stellt die Rezeptur her und weist den Patienten bei der Abgabe auf die Dosis hin",
      "B": "Er ändert die Zusammensetzung nach eigenem Ermessen und gibt sie ohne Rückfrage ab",
      "C": "Er klärt den Zweifel vor der Herstellung mit dem Arzt und dokumentiert das Ergebnis",
      "D": "Er leitet die Verschreibung an die Krankenkasse weiter, die über die Herstellung entscheidet"
    },
    "answer": "C",
    "explanation": "Die Plausibilitätsprüfung muss vor der Herstellung abgeschlossen sein. Bleiben Zweifel, ist Rücksprache mit dem Verschreibenden nötig, und das Ergebnis wird dokumentiert. Eigenmächtiges Ändern oder Herstellen trotz Zweifel verletzt die Sorgfaltspflicht.",
    "id": 374
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welcher der folgenden Punkte gehört NICHT zur Plausibilitätsprüfung einer Rezeptur?",
    "options": {
      "A": "Die Prüfung der Dosierung und der Anwendungsdauer der Zubereitung",
      "B": "Die Prüfung der Verträglichkeit der verschriebenen Bestandteile untereinander",
      "C": "Die Prüfung der Applikationsart und der Haltbarkeit der Zubereitung",
      "D": "Die Prüfung, ob für den Wirkstoff ein Rabattvertrag besteht"
    },
    "answer": "D",
    "explanation": "Zur Plausibilitätsprüfung gehören Dosierung, Art der Anwendung, Verträglichkeit der Bestandteile untereinander und die Haltbarkeit. Rabattverträge betreffen die Abgabe von Fertigarzneimitteln und spielen für die pharmazeutische Plausibilität einer Rezeptur keine Rolle.",
    "id": 375
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Die Apotheke bezieht Salicylsäure mit einem Prüfzertifikat des Herstellers. Was gilt für die Eingangsprüfung?",
    "options": {
      "A": "Das Zertifikat ersetzt die Eingangsprüfung, der Stoff wird ohne eigene Kontrolle eingelagert",
      "B": "Das Zertifikat gilt, wenn die Ware über den Großhandel und nicht vom Hersteller kommt",
      "C": "Das Zertifikat wird anerkannt, die Identität jedes Behältnisses muss die Apotheke aber selbst prüfen",
      "D": "Das Zertifikat muss alle drei Jahre bei der zuständigen Behörde erneuert werden"
    },
    "answer": "C",
    "explanation": "Ein Prüfzertifikat eines qualifizierten Herstellers erspart die vollständige analytische Prüfung nach dem Arzneibuch. Die Identität jedes angelieferten Behältnisses muss die Apotheke trotzdem selbst feststellen, zum Beispiel durch Sinnesprüfung und Kennzeichnungskontrolle.",
    "id": 376
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welche Angabe gehört auf das Abgabegefäß einer Rezeptur?",
    "options": {
      "A": "Name und Anschrift der Apotheke sowie Herstellungsdatum und Aufbrauchfrist",
      "B": "Die Chargenbezeichnung des Großhandels und die Zulassungsnummer",
      "C": "Die Telefonnummer der Krankenkasse und der Rabattvertragspartner",
      "D": "Die Arztnummer und die Betriebsstättennummer der verschreibenden Praxis"
    },
    "answer": "A",
    "explanation": "Eine Rezeptur wird mit Apothekenangaben, Name des Patienten, Wirkstoffen nach Art und Menge, Herstellungsdatum, Haltbarkeit oder Aufbrauchfrist und Gebrauchsanweisung gekennzeichnet. Zulassungs- oder Chargennummern des Großhandels gibt es bei einer Rezeptur nicht.",
    "id": 377
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welche Zubereitung ist ohne Zusatz eines Konservierungsmittels am wenigsten lange haltbar?",
    "options": {
      "A": "Eine Vaselinesalbe ohne Wasseranteil",
      "B": "Eine wasserhaltige Creme vom Typ Öl-in-Wasser",
      "C": "Ein trockenes Pulvergemisch im dicht schließenden Gefäß",
      "D": "Eine wasserfreie ölige Lösung in Braunglas"
    },
    "answer": "B",
    "explanation": "Wasserhaltige Zubereitungen bieten Mikroorganismen einen guten Nährboden und sind deshalb ohne Konservierung nur kurz haltbar. Wasserfreie Salben, Öle und trockene Pulver sind deutlich weniger anfällig.",
    "id": 378
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Benzalkoniumchlorid soll in eine Creme mit dem anionischen Emulgator Natriumlaurylsulfat eingearbeitet werden. Welches Problem tritt auf?",
    "options": {
      "A": "Beide Stoffe oxidieren zu einem gefärbten Chinon, die Creme verfärbt sich dunkel und riecht stechend",
      "B": "Das Tensid fällt als freie Base aus, sobald der pH der wässrigen Phase über 7 liegt",
      "C": "Die Creme wird durch die Reaktion stark lipophil und trennt sich in zwei Phasen",
      "D": "Kationisches Tensid und anionischer Emulgator bilden einen Komplex, die Wirkung geht verloren"
    },
    "answer": "D",
    "explanation": "Kationische Stoffe wie Benzalkoniumchlorid sind mit anionischen Emulgatoren inkompatibel, weil sich Ionenpaare bilden. Die desinfizierende oder wirksame Komponente wird dadurch inaktiviert. Für solche Wirkstoffe nimmt man nichtionische oder kationische Grundlagen.",
    "id": 379
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Eine Salicylsäuresalbe wird mit einem Metallspatel angerührt und färbt sich violett. Was ist die wahrscheinliche Ursache?",
    "options": {
      "A": "Die phenolische Hydroxygruppe bildet mit Eisen(III) einen farbigen Komplex",
      "B": "Salicylsäure wird durch Licht und Luftsauerstoff zu einem farbigen Chinon oxidiert",
      "C": "Eisenionen katalysieren die Hydrolyse der Säure zu Essigsäure und Phenol",
      "D": "Eisen reduziert die Carboxylgruppe der Säure zum Aldehyd"
    },
    "answer": "A",
    "explanation": "Phenole bilden mit Eisen(III) farbige Komplexe, bei Salicylsäure violett. Das ist auch die Grundlage einer klassischen Identitätsreaktion. Deshalb vermeidet man bei Salicylsäure Eisenspatel und verwendet Kunststoff oder Edelstahl.",
    "id": 380
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Für 100 g einer 2-prozentigen (m/m) Salicylsäure-Vaseline wird die benötigte Wirkstoffmenge berechnet. Wie viel Salicylsäure wird eingewogen?",
    "options": {
      "A": "0,2 g Salicylsäure",
      "B": "2,0 g Salicylsäure",
      "C": "20 g Salicylsäure",
      "D": "2,5 g Salicylsäure"
    },
    "answer": "B",
    "explanation": "2 Prozent von 100 g sind 2 g. Die Grundlage besteht dann aus den restlichen 98 g Vaseline. Wer 0,2 g oder 20 g wählt, verschiebt das Komma, wer 2,5 g wählt, rechnet auf die Grundlage statt auf die Gesamtmenge.",
    "id": 381
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Es sollen 250 g einer 0,5-prozentigen (m/m) Hydrocortison-Creme hergestellt werden. Wie viel Hydrocortison wird benötigt?",
    "options": {
      "A": "0,125 g Hydrocortison",
      "B": "12,5 g Hydrocortison",
      "C": "1,25 g Hydrocortison",
      "D": "2,5 g Hydrocortison"
    },
    "answer": "C",
    "explanation": "250 g mal 0,005 ergibt 1,25 g. Die übrigen 248,75 g entfallen auf die Cremegrundlage. Bei Kommaverschiebungen sollte man immer die Größenordnung prüfen: Ein halbes Prozent von 250 g liegt knapp über einem Gramm.",
    "id": 382
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Verschrieben sind 50 g Salbe mit 0,1 Prozent (m/m) Triamcinolonacetonid. Wie viele Milligramm Wirkstoff werden eingewogen?",
    "options": {
      "A": "5 mg",
      "B": "500 mg",
      "C": "100 mg",
      "D": "50 mg"
    },
    "answer": "D",
    "explanation": "0,1 Prozent von 50 g sind 0,05 g, das entspricht 50 mg. Weil so kleine Mengen nicht genau abwägbar sind, arbeitet man in der Praxis mit einer Verreibung oder Stammlösung.",
    "id": 383
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Aus einer 5-prozentigen und einer 20-prozentigen Salbe sollen 300 g einer 10-prozentigen Salbe gemischt werden. Wie viel der 20-prozentigen Salbe wird verwendet?",
    "options": {
      "A": "100 g der 20-prozentigen Salbe",
      "B": "200 g der 20-prozentigen Salbe",
      "C": "150 g der 20-prozentigen Salbe",
      "D": "75 g der 20-prozentigen Salbe"
    },
    "answer": "A",
    "explanation": "Nach dem Mischungskreuz stehen 10 minus 5 gleich 5 Teile der starken Salbe und 20 minus 10 gleich 10 Teile der schwachen Salbe im Verhältnis 5 zu 10. Das sind 15 Teile, ein Teil entspricht 20 g. Also 100 g der 20-prozentigen und 200 g der 5-prozentigen Salbe.",
    "id": 384
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Aus einer 10-prozentigen Stammsalbe sollen 50 g einer 2-prozentigen Salbe mit der Grundlage hergestellt werden. Welche Mengen werden gemischt?",
    "options": {
      "A": "5 g Stammsalbe und 45 g Grundlage",
      "B": "20 g Stammsalbe und 30 g Grundlage",
      "C": "10 g Stammsalbe und 40 g Grundlage",
      "D": "2 g Stammsalbe und 48 g Grundlage"
    },
    "answer": "C",
    "explanation": "Der Verdünnungsfaktor ist 10 zu 2, also 5. Ein Fünftel von 50 g sind 10 g Stammsalbe. Die Grundlage ergänzt auf 40 g. Prüfung: 10 g mal 0,10 gleich 1 g Wirkstoff, geteilt durch 50 g ergibt 2 Prozent.",
    "id": 385
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Wie viel 96-prozentiges (m/m) Ethanol und wie viel Wasser werden für 100 g Ethanol 70 Prozent (m/m) benötigt?",
    "options": {
      "A": "Etwa 70,0 g Ethanol 96 Prozent und 30,0 g Wasser",
      "B": "Etwa 72,9 g Ethanol 96 Prozent und 27,1 g Wasser",
      "C": "Etwa 67,2 g Ethanol 96 Prozent und 32,8 g Wasser",
      "D": "Etwa 76,8 g Ethanol 96 Prozent und 23,2 g Wasser"
    },
    "answer": "B",
    "explanation": "Die benötigte Ethanolmasse beträgt 70 geteilt durch 96 mal 100 g, also etwa 72,9 g. Der Rest bis 100 g ist Wasser mit 27,1 g. Massenprozent und Volumenprozent dürfen nicht vermischt werden, weil sich Ethanol und Wasser beim Mischen zusammenziehen.",
    "id": 386
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Für 30 Kapseln mit je 5 mg Wirkstoff wird eine Verreibung 1 plus 9 (10 Prozent Wirkstoff) verwendet. Wie viel Verreibung wird für den Wirkstoffgehalt insgesamt abgewogen?",
    "options": {
      "A": "0,15 g Verreibung",
      "B": "15 g Verreibung",
      "C": "0,5 g Verreibung",
      "D": "1,5 g Verreibung"
    },
    "answer": "D",
    "explanation": "Der Gesamtbedarf beträgt 30 mal 5 mg gleich 150 mg Wirkstoff. Bei 10 Prozent Wirkstoff in der Verreibung braucht man das Zehnfache, also 1500 mg gleich 1,5 g. Der Füllstoff der Verreibung füllt die Kapseln mit auf.",
    "id": 387
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Es werden 200 ml einer Natriumchlorid-Lösung 3 Prozent (m/V) verschrieben. Wie viel Natriumchlorid wird eingewogen?",
    "options": {
      "A": "0,6 g Natriumchlorid",
      "B": "6 g Natriumchlorid",
      "C": "60 g Natriumchlorid",
      "D": "3 g Natriumchlorid"
    },
    "answer": "B",
    "explanation": "3 Prozent (m/V) bedeuten 3 g in 100 ml. Für 200 ml sind es 6 g. Das Wasser wird anschließend auf das Endvolumen aufgefüllt, es werden nicht 200 ml zugesetzt.",
    "id": 388
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Von einer 20-prozentigen (m/m) Harnstoff-Creme werden 500 g hergestellt. Wie viel Harnstoff wird gebraucht?",
    "options": {
      "A": "100 g Harnstoff",
      "B": "10 g Harnstoff",
      "C": "20 g Harnstoff",
      "D": "250 g Harnstoff"
    },
    "answer": "A",
    "explanation": "20 Prozent von 500 g sind 100 g. Harnstoff löst sich in der wässrigen Phase, er wird deshalb zuerst im Wasseranteil gelöst und dann eingearbeitet.",
    "id": 389
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Eine O/W-Creme besteht zu 65 Prozent aus Wasser. Wie viel Wasser enthalten 200 g dieser Creme?",
    "options": {
      "A": "65 g Wasser",
      "B": "13 g Wasser",
      "C": "130 g Wasser",
      "D": "30 g Wasser"
    },
    "answer": "C",
    "explanation": "200 g mal 0,65 ergibt 130 g. Der hohe Wasseranteil erklärt, warum solche Cremes konserviert oder nur kurz aufgebraucht werden müssen.",
    "id": 390
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Für 100 g Zinkoxid-Paste mit 25 Prozent (m/m) Zinkoxid soll die Grundlage berechnet werden. Wie viel Grundlage wird verarbeitet?",
    "options": {
      "A": "25 g Grundlage",
      "B": "100 g Grundlage",
      "C": "75 g Grundlage",
      "D": "125 g Grundlage"
    },
    "answer": "C",
    "explanation": "Von 100 g Gesamtmasse entfallen 25 g auf das Zinkoxid, der Rest sind 75 g Grundlage. Der Wirkstoff wird nicht zusätzlich zur Gesamtmenge gegeben.",
    "id": 391
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Es werden 20 g Salbe mit 5 Prozent Wirkstoff A und 2 Prozent Wirkstoff B verschrieben. Wie viel Grundlage wird benötigt?",
    "options": {
      "A": "19,4 g Grundlage",
      "B": "17,0 g Grundlage",
      "C": "20,0 g Grundlage",
      "D": "18,6 g Grundlage"
    },
    "answer": "D",
    "explanation": "Wirkstoff A beträgt 1,0 g, Wirkstoff B 0,4 g, zusammen 1,4 g. Die Grundlage ergänzt auf 20 g, also 18,6 g. Wer nur einen Wirkstoff abzieht, erhält 19,4 g oder 19,0 g.",
    "id": 392
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Aus einer Stammlösung mit 1 Prozent Wirkstoff sollen 50 ml einer Lösung mit 0,1 Prozent hergestellt werden. Welche Mengen werden benötigt?",
    "options": {
      "A": "5 ml Stammlösung, aufgefüllt auf 50 ml mit Lösungsmittel",
      "B": "10 ml Stammlösung, aufgefüllt auf 50 ml mit Lösungsmittel",
      "C": "0,5 ml Stammlösung, aufgefüllt auf 50 ml mit Lösungsmittel",
      "D": "5 ml Stammlösung, zusätzlich 50 ml Lösungsmittel"
    },
    "answer": "A",
    "explanation": "Der Verdünnungsfaktor beträgt 10, also ein Zehntel von 50 ml gleich 5 ml Stammlösung. Es wird auf das Endvolumen aufgefüllt. Die Prüfung ergibt 5 ml mal 1 Prozent gleich 0,05 g in 50 ml, das sind 0,1 Prozent.",
    "id": 393
  },
  {
    "domain": "rezeptur_defektur",
    "question": "20 g einer 5-prozentigen Salbe werden mit 30 g einer 10-prozentigen Salbe vermischt. Welchen Wirkstoffgehalt hat die Mischung?",
    "options": {
      "A": "7,5 Prozent",
      "B": "8 Prozent",
      "C": "6 Prozent",
      "D": "10 Prozent"
    },
    "answer": "B",
    "explanation": "In 20 g sind 1 g Wirkstoff, in 30 g sind 3 g Wirkstoff, zusammen 4 g in 50 g. Das ergibt 8 Prozent. Der einfache Mittelwert 7,5 Prozent ist falsch, weil die Mengen verschieden sind.",
    "id": 394
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Für 24 Kapseln mit je 100 mg Wirkstoff und einer Füllmasse von 300 mg je Kapsel soll die Menge an Füllstoff berechnet werden. Wie viel Füllstoff wird insgesamt benötigt?",
    "options": {
      "A": "4,8 g Füllstoff",
      "B": "7,2 g Füllstoff",
      "C": "2,4 g Füllstoff",
      "D": "4,0 g Füllstoff"
    },
    "answer": "A",
    "explanation": "Die Gesamtmasse beträgt 24 mal 300 mg gleich 7,2 g. Der Wirkstoff macht 24 mal 100 mg gleich 2,4 g aus, es verbleiben 4,8 g Füllstoff. Dabei bleibt die Dichte der Stoffe unberücksichtigt.",
    "id": 395
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welche Salbengrundlage ist hydrophil?",
    "options": {
      "A": "Weißes Vaselin, das Wasser praktisch nicht aufnimmt",
      "B": "Wollwachsalkoholsalbe, die Wasser in einer lipophilen Phase bindet",
      "C": "Macrogolsalbe, die sich mit Wasser mischen und abwaschen lässt",
      "D": "Hartfett, das bei Körpertemperatur schmilzt und lipophil bleibt"
    },
    "answer": "C",
    "explanation": "Macrogolsalben bestehen aus wasserlöslichen Polyethylenglycolen und sind hydrophil. Vaselin und Hartfett sind lipophil, Wollwachsalkoholsalbe ist amphiphil, also als Absorptionsgrundlage zur Wasseraufnahme geeignet.",
    "id": 396
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Bei einer Creme handelt es sich um ein Zweiphasensystem. Welche Aussage über eine Öl-in-Wasser-Creme trifft zu?",
    "options": {
      "A": "Die äußere Phase ist ölig, die Creme zieht schlecht in die Haut ein",
      "B": "Die Creme enthält kein Wasser und ist daher gut haltbar",
      "C": "Die Creme ist ein Einphasensystem mit gelöstem Wirkstoff",
      "D": "Die äußere Phase ist wässrig, die Creme lässt sich mit Wasser abwaschen"
    },
    "answer": "D",
    "explanation": "Bei O/W-Cremes ist die Ölphase fein in der wässrigen verteilt. Die Creme ist wasserabwaschbar und kühlend. Wegen des Wassers ist sie anfällig für mikrobielle Verunreinigung.",
    "id": 397
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welche Zubereitung zählt zu den lipophilen Salben?",
    "options": {
      "A": "Ein Gel aus Carbomer, Wasser und Glycerol",
      "B": "Eine Paste auf Vaselinebasis ohne Wasseranteil",
      "C": "Eine Creme mit 70 Prozent Wasseranteil und Emulgator",
      "D": "Eine Lösung von Natriumchlorid in gereinigtem Wasser"
    },
    "answer": "B",
    "explanation": "Lipophile Salben bestehen aus Fetten, Ölen und Vaselin. Gele aus Carbomer sind hydrophil, Cremes sind Emulsionen mit hohem Wasseranteil.",
    "id": 398
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welche Angabe gehört zu einer vollständigen Herstellungsanweisung für eine Defektur?",
    "options": {
      "A": "Name des Arztes, Name des Patienten, das Ausstellungsdatum und die Praxisanschrift",
      "B": "Die Wirkstoffmenge in Milligramm je Packung und der Preis der Ausgangsstoffe",
      "C": "Zusammensetzung, Arbeitsschritte, Geräte, Verpackung, Kennzeichnung und Haltbarkeit",
      "D": "Die Rabattvertragsnummer und der Abrechnungsweg der Krankenkasse"
    },
    "answer": "C",
    "explanation": "Die Herstellungsanweisung beschreibt reproduzierbar, wie das Arzneimittel hergestellt wird: Zusammensetzung, Ausgangsstoffe, Arbeitsschritte, Geräte, Verpackung, Kennzeichnung, Haltbarkeit und vorgesehene Prüfungen. Arzt- und Patientendaten gehören nicht dazu.",
    "id": 399
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Eine Apotheke möchte eine Rezeptur mit Wirkstoff und Grundlage aus dem Neuen Rezeptur-Formularium herstellen. Welche Aussage ist richtig?",
    "options": {
      "A": "Die Vorschrift ist zugelassen, daher entfällt die Plausibilitätsprüfung der Apotheke",
      "B": "Die Vorschrift ist ein Standard, muss aber auf Plausibilität geprüft werden",
      "C": "Die Vorschrift gilt als Fertigarzneimittel mit eigener Zulassungsnummer des Instituts",
      "D": "Die Vorschrift ist für Krankenhausapotheken vorgesehen"
    },
    "answer": "B",
    "explanation": "Das Neue Rezeptur-Formularium liefert geprüfte Standardvorschriften. Sie entlasten die Plausibilitätsprüfung, ersetzen sie aber nicht. Dokumentation und Kennzeichnung bleiben Pflicht der Apotheke.",
    "id": 400
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welches Primärpackmittel eignet sich besonders für eine lichtempfindliche Lösung?",
    "options": {
      "A": "Ein klares Kunststoffgefäß",
      "B": "Ein transparentes Glas mit Schraubdeckel",
      "C": "Ein farbloses Polyethylen-Gefäß",
      "D": "Ein Braunglasgefäß mit dichtem Verschluss"
    },
    "answer": "D",
    "explanation": "Lichtempfindliche Wirkstoffe wie viele Lösungen werden in Braunglas oder einem lichtundurchlässigen Behältnis abgegeben. Transparente Gefäße lassen UV-Licht durch und beschleunigen den Abbau.",
    "id": 401
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welche Aussage zur Dokumentation einer Rezeptur trifft zu?",
    "options": {
      "A": "Ein Herstellungsprotokoll mit Einwaagen, Chargen und Prüfergebnis wird geführt",
      "B": "Eine Dokumentation ist bei verschreibungspflichtigen Wirkstoffen erforderlich, sonst freiwillig",
      "C": "Die Dokumentation erfolgt erst, wenn der Patient danach fragt",
      "D": "Die Dokumentation übernimmt die Krankenkasse bei der Abrechnung"
    },
    "answer": "A",
    "explanation": "Für jede Rezeptur wird ein Herstellungsprotokoll angelegt, das Ausgangsstoffe mit Charge, Einwaagen, Herstellungsdatum und die Plausibilitätsprüfung enthält. Das gilt unabhängig davon, ob der Wirkstoff verschreibungspflichtig ist.",
    "id": 402
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Eine Rezeptur wird aus einer Fertigarzneimittel-Creme und einem Wirkstoffpulver hergestellt. Was ist bei der Haltbarkeit zu beachten?",
    "options": {
      "A": "Das Verfalldatum der Fertigarzneimittel-Creme gilt unverändert auch für die neue Zubereitung",
      "B": "Das Verfalldatum des Fertigarzneimittels gilt als Obergrenze, meist wird kürzer festgelegt",
      "C": "Die Haltbarkeit wird frei auf zwei Jahre festgelegt",
      "D": "Die Haltbarkeit richtet sich nach dem Preis der Zutaten"
    },
    "answer": "B",
    "explanation": "Beim Verarbeiten eines Fertigarzneimittels wird dessen Stabilität verändert. Die Haltbarkeit der Rezeptur darf das Verfalldatum des Ausgangsprodukts nicht überschreiten und wird meist kürzer festgelegt.",
    "id": 403
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welche Prüfung muss der Apotheker bei einer Defektur zusätzlich zur Rezeptur durchführen?",
    "options": {
      "A": "Eine Zulassungsprüfung durch das zuständige Landesamt vor der Abgabe",
      "B": "Eine Prüfung der Wirtschaftlichkeit durch die Krankenkasse",
      "C": "Die Prüfung von Identität, Gehalt und Aussehen der hergestellten Charge",
      "D": "Eine klinische Prüfung an einer Patientengruppe"
    },
    "answer": "C",
    "explanation": "Defekturarzneimittel werden als Charge hergestellt und müssen vor der Abgabe in geeignetem Umfang geprüft werden. Eine Zulassungs- oder klinische Prüfung wird nicht gefordert.",
    "id": 404
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Für eine Zäpfchencharge gilt: 1 g Wirkstoff verdrängt 0,7 g Grundmasse. Die Charge enthält 3 g Wirkstoff. Um wie viel verringert sich die benötigte Grundmasse gegenüber Zäpfchen ohne Wirkstoff?",
    "options": {
      "A": "Um 2,1 g",
      "B": "Um 3,0 g",
      "C": "Um 4,3 g",
      "D": "Um 0,7 g"
    },
    "answer": "A",
    "explanation": "Der Wirkstoff nimmt Raum ein, den die Grundmasse nicht mehr füllt. Bei 3 g Wirkstoff und einem Verdrängungsfaktor von 0,7 g Grundmasse je Gramm sind 3 mal 0,7 gleich 2,1 g Grundmasse einzusparen.",
    "id": 405
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welche Aussage zum Ausgangsstoff Wasser in Rezepturen ist richtig?",
    "options": {
      "A": "Frisches Leitungswasser nach kurzem Abkochen genügt für alle Zubereitungen",
      "B": "Destilliertes Wasser aus dem Baumarkt ist ohne Prüfung ausreichend",
      "C": "Stilles Mineralwasser aus der Flasche ist ein zulässiger Ersatz",
      "D": "Gereinigtes Wasser nach Arzneibuch, für Parenteralia Wasser für Injektionszwecke"
    },
    "answer": "D",
    "explanation": "Für Rezepturen wird Wasser in der vom Arzneibuch geforderten Qualität eingesetzt. Gereinigtes Wasser ist üblich, Parenteralia benötigen Wasser für Injektionszwecke. Leitungswasser ist nicht geeignet.",
    "id": 406
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welche Eigenschaft hat Wollwachsalkoholsalbe als Grundlage?",
    "options": {
      "A": "Sie ist wasserfrei und kann kein Wasser aufnehmen, ohne zu zerfallen",
      "B": "Sie bildet mit Wasser eine Öl-in-Wasser-Creme, die sich abwaschen lässt",
      "C": "Sie besteht aus Macrogolen und ist wasserlöslich",
      "D": "Sie nimmt Wasser auf und bildet eine Wasser-in-Öl-Emulsion"
    },
    "answer": "D",
    "explanation": "Wollwachsalkoholsalbe ist eine Absorptionsgrundlage. Der Emulgator Wollwachsalkohol erlaubt die Aufnahme von Wasser unter Bildung einer W/O-Emulsion.",
    "id": 407
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Eine Verschreibung lautet auf 20 Gramm Salbe, enthält aber keine Angabe zur Grundlage. Wie verfährt die Apotheke?",
    "options": {
      "A": "Sie nimmt eine Grundlage aus dem Vorrat, die ihr passend erscheint, und gibt ab",
      "B": "Sie lehnt die Herstellung ohne Begründung ab und schickt den Patienten weg",
      "C": "Sie fragt beim Arzt nach und dokumentiert die gewählte Grundlage",
      "D": "Sie ergänzt die Verschreibung nachträglich mit dem Namen des Arztes"
    },
    "answer": "C",
    "explanation": "Fehlt die Grundlage, ist die Verschreibung unvollständig. Der Apotheker klärt sie mit dem Arzt und dokumentiert die gewählte Grundlage. Die Verordnung nachträglich zu verändern ist nur zulässig, wenn der Arzt zugestimmt hat.",
    "id": 408
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welche Folge hat die Verwendung einer abgelaufenen Rezeptursubstanz?",
    "options": {
      "A": "Der Stoff darf erst nach erneuter Prüfung nach Arzneibuch eingesetzt werden",
      "B": "Der Stoff bleibt verwendbar, wenn Farbe und Geruch unverändert sind",
      "C": "Der Stoff wird bis zu zwei Jahre nach Ablauf unverändert weiterverwendet",
      "D": "Der Stoff darf auf ausdrücklichen Wunsch des Arztes trotzdem eingesetzt werden"
    },
    "answer": "A",
    "explanation": "Ausgangsstoffe haben eine Aufbrauchsfrist. Abgelaufene Ware darf nur nach einer erneuten, vollständigen Prüfung nach Arzneibuch weiterverwendet werden. Eine Sinnesprüfung allein genügt dafür nicht.",
    "id": 409
  },
  {
    "domain": "rezeptur_defektur",
    "question": "In welcher Situation ist eine Rezeptur trotz vorhandenem Fertigarzneimittel zulässig?",
    "options": {
      "A": "Wenn die Herstellung für die Apotheke wirtschaftlich günstiger wäre als der Einkauf des Fertigarzneimittels",
      "B": "Wenn kein geeignetes Fertigarzneimittel existiert oder der Arzt eine besondere Zusammensetzung verordnet",
      "C": "Wenn der Patient die Herstellung wünscht, ohne dass ein Arzt beteiligt ist und eine Verordnung vorliegt",
      "D": "Wenn die Apotheke den Vorrat an Ausgangsstoffen abbauen möchte"
    },
    "answer": "B",
    "explanation": "Die Herstellung einer Rezeptur ist begründet, wenn es kein geeignetes Fertigarzneimittel gibt oder die ärztliche Verordnung eine individuelle Dosis oder Zusammensetzung verlangt. Wirtschaftliche Gründe allein genügen nicht.",
    "id": 410
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welche Aussage zur Herstellung steriler Zubereitungen in der Apotheke trifft zu?",
    "options": {
      "A": "Sie erfordert geeignete Räume, Ausstattung und besondere Qualifikation",
      "B": "Sie ist am Handverkaufstisch der Offizin möglich, wenn die Hände desinfiziert sind",
      "C": "Sie benötigt keine besondere Raumausstattung, wenn mit Handschuhen gearbeitet wird",
      "D": "Sie ist erlaubt, wenn der Patient sie ausdrücklich verlangt"
    },
    "answer": "A",
    "explanation": "Sterile Herstellung stellt hohe Anforderungen an Räume, Geräte, Hygiene und Personal. Eine einfache Händedesinfektion im Verkaufsraum genügt nicht.",
    "id": 411
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Bei einer Augentropfen-Rezeptur ist neben Sterilität eine weitere Anforderung besonders wichtig. Welche?",
    "options": {
      "A": "Hohe Viskosität durch Paraffinzusatz",
      "B": "Hohe Dichte durch Zuckerzusatz",
      "C": "Hoher Alkoholgehalt zur Konservierung",
      "D": "Isotonie und ein verträglicher pH-Wert"
    },
    "answer": "D",
    "explanation": "Augentropfen sollen steril, annähernd isoton und im verträglichen pH-Bereich liegen, damit sie nicht reizen. Alkohol und starke Duftstoffe sind am Auge ungeeignet.",
    "id": 412
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welche Konzentration entspricht der Verdünnung 1 zu 1000 (m/V)?",
    "options": {
      "A": "1 Prozent, also 1 g in 100 ml",
      "B": "0,01 Prozent, also 1 g in 10000 ml",
      "C": "0,1 Prozent, also 1 g in 1000 ml",
      "D": "10 Prozent, also 10 g in 100 ml"
    },
    "answer": "C",
    "explanation": "1 zu 1000 bedeutet 1 g in 1000 ml, das sind 0,1 g je 100 ml, also 0,1 Prozent. In der Rezeptur werden Verdünnungsangaben häufig so geschrieben.",
    "id": 413
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Wie viel Wirkstoff enthält 1 ml einer Lösung 1 zu 10000 (m/V)?",
    "options": {
      "A": "1 mg",
      "B": "0,1 mg",
      "C": "0,01 mg",
      "D": "10 mg"
    },
    "answer": "B",
    "explanation": "1 zu 10000 bedeutet 1 g in 10000 ml. Das ergibt 0,1 mg je Milliliter. Die Angabe wird zum Beispiel bei Adrenalin-Verdünnungen verwendet.",
    "id": 414
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welche Grundlage ist für eine nässende, stark exsudative Hautstelle am besten geeignet?",
    "options": {
      "A": "Eine fette Salbe, die die Haut abdichtet und Wärme staut",
      "B": "Eine hydrophile Zubereitung wie Gel oder Lotion",
      "C": "Ein Paraffinverband mit Okklusionswirkung",
      "D": "Eine Vaselinesalbe mit Zusatz von Lanolin"
    },
    "answer": "B",
    "explanation": "Bei nässenden Hautzuständen sind wasserhaltige, kühlende Zubereitungen sinnvoll. Fette Salben dichten die Haut ab, stauen Feuchtigkeit und verschlechtern oft das Bild.",
    "id": 415
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welche Zubereitung bietet den höchsten Okklusionseffekt auf der Haut?",
    "options": {
      "A": "Eine Lotion mit hohem Wasseranteil",
      "B": "Ein wässriges Gel",
      "C": "Eine lipophile Salbe wie Vaselin",
      "D": "Eine Öl-in-Wasser-Creme mit niedrigem Fettanteil"
    },
    "answer": "C",
    "explanation": "Lipophile Salben bilden einen Film auf der Haut und verhindern die Wasserabgabe. Dadurch dringt der Wirkstoff besser ein, die Haut wird aber nicht belüftet.",
    "id": 416
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welche Beobachtung beim Anrühren einer Creme weist auf eine Instabilität der Emulsion hin?",
    "options": {
      "A": "Eine leichte Eigenfärbung durch den Wirkstoff nach dem Anrühren",
      "B": "Ein kühlendes Gefühl beim Auftragen auf die Haut",
      "C": "Eine glatte und gleichmäßige Textur der Creme",
      "D": "Phasentrennung oder Ausschwitzen von Wasser"
    },
    "answer": "D",
    "explanation": "Eine stabile Emulsion bleibt homogen. Absetzen, Wasserperlen oder Ölfilm zeigen die Entmischung an. Glatte Textur und Kühleffekt sind normale Eigenschaften.",
    "id": 417
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Wie wird bei der Rezeptur eine kleine Wirkstoffmenge unter 50 mg am besten genau dosiert?",
    "options": {
      "A": "Über eine Verreibung mit Füllstoff oder eine Stammlösung",
      "B": "Durch Abschätzen mit der Spatelspitze nach Augenmaß",
      "C": "Durch Abwägen auf der Handwaage unter Beachtung der Fehlergrenze",
      "D": "Durch Einwaage der doppelten Menge und Weglassen der Hälfte"
    },
    "answer": "A",
    "explanation": "Sehr kleine Mengen sind auf Apothekenwaagen nicht genau abzuwägen. Verreibungen und Stammlösungen erlauben eine genaue Dosierung. Abschätzen ist nicht zulässig.",
    "id": 418
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welches Gerät wird zur Prüfung der Masse der Rezeptureinwaage verwendet?",
    "options": {
      "A": "Eine Haushaltswaage mit digitaler Anzeige und Tara-Funktion",
      "B": "Eine geprüfte Analysen- oder Feinwaage",
      "C": "Eine Briefwaage mit Ziffernanzeige",
      "D": "Ein Messzylinder für Flüssigkeiten"
    },
    "answer": "B",
    "explanation": "Waagen für Rezepturen müssen die geforderte Genauigkeit liefern und regelmäßig geprüft werden. Haushalts- und Briefwaagen erfüllen diese Anforderung nicht.",
    "id": 419
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welche Aussage zum Wirkstoff Hydrocortison in Rezepturen auf der Gesichtshaut ist richtig?",
    "options": {
      "A": "Starke Glucocorticoide sind im Gesicht wegen der guten Aufnahme erste Wahl",
      "B": "Glucocorticoide dürfen auf der Gesichtshaut aus rechtlichen Gründen nicht angewendet werden, auch nicht kurzzeitig",
      "C": "Die Wirkstärke ist für die Hautregion unerheblich, entscheidend ist die Grundlage",
      "D": "Schwache Glucocorticoide sind kurzzeitig im Gesicht möglich, stärkere werden dort vermieden"
    },
    "answer": "D",
    "explanation": "Die Gesichtshaut ist dünn und nimmt Glucocorticoide stark auf. Dort werden schwach wirksame Präparate kurz eingesetzt, starke bergen Atrophie- und Teleangiektasie-Risiko.",
    "id": 420
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Was bedeutet die Abkürzung NRF im Zusammenhang mit der Rezeptur?",
    "options": {
      "A": "Neues Rezeptur-Formularium, eine Sammlung von Standardrezepturen",
      "B": "Nationales Register für Fertigarzneimittel und deren Hersteller",
      "C": "Normiertes Rezeptformular für Kassenrezepte in der Apotheke",
      "D": "Neues Regelwerk für Fertigarzneimittel und deren Zulassung"
    },
    "answer": "A",
    "explanation": "Das NRF ist ein Standardwerk für Apotheken mit geprüften Rezepturvorschriften einschließlich Plausibilitäts- und Stabilitätshinweisen.",
    "id": 421
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Wer trägt die Verantwortung für die Qualität einer Rezeptur?",
    "options": {
      "A": "Der Großhändler, der die Ausgangsstoffe geliefert hat",
      "B": "Der Arzt, der die Rezeptur verschrieben hat",
      "C": "Der Apothekenleiter, der die Herstellung beaufsichtigt und freigibt",
      "D": "Der Pharmazeutisch-technische Assistent, der sie angerührt hat"
    },
    "answer": "C",
    "explanation": "Der Apothekenleiter trägt die Gesamtverantwortung für die Herstellung und kann Aufgaben an Mitarbeiter delegieren. Er haftet nicht dadurch weniger.",
    "id": 422
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welche Aussage zur Verwendung von Ausgangsstoffen für die Rezeptur ist korrekt?",
    "options": {
      "A": "Lebensmittelqualität genügt, wenn der Preis günstig ist und die Ware bei Sichtprüfung sauber wirkt",
      "B": "Die Stoffe müssen arzneibuchkonform sein und mit Zertifikat oder eigener Prüfung belegt werden",
      "C": "Das Etikett des Herstellers ohne Zertifikat reicht für die Verwendung aus",
      "D": "Reagenzien für Laborzwecke gelten als gleichwertig"
    },
    "answer": "B",
    "explanation": "Ausgangsstoffe für Arzneimittel müssen arzneibuchkonform sein. Lebensmittel- oder Laborqualität ist nicht ausreichend, ein Etikett belegt keine Qualität.",
    "id": 423
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welche Folge hat es, wenn bei der Herstellung einer Rezeptur eine Dosierung abweichend vom Arzt gewählt wird?",
    "options": {
      "A": "Der Apotheker passt Dosen nach eigenem Ermessen an, wenn er es für sinnvoll hält",
      "B": "Die Abweichung wird bei der Abgabe mündlich erwähnt",
      "C": "Eine Abweichung ist nur nach Rücksprache mit dem Arzt zulässig",
      "D": "Die Abweichung ist erlaubt, wenn die Apotheke damit Ausgangsstoffe spart"
    },
    "answer": "C",
    "explanation": "Dosierungsänderungen gehören in ärztliche Verantwortung. Bei Bedenken ist Rücksprache notwendig, und das Ergebnis wird dokumentiert.",
    "id": 424
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welche Maßnahme erhöht die Haltbarkeit einer unkonservierten, wasserhaltigen Rezeptur?",
    "options": {
      "A": "Kühle Lagerung und kurze Aufbrauchfrist im Spenderbehältnis",
      "B": "Lagerung bei Raumtemperatur im offenen Tiegel mit häufigem Zugriff",
      "C": "Aufbewahrung im Badezimmer mit häufigem Öffnen",
      "D": "Nachträgliche Zugabe von Wasser zum Strecken"
    },
    "answer": "A",
    "explanation": "Kühle Lagerung und Spender (statt Tiegel) verringern die mikrobielle Belastung. Eine kurze Aufbrauchfrist ergänzt dies.",
    "id": 425
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welche Beschreibung entspricht einer Suspension in der Rezeptur?",
    "options": {
      "A": "Eine klare Lösung ohne Bodensatz, die vor Gebrauch nicht geschüttelt werden muss",
      "B": "Eine Mischung zweier nicht mischbarer Flüssigkeiten mit Emulgator",
      "C": "Eine feste Lösung des Wirkstoffs in Wachs",
      "D": "Fein verteilte, unlösliche Feststoffe in Flüssigkeit, vor Gebrauch zu schütteln"
    },
    "answer": "D",
    "explanation": "Eine Suspension enthält ungelöste Feststoffe in Flüssigkeit und muss vor jeder Anwendung aufgeschüttelt werden. Zwei nicht mischbare Flüssigkeiten bilden eine Emulsion.",
    "id": 426
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welche Maßnahme senkt das Risiko von Kreuzkontamination bei der Rezepturherstellung?",
    "options": {
      "A": "Mehrere Rezepturen mit ähnlichen Wirkstoffen nebeneinander am selben Platz herstellen",
      "B": "Geräte erst am Ende der Arbeitswoche reinigen",
      "C": "Dieselben Spatel für alle Wirkstoffe über den Tag benutzen",
      "D": "Reinigung zwischen den Herstellungen und getrennte Arbeitsmittel"
    },
    "answer": "D",
    "explanation": "Sorgfältige Reinigung, saubere Arbeitsmittel und eindeutige Beschriftung verhindern, dass Wirkstoffreste in andere Zubereitungen gelangen.",
    "id": 427
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Wie wird eine Rezeptur für ein Kind plausibilitätsgeprüft?",
    "options": {
      "A": "Dosis, Hilfsstoffe und Anwendungsart werden altersgerecht geprüft",
      "B": "Die Erwachsenendosis wird bei Kindern pauschal halbiert und ohne weitere Prüfung hergestellt",
      "C": "Hilfsstoffe sind bei Kindern unproblematisch, es zählt der Wirkstoff",
      "D": "Eine gesonderte Prüfung ist bei Kindern entbehrlich, wenn der Arzt es verordnet hat"
    },
    "answer": "A",
    "explanation": "Kinder reagieren auf manche Hilfsstoffe und Wirkstoffe empfindlich. Dosis nach Körpergewicht oder -fläche und kritische Hilfsstoffe gehören zur Prüfung.",
    "id": 428
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Welche Information muss der Apotheker bei der Abgabe einer Rezeptur geben?",
    "options": {
      "A": "Den Hinweis, die Zubereitung vor dem Auftragen frisch anzurühren",
      "B": "Anwendungshinweise, Lagerung und Aufbrauchfrist",
      "C": "Den Namen des Lieferanten der Ausgangsstoffe",
      "D": "Die Chargennummer der Herstellung der Fertigsalbe"
    },
    "answer": "B",
    "explanation": "Patienten benötigen Hinweise zur richtigen Anwendung, zur Lagerung und zur Haltbarkeit nach dem Öffnen. Einkaufspreise oder Lieferanten sind nicht relevant.",
    "id": 429
  },
  {
    "domain": "rezeptur_defektur",
    "question": "Was ist ein Herstellungsprotokoll?",
    "options": {
      "A": "Vorschrift der Herstellung, die unabhängig von der tatsächlichen Charge gilt",
      "B": "Rechnung der Apotheke an den Patienten",
      "C": "Dokument über den tatsächlichen Ablauf der Herstellung",
      "D": "Zulassungsbescheid der Behörde"
    },
    "answer": "C",
    "explanation": "Im Protokoll wird festgehalten, was wirklich eingewogen und verarbeitet wurde. Die Herstellungsanweisung beschreibt dagegen das Soll-Verfahren.",
    "id": 430
  },
  {
    "domain": "arzneiformen",
    "question": "Eine Apothekerin prüft die Zerfallszeit unüberzogener Tabletten nach Arzneibuch. Welche Höchstdauer gilt in Wasser bei 37 °C?",
    "options": {
      "A": "5 Minuten",
      "B": "30 Minuten",
      "C": "15 Minuten",
      "D": "60 Minuten"
    },
    "answer": "C",
    "explanation": "Unüberzogene Tabletten müssen nach Ph. Eur. innerhalb von 15 Minuten zerfallen. 30 Minuten gelten für Filmtabletten, 60 Minuten für überzogene Tabletten (Dragees).",
    "id": 431
  },
  {
    "domain": "arzneiformen",
    "question": "Welche Zuordnung von Tablettentyp und maximaler Zerfallszeit nach Ph. Eur. ist richtig?",
    "options": {
      "A": "Filmtablette 15 Minuten, überzogene Tablette 30 Minuten",
      "B": "Unüberzogene Tablette 30 Minuten, Filmtablette 60 Minuten",
      "C": "Filmtablette 60 Minuten, überzogene Tablette 15 Minuten",
      "D": "Filmtablette 30 Minuten, überzogene Tablette 60 Minuten"
    },
    "answer": "D",
    "explanation": "Die Frist wächst mit der Dicke des Überzugs: unüberzogen 15, Film 30, überzogen 60 Minuten. Die falschen Zuordnungen verschieben diese Reihenfolge.",
    "id": 432
  },
  {
    "domain": "arzneiformen",
    "question": "Eine magensaftresistente Tablette wird zuerst 2 Stunden in 0,1 mol/l Salzsäure geprüft. Welches Ergebnis wird für die Zulassung verlangt?",
    "options": {
      "A": "Zerfall bereits in der Säurephase innerhalb von 30 Minuten, danach klare Auflösung der Reste in Wasser bei 37 °C",
      "B": "Starke Quellung in beiden Medien ohne Zerfall, danach Messung der Härte",
      "C": "Zerfall in der Säurephase zur Hälfte, Rest im Puffer innerhalb von 15 Minuten",
      "D": "Kein Zerfall in der Säurephase, danach Zerfall in Phosphatpuffer pH 6,8 innerhalb von 60 Minuten"
    },
    "answer": "D",
    "explanation": "Der Überzug soll den Wirkstoff im Magen schützen und erst im Dünndarm bei höherem pH freigeben. Ein Zerfall in der Säure würde diesen Schutz widerlegen.",
    "id": 433
  },
  {
    "domain": "arzneiformen",
    "question": "Ein Patient möchte eine Retardtablette ohne Bruchkerbe halbieren, um die Dosis zu senken. Welches Risiko besteht?",
    "options": {
      "A": "Die Tablette zerfällt im Magen zu feinem Staub, die Wirkung geht verloren und der Wirkstoff wird kaum resorbiert",
      "B": "Die Freisetzungskontrolle kann zerstört werden, sodass viel Wirkstoff auf einmal frei wird",
      "C": "Die Resorption sinkt, weil die Oberfläche der Hälften kleiner ist",
      "D": "Die Wirkung setzt später ein, weil die Hälften langsamer zerfallen"
    },
    "answer": "B",
    "explanation": "Bei vielen Retardtabletten steuert die intakte Matrix oder der Überzug die Freisetzung. Wird sie beschädigt, kann es zu einer Wirkstoffspitze (Dose Dumping) kommen.",
    "id": 434
  },
  {
    "domain": "arzneiformen",
    "question": "Ein öliger, lipophiler Wirkstoff soll als Einzeldosis in einer Kapsel abgegeben werden. Welche Kapselart eignet sich besonders?",
    "options": {
      "A": "Hartgelatinekapsel mit Pulverfüllung, die lose aufgesteckt wird",
      "B": "Magensaftresistente Stärkekapsel für Granulate",
      "C": "Weichgelatinekapsel mit flüssiger oder pastöser Füllung",
      "D": "Oblatenkapsel, die vor der Einnahme in Öl getaucht wird"
    },
    "answer": "C",
    "explanation": "Weichgelatinekapseln sind verschweißt und nehmen Öle, Lösungen oder Pasten auf. Hartkapseln werden üblicherweise mit Pulvern oder Granulaten gefüllt.",
    "id": 435
  },
  {
    "domain": "arzneiformen",
    "question": "Welche Aussage zu Cremes im pharmazeutischen Sinn trifft zu?",
    "options": {
      "A": "Sie sind wasserfreie Zubereitungen auf Basis von Kohlenwasserstoffen und Wachsen",
      "B": "Sie sind Emulsionen aus einer lipophilen und einer hydrophilen Phase und enthalten Emulgatoren",
      "C": "Sie bestehen aus einem Gerüst quellfähiger Polymere und viel eingeschlossenem Wasser",
      "D": "Sie enthalten einen hohen Anteil ungelöster Pulver in einer fetten Grundlage"
    },
    "answer": "B",
    "explanation": "Cremes sind mehrphasige Zubereitungen, also Emulsionen. Wasserfreie Kohlenwasserstoffsalben, Gele und Pasten sind andere Zubereitungstypen.",
    "id": 436
  },
  {
    "domain": "arzneiformen",
    "question": "Eine Creme lässt sich leicht mit Wasser abwaschen und kühlt beim Verdunsten der äußeren Phase. Um welchen Emulsionstyp handelt es sich am ehesten?",
    "options": {
      "A": "Wasser-in-Öl-Emulsion, deren äußere Phase fettig ist",
      "B": "Lipophiles Gel auf Basis von Paraffin",
      "C": "Öl-in-Wasser-Emulsion, deren äußere Phase wässrig ist",
      "D": "Kohlenwasserstoffgel mit hoher Okklusion"
    },
    "answer": "C",
    "explanation": "Die äußere Phase bestimmt das Verhalten auf der Haut. Ist sie wässrig, lässt sich die Creme abwaschen und kühlt durch Verdunstung.",
    "id": 437
  },
  {
    "domain": "arzneiformen",
    "question": "Ein Emulgator hat einen HLB-Wert von 14. Wofür eignet er sich in erster Linie?",
    "options": {
      "A": "Für Wasser-in-Öl-Emulsionen, da er überwiegend lipophil ist",
      "B": "Als Schaumverhinderer in wässrigen Lösungen",
      "C": "Als Konservierungsmittel in wasserhaltigen Cremes",
      "D": "Für Öl-in-Wasser-Emulsionen, da er überwiegend hydrophil ist"
    },
    "answer": "D",
    "explanation": "Hohe HLB-Werte (etwa 8 bis 18) kennzeichnen hydrophile Emulgatoren für O/W-Systeme. Niedrige Werte (etwa 3 bis 8) passen zu W/O-Emulsionen.",
    "id": 438
  },
  {
    "domain": "arzneiformen",
    "question": "Für 10 Zäpfchen mit je 2,0 g Leermasse aus Hartfett sollen je 0,3 g Wirkstoff eingearbeitet werden. 1 g Wirkstoff verdrängt so viel Raum wie 0,67 g Hartfett. Wie viel Hartfett wird eingewogen?",
    "options": {
      "A": "17,0 g",
      "B": "20,0 g",
      "C": "15,5 g",
      "D": "18,0 g"
    },
    "answer": "D",
    "explanation": "Je Zäpfchen werden 0,3 g · 0,67 = 0,2 g Hartfett verdrängt, also 2,0 g minus 0,2 g = 1,8 g. Für 10 Stück ergibt das 18,0 g. 20 g würde die Verdrängung ignorieren, 17 g zieht die Wirkstoffmasse ohne Faktor ab.",
    "id": 439
  },
  {
    "domain": "arzneiformen",
    "question": "Welche Referenzbedingung nennt das Arzneibuch für die Sterilisation im Autoklaven mit gesättigtem Wasserdampf?",
    "options": {
      "A": "30 Minuten bei 100 °C im strömenden Dampf",
      "B": "2 Stunden bei 160 °C",
      "C": "Mindestens 15 Minuten bei 121 °C",
      "D": "15 Minuten bei 80 °C"
    },
    "answer": "C",
    "explanation": "Die Dampfsterilisation im Autoklaven erfolgt bei 121 °C über mindestens 15 Minuten. Strömender Dampf bei 100 °C tötet Sporen nicht sicher ab, 160 °C beschreibt die trockene Hitze.",
    "id": 440
  },
  {
    "domain": "arzneiformen",
    "question": "Thermostabile Glasgeräte und ein fettes Öl sollen sterilisiert werden. Welche Bedingungen nennt das Arzneibuch als Referenz für die Sterilisation mit trockener Hitze?",
    "options": {
      "A": "15 Minuten bei 121 °C unter gesättigtem Wasserdampf",
      "B": "Mindestens 2 Stunden bei 160 °C",
      "C": "30 Minuten bei 100 °C",
      "D": "5 Minuten bei 200 °C"
    },
    "answer": "B",
    "explanation": "Trockene Hitze wirkt langsamer als Dampf und braucht daher höhere Temperatur und längere Dauer. Für Öle ist Dampfsterilisation ungeeignet, da kein Wasserdampf eindringt.",
    "id": 441
  },
  {
    "domain": "arzneiformen",
    "question": "Nach einer Infusion kommt es trotz steriler Lösung zu Fieber und Schüttelfrost. Welche Stoffe sind am ehesten verantwortlich?",
    "options": {
      "A": "Exotoxine grampositiver Sporenbildner",
      "B": "Endotoxine (Lipopolysaccharide) gramnegativer Bakterien",
      "C": "Hitzelabile Proteine aus Hefezellen und Schimmelpilzen im Herstellungswasser",
      "D": "Weichmacher aus dem Kunststoffbehältnis"
    },
    "answer": "B",
    "explanation": "Pyrogene stammen meist aus Zellwänden gramnegativer Bakterien und überstehen die Sterilisation. Der Nachweis erfolgt mit dem Test auf bakterielle Endotoxine (LAL-Test).",
    "id": 442
  },
  {
    "domain": "arzneiformen",
    "question": "Eine konservierte Augentropfen-Mehrdosenflasche wird im Haushalt angebrochen. Welche Aufbrauchfrist wird im Regelfall angegeben?",
    "options": {
      "A": "3 Monate nach dem Öffnen",
      "B": "6 Monate nach dem Öffnen",
      "C": "1 Woche nach dem Öffnen",
      "D": "4 Wochen nach dem Öffnen"
    },
    "answer": "D",
    "explanation": "Konservierte Augentropfen sollen nach Anbruch binnen 4 Wochen verbraucht werden. Unkonservierte Einzeldosisbehältnisse werden sofort entsorgt.",
    "id": 443
  },
  {
    "domain": "arzneiformen",
    "question": "Welcher aerodynamische Partikeldurchmesser eignet sich für die Ablagerung eines Inhalativums in den tiefen Atemwegen?",
    "options": {
      "A": "Mehr als 10 µm",
      "B": "Unter 0,1 µm",
      "C": "Etwa 1 bis 5 µm",
      "D": "Etwa 20 bis 50 µm"
    },
    "answer": "C",
    "explanation": "Größere Teilchen bleiben im Rachen und in den oberen Atemwegen hängen. Sehr kleine Teilchen werden teilweise wieder ausgeatmet.",
    "id": 444
  },
  {
    "domain": "arzneiformen",
    "question": "Eine Patientin mit Fentanyl-Pflaster legt ein Heizkissen auf die Klebestelle. Was ist zu erwarten?",
    "options": {
      "A": "Die Freisetzung sinkt, weil das Pflaster durch die Wärme austrocknet und weniger Wirkstoff abgibt",
      "B": "Die Rate bleibt gleich, da die Membran sie festlegt",
      "C": "Das Pflaster haftet besser und wirkt verlängert",
      "D": "Die Wärme steigert Hautdurchblutung und Resorption, es droht eine Überdosierung"
    },
    "answer": "D",
    "explanation": "Wärme erhöht Durchblutung und Permeabilität der Haut, sodass mehr Wirkstoff aufgenommen wird. Fieber und Heizkissen sind daher bei Opioidpflastern ein bekanntes Risiko.",
    "id": 445
  },
  {
    "domain": "arzneiformen",
    "question": "Magnesiumstearat wird einer Tablettiermischung zugesetzt. Welche Funktion hat es?",
    "options": {
      "A": "Sprengmittel, das Wasser aufnimmt und die Tablette zerfallen lässt",
      "B": "Bindemittel, das die Teilchen zu einem Pressling verklebt",
      "C": "Füllstoff, der das Tablettengewicht erhöht und das Volumen auffüllt",
      "D": "Schmiermittel, das die Reibung an der Matrizenwand verringert"
    },
    "answer": "D",
    "explanation": "Magnesiumstearat vermindert die Reibung beim Auswerfen. Da es hydrophob ist, kann es bei zu langem Mischen den Zerfall und die Freisetzung verzögern.",
    "id": 446
  },
  {
    "domain": "arzneiformen",
    "question": "Welcher Hilfsstoff dient typischerweise als Sprengmittel in Tabletten?",
    "options": {
      "A": "Hochdisperses Siliciumdioxid",
      "B": "Croscarmellose-Natrium",
      "C": "Povidon",
      "D": "Talkum"
    },
    "answer": "B",
    "explanation": "Quervernetzte Carboxymethylcellulose quillt stark und sprengt die Tablette. Hochdisperses Siliciumdioxid verbessert den Fluss, Povidon bindet, Talkum wirkt als Gleitmittel.",
    "id": 447
  },
  {
    "domain": "arzneiformen",
    "question": "Welche Reihenfolge beschreibt die Feuchtgranulierung vor dem Tablettieren richtig?",
    "options": {
      "A": "Mischen, Trocknen, Befeuchten mit Bindemittellösung, Tablettieren, Granulieren",
      "B": "Mischen, Befeuchten mit Bindemittellösung, Granulieren, Trocknen, Tablettieren",
      "C": "Befeuchten, Tablettieren, Mischen, Trocknen, Granulieren, Sieben",
      "D": "Granulieren, Mischen, Tablettieren, Befeuchten, Trocknen, Sieben"
    },
    "answer": "B",
    "explanation": "Das Pulver wird feucht zu Granulat geformt, dann getrocknet und gepresst. Das feuchte Granulat verbessert Fließ- und Presseigenschaften.",
    "id": 448
  },
  {
    "domain": "arzneiformen",
    "question": "Bei der Friabilitätsprüfung unüberzogener Tabletten wird der Masseverlust bestimmt. Welche Obergrenze gilt in der Regel?",
    "options": {
      "A": "5 % der Ausgangsmasse",
      "B": "0,01 % der Ausgangsmasse",
      "C": "10 % der Ausgangsmasse",
      "D": "1 % der Ausgangsmasse"
    },
    "answer": "D",
    "explanation": "Der Abrieb soll das Ein-Prozent-Maß nicht überschreiten. Er zeigt, wie mechanisch stabil die Tabletten bei Transport und Handhabung sind.",
    "id": 449
  },
  {
    "domain": "arzneiformen",
    "question": "Nach dem Stokes-Gesetz sedimentiert ein Teilchen in einer Suspension. Wie verändert sich die Sedimentationsgeschwindigkeit, wenn der Teilchenradius verdoppelt wird?",
    "options": {
      "A": "Sie verdoppelt sich, weil der Radius linear eingeht",
      "B": "Sie verachtfacht sich, weil der Radius kubisch eingeht",
      "C": "Sie halbiert sich, weil größere Teilchen langsamer sinken",
      "D": "Sie vervierfacht sich, weil der Radius quadratisch eingeht"
    },
    "answer": "D",
    "explanation": "In der Stokes-Gleichung steht der Radius im Quadrat. Feine Teilchen und eine hohe Viskosität verlangsamen daher die Sedimentation.",
    "id": 450
  },
  {
    "domain": "arzneiformen",
    "question": "Welche Maßnahme verlangsamt die Sedimentation in einer Suspension?",
    "options": {
      "A": "Erhöhung der Viskosität der äußeren Phase, zum Beispiel mit Xanthan",
      "B": "Vergrößerung der Teilchen durch Granulieren oder Zusammenlagern",
      "C": "Verdünnen mit Wasser zur Senkung der Viskosität der äußeren Phase",
      "D": "Erwärmen der Suspension vor der Entnahme zur besseren Verteilung"
    },
    "answer": "A",
    "explanation": "Die Sedimentationsgeschwindigkeit sinkt mit höherer Viskosität und kleinerem Teilchenradius. Verdünnen und größere Teilchen beschleunigen das Absetzen.",
    "id": 451
  },
  {
    "domain": "arzneiformen",
    "question": "Ein Carbomer-Gel ist nach dem Quellen in Wasser noch dünnflüssig. Welcher Schritt führt zur Gelbildung?",
    "options": {
      "A": "Ansäuern mit Salzsäure auf pH 1, damit die Carboxylgruppen protoniert werden",
      "B": "Neutralisieren mit einer Base wie Trometamol oder Natriumhydroxid-Lösung",
      "C": "Zusatz hoher Mengen Natriumchlorid zur Erhöhung der Ionenstärke",
      "D": "Erhitzen im Wasserbad auf 100 °C über mehrere Stunden"
    },
    "answer": "B",
    "explanation": "Carbomer entfaltet seine Moleküle erst durch Neutralisation der Carboxylgruppen. Elektrolyte können die Viskosität sogar wieder senken.",
    "id": 452
  },
  {
    "domain": "arzneiformen",
    "question": "Welche Salbengrundlage kann Wasser aufnehmen und bildet beim Einarbeiten eine Wasser-in-Öl-Emulsion?",
    "options": {
      "A": "Wollwachsalkoholsalbe",
      "B": "Weißes Vaselin",
      "C": "Hartfett",
      "D": "Dickflüssiges Paraffin"
    },
    "answer": "A",
    "explanation": "Wollwachsalkohole wirken als W/O-Emulgatoren. Vaselin, Hartfett und flüssiges Paraffin sind lipophile Grundlagen ohne nennenswerte Wasseraufnahme.",
    "id": 453
  },
  {
    "domain": "arzneiformen",
    "question": "Welche Eigenschaft hat Weißes Vaselin als Salbengrundlage?",
    "options": {
      "A": "Es nimmt große Mengen Wasser auf und emulgiert sie",
      "B": "Es ist lipophil und wasserfrei und bildet auf der Haut einen Okklusionsfilm",
      "C": "Es ist wasserlöslich und lässt sich leicht abwaschen",
      "D": "Es wird von Hautlipasen rasch gespalten und dann zusammen mit dem Wirkstoff resorbiert"
    },
    "answer": "B",
    "explanation": "Vaselin bleibt als undurchlässiger Fettfilm auf der Haut. Das fördert die Hydratation, erschwert aber das Abwaschen.",
    "id": 454
  },
  {
    "domain": "arzneiformen",
    "question": "Wie verhält sich Hartfett (Adeps solidus) im Zäpfchen bei Körpertemperatur?",
    "options": {
      "A": "Es bleibt bei Körpertemperatur fest und gibt den Wirkstoff durch Auflösung in Rektalflüssigkeit ab",
      "B": "Es löst sich im Rektalsekret rasch auf",
      "C": "Es schmilzt oder erweicht bei etwa 36 bis 37 °C und gibt den Wirkstoff frei",
      "D": "Es verflüssigt sich schon bei 25 °C und wird gekühlt gelagert"
    },
    "answer": "C",
    "explanation": "Hartfett ist so gewählt, dass es nahe der Körpertemperatur schmilzt. Makrogole dagegen lösen sich in Rektalflüssigkeit.",
    "id": 455
  },
  {
    "domain": "arzneiformen",
    "question": "Warum kann die rektale Gabe den First-Pass-Effekt teilweise umgehen?",
    "options": {
      "A": "Im Enddarm fehlen die metabolisierenden Enzyme der Leber und der Darmwand",
      "B": "Die untere und mittlere Rektalvene münden in die untere Hohlvene, nicht in die Pfortader",
      "C": "Zäpfchen werden direkt über die Lymphe in das Gehirn transportiert, ohne die Blutbahn",
      "D": "Die Rektalschleimhaut nimmt Wirkstoffe nach dem Magen auf und leitet sie in die Pfortader"
    },
    "answer": "B",
    "explanation": "Nur das Blut der oberen Rektalvene fließt über die Pfortader zur Leber. Daher wird der Effekt nur teilweise vermieden.",
    "id": 456
  },
  {
    "domain": "arzneiformen",
    "question": "Warum wird Glyceroltrinitrat bei Angina pectoris sublingual gegeben?",
    "options": {
      "A": "Es wird über die Mundschleimhaut resorbiert und umgeht den First-Pass-Effekt der Leber",
      "B": "Es wird im Magensaft stabilisiert und dadurch in seiner Wirkdauer verlängert und verzögert",
      "C": "Es zerfällt erst im Dünndarm und wirkt verzögert",
      "D": "Die Mundschleimhaut wandelt es in den aktiven Metaboliten um"
    },
    "answer": "A",
    "explanation": "Der venöse Abfluss der Mundhöhle umgeht die Pfortader. Glyceroltrinitrat hat bei oraler Gabe eine sehr geringe Bioverfügbarkeit.",
    "id": 457
  },
  {
    "domain": "arzneiformen",
    "question": "Welcher Bestandteil macht Brausetabletten für Patienten mit Bluthochdruck zu einer relevanten Natriumquelle?",
    "options": {
      "A": "Magnesiumstearat als Schmiermittel der Tablette",
      "B": "Mannitol als Füllstoff und Süßungsmittel",
      "C": "Natriumhydrogencarbonat als Kohlendioxidquelle",
      "D": "Cellulosepulver als Sprengmittel der Tablette"
    },
    "answer": "C",
    "explanation": "Die Brausemischung enthält Hydrogencarbonate, die mit Säure Kohlendioxid freisetzen und Natrium einbringen. Bei Hypertonie oder Herzinsuffizienz ist das zu beachten.",
    "id": 458
  },
  {
    "domain": "arzneiformen",
    "question": "Eine Pflegekraft möchte eine magensaftresistente Pantoprazol-Tablette mörsern und über die Magensonde geben. Was ist die Folge?",
    "options": {
      "A": "Die Wirkung setzt früher ein, weil der Überzug zerstört ist, die Dosis bleibt dabei unverändert",
      "B": "Der Wirkstoff wird zusätzlich retardiert",
      "C": "Der Säureschutz entfällt und der Wirkstoff wird im Magen zersetzt",
      "D": "Die Magensäure aktiviert den Wirkstoff erst richtig"
    },
    "answer": "C",
    "explanation": "Pantoprazol ist säurelabil, der Überzug schützt es. Nach dem Mörsern wird es im Magen abgebaut, die Wirkung kann ausbleiben.",
    "id": 459
  },
  {
    "domain": "arzneiformen",
    "question": "Warum dürfen ölige Injektionslösungen nicht intravenös verabreicht werden?",
    "options": {
      "A": "Das Öl löst Erythrozytenmembranen auf und löst Hämolyse aus",
      "B": "Es droht eine Fettembolie in den Lungenkapillaren",
      "C": "Das Öl senkt den Blut-pH unter 6",
      "D": "Das Öl erhöht die Gerinnungsneigung der Thrombozyten deutlich"
    },
    "answer": "B",
    "explanation": "Ölige Lösungen sind nur für die intramuskuläre Gabe bestimmt. Tröpfchen können in den Gefäßen stecken bleiben und Embolien auslösen.",
    "id": 460
  },
  {
    "domain": "arzneiformen",
    "question": "Welche Aussage zu Infusionszubereitungen trifft zu?",
    "options": {
      "A": "Sie dürfen Benzalkoniumchlorid als Konservierungsmittel enthalten, da Mehrdosenflaschen üblich sind",
      "B": "Sie müssen steril sein, Pyrogenfreiheit wird nicht gefordert",
      "C": "Sie sollen deutlich hypoton sein, damit Zellen Wasser aufnehmen",
      "D": "Sie müssen steril und pyrogenfrei sein und enthalten keine Konservierungsmittel"
    },
    "answer": "D",
    "explanation": "Wegen der großen Volumina sind Konservierungsmittel ausgeschlossen. Endotoxine wären in dieser Menge gefährlich, und die Lösung soll möglichst isoton sein.",
    "id": 461
  },
  {
    "domain": "arzneiformen",
    "question": "Welche Natriumchlorid-Konzentration entspricht annähernd der Isotonie mit Blutplasma?",
    "options": {
      "A": "0,9 % (9 g/l)",
      "B": "0,45 % (4,5 g/l)",
      "C": "1,8 % (18 g/l)",
      "D": "3 % (30 g/l)"
    },
    "answer": "A",
    "explanation": "Physiologische Kochsalzlösung hat 0,9 %, etwa 290 mOsm/l. 0,45 % ist hypoton, 3 % deutlich hyperton.",
    "id": 462
  },
  {
    "domain": "arzneiformen",
    "question": "Welcher Vorgang steht im Mittelpunkt der Lyophilisation?",
    "options": {
      "A": "Verdampfung des Wassers bei 100 °C unter Normaldruck",
      "B": "Zerstäubung der Lösung in heißer Luft",
      "C": "Sublimation des gefrorenen Wassers unter Vakuum",
      "D": "Ausfällen der Wirkstoffe mit Ethanol"
    },
    "answer": "C",
    "explanation": "Die gefrorene Lösung wird im Vakuum getrocknet, das Eis geht direkt in Dampf über. Das schont hitzelabile Stoffe wie Proteine.",
    "id": 463
  },
  {
    "domain": "arzneiformen",
    "question": "Welcher Glastyp ist hydrolytisch am beständigsten und wird für Parenteralia bevorzugt?",
    "options": {
      "A": "Typ I, Borosilikatglas",
      "B": "Typ II, oberflächenbehandeltes Natron-Kalk-Glas",
      "C": "Typ III, Natron-Kalk-Glas",
      "D": "Braunglas ohne Typangabe"
    },
    "answer": "A",
    "explanation": "Borosilikatglas gibt kaum Alkali ab, sodass sich der pH der Lösung nicht verschiebt. Braunglas schützt vor Licht, sagt aber nichts über die hydrolytische Beständigkeit aus.",
    "id": 464
  },
  {
    "domain": "arzneiformen",
    "question": "Nach der RGT-Regel wird die Reaktionsgeschwindigkeit chemischer Zersetzungsreaktionen betrachtet. Was gilt bei einer Temperaturerhöhung um 10 K?",
    "options": {
      "A": "Sie steigt etwa auf das Zwei- bis Dreifache",
      "B": "Sie halbiert sich etwa",
      "C": "Sie bleibt gleich, weil die Reaktion Ordnung null hat",
      "D": "Sie steigt etwa auf das Zehnfache"
    },
    "answer": "A",
    "explanation": "Nach Arrhenius beschleunigt Wärme Zersetzungen deutlich. Deshalb werden Arzneimittel kühl gelagert und die Haltbarkeit bei erhöhter Temperatur beschleunigt geprüft.",
    "id": 465
  },
  {
    "domain": "arzneiformen",
    "question": "Welche Bedingungen gelten bei der Langzeit-Stabilitätsprüfung nach ICH für die Klimazone II?",
    "options": {
      "A": "40 °C und 75 % relative Feuchte",
      "B": "5 °C und 60 % relative Feuchte",
      "C": "25 °C und 60 % relative Feuchte",
      "D": "21 °C und 45 % relative Feuchte"
    },
    "answer": "C",
    "explanation": "Die Langzeitprüfung läuft bei 25 °C und 60 % relativer Feuchte. 40 °C und 75 % sind die Bedingungen der beschleunigten Prüfung.",
    "id": 466
  },
  {
    "domain": "arzneiformen",
    "question": "Ein Hersteller führt zum Haltbarkeitsnachweis eine beschleunigte Prüfung durch. Welche Bedingungen werden üblicherweise gewählt?",
    "options": {
      "A": "25 °C und 60 % relative Feuchte über 24 Monate",
      "B": "40 °C und 75 % relative Feuchte über 6 Monate",
      "C": "60 °C und 90 % relative Feuchte über 1 Woche",
      "D": "5 °C und 60 % relative Feuchte über 12 Monate"
    },
    "answer": "B",
    "explanation": "Die beschleunigte Prüfung belastet das Produkt stärker, um Abbauwege früh zu erkennen. Sie ergänzt, aber ersetzt nicht die Langzeitprüfung.",
    "id": 467
  },
  {
    "domain": "arzneiformen",
    "question": "Welche Maßnahme steigert die Lösungsgeschwindigkeit eines schwer löslichen Wirkstoffs nach Noyes-Whitney?",
    "options": {
      "A": "Vergrößerung der Teilchen durch Kristallisation",
      "B": "Mikronisierung, weil die Oberfläche der Teilchen zunimmt",
      "C": "Abkühlen des Lösungsmittels auf 4 °C",
      "D": "Erhöhung der Schichtdicke um das Teilchen"
    },
    "answer": "B",
    "explanation": "Die Lösungsgeschwindigkeit ist proportional zur Oberfläche und zum Konzentrationsgefälle. Feinere Teilchen lösen sich daher rascher.",
    "id": 468
  },
  {
    "domain": "arzneiformen",
    "question": "Ein Wirkstoff liegt in zwei Kristallmodifikationen vor. Was ist pharmazeutisch relevant?",
    "options": {
      "A": "Die Modifikationen können sich in Löslichkeit und Bioverfügbarkeit unterscheiden",
      "B": "Beide haben dieselbe Löslichkeit, denselben Schmelzpunkt und dieselbe Stabilität",
      "C": "Sie unterscheiden sich in der chemischen Summenformel und der Molmasse",
      "D": "Polymorphie betrifft Flüssigkeiten und Gase, kristalline Feststoffe sind nicht betroffen"
    },
    "answer": "A",
    "explanation": "Polymorphe sind chemisch identisch, aber unterschiedlich gepackt. Das beeinflusst Schmelzpunkt, Löslichkeit und Stabilität.",
    "id": 469
  },
  {
    "domain": "arzneiformen",
    "question": "Für ein Pulver wird ein Hausner-Faktor von 1,45 bestimmt. Was bedeutet das?",
    "options": {
      "A": "Gute Fließfähigkeit, die direkte Tablettierung gelingt ohne weitere Zusatzstoffe oder Granulierung",
      "B": "Das Pulver ist hygroskopisch und muss getrocknet werden",
      "C": "Schlechte Fließfähigkeit, eine Granulierung oder ein Fließregulierungsmittel ist zu erwägen",
      "D": "Der Wirkstoff liegt amorph vor"
    },
    "answer": "C",
    "explanation": "Der Hausner-Faktor ist das Verhältnis von Stampf- zu Schüttdichte. Werte über etwa 1,25 zeigen schlechte Fließeigenschaften an.",
    "id": 470
  },
  {
    "domain": "arzneiformen",
    "question": "Ein Pulver mit 1 % eines hochwirksamen Wirkstoffs soll in Lactose gemischt werden. Welches Vorgehen sichert die Gleichförmigkeit?",
    "options": {
      "A": "Wirkstoff auf die gesamte Lactose geben und kurz schütteln",
      "B": "Lactose zuerst vorlegen und den Wirkstoff obenauf streuen",
      "C": "Wirkstoff in Wasser lösen und auf die Lactose sprühen, danach ohne Trocknung abfüllen und verpacken",
      "D": "Geometrische Verreibung: Wirkstoff mit gleicher Menge Lactose verreiben und schrittweise verdoppeln"
    },
    "answer": "D",
    "explanation": "Geringe Anteile verteilen sich in einem Schritt schlecht. Das schrittweise Auffüllen mit gleicher Menge Lactose sorgt für eine homogene Mischung.",
    "id": 471
  },
  {
    "domain": "arzneiformen",
    "question": "Welche Struktur haben Liposomen?",
    "options": {
      "A": "Polymerkern aus PLGA ohne Lipide",
      "B": "Einzelschicht aus Cholesterinkristallen",
      "C": "Phospholipid-Doppelschicht um einen wässrigen Kern",
      "D": "Proteinhülle aus Albumin mit lipophilem Kern"
    },
    "answer": "C",
    "explanation": "Liposomen ähneln Zellmembranen und können hydrophile Stoffe im Kern und lipophile in der Schicht tragen. Ein Beispiel ist liposomales Doxorubicin.",
    "id": 472
  },
  {
    "domain": "arzneiformen",
    "question": "Welches Füllvolumen hat eine Hartgelatinekapsel der Größe 0 ungefähr?",
    "options": {
      "A": "0,37 ml",
      "B": "0,68 ml",
      "C": "1,37 ml",
      "D": "0,21 ml"
    },
    "answer": "B",
    "explanation": "Größe 0 fasst etwa 0,68 ml. Größe 2 hat etwa 0,37 ml, Größe 000 etwa 1,37 ml, Größe 4 etwa 0,21 ml.",
    "id": 473
  },
  {
    "domain": "arzneiformen",
    "question": "Welcher Stoff dient als pflanzliche Alternative zu Gelatine für Hartkapseln?",
    "options": {
      "A": "Hydroxypropylmethylcellulose (HPMC)",
      "B": "Carbomer, ein vernetztes Polyacrylat als Gelbildner",
      "C": "Macrogol 400 als flüssiges Lösungsmittel",
      "D": "Magnesiumstearat als Schmiermittel der Kapselfüllung"
    },
    "answer": "A",
    "explanation": "HPMC-Kapseln sind für Vegetarier und bei Gelatineunverträglichkeit geeignet. Carbomer ist ein Gelbildner, Macrogol ein Lösungsmittel, Magnesiumstearat ein Schmiermittel.",
    "id": 474
  },
  {
    "domain": "arzneiformen",
    "question": "Worin unterscheidet sich ein Dragee von einer Filmtablette?",
    "options": {
      "A": "Das Dragee enthält einen flüssigen Kern, die Filmtablette dagegen einen festen Kern aus Pulver",
      "B": "Die Filmtablette hat eine dicke Zuckerschicht, das Dragee eine dünne Polymerschicht",
      "C": "Das Dragee trägt einen dicken Zuckerüberzug, die Filmtablette eine dünne Polymerschicht",
      "D": "Beide unterscheiden sich nicht, der Begriff ist eine Handelsbezeichnung"
    },
    "answer": "C",
    "explanation": "Dragees werden schichtweise mit Zuckerlösung überzogen, Filmtabletten mit einem dünnen Polymerfilm. Das beeinflusst Masse, Zerfallszeit und Aussehen.",
    "id": 475
  },
  {
    "domain": "arzneiformen",
    "question": "Welches Polymer wird häufig als magensaftresistenter Überzug eingesetzt?",
    "options": {
      "A": "Hypromellose niedriger Viskosität, ein wasserlöslicher Filmbildner",
      "B": "Methacrylsäure-Methylmethacrylat-Copolymer (Eudragit L)",
      "C": "Macrogol 6000",
      "D": "Povidon K30"
    },
    "answer": "B",
    "explanation": "Das Copolymer ist im Sauren unlöslich und löst sich bei höherem pH im Dünndarm. Hypromellose, Macrogol und Povidon lösen sich in Wasser unabhängig vom Magen-pH.",
    "id": 476
  },
  {
    "domain": "arzneiformen",
    "question": "Mit welcher Apparatur wird nach Arzneibuch die Wirkstofffreisetzung fester Arzneiformen häufig geprüft?",
    "options": {
      "A": "Blattrührer-Apparatur (Paddle) bei 37 °C",
      "B": "Fallkugelviskosimeter",
      "C": "Friabilator",
      "D": "Zerfallsprüfgerät mit Hubbewegung im Becherglas bei 37 °C"
    },
    "answer": "A",
    "explanation": "Die Freisetzungsprüfung misst die gelöste Menge über die Zeit. Das Zerfallsgerät prüft nur, ob die Form zerfällt, nicht wie viel Wirkstoff sich löst.",
    "id": 477
  },
  {
    "domain": "arzneiformen",
    "question": "Warum wird ein basischer Arzneistoff häufig als Hydrochlorid formuliert?",
    "options": {
      "A": "Das Salz ist lipophiler und überwindet die Blut-Hirn-Schranke besser",
      "B": "Die Salzbildung erhöht die Wasserlöslichkeit",
      "C": "Das Salz verhindert die Polymorphie",
      "D": "Das Salz macht den Stoff im Magen schwer löslich"
    },
    "answer": "B",
    "explanation": "Salze lösen sich meist besser in Wasser als die freie Base. Das erleichtert Lösungen und oft auch die Resorption.",
    "id": 478
  },
  {
    "domain": "arzneiformen",
    "question": "Aus einer O/W-Creme scheiden sich nach Wochen Öltropfen als zusammenhängende Schicht ab. Wie heißt dieser Vorgang?",
    "options": {
      "A": "Flokkulation, die lockere Zusammenlagerung ohne Verschmelzen",
      "B": "Sedimentation der Feststoffe",
      "C": "Koaleszenz, das Zusammenfließen der Tröpfchen",
      "D": "Thixotropie der Grundlage"
    },
    "answer": "C",
    "explanation": "Bei der Koaleszenz verschmelzen Tröpfchen irreversibel und führen zur Phasentrennung. Flokkulation ist reversibel und lässt die Tröpfchen intakt.",
    "id": 479
  },
  {
    "domain": "arzneiformen",
    "question": "Welches Treibgas wird in heutigen Dosieraerosolen anstelle von FCKW verwendet?",
    "options": {
      "A": "Hydrofluoralkane wie HFA 134a oder HFA 227ea",
      "B": "Fluorchlorkohlenwasserstoffe nach heutigem Standard",
      "C": "Ein Propan-Butan-Gemisch",
      "D": "Komprimiertes Helium"
    },
    "answer": "A",
    "explanation": "FCKW wurden wegen der Ozonschädigung ersetzt. Hydrofluoralkane sind ozonunschädlich und für die Inhalation geeignet.",
    "id": 480
  },
  {
    "domain": "arzneiformen",
    "question": "Welche Voraussetzung gilt für die Anwendung eines atemzugausgelösten Pulverinhalators?",
    "options": {
      "A": "Eine Vorschaltkammer (Spacer) ist zur Dosierung nötig",
      "B": "Auslösung und Einatmung müssen genau aufeinander abgestimmt werden, wie beim Dosieraerosol",
      "C": "Ein Treibgas muss ausreichend Druck liefern",
      "D": "Der Patient muss einen ausreichenden Inspirationsfluss aufbringen"
    },
    "answer": "D",
    "explanation": "Pulverinhalatoren nutzen die Kraft des Atemzugs zur Zerteilung des Pulvers. Bei sehr geringem Fluss, etwa bei kleinen Kindern, kann die Dosis zu niedrig ausfallen.",
    "id": 481
  },
  {
    "domain": "arzneiformen",
    "question": "Für 20 Suppositorien wird mit Gammastrahlung sterilisiert. Welche Referenzdosis nennt das Arzneibuch für die Strahlensterilisation?",
    "options": {
      "A": "2,5 kGy",
      "B": "250 kGy",
      "C": "0,25 kGy",
      "D": "25 kGy"
    },
    "answer": "D",
    "explanation": "Als Referenzdosis für die Strahlensterilisation gelten 25 kGy. Die Verfahren eignen sich für hitzeempfindliche Produkte und Medizinprodukte.",
    "id": 482
  },
  {
    "domain": "arzneiformen",
    "question": "Welche Porenweite hat ein Membranfilter zur Sterilfiltration?",
    "options": {
      "A": "0,45 µm",
      "B": "1,2 µm",
      "C": "5 µm",
      "D": "0,22 µm"
    },
    "answer": "D",
    "explanation": "Sterilfilter halten Bakterien zurück und haben höchstens 0,22 µm Porenweite. 0,45 µm reduziert nur die Keimzahl.",
    "id": 483
  },
  {
    "domain": "arzneiformen",
    "question": "Tabletten zerfallen sehr langsam und sind außergewöhnlich hart. Welche Ursache ist am wahrscheinlichsten?",
    "options": {
      "A": "Zu hohe Presskraft, die die Porosität senkt",
      "B": "Zu viel Sprengmittel in der Mischung, das den Zerfall verlangsamt",
      "C": "Zu geringe Härte der Matrize",
      "D": "Zu geringe Pressdichte"
    },
    "answer": "A",
    "explanation": "Starke Verdichtung verringert die Poren, durch die Wasser eindringt. Mehr Sprengmittel würde den Zerfall beschleunigen.",
    "id": 484
  },
  {
    "domain": "arzneiformen",
    "question": "Bei der Tablettenherstellung lösen sich die Tablettendeckel ab. Wie heißt der Fehler und was ist eine Ursache?",
    "options": {
      "A": "Deckeln, etwa durch eingeschlossene Luft oder zu trockenes Granulat",
      "B": "Kleben, durch zu viel Schmiermittel",
      "C": "Sprenkeln, durch zu geringe Presskraft",
      "D": "Deckeln, durch zu viel Bindemittel und zu geringe Presskraft in der Matrize"
    },
    "answer": "A",
    "explanation": "Beim Deckeln trennt sich der obere Teil der Tablette durch Spannungen oder entweichende Luft ab. Abhilfe schaffen Anpassung von Feuchte, Bindemittel oder Presskraft.",
    "id": 485
  },
  {
    "domain": "arzneiformen",
    "question": "Welcher Zusatz bringt einen lipophilen Wirkstoff in eine wässrige Lösung?",
    "options": {
      "A": "Ein Löslichkeitsvermittler wie Polysorbat 80, der Mizellen bildet",
      "B": "Ein Konservierungsmittel wie Sorbinsäure, das die Lösung vor Keimen schützt",
      "C": "Ein Antioxidans wie Ascorbinsäure",
      "D": "Ein Puffer wie Phosphat"
    },
    "answer": "A",
    "explanation": "Tenside bilden Mizellen, in die lipophile Stoffe eingelagert werden. Konservierung, Oxidationsschutz und Puffer erhöhen die Löslichkeit nicht.",
    "id": 486
  },
  {
    "domain": "arzneiformen",
    "question": "Spuren von Schwermetallen katalysieren die Oxidation eines Wirkstoffs in Lösung. Welcher Zusatz wirkt dem entgegen?",
    "options": {
      "A": "Mannitol als Gerüstbildner",
      "B": "Natriumchlorid zur Isotonisierung",
      "C": "Glycerol als Weichmacher",
      "D": "Natriumedetat als Komplexbildner"
    },
    "answer": "D",
    "explanation": "Komplexbildner binden Metallionen und nehmen ihnen die katalytische Wirkung. Die anderen Stoffe haben darauf keinen Einfluss.",
    "id": 487
  },
  {
    "domain": "arzneiformen",
    "question": "Was bedeutet die Lagerungsangabe „kühl“ nach dem Arzneibuch?",
    "options": {
      "A": "Eine Temperatur von 2 bis 8 °C",
      "B": "Eine Temperatur von 15 bis 25 °C",
      "C": "Eine Temperatur von 8 bis 15 °C",
      "D": "Eine Temperatur unter 0 °C"
    },
    "answer": "C",
    "explanation": "„Im Kühlschrank“ heißt 2 bis 8 °C, „kühl“ 8 bis 15 °C. Raumtemperatur liegt bei 15 bis 25 °C.",
    "id": 488
  },
  {
    "domain": "arzneiformen",
    "question": "Warum sollen abschwellende Nasensprays nur kurz angewendet werden, etwa höchstens eine Woche?",
    "options": {
      "A": "Bei längerer Anwendung drohen eine Rhinitis medicamentosa und Schleimhautschäden",
      "B": "Der Wirkstoff wird nach einer Woche im Körper abgebaut und wirkt danach nicht mehr",
      "C": "Die Konservierungsmittel verlieren dann ihre Wirkung",
      "D": "Das Spray bindet sonst an Albumin im Blut"
    },
    "answer": "A",
    "explanation": "Sympathomimetika führen bei Dauergebrauch zu einer reaktiven Schleimhautschwellung. Die Folge ist ein Teufelskreis aus Gewöhnung und Dauergebrauch.",
    "id": 489
  },
  {
    "domain": "arzneiformen",
    "question": "Ein Kinderarzneisaft enthält Sorbitol als Zuckeraustauschstoff. Was ist zu beachten?",
    "options": {
      "A": "Größere Mengen können abführend wirken, bei Fructoseintoleranz ist er ungeeignet",
      "B": "Sorbitol erhöht den Blutzucker deutlich und ist bei Diabetes verboten",
      "C": "Sorbitol hemmt die Wirkung vieler Antibiotika",
      "D": "Sorbitol ist ein Konservierungsmittel mit allergenem Potenzial"
    },
    "answer": "A",
    "explanation": "Sorbitol wird im Darm schlecht resorbiert und wirkt osmotisch abführend. Bei hereditärer Fructoseintoleranz kann er gefährlich sein.",
    "id": 490
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Nach oraler Gabe von 100 mg beträgt die AUC 40 mg·h/l. Nach intravenöser Gabe von 50 mg beträgt die AUC 40 mg·h/l. Wie hoch ist die absolute Bioverfügbarkeit?",
    "options": {
      "A": "50 %",
      "B": "100 %",
      "C": "25 %",
      "D": "80 %"
    },
    "answer": "A",
    "explanation": "F = (AUC oral / Dosis oral) geteilt durch (AUC i.v. / Dosis i.v.) = 0,4 geteilt durch 0,8 = 0,5. Ohne Dosiskorrektur käme man fälschlich auf 100 %.",
    "id": 491
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Ein Wirkstoff hat eine Halbwertszeit von 6 Stunden. Wie groß ist die Eliminationskonstante k?",
    "options": {
      "A": "Etwa 0,083 pro Stunde",
      "B": "Etwa 0,115 pro Stunde",
      "C": "Etwa 0,333 pro Stunde",
      "D": "Etwa 8,66 pro Stunde"
    },
    "answer": "B",
    "explanation": "k = ln 2 geteilt durch t½ = 0,693 / 6 h = 0,1155 pro Stunde. 8,66 ist der Kehrwert, also t½ geteilt durch ln 2.",
    "id": 492
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Wie viel Prozent der Ausgangsmenge sind nach drei Halbwertszeiten bei Kinetik erster Ordnung noch im Körper?",
    "options": {
      "A": "25 %",
      "B": "12,5 %",
      "C": "6,25 %",
      "D": "33 %"
    },
    "answer": "B",
    "explanation": "Nach jeder Halbwertszeit halbiert sich die Menge: 50, 25, 12,5 Prozent. 6,25 % wären vier Halbwertszeiten.",
    "id": 493
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Ein Wirkstoff mit t½ von 10 Stunden wird alle 8 Stunden gegeben. Nach welcher Zeit ist ungefähr der Steady State erreicht?",
    "options": {
      "A": "Nach etwa 10 Stunden",
      "B": "Nach etwa 16 bis 24 Stunden",
      "C": "Nach etwa 100 bis 120 Stunden",
      "D": "Nach etwa 40 bis 50 Stunden"
    },
    "answer": "D",
    "explanation": "Der Steady State wird nach etwa vier bis fünf Halbwertszeiten erreicht, unabhängig vom Dosierintervall. Das sind 40 bis 50 Stunden.",
    "id": 494
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Nach einer intravenösen Bolusgabe von 500 mg wird eine auf Zeit null extrapolierte Konzentration von 10 mg/l ermittelt. Wie groß ist das Verteilungsvolumen?",
    "options": {
      "A": "5 l",
      "B": "20 l",
      "C": "50 l",
      "D": "500 l"
    },
    "answer": "C",
    "explanation": "Vd = Dosis geteilt durch C0 = 500 mg / 10 mg/l = 50 l. Der Wert zeigt eine Verteilung über das Plasma hinaus.",
    "id": 495
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Ein Patient hat ein Verteilungsvolumen von 70 l und eine Eliminationskonstante von 0,1 pro Stunde. Wie groß ist die Clearance?",
    "options": {
      "A": "0,7 l/h",
      "B": "700 l/h",
      "C": "0,0014 l/h",
      "D": "7 l/h"
    },
    "answer": "D",
    "explanation": "CL = k · Vd = 0,1 pro h · 70 l = 7 l/h. Teilt man k durch Vd, ergibt sich der falsche Wert 0,0014.",
    "id": 496
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Für einen oral gegebenen Wirkstoff (F = 0,8) soll mit einer Aufsättigungsdosis eine Zielkonzentration von 8 mg/l erreicht werden. Vd beträgt 50 l. Welche Dosis ist nötig?",
    "options": {
      "A": "500 mg",
      "B": "400 mg",
      "C": "320 mg",
      "D": "800 mg"
    },
    "answer": "A",
    "explanation": "Aufsättigungsdosis = Vd · Ziel geteilt durch F = 50 · 8 / 0,8 = 500 mg. 400 mg würde die Bioverfügbarkeit ignorieren.",
    "id": 497
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Für einen oral gegebenen Wirkstoff (F = 0,5) soll eine mittlere Steady-State-Konzentration von 10 mg/l erreicht werden. CL beträgt 5 l/h, das Dosierintervall 12 Stunden. Wie hoch ist die Erhaltungsdosis je Gabe?",
    "options": {
      "A": "600 mg",
      "B": "300 mg",
      "C": "1200 mg",
      "D": "2400 mg"
    },
    "answer": "C",
    "explanation": "Dosierrate = CL · Css geteilt durch F = 5 · 10 / 0,5 = 100 mg/h. Für 12 Stunden sind das 1200 mg. 600 mg entsteht, wenn F vergessen wird.",
    "id": 498
  },
  {
    "domain": "biopharmazie_pk",
    "question": "200 mg werden alle 12 Stunden oral gegeben (F = 0,5, CL = 5 l/h). Wie groß ist die mittlere Steady-State-Konzentration?",
    "options": {
      "A": "Etwa 3,3 mg/l",
      "B": "Etwa 1,7 mg/l",
      "C": "Etwa 0,8 mg/l",
      "D": "Etwa 17 mg/l"
    },
    "answer": "B",
    "explanation": "Css = F · Dosis / (CL · Intervall) = 0,5 · 200 / (5 · 12) = 100/60 = 1,67 mg/l. Ohne F ergeben sich 3,3 mg/l.",
    "id": 499
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Ein Wirkstoff hat Vd 35 l und CL 7 l/h. Wie groß ist die Halbwertszeit?",
    "options": {
      "A": "Etwa 0,2 Stunden",
      "B": "Etwa 3,5 Stunden",
      "C": "Etwa 5,0 Stunden",
      "D": "Etwa 7,0 Stunden"
    },
    "answer": "B",
    "explanation": "t½ = 0,693 · Vd / CL = 0,693 · 35 / 7 = 3,47 Stunden. Der Wert 0,2 entspricht der Konstanten k pro Stunde.",
    "id": 500
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Die Konzentration direkt nach einer Bolusgabe beträgt 80 mg/l, die Halbwertszeit 3 Stunden. Welche Konzentration liegt nach 12 Stunden vor?",
    "options": {
      "A": "20 mg/l",
      "B": "10 mg/l",
      "C": "5 mg/l",
      "D": "2,5 mg/l"
    },
    "answer": "C",
    "explanation": "12 Stunden entsprechen vier Halbwertszeiten: 80, 40, 20, 10, 5 mg/l. 2,5 wäre erst nach fünf Halbwertszeiten erreicht.",
    "id": 501
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Bei einem Wirkstoff mit t½ von 6 Stunden soll die Zeit bis zur Elimination von rund 90 % der Dosis abgeschätzt werden. Welcher Wert passt?",
    "options": {
      "A": "Etwa 12 Stunden",
      "B": "Etwa 20 Stunden",
      "C": "Etwa 30 Stunden",
      "D": "Etwa 36 Stunden"
    },
    "answer": "B",
    "explanation": "90 % Elimination entsprechen etwa 3,3 Halbwertszeiten, also 3,3 · 6 = 20 Stunden. 36 Stunden wären sechs Halbwertszeiten.",
    "id": 502
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Was kennzeichnet eine Elimination nullter Ordnung?",
    "options": {
      "A": "Pro Zeiteinheit wird ein konstanter Prozentsatz der Menge eliminiert",
      "B": "Die Halbwertszeit ist unabhängig von der Dosis und der Konzentration",
      "C": "Pro Zeiteinheit wird eine konstante Menge eliminiert, zum Beispiel bei Ethanol",
      "D": "Die Clearance bleibt bei steigender Dosis gleich, die Kinetik ist dosisproportional"
    },
    "answer": "C",
    "explanation": "Bei Sättigung der Enzyme sinkt die Eliminationsrate nicht mit der Konzentration. Die übrigen Aussagen beschreiben die Kinetik erster Ordnung.",
    "id": 503
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Bei Phenytoin führt eine Dosiserhöhung um 20 % zu einem überproportionalen Anstieg des Plasmaspiegels. Was ist die Ursache?",
    "options": {
      "A": "Zunahme der Plasmaproteinbindung",
      "B": "Verminderte Resorption im Dünndarm",
      "C": "Steigerung der renalen Clearance durch eine verstärkte tubuläre Sekretion bei höherer Dosis",
      "D": "Sättigung der metabolisierenden Enzyme (Michaelis-Menten-Kinetik)"
    },
    "answer": "D",
    "explanation": "Im therapeutischen Bereich nähert sich die Elimination der Sättigung. Kleine Dosisänderungen können daher große Spiegeländerungen auslösen.",
    "id": 504
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Propranolol hat nach oraler Gabe eine Bioverfügbarkeit von etwa 25 %. Welche Erklärung trifft am besten zu?",
    "options": {
      "A": "Zerstörung des Wirkstoffs durch Magensäure",
      "B": "Schlechte Löslichkeit im Dünndarm, sodass ein Teil der Dosis ungelöst ausgeschieden wird",
      "C": "Hohe hepatische Extraktion bei der ersten Leberpassage",
      "D": "Geringe Lipophilie verhindert die Aufnahme"
    },
    "answer": "C",
    "explanation": "Propranolol wird gut resorbiert, aber in der Leber stark metabolisiert. Dieser First-Pass-Effekt senkt die systemische Verfügbarkeit.",
    "id": 505
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Welches Opioid wird durch CYP2D6 teilweise zu Morphin aktiviert?",
    "options": {
      "A": "Codein",
      "B": "Fentanyl",
      "C": "Methadon",
      "D": "Buprenorphin"
    },
    "answer": "A",
    "explanation": "Codein ist ein Prodrug und wird zu Morphin demethyliert. Fentanyl wird über CYP3A4 abgebaut, Methadon vorwiegend über CYP2B6 und CYP3A4.",
    "id": 506
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Warum ist Codein bei Kindern nach Tonsillektomie ein Risiko?",
    "options": {
      "A": "Codein hemmt CYP3A4 und erhöht die Midazolamspiegel",
      "B": "Poor Metabolizer entwickeln ein Serotoninsyndrom",
      "C": "Kinder scheiden Codein renal nicht aus, sodass es sich im Plasma anreichert und Krämpfe auslöst",
      "D": "Ultraschnelle CYP2D6-Metabolisierer bilden zu viel Morphin und können Atemdepression entwickeln"
    },
    "answer": "D",
    "explanation": "Die Aktivität von CYP2D6 ist genetisch unterschiedlich. Bei ultraschnellem Metabolismus entsteht rasch viel Morphin, daher gelten Altersbeschränkungen.",
    "id": 507
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Ein Patient ist CYP2C19-Poor-Metabolizer und erhält Clopidogrel. Was ist zu erwarten?",
    "options": {
      "A": "Erhöhte Blutungsneigung durch Akkumulation des aktiven Metaboliten",
      "B": "Verstärkte Wirkung durch höhere Resorption",
      "C": "Unveränderte Wirkung, da Clopidogrel direkt wirkt",
      "D": "Geringere Bildung des aktiven Metaboliten und schwächere Thrombozytenhemmung"
    },
    "answer": "D",
    "explanation": "Clopidogrel ist ein Prodrug und braucht CYP2C19 zur Aktivierung. Bei verminderter Aktivität bleibt die Hemmung der Thrombozyten schwächer.",
    "id": 508
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Welche Reaktion gehört zur Phase II der Biotransformation?",
    "options": {
      "A": "Hydroxylierung durch Cytochrom-P450-Enzyme",
      "B": "Glucuronidierung durch UDP-Glucuronosyltransferasen",
      "C": "Oxidative Desaminierung durch Monoaminooxidasen im Mitochondrium der Leberzelle",
      "D": "Hydrolyse einer Esterbindung"
    },
    "answer": "B",
    "explanation": "In Phase II werden Konjugate gebildet, die besser wasserlöslich sind. Oxidation, Reduktion und Hydrolyse zählen zu Phase I.",
    "id": 509
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Warum können Neugeborene unter Chloramphenicol ein Graues Syndrom entwickeln?",
    "options": {
      "A": "Die renale Clearance ist übermäßig hoch",
      "B": "CYP3A4 ist überaktiv und bildet im Neugeborenen toxische Metaboliten",
      "C": "Der Albumingehalt im Plasma ist zu hoch",
      "D": "Die Glucuronidierung ist unreif, der Wirkstoff kumuliert"
    },
    "answer": "D",
    "explanation": "Bei Neugeborenen fehlt die Enzymkapazität für die Konjugation, der Wirkstoff reichert sich an. Das kann zu Kreislaufkollaps führen.",
    "id": 510
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Ein zu 98 % an Albumin gebundener Arzneistoff wird gleichzeitig mit einem stärker bindenden Verdränger gegeben. Was kann passieren?",
    "options": {
      "A": "Der gebundene Anteil nimmt zu",
      "B": "Die glomeruläre Filtration fällt auf null",
      "C": "Der freie, wirksame Anteil steigt an",
      "D": "Das Verteilungsvolumen sinkt auf das Plasmaniveau"
    },
    "answer": "C",
    "explanation": "Nur der freie Anteil ist wirksam und wird verteilt. Bei hoher Bindung kann schon eine kleine Verdrängung die freie Menge deutlich erhöhen.",
    "id": 511
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Bei einer Salicylatvergiftung wird der Urin mit Natriumhydrogencarbonat alkalisiert. Welches Prinzip steckt dahinter?",
    "options": {
      "A": "Die schwache Säure liegt ionisiert vor und wird kaum rückresorbiert (Ionenfalle)",
      "B": "Salicylat wird in alkalischem Milieu in einen inaktiven Metaboliten umgewandelt und eliminiert",
      "C": "Die Alkalisierung hemmt die tubuläre Sekretion",
      "D": "Bicarbonat bindet Salicylat im Darm"
    },
    "answer": "A",
    "explanation": "Schwache Säuren sind bei hohem pH stärker ionisiert und werden im Tubulus schlecht rückresorbiert. So steigt die Ausscheidung.",
    "id": 512
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Eine schwache Säure hat einen pKa von 4,4. Im Dünndarm herrscht ein pH von 6,4. Wie ist das Verhältnis von ionisierter zu nicht ionisierter Form?",
    "options": {
      "A": "Etwa 100 zu 1",
      "B": "Etwa 1 zu 100",
      "C": "Etwa 10 zu 1",
      "D": "Etwa 2 zu 1"
    },
    "answer": "A",
    "explanation": "Für eine Säure gilt log (ionisiert/nicht ionisiert) = pH minus pKa = 2. Das Verhältnis beträgt daher 100 zu 1.",
    "id": 513
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Was kennzeichnet die BCS-Klasse II?",
    "options": {
      "A": "Niedrige Löslichkeit bei hoher Permeabilität",
      "B": "Hohe Löslichkeit bei hoher Permeabilität",
      "C": "Hohe Löslichkeit bei niedriger Permeabilität",
      "D": "Niedrige Löslichkeit bei niedriger Permeabilität"
    },
    "answer": "A",
    "explanation": "Klasse II ist durch die Auflösung limitiert. Maßnahmen wie Mikronisierung können die Bioverfügbarkeit verbessern.",
    "id": 514
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Welcher Akzeptanzbereich gilt üblicherweise für die Bioäquivalenz von AUC und Cmax?",
    "options": {
      "A": "95 %-Konfidenzintervall des Verhältnisses innerhalb von 90 bis 110 % für beide Parameter",
      "B": "Mittelwerte innerhalb von 70 bis 130 %",
      "C": "90 %-Konfidenzintervall des Verhältnisses innerhalb von 80 bis 125 %",
      "D": "Gleiche tmax bei beiden Präparaten"
    },
    "answer": "C",
    "explanation": "Das Konfidenzintervall der logarithmierten Verhältnisse muss im Bereich 80 bis 125 % liegen. Das gilt für AUC und Cmax.",
    "id": 515
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Verapamil wird zu einer Digoxin-Therapie gegeben, die Digoxinspiegel steigen. Welcher Mechanismus ist beteiligt?",
    "options": {
      "A": "Induktion von CYP3A4",
      "B": "Verdrängung von Digoxin aus der Albuminbindung mit Anstieg des freien Anteils im Plasma",
      "C": "Alkalisierung des Urins",
      "D": "Hemmung von P-Glykoprotein mit geringerem Efflux und verminderter renaler Ausscheidung"
    },
    "answer": "D",
    "explanation": "Digoxin ist P-gp-Substrat. Die Hemmung des Transporters erhöht die Plasmaspiegel, was Toxizität begünstigen kann.",
    "id": 516
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Ein 70-jähriger Mann wiegt 70 kg, das Serumkreatinin beträgt 1,2 mg/dl. Wie hoch ist die Kreatinin-Clearance nach Cockcroft-Gault?",
    "options": {
      "A": "Etwa 57 ml/min",
      "B": "Etwa 80 ml/min",
      "C": "Etwa 43 ml/min",
      "D": "Etwa 97 ml/min"
    },
    "answer": "A",
    "explanation": "(140 minus 70) · 70 / (72 · 1,2) = 4900 / 86,4 = 56,7 ml/min.",
    "id": 517
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Eine 78-jährige Frau wiegt 60 kg, das Serumkreatinin beträgt 1,0 mg/dl. Wie hoch ist die Kreatinin-Clearance nach Cockcroft-Gault?",
    "options": {
      "A": "Etwa 52 ml/min",
      "B": "Etwa 44 ml/min",
      "C": "Etwa 62 ml/min",
      "D": "Etwa 31 ml/min"
    },
    "answer": "B",
    "explanation": "(140 minus 78) · 60 / 72 = 51,7 ml/min, multipliziert mit 0,85 für Frauen ergibt 43,9 ml/min. 52 ml/min wäre ohne Frauenfaktor.",
    "id": 518
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Für welche Wirkstoffe ist bei Niereninsuffizienz eine Dosisanpassung besonders wichtig?",
    "options": {
      "A": "Für überwiegend biliär ausgeschiedene Wirkstoffe mit enterohepatischem Kreislauf",
      "B": "Für lipophile Stoffe ohne renale Elimination, die über die Leber verstoffwechselt werden",
      "C": "Für Stoffe, die über die Lunge abgeatmet werden",
      "D": "Für Wirkstoffe mit hohem unverändert renal ausgeschiedenem Anteil, etwa Gabapentin"
    },
    "answer": "D",
    "explanation": "Ohne ausreichende Nierenfunktion kumulieren renal eliminierte Stoffe. Die Dosis wird gesenkt oder das Intervall verlängert.",
    "id": 519
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Wann wird bei Aminoglykosiden der Talspiegel entnommen?",
    "options": {
      "A": "Kurz vor der nächsten Gabe im Steady State",
      "B": "Direkt nach Ende der Infusion",
      "C": "Eine Stunde nach der ersten Gabe",
      "D": "Zu beliebiger Zeit unabhängig vom Schema"
    },
    "answer": "A",
    "explanation": "Der Talspiegel zeigt die niedrigste Konzentration und dient der Sicherheit. Der Spitzenspiegel wird dagegen nach Infusionsende bestimmt.",
    "id": 520
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Welcher Wirkstoff hat eine enge therapeutische Breite und erfordert Drug Monitoring?",
    "options": {
      "A": "Lithium",
      "B": "Amoxicillin",
      "C": "Ibuprofen",
      "D": "Pantoprazol"
    },
    "answer": "A",
    "explanation": "Lithium liegt nahe an der toxischen Konzentration und wird über den Serumspiegel gesteuert. Die anderen Stoffe haben große Sicherheitsabstände.",
    "id": 521
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Was versteht man unter dem enterohepatischen Kreislauf?",
    "options": {
      "A": "Ausscheidung in die Galle, Spaltung von Konjugaten im Darm und erneute Resorption",
      "B": "Direkter Transport von Wirkstoffen aus der Pfortader in die Niere",
      "C": "Verteilung des Wirkstoffs zwischen Plasma und Lymphe",
      "D": "Aufnahme aus dem Darm über die untere Hohlvene direkt in den großen Kreislauf ohne Leberpassage"
    },
    "answer": "A",
    "explanation": "Wirkstoffe oder Konjugate gelangen über die Galle in den Darm und werden dort teilweise zurückresorbiert. Das verlängert die Verweildauer.",
    "id": 522
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Welche Eigenschaft begünstigt den Übertritt eines Wirkstoffs in das Gehirn?",
    "options": {
      "A": "Hohe Molekülmasse über 1000 Da und starke Polarität",
      "B": "Quartäre Ammoniumstruktur mit Dauerladung und großer Molekülmasse über 500 Da",
      "C": "Geringe Molekülmasse, Lipophilie, keine Ladung und kein P-gp-Substrat",
      "D": "Ausgeprägte Hydrophilie und hohe Ladung"
    },
    "answer": "C",
    "explanation": "Die Blut-Hirn-Schranke lässt kleine lipophile, ungeladene Moleküle durch. P-gp pumpt viele Substanzen aktiv zurück.",
    "id": 523
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Amiodaron hat ein Verteilungsvolumen von mehreren hundert Litern. Was bedeutet das?",
    "options": {
      "A": "Starke Anreicherung in Geweben außerhalb des Plasmas",
      "B": "Der Wirkstoff bleibt im Plasma",
      "C": "Hohe Albuminbindung bei geringer Gewebeaufnahme",
      "D": "Rasche renale Elimination"
    },
    "answer": "A",
    "explanation": "Ein Vd weit über dem Körpervolumen bedeutet, dass der Wirkstoff sich stark im Gewebe verteilt. Das führt zu langer Halbwertszeit.",
    "id": 524
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Warum soll Tetracyclin nicht gleichzeitig mit Milch eingenommen werden?",
    "options": {
      "A": "Milch induziert das Enzym CYP3A4 im Darm",
      "B": "Calcium bildet Chelate und senkt die Resorption",
      "C": "Milch erhöht den First-Pass-Effekt in der Leber",
      "D": "Milch hemmt die P-gp-Funktion im Dünndarm"
    },
    "answer": "B",
    "explanation": "Zweiwertige Kationen wie Calcium binden Tetracycline zu schwer löslichen Komplexen. Zwischen Einnahme und Milchprodukten sollte Abstand liegen.",
    "id": 525
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Bei einem Retardpräparat bestimmt die langsame Freisetzung die scheinbare Halbwertszeit. Wie heißt dieses Phänomen?",
    "options": {
      "A": "Elimination nullter Ordnung",
      "B": "Verlängerung der eigentlichen Eliminations-Halbwertszeit durch die Retardierung",
      "C": "Erhöhung der Bioverfügbarkeit durch die Retardierung",
      "D": "Flip-Flop-Kinetik, bei der die Resorption geschwindigkeitsbestimmend ist"
    },
    "answer": "D",
    "explanation": "Wenn die Resorption langsamer ist als die Elimination, bestimmt sie den Abfall der Kurve. Die tatsächliche Elimination bleibt unverändert.",
    "id": 526
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Ein Patient unter Clozapin hört mit dem Rauchen auf. Was ist wahrscheinlich?",
    "options": {
      "A": "Die Spiegel sinken wegen Induktion von CYP1A2, eine Dosisreduktion ist daher nötig",
      "B": "Die CYP1A2-Aktivität sinkt, die Clozapinspiegel steigen, eine Dosisanpassung ist nötig",
      "C": "Keine Änderung, da Clozapin renal eliminiert wird und nicht über CYP-Enzyme",
      "D": "Die Spiegel sinken, weil Nikotin P-gp aktiviert und den Transport steigert"
    },
    "answer": "B",
    "explanation": "Polyzyklische Kohlenwasserstoffe im Rauch induzieren CYP1A2. Nach Rauchstopp kehrt die Aktivität zurück und Clozapin reichert sich an.",
    "id": 527
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Eine Patientin nimmt orale Kontrazeptiva und beginnt mit Rifampicin. Was ist zu erwarten?",
    "options": {
      "A": "Wirkverstärkung durch Hemmung von CYP3A4",
      "B": "Wirkverlust durch CYP3A4-Induktion und sinkende Hormonspiegel",
      "C": "Die Wirkung bleibt gleich, da die Hormone über die Niere ausgeschieden werden und nicht über die Leber",
      "D": "Erhöhte Bioverfügbarkeit durch höhere Resorption"
    },
    "answer": "B",
    "explanation": "Rifampicin ist ein starker Enzyminduktor. Der beschleunigte Abbau kann den Verhütungsschutz gefährden.",
    "id": 528
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Clarithromycin wird zu Simvastatin gegeben. Welches Risiko besteht?",
    "options": {
      "A": "Induktion von CYP3A4 und Wirkverlust von Simvastatin",
      "B": "Verdrängung aus der Albuminbindung mit Nierenversagen",
      "C": "Hemmung von CYP3A4, erhöhte Simvastatinspiegel und Gefahr einer Rhabdomyolyse",
      "D": "Alkalisierung des Urins mit verlängerter Ausscheidung und Anstieg der Plasmaspiegel"
    },
    "answer": "C",
    "explanation": "Clarithromycin hemmt CYP3A4. Simvastatin wird dadurch langsamer abgebaut, Muskeltoxizität droht.",
    "id": 529
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Welche Wirkung hat Grapefruitsaft auf Felodipin?",
    "options": {
      "A": "Induktion von CYP3A4 im Darm, geringere Bioverfügbarkeit",
      "B": "Hemmung von CYP3A4 im Darm, höhere Bioverfügbarkeit",
      "C": "Beschleunigung der renalen Ausscheidung",
      "D": "Hemmung der Resorption durch Chelatbildung"
    },
    "answer": "B",
    "explanation": "Furanocumarine hemmen den intestinalen Abbau durch CYP3A4. Dadurch gelangt mehr Wirkstoff in den Kreislauf.",
    "id": 530
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Vor einer Therapie mit Capecitabin soll ein genetischer Test auf schwere Toxizität durchgeführt werden. Welches Gen ist gemeint?",
    "options": {
      "A": "TPMT",
      "B": "DPYD",
      "C": "CYP2C9",
      "D": "G6PD"
    },
    "answer": "B",
    "explanation": "Fehlt die Dihydropyrimidin-Dehydrogenase, droht eine lebensgefährliche Fluoropyrimidin-Toxizität. TPMT gehört zu Azathioprin und Mercaptopurin.",
    "id": 531
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Vor einer Azathioprin-Therapie wird die Aktivität eines Enzyms bestimmt, um Knochenmarktoxizität zu vermeiden. Welches Enzym ist das?",
    "options": {
      "A": "Dihydropyrimidin-Dehydrogenase (DPD)",
      "B": "Glucose-6-phosphat-Dehydrogenase",
      "C": "Thiopurin-S-Methyltransferase (TPMT)",
      "D": "N-Acetyltransferase 2"
    },
    "answer": "C",
    "explanation": "Bei niedriger TPMT-Aktivität reichern sich aktive Thioguaninnukleotide an. DPD betrifft Fluoropyrimidine.",
    "id": 532
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Ein Wirkstoff wird im Abstand einer Halbwertszeit dosiert. Welchen Akkumulationsfaktor ergibt das im Steady State?",
    "options": {
      "A": "Etwa das Zweifache",
      "B": "Etwa das 1,5fache",
      "C": "Etwa das Vierfache",
      "D": "Etwa die Hälfte"
    },
    "answer": "A",
    "explanation": "Der Akkumulationsfaktor ist 1 geteilt durch (1 minus 0,5) = 2. Bei längerem Intervall sinkt er, bei kürzerem steigt er.",
    "id": 533
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Die Tagesdosis wird nicht verändert, aber in zwei Gaben statt einer gegeben. Welche Wirkung hat das?",
    "options": {
      "A": "Die mittlere Steady-State-Konzentration verdoppelt sich, weil die Gesamtmenge pro Tag höher ist",
      "B": "Die mittlere Steady-State-Konzentration halbiert sich",
      "C": "Die Halbwertszeit verkürzt sich",
      "D": "Die Schwankung zwischen Spitzen- und Talspiegel sinkt, die mittlere Konzentration bleibt gleich"
    },
    "answer": "D",
    "explanation": "Die mittlere Konzentration hängt von Dosisrate und Clearance ab. Kürzere Intervalle glätten die Kurve.",
    "id": 534
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Bei einem Patienten mit Leberinsuffizienz sinkt die Clearance auf die Hälfte, die Dosis bleibt gleich. Wie verändert sich die AUC bei linearer Kinetik?",
    "options": {
      "A": "Sie bleibt gleich",
      "B": "Sie halbiert sich",
      "C": "Sie verdoppelt sich",
      "D": "Sie vervierfacht sich"
    },
    "answer": "C",
    "explanation": "AUC ist Dosis geteilt durch Clearance. Halbiert sich die Clearance, verdoppelt sich die Exposition.",
    "id": 535
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Ein Patient mit Leberzirrhose erhält Propranolol. Was ist zu erwarten?",
    "options": {
      "A": "Die Bioverfügbarkeit sinkt durch Enzyminduktion in der Leber und Verlust von Albumin",
      "B": "Die Halbwertszeit sinkt durch gesteigerte Elimination",
      "C": "Die Bioverfügbarkeit steigt, weil der First-Pass-Effekt abnimmt",
      "D": "Der Wirkstoff wird nicht mehr resorbiert"
    },
    "answer": "C",
    "explanation": "Bei Zirrhose sind Enzymaktivität und Leberdurchblutung vermindert, außerdem entstehen Shunts. Hoch extrahierte Stoffe erreichen vermehrt den Kreislauf.",
    "id": 536
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Welcher Metabolit kann bei Niereninsuffizienz unter Morphin kumulieren und Atemdepression verursachen?",
    "options": {
      "A": "Normorphin",
      "B": "Morphin-3-Glucuronid",
      "C": "Codein",
      "D": "Morphin-6-Glucuronid"
    },
    "answer": "D",
    "explanation": "Der Metabolit ist aktiv, wird renal ausgeschieden und reichert sich bei schlechter Nierenfunktion an. Morphin-3-Glucuronid ist nicht analgetisch aktiv.",
    "id": 537
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Mit welchen Kenngrößen werden Geschwindigkeit und Ausmaß der Resorption beschrieben?",
    "options": {
      "A": "Geschwindigkeit durch tmax und Cmax, Ausmaß durch die AUC",
      "B": "Geschwindigkeit durch die AUC, Ausmaß durch tmax",
      "C": "Geschwindigkeit durch Vd, Ausmaß durch CL des Wirkstoffs im Steady State",
      "D": "Geschwindigkeit durch t½, Ausmaß durch Cmax"
    },
    "answer": "A",
    "explanation": "tmax und Cmax kennzeichnen den zeitlichen Verlauf, die AUC die insgesamt aufgenommene Menge.",
    "id": 538
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Warum wird bei Wirkstoffen mit langer Halbwertszeit wie Amiodaron eine Aufsättigung durchgeführt?",
    "options": {
      "A": "Sie senkt die Clearance des Wirkstoffs",
      "B": "Der Steady State würde sonst erst nach Tagen bis Wochen erreicht",
      "C": "Sie sättigt die Plasmaproteinbindung",
      "D": "Sie verlangsamt die Resorption und verlängert so die Wirkdauer des Wirkstoffs"
    },
    "answer": "B",
    "explanation": "Die Zeit bis zum Steady State hängt von der Halbwertszeit ab. Eine höhere Anfangsdosis erreicht den Zielbereich schneller.",
    "id": 539
  },
  {
    "domain": "biopharmazie_pk",
    "question": "Welche Aussage beschreibt eine Substanz, deren renale Clearance der glomerulären Filtrationsrate entspricht, zum Beispiel Inulin?",
    "options": {
      "A": "Sie wird filtriert und weitgehend rückresorbiert",
      "B": "Sie wird filtriert und tubulär sezerniert, sodass die Clearance über der GFR liegt",
      "C": "Sie wird tubulär sezerniert und nicht filtriert",
      "D": "Sie wird frei filtriert, weder sezerniert noch rückresorbiert"
    },
    "answer": "D",
    "explanation": "Nur bei reiner Filtration entspricht die Clearance der GFR. Sekretion erhöht, Rückresorption senkt sie.",
    "id": 540
  },
  {
    "domain": "dosisberechnung",
    "question": "Aus Ethanol 96 % (m/m) und Wasser sollen 500 g Ethanol 70 % (m/m) hergestellt werden. Wie viel Ethanol 96 % wird eingewogen?",
    "options": {
      "A": "350,0 g",
      "B": "364,6 g",
      "C": "130,0 g",
      "D": "685,7 g"
    },
    "answer": "B",
    "explanation": "Mischungskreuz: 70 Teile Ethanol 96 % und 26 Teile Wasser ergeben 96 Teile. Menge: 500 g mal 70/96 = 364,6 g Ethanol 96 %, der Rest von 135,4 g ist Wasser. Wer 70 % von 500 g nimmt, vergisst, dass der Ausgangsstoff nicht 100 % ist.",
    "id": 541
  },
  {
    "domain": "dosisberechnung",
    "question": "Aus einer Hydrocortisonsalbe 2 % und einer wirkstofffreien Basis sollen 1000 g Salbe mit 0,5 % hergestellt werden. Wie viel Salbe 2 % wird benötigt?",
    "options": {
      "A": "500 g",
      "B": "125 g",
      "C": "400 g",
      "D": "250 g"
    },
    "answer": "D",
    "explanation": "Mischungskreuz: 0,5 Teile von 2 Teilen. Menge: 1000 g mal 0,5/2 = 250 g Salbe 2 %, dazu 750 g Basis. 500 g würde 1 % ergeben, 125 g nur 0,25 %.",
    "id": 542
  },
  {
    "domain": "dosisberechnung",
    "question": "Wie viel Natriumchlorid wird zur Herstellung von 250 mL einer 0,9-prozentigen (m/V) Lösung benötigt?",
    "options": {
      "A": "9,0 g",
      "B": "0,225 g",
      "C": "22,5 g",
      "D": "2,25 g"
    },
    "answer": "D",
    "explanation": "0,9 % (m/V) bedeuten 0,9 g in 100 mL. Für 250 mL gilt 0,9 g mal 2,5 = 2,25 g. Der Faktor zehn nach oben oder unten entsteht beim Verrutschen des Kommas, 9 g entsprechen einem Liter.",
    "id": 543
  },
  {
    "domain": "dosisberechnung",
    "question": "Eine Ampulle enthält 40 mg Wirkstoff in 5 mL Lösung. Wie hoch ist die Konzentration in Prozent (m/V)?",
    "options": {
      "A": "0,8 %",
      "B": "4 %",
      "C": "8 %",
      "D": "0,08 %"
    },
    "answer": "A",
    "explanation": "40 mg in 5 mL sind 8 mg/mL. 1 % (m/V) entspricht 10 mg/mL, also sind 8 mg/mL gleich 0,8 %. Wer die Einheit mg/mL mit Prozent gleichsetzt, kommt auf 8 %.",
    "id": 544
  },
  {
    "domain": "dosisberechnung",
    "question": "Eine Infusion mit 500 mL soll über 4 Stunden laufen. Das Infusionssystem tropft 20 Tropfen pro mL. Wie viele Tropfen pro Minute sind einzustellen?",
    "options": {
      "A": "21 Tropfen/min",
      "B": "83 Tropfen/min",
      "C": "42 Tropfen/min",
      "D": "25 Tropfen/min"
    },
    "answer": "C",
    "explanation": "500 mL in 4 h sind 125 mL/h. Mal 20 Tropfen/mL ergibt 2500 Tropfen/h, geteilt durch 60 etwa 41,7 Tropfen/min, gerundet 42. Wer von 40 Tropfen pro mL ausgeht, verdoppelt das Ergebnis.",
    "id": 545
  },
  {
    "domain": "dosisberechnung",
    "question": "Ein Perfusor enthält 50 mg Dopamin in 50 mL und läuft mit 3 mL/h. Wie hoch ist die Dosis in µg/kg/min bei 70 kg Körpergewicht?",
    "options": {
      "A": "50,0 µg/kg/min",
      "B": "0,071 µg/kg/min",
      "C": "0,71 µg/kg/min",
      "D": "7,1 µg/kg/min"
    },
    "answer": "C",
    "explanation": "1 mg/mL mal 3 mL/h sind 3 mg/h, also 3000 µg/h oder 50 µg/min. Geteilt durch 70 kg ergeben 0,71 µg/kg/min. 50 µg/min sind noch nicht auf das Gewicht bezogen.",
    "id": 546
  },
  {
    "domain": "dosisberechnung",
    "question": "Ein Kind mit 18 kg erhält Paracetamol 15 mg/kg als Einzeldosis. Der Saft enthält 40 mg/mL. Wie viel Saft ist abzumessen?",
    "options": {
      "A": "4,50 mL",
      "B": "6,75 mL",
      "C": "10,80 mL",
      "D": "67,50 mL"
    },
    "answer": "B",
    "explanation": "Dosis: 18 kg mal 15 mg/kg = 270 mg. 270 mg geteilt durch 40 mg/mL = 6,75 mL. 67,5 mL entsteht, wenn man mit 4 statt 40 teilt, 4,5 mL, wenn man mit 60 mg/mL rechnet.",
    "id": 547
  },
  {
    "domain": "dosisberechnung",
    "question": "Für ein Kind mit 12 kg gilt eine Tagesmaximaldosis von 60 mg/kg, verteilt auf 4 Einzeldosen. Wie hoch ist eine Einzeldosis?",
    "options": {
      "A": "720 mg",
      "B": "60 mg",
      "C": "240 mg",
      "D": "180 mg"
    },
    "answer": "D",
    "explanation": "Tagesdosis: 12 kg mal 60 mg/kg = 720 mg. Auf vier Gaben verteilt sind es 180 mg je Gabe. 720 mg ist die gesamte Tagesdosis, 240 mg ergäbe sich bei drei Gaben.",
    "id": 548
  },
  {
    "domain": "dosisberechnung",
    "question": "Ein Patient ist 170 cm groß und wiegt 70 kg. Berechnen Sie die Körperoberfläche nach Mosteller und die Dosis bei 75 mg/m².",
    "options": {
      "A": "1,65 m², Dosis 124 mg",
      "B": "1,82 m², Dosis 136 mg",
      "C": "3,31 m², Dosis 248 mg",
      "D": "2,00 m², Dosis 150 mg"
    },
    "answer": "B",
    "explanation": "Mosteller: Wurzel aus (170 mal 70 geteilt durch 3600) = Wurzel aus 3,306 = 1,82 m². Dosis: 1,82 mal 75 = 136 mg. Ohne die Wurzel erhielte man 3,31 m² und eine völlig falsche Dosis von 248 mg.",
    "id": 549
  },
  {
    "domain": "dosisberechnung",
    "question": "Ein Kind ist 120 cm groß und wiegt 25 kg. Welche Dosis ergibt sich bei 100 mg/m² nach Mosteller?",
    "options": {
      "A": "91 mg",
      "B": "83 mg",
      "C": "2500 mg",
      "D": "137 mg"
    },
    "answer": "A",
    "explanation": "KOF = Wurzel aus (120 mal 25 geteilt durch 3600) = Wurzel aus 0,833 = 0,91 m². Dosis = 0,91 mal 100 = 91 mg. Ohne Wurzel erhielte man 83 mg, mit dem Körpergewicht allein 2500 mg.",
    "id": 550
  },
  {
    "domain": "dosisberechnung",
    "question": "Eine Augentropfenlösung (100 mL) enthält 1,0 g Wirkstoff mit einem NaCl-Äquivalent von 0,20. Wie viel Natriumchlorid ist zuzusetzen, damit die Lösung isoton ist (isotone NaCl-Lösung 0,9 %)?",
    "options": {
      "A": "1,10 g",
      "B": "0,20 g",
      "C": "0,90 g",
      "D": "0,70 g"
    },
    "answer": "D",
    "explanation": "Für 100 mL werden 0,9 g NaCl-Äquivalent benötigt. Der Wirkstoff liefert 1,0 g mal 0,20 = 0,20 g. Es fehlen 0,90 g minus 0,20 g = 0,70 g NaCl. Addiert man statt zu subtrahieren, erhält man 1,10 g.",
    "id": 551
  },
  {
    "domain": "dosisberechnung",
    "question": "Glucose-Lösung 5 % (m/V), wasserfreie Glucose M = 180,16 g/mol. Wie hoch ist die theoretische Osmolarität?",
    "options": {
      "A": "278 mOsm/L",
      "B": "555 mOsm/L",
      "C": "139 mOsm/L",
      "D": "50 mOsm/L"
    },
    "answer": "A",
    "explanation": "50 g/L geteilt durch 180,16 g/mol = 0,278 mol/L, also 278 mmol/L. Glucose dissoziiert nicht, daher ist die Osmolarität gleich der Stoffmengenkonzentration. Mal 2 würde man nur bei einem Salz mit zwei Ionen rechnen.",
    "id": 552
  },
  {
    "domain": "dosisberechnung",
    "question": "Natriumchlorid-Lösung 0,9 % (M = 58,44 g/mol). Wie hoch ist die theoretische Osmolarität?",
    "options": {
      "A": "308 mOsm/L",
      "B": "9000 mOsm/L",
      "C": "154 mOsm/L",
      "D": "616 mOsm/L"
    },
    "answer": "A",
    "explanation": "9 g/L geteilt durch 58,44 g/mol = 154 mmol/L. NaCl dissoziiert in zwei Ionen, daher 308 mOsm/L. Ohne den Dissoziationsfaktor erhielte man nur 154.",
    "id": 553
  },
  {
    "domain": "dosisberechnung",
    "question": "Kaliumchlorid-Konzentrat 7,45 % (m/V), M = 74,55 g/mol. Wie viel mmol Kalium enthalten 20 mL?",
    "options": {
      "A": "2 mmol",
      "B": "200 mmol",
      "C": "20 mmol",
      "D": "14,9 mmol"
    },
    "answer": "C",
    "explanation": "7,45 % bedeuten 74,5 g/L, also 74,5 mg/mL oder etwa 1 mmol/mL. 20 mL enthalten 20 mmol Kalium. 1490 mg KCl sind die Masse in 20 mL, nicht die Stoffmenge.",
    "id": 554
  },
  {
    "domain": "dosisberechnung",
    "question": "Männlicher Patient, 70 Jahre, 80 kg, Serumkreatinin 1,2 mg/dL. Wie hoch ist die Kreatinin-Clearance nach Cockcroft-Gault?",
    "options": {
      "A": "55 mL/min",
      "B": "97 mL/min",
      "C": "78 mL/min",
      "D": "65 mL/min"
    },
    "answer": "D",
    "explanation": "(140 minus 70) mal 80 geteilt durch (72 mal 1,2) = 5600/86,4 = 64,8 mL/min, gerundet 65. Der Faktor 0,85 gilt nur für Frauen.",
    "id": 555
  },
  {
    "domain": "dosisberechnung",
    "question": "Weibliche Patientin, 80 Jahre, 60 kg, Serumkreatinin 1,0 mg/dL. Wie hoch ist die Kreatinin-Clearance nach Cockcroft-Gault?",
    "options": {
      "A": "50,0 mL/min",
      "B": "42,5 mL/min",
      "C": "58,8 mL/min",
      "D": "30,0 mL/min"
    },
    "answer": "B",
    "explanation": "(140 minus 80) mal 60 geteilt durch (72 mal 1,0) = 50 mL/min. Bei Frauen wird mit 0,85 multipliziert, also 42,5 mL/min. 50 mL/min ergibt sich, wenn man den Frauenfaktor vergisst.",
    "id": 556
  },
  {
    "domain": "dosisberechnung",
    "question": "Ein Arzneistoff mit einer Halbwertszeit von 6 Stunden wird einmalig mit 100 mg gegeben. Wie viel ist nach 18 Stunden noch im Körper (Kinetik 1. Ordnung, vollständige Resorption)?",
    "options": {
      "A": "25 mg",
      "B": "33,3 mg",
      "C": "12,5 mg",
      "D": "6,25 mg"
    },
    "answer": "C",
    "explanation": "18 Stunden entsprechen drei Halbwertszeiten. 100 mg, dann 50, 25 und schließlich 12,5 mg. 25 mg wären nach zwei, 6,25 mg nach vier Halbwertszeiten erreicht.",
    "id": 557
  },
  {
    "domain": "dosisberechnung",
    "question": "Die Eliminationskonstante eines Arzneistoffs beträgt 0,0693 pro Stunde. Wie lang ist die Halbwertszeit?",
    "options": {
      "A": "0,048 Stunden",
      "B": "14,4 Stunden",
      "C": "10 Stunden",
      "D": "6,9 Stunden"
    },
    "answer": "C",
    "explanation": "t1/2 = ln 2 geteilt durch k = 0,693/0,0693 = 10 Stunden. Der Wert 14,4 entsteht, wenn man 1/(0,0693) statt ln 2 durch k rechnet.",
    "id": 558
  },
  {
    "domain": "dosisberechnung",
    "question": "Das Verteilungsvolumen eines Arzneistoffs beträgt 0,7 L/kg. Ein Patient wiegt 80 kg, die Zielkonzentration ist 2 mg/L. Wie hoch ist die Aufsättigungsdosis bei vollständiger Bioverfügbarkeit?",
    "options": {
      "A": "28 mg",
      "B": "160 mg",
      "C": "56 mg",
      "D": "112 mg"
    },
    "answer": "D",
    "explanation": "Vd = 0,7 mal 80 = 56 L. Aufsättigungsdosis = Vd mal Zielkonzentration = 56 L mal 2 mg/L = 112 mg. 56 mg ist nur das Verteilungsvolumen, 160 mg entsteht ohne Vd.",
    "id": 559
  },
  {
    "domain": "dosisberechnung",
    "question": "Die Clearance eines Arzneistoffs beträgt 5 L/h, die gewünschte mittlere Steady-State-Konzentration 10 mg/L, die Bioverfügbarkeit 0,5. Welche orale Dosis ist alle 12 Stunden zu geben?",
    "options": {
      "A": "600 mg",
      "B": "300 mg",
      "C": "1200 mg",
      "D": "100 mg"
    },
    "answer": "C",
    "explanation": "Erhaltungsdosisrate = CL mal Css geteilt durch F = 5 mal 10/0,5 = 100 mg/h. Für 12 Stunden: 1200 mg. 600 mg erhielte man ohne Korrektur um die Bioverfügbarkeit, 100 mg ist die Stundenrate.",
    "id": 560
  },
  {
    "domain": "dosisberechnung",
    "question": "Aus einem Desinfektionsmittelkonzentrat mit 10 % Wirkstoff sollen 1 Liter Gebrauchslösung mit 2 % hergestellt werden. Wie viel Konzentrat wird benötigt?",
    "options": {
      "A": "100 mL",
      "B": "500 mL",
      "C": "200 mL",
      "D": "20 mL"
    },
    "answer": "C",
    "explanation": "1000 mL mal 2/10 = 200 mL Konzentrat, aufgefüllt mit 800 mL Wasser. 500 mL würde 5 % ergeben, 20 mL nur 0,2 %.",
    "id": 561
  },
  {
    "domain": "dosisberechnung",
    "question": "Eine Lösung wird in drei Schritten jeweils 1 mL zu 9 mL Lösungsmittel verdünnt. Wie hoch ist die endgültige Verdünnung?",
    "options": {
      "A": "1:1000",
      "B": "1:100",
      "C": "1:30",
      "D": "1:10000"
    },
    "answer": "A",
    "explanation": "Jeder Schritt verdünnt 1:10, die Verdünnungsfaktoren werden multipliziert: 10 mal 10 mal 10 = 1000. Die Addition ergäbe 1:30, zwei Schritte nur 1:100.",
    "id": 562
  },
  {
    "domain": "dosisberechnung",
    "question": "Ein Patient benötigt 24 IE Insulin. Das Insulin hat 100 IE/mL (U100). Welches Volumen ist aufzuziehen?",
    "options": {
      "A": "0,024 mL",
      "B": "0,24 mL",
      "C": "2,4 mL",
      "D": "0,48 mL"
    },
    "answer": "B",
    "explanation": "24 IE geteilt durch 100 IE/mL = 0,24 mL. 0,48 mL würde man bei U50 aufziehen, 2,4 mL bei 10 IE/mL.",
    "id": 563
  },
  {
    "domain": "dosisberechnung",
    "question": "Ein Perfusor mit 50 mL enthält 25 000 IE Heparin. Der Patient soll 1000 IE/h erhalten. Welche Laufrate ist einzustellen?",
    "options": {
      "A": "20 mL/h",
      "B": "2 mL/h",
      "C": "5 mL/h",
      "D": "0,5 mL/h"
    },
    "answer": "B",
    "explanation": "Konzentration: 25 000 IE in 50 mL = 500 IE/mL. 1000 IE/h geteilt durch 500 IE/mL = 2 mL/h. 0,5 mL/h erhält man, wenn der Bruch umgekehrt wird.",
    "id": 564
  },
  {
    "domain": "dosisberechnung",
    "question": "In 2,5 kg Salbe sind 5 mg Wirkstoff gleichmäßig verteilt. Wie hoch ist die Konzentration in ppm (mg/kg)?",
    "options": {
      "A": "2 ppm",
      "B": "12,5 ppm",
      "C": "200 ppm",
      "D": "0,5 ppm"
    },
    "answer": "A",
    "explanation": "5 mg geteilt durch 2,5 kg = 2 mg/kg = 2 ppm. 0,5 ppm entsteht beim Umkehren des Bruchs.",
    "id": 565
  },
  {
    "domain": "dosisberechnung",
    "question": "Eine Creme soll insgesamt 300 g wiegen und 5 % Wirkstoff enthalten. Wie viel Wirkstoff und Grundlage werden eingewogen?",
    "options": {
      "A": "15 g Wirkstoff und 300 g Grundlage",
      "B": "5 g Wirkstoff und 295 g Grundlage",
      "C": "15 g Wirkstoff und 285 g Grundlage",
      "D": "30 g Wirkstoff und 270 g Grundlage"
    },
    "answer": "C",
    "explanation": "5 % von 300 g sind 15 g Wirkstoff. Die Grundlage ergänzt auf die Gesamtmasse: 300 g minus 15 g = 285 g. Wer 300 g Grundlage zusätzlich einwiegt, erhält 315 g.",
    "id": 566
  },
  {
    "domain": "dosisberechnung",
    "question": "Wie viel Salicylsäure enthalten 50 g einer 2-prozentigen (m/m) Salbe?",
    "options": {
      "A": "2,0 g",
      "B": "10 g",
      "C": "0,1 g",
      "D": "1,0 g"
    },
    "answer": "D",
    "explanation": "2 % von 50 g sind 0,02 mal 50 = 1,0 g. 2,0 g wäre die Menge in 100 g Salbe.",
    "id": 567
  },
  {
    "domain": "dosisberechnung",
    "question": "Eine Lösung enthält 20 mg/mL Wirkstoff, 1 mL entspricht 25 Tropfen. Die Dosis beträgt 10 mg. Wie viele Tropfen sind abzuzählen?",
    "options": {
      "A": "12,5 Tropfen",
      "B": "5 Tropfen",
      "C": "50 Tropfen",
      "D": "25 Tropfen"
    },
    "answer": "A",
    "explanation": "10 mg geteilt durch 20 mg/mL = 0,5 mL. 0,5 mL mal 25 Tropfen/mL = 12,5 Tropfen, praktisch 12 bis 13 Tropfen.",
    "id": 568
  },
  {
    "domain": "dosisberechnung",
    "question": "Aus einer Stammlösung mit 10 mg/mL sollen 40 mL einer Lösung mit 250 µg/mL hergestellt werden. Wie viel Stammlösung wird benötigt?",
    "options": {
      "A": "10 mL",
      "B": "4,0 mL",
      "C": "0,25 mL",
      "D": "1,0 mL"
    },
    "answer": "D",
    "explanation": "Benötigte Menge: 40 mL mal 250 µg/mL = 10 000 µg = 10 mg. Stammlösung: 10 mg geteilt durch 10 mg/mL = 1,0 mL, aufgefüllt auf 40 mL.",
    "id": 569
  },
  {
    "domain": "dosisberechnung",
    "question": "Wie viel mmol Natriumchlorid (M = 58,44 g/mol) sind in 2,0 g enthalten?",
    "options": {
      "A": "17,1 mmol",
      "B": "34,2 mmol",
      "C": "117 mmol",
      "D": "3,42 mmol"
    },
    "answer": "B",
    "explanation": "2,0 g geteilt durch 58,44 g/mol = 0,0342 mol = 34,2 mmol. 117 mmol entsteht, wenn man mit 58,44 multipliziert statt zu teilen.",
    "id": 570
  },
  {
    "domain": "dosisberechnung",
    "question": "Wie viel festes Natriumhydroxid (M = 40 g/mol) wird für 250 mL einer Lösung mit 0,1 mol/L benötigt?",
    "options": {
      "A": "10 g",
      "B": "1,0 g",
      "C": "0,4 g",
      "D": "4,0 g"
    },
    "answer": "B",
    "explanation": "0,1 mol/L mal 0,25 L = 0,025 mol. 0,025 mol mal 40 g/mol = 1,0 g. 4,0 g entspräche einem Liter.",
    "id": 571
  },
  {
    "domain": "dosisberechnung",
    "question": "Ein Medikament wird mit 0,5 µg/kg/min dosiert. Wie viel mg erhält ein Patient mit 80 kg in einer Stunde?",
    "options": {
      "A": "24 mg",
      "B": "0,24 mg",
      "C": "2,4 mg",
      "D": "40 mg"
    },
    "answer": "C",
    "explanation": "0,5 mal 80 = 40 µg/min. Mal 60 min = 2400 µg = 2,4 mg. 40 mg erhält man, wenn man µg und mg verwechselt.",
    "id": 572
  },
  {
    "domain": "dosisberechnung",
    "question": "Ein Patient soll 750 mL Infusionslösung mit 150 mL/h erhalten. Wie lange dauert die Infusion?",
    "options": {
      "A": "6 Stunden",
      "B": "5 Stunden",
      "C": "3,5 Stunden",
      "D": "4 Stunden"
    },
    "answer": "B",
    "explanation": "750 mL geteilt durch 150 mL/h = 5 Stunden. Die Zeit ist das Volumen geteilt durch die Rate.",
    "id": 573
  },
  {
    "domain": "dosisberechnung",
    "question": "Wie viel Wasser wird benötigt, um 20 mL eines Konzentrats im Verhältnis 1:5 (1 Teil Konzentrat auf 4 Teile Wasser) zu verdünnen?",
    "options": {
      "A": "100 mL",
      "B": "80 mL",
      "C": "20 mL",
      "D": "60 mL"
    },
    "answer": "B",
    "explanation": "Verdünnung 1:5 bedeutet ein Teil Konzentrat und vier Teile Wasser. Für 20 mL Konzentrat sind 4 mal 20 = 80 mL Wasser nötig, das Endvolumen beträgt 100 mL.",
    "id": 574
  },
  {
    "domain": "dosisberechnung",
    "question": "Eine Lösung enthält 0,25 % (m/V) Wirkstoff. Wie viel mg Wirkstoff sind in 4 mL enthalten?",
    "options": {
      "A": "2,5 mg",
      "B": "100 mg",
      "C": "1 mg",
      "D": "10 mg"
    },
    "answer": "D",
    "explanation": "0,25 % entsprechen 2,5 mg/mL. In 4 mL sind 2,5 mal 4 = 10 mg. 2,5 mg wäre der Gehalt von 1 mL.",
    "id": 575
  },
  {
    "domain": "dosisberechnung",
    "question": "Ein Patient mit 72 kg erhält Gentamicin 5 mg/kg. Die Lösung enthält 40 mg/mL. Wie viel mL werden aufgezogen?",
    "options": {
      "A": "9,0 mL",
      "B": "14,4 mL",
      "C": "3,6 mL",
      "D": "0,9 mL"
    },
    "answer": "A",
    "explanation": "Dosis: 72 mal 5 = 360 mg. Volumen: 360 mg geteilt durch 40 mg/mL = 9,0 mL. 0,9 mL entsteht bei einer Zehnerpotenz-Verschiebung.",
    "id": 576
  },
  {
    "domain": "dosisberechnung",
    "question": "Ein Kind mit 15 kg erhält Atropin 0,02 mg/kg. Die Ampulle enthält 0,5 mg/mL. Wie viel mL sind zu geben?",
    "options": {
      "A": "0,3 mL",
      "B": "1,5 mL",
      "C": "0,06 mL",
      "D": "0,6 mL"
    },
    "answer": "D",
    "explanation": "Dosis: 15 mal 0,02 = 0,3 mg. Volumen: 0,3 mg geteilt durch 0,5 mg/mL = 0,6 mL. 0,3 ist die Dosis in mg, nicht das Volumen.",
    "id": 577
  },
  {
    "domain": "dosisberechnung",
    "question": "Die Halbwertszeit eines Arzneistoffs beträgt 8 Stunden. Nach wie vielen Stunden ist ein Steady State praktisch erreicht (etwa fünf Halbwertszeiten)?",
    "options": {
      "A": "24 Stunden",
      "B": "80 Stunden",
      "C": "16 Stunden",
      "D": "40 Stunden"
    },
    "answer": "D",
    "explanation": "Ein Steady State wird nach etwa vier bis fünf Halbwertszeiten erreicht: 5 mal 8 = 40 Stunden. 16 Stunden entsprechen nur zwei Halbwertszeiten.",
    "id": 578
  },
  {
    "domain": "dosisberechnung",
    "question": "Nach oraler Gabe von 100 mg beträgt die AUC 40 mg·h/L, nach intravenöser Gabe von 50 mg 25 mg·h/L. Wie hoch ist die absolute Bioverfügbarkeit?",
    "options": {
      "A": "40 %",
      "B": "160 %",
      "C": "80 %",
      "D": "62,5 %"
    },
    "answer": "C",
    "explanation": "F = (AUC oral/Dosis oral) geteilt durch (AUC iv/Dosis iv) = (40/100)/(25/50) = 0,4/0,5 = 0,8, also 80 %. 160 % entsteht, wenn man den Bruch umkehrt.",
    "id": 579
  },
  {
    "domain": "dosisberechnung",
    "question": "Nach intravenöser Gabe von 200 mg beträgt die AUC 50 mg·h/L. Wie hoch ist die Clearance?",
    "options": {
      "A": "4 L/h",
      "B": "0,25 L/h",
      "C": "10 L/h",
      "D": "250 L/h"
    },
    "answer": "A",
    "explanation": "CL = Dosis geteilt durch AUC = 200/50 = 4 L/h. 0,25 L/h entsteht beim Umkehren des Bruchs.",
    "id": 580
  },
  {
    "domain": "dosisberechnung",
    "question": "Nach intravenöser Bolusgabe von 500 mg wird eine Anfangskonzentration von 5 mg/L gemessen. Wie groß ist das Verteilungsvolumen?",
    "options": {
      "A": "2500 L",
      "B": "0,01 L",
      "C": "100 L",
      "D": "10 L"
    },
    "answer": "C",
    "explanation": "Vd = Dosis geteilt durch C0 = 500 mg / 5 mg/L = 100 L. 0,01 entsteht beim Umkehren.",
    "id": 581
  },
  {
    "domain": "dosisberechnung",
    "question": "Salzsäure 25 % (m/m) hat eine Dichte von 1,125 g/mL. Wie viel Gramm HCl enthält ein Liter?",
    "options": {
      "A": "281 g",
      "B": "250 g",
      "C": "28 g",
      "D": "222 g"
    },
    "answer": "A",
    "explanation": "1 L wiegt 1125 g. 25 % davon sind 281 g HCl. Ohne die Dichte erhielte man 250 g, mit Division durch die Dichte etwa 222 g.",
    "id": 582
  },
  {
    "domain": "dosisberechnung",
    "question": "100 g Glycerol (Dichte 1,26 g/mL) sollen volumetrisch abgemessen werden. Wie viel mL entsprechen das?",
    "options": {
      "A": "79,4 mL",
      "B": "100 mL",
      "C": "126 mL",
      "D": "12,6 mL"
    },
    "answer": "A",
    "explanation": "Volumen = Masse geteilt durch Dichte = 100/1,26 = 79,4 mL. Multipliziert man statt zu teilen, erhält man 126 mL.",
    "id": 583
  },
  {
    "domain": "dosisberechnung",
    "question": "1,2 Liter Infusionslösung sollen über 12 Stunden laufen, das System tropft 20 Tropfen/mL. Wie viele Tropfen pro Minute werden eingestellt?",
    "options": {
      "A": "20 Tropfen/min",
      "B": "33 Tropfen/min",
      "C": "100 Tropfen/min",
      "D": "60 Tropfen/min"
    },
    "answer": "B",
    "explanation": "1200 mL in 12 h sind 100 mL/h, mal 20 Tropfen/mL = 2000 Tropfen/h, geteilt durch 60 = 33,3 Tropfen/min, gerundet 33.",
    "id": 584
  },
  {
    "domain": "dosisberechnung",
    "question": "Aus Adrenalin 1:1000 (1 mg/mL) sollen 10 mL einer 1:10 000-Lösung hergestellt werden. Wie viel mL der 1:1000-Lösung werden verdünnt?",
    "options": {
      "A": "1 mL",
      "B": "10 mL",
      "C": "0,1 mL",
      "D": "2 mL"
    },
    "answer": "A",
    "explanation": "1:10 000 entspricht 0,1 mg/mL, also 1 mg in 10 mL. Diese Menge enthält 1 mL Adrenalin 1:1000, aufgefüllt auf 10 mL.",
    "id": 585
  },
  {
    "domain": "dosisberechnung",
    "question": "Aus Glucose-Lösung 40 % und Glucose-Lösung 5 % sollen 700 mL einer 10-prozentigen Lösung gemischt werden. Wie viel wird von jeder Lösung benötigt?",
    "options": {
      "A": "600 mL der 40-%-Lösung und 100 mL der 5-%-Lösung",
      "B": "50 mL der 40-%-Lösung und 650 mL der 5-%-Lösung",
      "C": "350 mL der 40-%-Lösung und 350 mL der 5-%-Lösung",
      "D": "100 mL der 40-%-Lösung und 600 mL der 5-%-Lösung"
    },
    "answer": "D",
    "explanation": "Mischungskreuz: 5 Teile der 40 %-Lösung (10 minus 5) und 30 Teile der 5 %-Lösung (40 minus 10), also 1:6. Von 700 mL sind das 100 mL und 600 mL. Eine Vertauschung ergäbe weit mehr als 10 %.",
    "id": 586
  },
  {
    "domain": "dosisberechnung",
    "question": "Natriumchlorid-Lösung 3 % (M = 58,44 g/mol). Wie hoch ist die theoretische Osmolarität?",
    "options": {
      "A": "513 mOsm/L",
      "B": "1027 mOsm/L",
      "C": "2053 mOsm/L",
      "D": "342 mOsm/L"
    },
    "answer": "B",
    "explanation": "30 g/L geteilt durch 58,44 g/mol = 513 mmol/L, mal 2 Ionen = 1027 mOsm/L. Die Lösung ist stark hyperton im Vergleich zu 0,9 % (308 mOsm/L).",
    "id": 587
  },
  {
    "domain": "dosisberechnung",
    "question": "In 200 mL Sirup sind 5 g Wirkstoff gelöst. Welches Volumen enthält eine Einzeldosis von 12,5 mg?",
    "options": {
      "A": "5 mL",
      "B": "0,5 mL",
      "C": "2,5 mL",
      "D": "0,05 mL"
    },
    "answer": "B",
    "explanation": "5 g in 200 mL sind 25 mg/mL. 12,5 mg geteilt durch 25 mg/mL = 0,5 mL.",
    "id": 588
  },
  {
    "domain": "dosisberechnung",
    "question": "Ein Patient soll 40 mmol Kalium als Kaliumchlorid-Lösung 1 mmol/mL erhalten, höchstens 10 mmol/h. Wie lange dauert die Infusion mindestens?",
    "options": {
      "A": "4 Stunden",
      "B": "2 Stunden",
      "C": "8 Stunden",
      "D": "40 Stunden"
    },
    "answer": "A",
    "explanation": "40 mmol geteilt durch 10 mmol/h = 4 Stunden. Eine schnellere Gabe birgt Rhythmusstörungen durch Hyperkaliämie.",
    "id": 589
  },
  {
    "domain": "dosisberechnung",
    "question": "Wie viel Natriumchlorid enthalten 500 mL physiologische Kochsalzlösung 0,9 % und wie viel mmol Natrium sind das (M = 58,44 g/mol)?",
    "options": {
      "A": "0,45 g und etwa 7,7 mmol",
      "B": "9 g und etwa 154 mmol",
      "C": "4,5 g und etwa 77 mmol",
      "D": "4,5 g und etwa 154 mmol"
    },
    "answer": "C",
    "explanation": "0,9 % sind 9 g/L, also 4,5 g in 500 mL. 4,5 g geteilt durch 58,44 g/mol = 0,077 mol = 77 mmol Na. 154 mmol sind der Gehalt von einem ganzen Liter.",
    "id": 590
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient nimmt Simvastatin 40 mg und erhält wegen einer Pneumonie Clarithromycin. Welche Gefahr besteht und warum?",
    "options": {
      "A": "Clarithromycin induziert CYP3A4, der Simvastatinspiegel sinkt und die Cholesterinsenkung lässt nach",
      "B": "Clarithromycin bindet Simvastatin im Darm, die Resorption fällt und der LDL-Wert steigt",
      "C": "Clarithromycin hemmt CYP3A4, der Simvastatinspiegel steigt, die Rhabdomyolysegefahr nimmt zu",
      "D": "Clarithromycin hemmt CYP2D6, der Spiegel des aktiven Metaboliten des Simvastatins sinkt"
    },
    "answer": "C",
    "explanation": "Simvastatin wird über CYP3A4 abgebaut, Clarithromycin ist ein starker Hemmer dieses Enzyms. Die erhöhte Exposition steigert das Risiko für Myopathie und Rhabdomyolyse. Die Kombination ist zu vermeiden oder das Statin zu pausieren.",
    "id": 591
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient unter Phenprocoumon beginnt eine Tuberkulosetherapie mit Rifampicin. Was ist zu erwarten?",
    "options": {
      "A": "Rifampicin hemmt CYP2C9, der INR steigt und die Blutungsgefahr nimmt zu",
      "B": "Rifampicin verändert den INR nicht, weil beide Stoffe auf unterschiedlichen Wegen eliminiert werden",
      "C": "Rifampicin induziert Leberenzyme, der INR sinkt, die Phenprocoumon-Dosis ist zu erhöhen",
      "D": "Rifampicin verdrängt Phenprocoumon aus der Eiweißbindung, der INR steigt kurzzeitig"
    },
    "answer": "C",
    "explanation": "Rifampicin ist ein starker Induktor von CYP-Enzymen und beschleunigt den Abbau von Phenprocoumon. Der INR fällt und das Thromboserisiko steigt. Nach Absetzen von Rifampicin sinkt die Enzyminduktion über Wochen und die Dosis muss wieder reduziert werden.",
    "id": 592
  },
  {
    "domain": "wechselwirkungen",
    "question": "Eine junge Frau nimmt ein orales Kontrazeptivum und beginnt eigenständig mit Johanniskraut-Dragees gegen depressive Verstimmung. Welche Beratung ist richtig?",
    "options": {
      "A": "Johanniskraut ist ein pflanzliches Mittel und kann daher unbedenklich kombiniert werden",
      "B": "Johanniskraut hemmt CYP3A4 und erhöht den Hormonspiegel, die Thrombosegefahr steigt deutlich",
      "C": "Johanniskraut bindet die Hormone im Darm, ein Abstand von zwei Stunden genügt",
      "D": "Johanniskraut induziert CYP3A4 und senkt den Hormonspiegel, die Verhütung ist gefährdet"
    },
    "answer": "D",
    "explanation": "Johanniskraut induziert CYP3A4 und P-Glykoprotein und senkt die Spiegel vieler Arzneistoffe, auch von Ethinylestradiol und Gestagenen. Zwischenblutungen sind ein Warnzeichen für nachlassende Wirkung. Die Frau sollte zusätzlich verhüten oder auf Johanniskraut verzichten.",
    "id": 593
  },
  {
    "domain": "wechselwirkungen",
    "question": "Eine Patientin mit Brustkrebs nimmt Tamoxifen und beginnt wegen Depression mit Paroxetin. Welche Wechselwirkung ist bedeutsam?",
    "options": {
      "A": "Paroxetin hemmt CYP2D6, die Bildung von Endoxifen sinkt, Tamoxifen kann schwächer wirken",
      "B": "Paroxetin hemmt CYP3A4, der Tamoxifenspiegel steigt und das Thromboserisiko nimmt zu",
      "C": "Paroxetin bindet an Östrogenrezeptoren und verdrängt Tamoxifen vom Wirkort",
      "D": "Paroxetin induziert CYP2D6, die Bildung von Endoxifen steigt und die Nebenwirkungen nehmen zu"
    },
    "answer": "A",
    "explanation": "Tamoxifen ist ein Prodrug und wird über CYP2D6 zu Endoxifen aktiviert. Starke CYP2D6-Hemmer wie Paroxetin und Fluoxetin können die Aktivierung verringern. Ein schwächerer Hemmer wie Sertralin oder Venlafaxin ist die bessere Wahl.",
    "id": 594
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient nach Stentimplantation nimmt Clopidogrel und soll wegen Refluxbeschwerden einen Protonenpumpenhemmer erhalten. Welche Empfehlung ist am sinnvollsten?",
    "options": {
      "A": "Esomeprazol wählen, weil es als Protonenpumpenhemmer die Aktivierung von Clopidogrel fördert",
      "B": "Pantoprazol wählen, denn Omeprazol und Esomeprazol hemmen CYP2C19 und mindern Clopidogrel",
      "C": "Omeprazol wählen, weil Clopidogrel über CYP2D6 aktiviert wird und Omeprazol dieses Enzym nicht hemmt",
      "D": "Auf Magenschutz ganz verzichten, weil Protonenpumpenhemmer Clopidogrel unwirksam machen"
    },
    "answer": "B",
    "explanation": "Clopidogrel ist ein Prodrug, das über CYP2C19 aktiviert wird. Omeprazol und Esomeprazol hemmen dieses Enzym und können die Thrombozytenaggregationshemmung abschwächen. Pantoprazol beeinflusst CYP2C19 kaum und gilt als geeignete Alternative.",
    "id": 595
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein 72-jähriger Patient nimmt Citalopram 40 mg und erhält wegen einer Atemwegsinfektion Clarithromycin. Welche Gefahr steht im Vordergrund?",
    "options": {
      "A": "Verlängerung der QT-Zeit mit Gefahr von Torsade-de-pointes-Tachykardien",
      "B": "Zunahme der Sedierung mit Sturzgefahr durch gemeinsame Hemmung von Histaminrezeptoren",
      "C": "Anstieg des Blutdrucks durch gegenseitige Verstärkung der Noradrenalinfreisetzung",
      "D": "Abfall der Blutzuckerwerte durch Hemmung der Gluconeogenese in der Leber"
    },
    "answer": "A",
    "explanation": "Citalopram und Clarithromycin verlängern beide das QT-Intervall, Clarithromycin hemmt außerdem den Abbau von Citalopram. Bei über 60-Jährigen gilt für Citalopram eine Höchstdosis von 20 mg täglich. Elektrolytstörungen verstärken das Risiko.",
    "id": 596
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient mit Sertralin erhält wegen starker Schmerzen Tramadol. Welches Risiko ist hier besonders zu beachten?",
    "options": {
      "A": "Serotoninsyndrom mit Unruhe, Tremor, Schwitzen, Tachykardie und Hyperthermie",
      "B": "Hypoglykämie durch gleichzeitige Verstärkung der Insulinwirkung",
      "C": "Hyperkaliämie durch verminderte Ausscheidung von Kalium in der Niere",
      "D": "Nephrotoxizität durch Anreicherung von Tramadol in den Tubuluszellen"
    },
    "answer": "A",
    "explanation": "Tramadol hemmt zusätzlich die Wiederaufnahme von Serotonin und Noradrenalin. Zusammen mit SSRI kann ein Serotoninsyndrom entstehen, außerdem steigt das Krampfrisiko. Alarmzeichen sind Tremor, Hyperreflexie, Fieber und Verwirrtheit.",
    "id": 597
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient nimmt zweimal täglich Ciprofloxacin 500 mg und gleichzeitig ein Calciumpräparat zum Frühstück. Wie ist zu beraten?",
    "options": {
      "A": "Ciprofloxacin bildet mit Calcium Chelate, die Resorption sinkt, daher Abstand einhalten",
      "B": "Ciprofloxacin hemmt die Calciumaufnahme, daher sollte das Calciumpräparat verdoppelt werden",
      "C": "Ciprofloxacin und Calcium verstärken sich im Darm, die Dosis des Antibiotikums kann halbiert werden",
      "D": "Die Einnahme zusammen mit Milchprodukten ist erwünscht, weil Calcium die Magenverträglichkeit steigert"
    },
    "answer": "A",
    "explanation": "Zwei- und dreiwertige Kationen wie Calcium, Magnesium, Eisen, Zink und Aluminium chelieren Fluorchinolone und Tetrazykline. Die Resorption und damit die Wirkung sinken. Ein zeitlicher Abstand von mehreren Stunden ist nötig.",
    "id": 598
  },
  {
    "domain": "wechselwirkungen",
    "question": "Eine Patientin nimmt morgens Levothyroxin und frühstückt direkt danach mit calciumreichem Joghurt und einem Eisenpräparat. Welche Empfehlung ist richtig?",
    "options": {
      "A": "Levothyroxin abends zusammen mit einem Antazidum einnehmen, damit es besser verträglich ist",
      "B": "Levothyroxin mit dem Joghurt einnehmen, damit das Calcium die Resorption verbessert",
      "C": "Levothyroxin nüchtern einnehmen, Calcium und Eisen mit vier Stunden Abstand",
      "D": "Levothyroxin und Eisen gemeinsam einnehmen, weil Eisen die Resorption des Hormons steigert"
    },
    "answer": "C",
    "explanation": "Calcium, Eisen und Antazida binden Levothyroxin und senken die Bioverfügbarkeit. Nüchterne Einnahme mit etwas Wasser und ein Abstand von etwa vier Stunden zu diesen Stoffen sichern gleichbleibende Spiegel.",
    "id": 599
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient mit Bluthochdruck trinkt täglich Grapefruitsaft und nimmt Felodipin. Was ist zu erwarten?",
    "options": {
      "A": "Grapefruitsaft induziert CYP3A4, der Felodipinspiegel sinkt und der Blutdruck steigt",
      "B": "Grapefruitsaft bindet Felodipin im Magen und verzögert die Wirkung um wenige Minuten",
      "C": "Grapefruitsaft hemmt intestinales CYP3A4, Felodipin steigt, Hypotonie und Ödeme drohen",
      "D": "Grapefruitsaft hemmt CYP2D6 und verlängert die Halbwertszeit von Felodipin um das Doppelte"
    },
    "answer": "C",
    "explanation": "Furanocumarine aus Grapefruit hemmen CYP3A4 in der Darmwand. Substrate mit hohem First-Pass-Effekt wie Felodipin erreichen deutlich höhere Spiegel. Die Hemmung hält über Tage an, daher hilft ein Abstand von wenigen Stunden nicht.",
    "id": 600
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient mit Herzinsuffizienz nimmt Ramipril und erhält zusätzlich Spironolacton. Welche Kontrolle ist besonders wichtig?",
    "options": {
      "A": "Blutzucker nüchtern, denn die Kombination senkt die Insulinsekretion",
      "B": "Natrium im Serum, denn beide Stoffe führen regelmäßig zu schwerer Hyponatriämie",
      "C": "Kalium im Serum, denn beide Stoffe können eine Hyperkaliämie begünstigen",
      "D": "Leberwerte vor Dosisänderungen, denn beide Stoffe sind hepatotoxisch"
    },
    "answer": "C",
    "explanation": "ACE-Hemmer vermindern die Aldosteronwirkung, Spironolacton blockiert den Mineralocorticoid-Rezeptor. Beides führt zu Kaliumretention, besonders bei Niereninsuffizienz. Kalium und Kreatinin müssen regelmäßig kontrolliert werden.",
    "id": 601
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein älterer Patient nimmt Ramipril und Hydrochlorothiazid. Wegen Gelenkschmerzen kauft er Ibuprofen in der Apotheke. Was ist zu bedenken?",
    "options": {
      "A": "ACE-Hemmer, Diuretikum und NSAR zusammen können ein akutes Nierenversagen auslösen",
      "B": "Ibuprofen verstärkt die blutdrucksenkende Wirkung so stark, dass Synkopen die Regel sind",
      "C": "Die Kombination aus ACE-Hemmer, Diuretikum und NSAR führt zu schwerer Hypoglykämie",
      "D": "Ibuprofen hemmt den Abbau von Ramipril in der Leber und verdoppelt dessen Halbwertszeit"
    },
    "answer": "A",
    "explanation": "NSAR verengen die afferente Arteriole, ACE-Hemmer weiten die efferente, das Diuretikum senkt das Volumen. Zusammen sinkt der Filtrationsdruck, besonders bei Exsikkose. Paracetamol oder Metamizol sind bei Bedarf Alternativen.",
    "id": 602
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Mann nimmt Isosorbidmononitrat und fragt nach Sildenafil wegen Erektionsstörung. Wie ist zu beraten?",
    "options": {
      "A": "Die Kombination ist möglich, wenn die Nitratdosis verdoppelt wird",
      "B": "Die Kombination ist unbedenklich, wenn Sildenafil mit zeitlichem Abstand von einer Stunde eingenommen wird",
      "C": "Von der Kombination ist abzuraten, denn Nitrate und PDE-5-Hemmer können eine schwere Hypotonie auslösen",
      "D": "Die Kombination ist sinnvoll, weil beide Stoffe die Wirkung am Herzen verstärken"
    },
    "answer": "C",
    "explanation": "Nitrate erhöhen cGMP über Stickstoffmonoxid, PDE-5-Hemmer verhindern den Abbau von cGMP. Die gemeinsame Wirkung kann zu lebensbedrohlicher Hypotonie führen. Die Kombination ist kontraindiziert.",
    "id": 603
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient mit Vorhofflimmern nimmt Digoxin und erhält zusätzlich Amiodaron. Welche Konsequenz ergibt sich?",
    "options": {
      "A": "Amiodaron hebt die Wirkung von Digoxin auf, daher ist Digoxin abzusetzen",
      "B": "Amiodaron erhöht den Digoxinspiegel, die Digoxindosis ist zu reduzieren",
      "C": "Amiodaron verändert den Digoxinspiegel nicht, weil beide Stoffe renal ausgeschieden werden",
      "D": "Amiodaron senkt den Digoxinspiegel, die Digoxindosis ist zu erhöhen"
    },
    "answer": "B",
    "explanation": "Amiodaron hemmt unter anderem P-Glykoprotein und senkt die renale Digoxin-Clearance. Die Digoxinspiegel können um 50 bis 100 Prozent steigen. Die Dosis wird etwa um die Hälfte reduziert, auf Zeichen der Intoxikation wie Übelkeit, Sehstörungen und Rhythmusstörungen ist zu achten.",
    "id": 604
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient unter Lithium erhält wegen Knieschmerzen regelmäßig Ibuprofen. Welches Risiko besteht?",
    "options": {
      "A": "NSAR binden Lithium im Plasma und machen es biologisch unwirksam",
      "B": "NSAR beschleunigen die Lithium-Ausscheidung, der Lithiumspiegel sinkt und die Stimmung verschlechtert sich",
      "C": "NSAR hemmen den Abbau von Lithium über CYP3A4 und verlängern die Wirkung",
      "D": "NSAR verringern die renale Lithium-Clearance, der Lithiumspiegel steigt und es droht eine Intoxikation"
    },
    "answer": "D",
    "explanation": "Lithium wird nahezu vollständig renal ausgeschieden, NSAR, ACE-Hemmer, Sartane und Thiazide senken die Ausscheidung. Folgen sind Tremor, Übelkeit, Verwirrtheit bis zu Krampfanfällen. Lithiumspiegel müssen eng kontrolliert werden.",
    "id": 605
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient mit rheumatoider Arthritis nimmt Methotrexat und erhält bei einem Harnwegsinfekt Cotrimoxazol. Warum ist das problematisch?",
    "options": {
      "A": "Cotrimoxazol bindet Methotrexat im Darm und senkt die Aufnahme des Immunsuppressivums",
      "B": "Cotrimoxazol hemmt die Leber-Glukuronidierung, Methotrexat wird verstärkt hepatotoxisch",
      "C": "Cotrimoxazol induziert den Abbau von Methotrexat, die Wirksamkeit lässt nach",
      "D": "Beide Stoffe wirken als Folsäureantagonisten, es drohen schwere Knochenmarkdepression und Panzytopenie"
    },
    "answer": "D",
    "explanation": "Methotrexat hemmt die Dihydrofolat-Reduktase, Trimethoprim ebenfalls die bakterielle und in höherer Dosis die humane. Zusätzlich verdrängt Sulfamethoxazol Methotrexat aus der Bindung. Die Kombination gilt als zu vermeiden.",
    "id": 606
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient mit Gicht nimmt Allopurinol und gleichzeitig Azathioprin nach Transplantation. Wie ist die Dosis von Azathioprin anzupassen?",
    "options": {
      "A": "Auf das Doppelte der üblichen Dosis erhöhen, weil Allopurinol die Wirkung von Azathioprin abschwächt",
      "B": "Um die Hälfte reduzieren, weil Allopurinol die Azathioprin-Aufnahme im Darm erhöht",
      "C": "Auf ein Viertel der üblichen Dosis senken, weil Allopurinol die Xanthinoxidase hemmt",
      "D": "Unverändert lassen, weil sich Allopurinol und Azathioprin nicht beeinflussen"
    },
    "answer": "C",
    "explanation": "Azathioprin wird zu 6-Mercaptopurin abgebaut, die Xanthinoxidase inaktiviert dieses. Allopurinol blockiert das Enzym, 6-Mercaptopurin reichert sich an und führt zu Knochenmarktoxizität. Die Dosis wird auf etwa ein Viertel gesenkt.",
    "id": 607
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient mit COPD nimmt Theophyllin und erhält Ciprofloxacin. Welche Folge ist zu erwarten?",
    "options": {
      "A": "Ciprofloxacin induziert CYP1A2, der Theophyllinspiegel sinkt und die Bronchodilatation lässt nach",
      "B": "Ciprofloxacin hemmt CYP1A2, der Theophyllinspiegel steigt, Tachykardie und Krämpfe drohen",
      "C": "Ciprofloxacin bindet an Theophyllin im Plasma und verlängert die Halbwertszeit nicht",
      "D": "Ciprofloxacin hemmt CYP2D6, der Theophyllinspiegel sinkt um die Hälfte"
    },
    "answer": "B",
    "explanation": "Theophyllin wird überwiegend über CYP1A2 abgebaut und hat eine geringe therapeutische Breite. Ciprofloxacin und Fluvoxamin hemmen das Enzym, Rauchen induziert es. Spiegelkontrollen sind bei Kombination erforderlich.",
    "id": 608
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Epilepsiepatient unter Valproat erhält wegen einer Sepsis Meropenem. Welche Folge ist bekannt?",
    "options": {
      "A": "Meropenem erhöht den Valproatspiegel stark, es droht eine Lebertoxizität",
      "B": "Meropenem hemmt CYP2C9 und erhöht den Spiegel von Valproat um das Doppelte",
      "C": "Meropenem verändert den Valproatspiegel nicht, weil Valproat überwiegend glukuronidiert wird",
      "D": "Meropenem senkt den Valproatspiegel stark, ein Anfallsrezidiv droht und die Kombination ist zu vermeiden"
    },
    "answer": "D",
    "explanation": "Carbapeneme hemmen die Rückspaltung des Valproat-Glucuronids und senken die Spiegel innerhalb von Tagen um etwa 60 bis 100 Prozent. Der Effekt hält nach Absetzen an. Eine alternative Antibiotikaklasse oder ein anderes Antikonvulsivum ist zu erwägen.",
    "id": 609
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient nimmt Lamotrigin und soll zusätzlich Valproat erhalten. Was ist zu beachten?",
    "options": {
      "A": "Valproat verdrängt Lamotrigin aus der Eiweißbindung, die Wirkung bleibt gleich",
      "B": "Valproat hemmt den Abbau von Lamotrigin, daher ist dessen Dosis zu reduzieren",
      "C": "Valproat hemmt CYP2D6, Lamotrigin muss in unveränderter Dosis weitergegeben werden",
      "D": "Valproat induziert die Glukuronidierung von Lamotrigin, die Dosis ist zu verdoppeln"
    },
    "answer": "B",
    "explanation": "Valproat verlängert die Halbwertszeit von Lamotrigin etwa auf das Doppelte. Ohne Dosisanpassung steigt das Risiko schwerer Hautreaktionen. Die Therapie beginnt langsam und mit halber Dosis.",
    "id": 610
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient nimmt zur Herzinfarkt-Prophylaxe täglich ASS 100 mg und möchte bei Rückenschmerzen Ibuprofen einnehmen. Welche Beratung ist richtig?",
    "options": {
      "A": "Beide Stoffe zusammen einnehmen, weil Ibuprofen den Magen vor der Wirkung von ASS schützt",
      "B": "Ibuprofen gilt als sicher, solange der Patient reichlich Flüssigkeit trinkt und Pausen einlegt",
      "C": "Ibuprofen vor ASS einnehmen, denn dann verstärken sich beide Wirkungen an der Thrombozytenhemmung",
      "D": "ASS mindestens 30 Minuten vor Ibuprofen einnehmen, denn Ibuprofen kann die Thrombozytenhemmung von ASS abschwächen"
    },
    "answer": "D",
    "explanation": "Ibuprofen kann die Bindungsstelle an der Cyclooxygenase blockieren, an der ASS irreversibel wirkt. Wird ASS zuerst und mit mindestens 30 Minuten Vorsprung eingenommen, bleibt der Effekt erhalten. Alternativ kann Paracetamol eingesetzt werden.",
    "id": 611
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient nimmt Sertralin und erhält nach einer Hautinfektion Linezolid. Was ist zu beachten?",
    "options": {
      "A": "Linezolid bindet Sertralin im Darm, die Resorption ist vermindert",
      "B": "Linezolid hemmt CYP2C19, der Sertralinspiegel sinkt und die Depression kehrt zurück",
      "C": "Linezolid hemmt schwach die MAO, mit Serotonergika droht ein Serotoninsyndrom",
      "D": "Linezolid induziert Leberenzyme, Sertralin muss höher dosiert werden"
    },
    "answer": "C",
    "explanation": "Linezolid ist ein reversibler, nicht selektiver MAO-Hemmer. In Kombination mit SSRI, SNRI, Tramadol oder Triptanen kann ein Serotoninsyndrom auftreten. Der Einsatz erfordert engmaschige Überwachung.",
    "id": 612
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient unter dem MAO-Hemmer Tranylcypromin isst gereiften Käse und Salami. Welche Gefahr besteht?",
    "options": {
      "A": "Tyramin verdrängt das Antidepressivum aus der Plasmaeiweißbindung",
      "B": "Tyramin wird nicht abgebaut und kann eine hypertensive Krise auslösen",
      "C": "Tyramin hemmt die Resorption und senkt die Wirkung auf die Hälfte",
      "D": "Tyramin wird zu schnell abgebaut, der Antidepressiva-Spiegel sinkt"
    },
    "answer": "B",
    "explanation": "Irreversible MAO-Hemmer blockieren den Abbau von Tyramin im Darm und in der Leber. Aufgenommenes Tyramin setzt Noradrenalin frei und kann Blutdruckspitzen auslösen. Moclobemid ist als reversibler MAO-A-Hemmer weniger kritisch.",
    "id": 613
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient bekommt wegen einer Trichomonadeninfektion Metronidazol verordnet und feiert am Wochenende Geburtstag. Welche Warnung ist richtig?",
    "options": {
      "A": "Alkohol führt mit Metronidazol zu Hypoglykämie und Krampfanfällen",
      "B": "Alkohol senkt den Metronidazol-Spiegel, die Behandlung ist dann unwirksam",
      "C": "Alkohol hemmt die Resorption von Metronidazol und verlängert die Therapiedauer",
      "D": "Alkohol löst mit Metronidazol eine disulfiramähnliche Reaktion aus"
    },
    "answer": "D",
    "explanation": "Metronidazol kann die Aldehyddehydrogenase beeinflussen, Acetaldehyd häuft sich an. Es kommt zu Gesichtsrötung, Kopfschmerz, Übelkeit und Herzrasen. Vorsichtshalber wird während der Therapie und kurz danach auf Alkohol verzichtet.",
    "id": 614
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient nimmt Digoxin und Colestyramin. Wie sind die Einnahmezeiten zu gestalten?",
    "options": {
      "A": "Colestyramin ist mit Digoxin unbedenklich, ein Abstand ist nicht nötig",
      "B": "Digoxin zwei Minuten nach Colestyramin einnehmen, damit beide gleichzeitig im Darm sind",
      "C": "Digoxin und Colestyramin gemeinsam einnehmen, damit sich die Wirkung ergänzt",
      "D": "Digoxin mindestens eine Stunde vor oder vier bis sechs Stunden nach Colestyramin"
    },
    "answer": "D",
    "explanation": "Colestyramin bindet Gallensäuren, aber auch viele andere Arzneistoffe im Darm. Zur Vermeidung von Resorptionsverlusten werden Fremdarzneimittel mindestens eine Stunde vor oder vier bis sechs Stunden nach Colestyramin gegeben.",
    "id": 615
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient mit Übelkeit unter Chemotherapie erhält Ondansetron, außerdem nimmt er Haloperidol. Welche Gefahr ist besonders zu beachten?",
    "options": {
      "A": "Additive Leberschädigung durch Anreicherung beider Stoffe in den Hepatozyten",
      "B": "Additive QT-Verlängerung mit Risiko für Torsade-de-pointes-Arrhythmien",
      "C": "Additive Hemmung des Atemzentrums mit Atemstillstand schon bei Normaldosierung",
      "D": "Additive Blutdrucksteigerung durch gemeinsame Freisetzung von Noradrenalin"
    },
    "answer": "B",
    "explanation": "Ondansetron und Haloperidol verlängern beide das QT-Intervall. Hypokaliämie, Hypomagnesiämie, Bradykardie oder weitere QT-verlängernde Mittel erhöhen das Risiko. Ein EKG und Elektrolytkontrollen sind sinnvoll.",
    "id": 616
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient erhält Morphin retard und zusätzlich Lorazepam zur Nacht. Welches Risiko ist zu beachten?",
    "options": {
      "A": "Gegenseitige Abschwächung der Wirkung, weil beide Stoffe um denselben Rezeptor konkurrieren",
      "B": "Anstieg des Blutdrucks durch zentrale Sympathikusaktivierung",
      "C": "Hemmung der Leberenzyme mit Anstieg des Morphinspiegels auf das Dreifache",
      "D": "Gegenseitige Verstärkung der zentralen Dämpfung mit Atemdepression und starker Sedierung"
    },
    "answer": "D",
    "explanation": "Opioide und Benzodiazepine dämpfen das Atemzentrum und das Bewusstsein pharmakodynamisch. Beide Gruppen zusammen erhöhen das Risiko für Atemdepression, Stürze und Todesfälle. Eine Kombination sollte nur bei klarer Notwendigkeit und niedriger Dosis erfolgen.",
    "id": 617
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient mit Vorhofflimmern nimmt Rivaroxaban und erhält wegen einer Pilzinfektion Ketoconazol. Wie ist die Lage zu beurteilen?",
    "options": {
      "A": "Ketoconazol verändert die Pharmakokinetik von Rivaroxaban nicht, weil es renal ausgeschieden wird",
      "B": "Ketoconazol hemmt CYP2C9, der Rivaroxabanspiegel steigt geringfügig",
      "C": "Ketoconazol hemmt CYP3A4 und P-Glykoprotein stark, die Kombination wird nicht empfohlen",
      "D": "Ketoconazol induziert CYP3A4, der Rivaroxabanspiegel sinkt, die Dosis muss verdoppelt werden"
    },
    "answer": "C",
    "explanation": "Rivaroxaban wird über CYP3A4 abgebaut und ist Substrat von P-Glykoprotein. Starke Hemmer wie Ketoconazol, Itraconazol oder Ritonavir erhöhen das Blutungsrisiko. Die Fachinformation rät von der Kombination ab.",
    "id": 618
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient nimmt Dabigatran und soll wegen Vorhofflimmerns zusätzlich Verapamil erhalten. Was gilt?",
    "options": {
      "A": "Verapamil induziert P-Glykoprotein und senkt die Dabigatran-Exposition, die Dosis ist zu erhöhen",
      "B": "Verapamil beeinflusst Dabigatran nicht, weil der Wirkstoff über die Galle ausgeschieden wird",
      "C": "Verapamil hemmt P-Glykoprotein und erhöht Dabigatran, die Dosis ist anzupassen",
      "D": "Verapamil hemmt CYP2C9 und erhöht die Dabigatran-Exposition, daher ist Dabigatran abzusetzen"
    },
    "answer": "C",
    "explanation": "Dabigatranetexilat ist ein Substrat von P-Glykoprotein. Verapamil erhöht die Exposition, die Fachinformation empfiehlt in diesem Fall eine reduzierte Dabigatrandosis. Mit Ketoconazol, Ciclosporin und Dronedaron ist Dabigatran kontraindiziert.",
    "id": 619
  },
  {
    "domain": "wechselwirkungen",
    "question": "Eine Patientin mit Hypothyreose nimmt Levothyroxin und beginnt eine Eisentherapie. Wie ist zu beraten?",
    "options": {
      "A": "Levothyroxin und Eisen mit vier Stunden Abstand nehmen, da Eisen die Aufnahme senkt",
      "B": "Levothyroxin und Eisen gemeinsam nüchtern einnehmen, weil Eisen die Resorption fördert",
      "C": "Levothyroxin kann bei Eisentherapie halbiert werden, weil der Bedarf sinkt",
      "D": "Eisen zwei Minuten vor Levothyroxin einnehmen, damit beide gleichzeitig im Darm sind"
    },
    "answer": "A",
    "explanation": "Eisen bildet im Darm Komplexe mit Levothyroxin. Dadurch sinkt die Bioverfügbarkeit, und die Schilddrüsenwerte können steigen. Ein Abstand von etwa vier Stunden verhindert das, außerdem sollte die TSH-Kontrolle erfolgen.",
    "id": 620
  },
  {
    "domain": "wechselwirkungen",
    "question": "Wie ist ein Bisphosphonat wie Alendronat einzunehmen, damit die Resorption und Verträglichkeit gesichert sind?",
    "options": {
      "A": "Mittags mit Kaffee, weil Koffein die Resorption verbessert und die Verträglichkeit erhöht",
      "B": "Morgens mit Mineralwasser reich an Calcium und danach direkt hinlegen, damit es sich löst",
      "C": "Morgens nüchtern mit einem vollen Glas Leitungswasser, danach 30 Minuten aufrecht bleiben und nichts essen",
      "D": "Abends zum Essen mit Milch, damit das Calcium die Aufnahme erhöht und die Speiseröhre schützt"
    },
    "answer": "C",
    "explanation": "Bisphosphonate werden nur zu etwa einem Prozent resorbiert, Nahrung und Calcium senken das weiter. Wasser und aufrechte Haltung verhindern Ösophagusreizungen. Mindestens 30 Minuten Abstand zur ersten Mahlzeit sind einzuhalten.",
    "id": 621
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient mit Herzinsuffizienz nimmt Hydrochlorothiazid und beginnt hoch dosiert mit Calciumcarbonat und Vitamin D. Welche Gefahr besteht?",
    "options": {
      "A": "Thiazide hemmen die Vitamin-D-Aktivierung, es droht eine Rachitis",
      "B": "Thiazide steigern die renale Calciumausscheidung, es droht eine Hypokalzämie",
      "C": "Thiazide senken die renale Calciumausscheidung, es droht eine Hyperkalzämie",
      "D": "Thiazide binden Calcium im Darm, es droht eine Verminderung der Wirkung des Diuretikums"
    },
    "answer": "C",
    "explanation": "Thiazide fördern die Calciumrückresorption im distalen Tubulus. Mit hohen Dosen Calcium und Vitamin D kann das Serumcalcium steigen. Symptome sind Durst, Obstipation, Verwirrtheit und Rhythmusstörungen.",
    "id": 622
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient unter Phenprocoumon erhält wegen einer Candida-Infektion Fluconazol. Was ist zu erwarten?",
    "options": {
      "A": "Fluconazol hemmt CYP1A2, der INR bleibt unverändert, weil Phenprocoumon nicht abgebaut wird",
      "B": "Fluconazol hemmt CYP2C9, der INR steigt und die Blutungsgefahr wächst",
      "C": "Fluconazol bindet Vitamin K und hebt die Wirkung von Phenprocoumon auf",
      "D": "Fluconazol induziert CYP2C9, der INR sinkt und die Thrombosegefahr steigt"
    },
    "answer": "B",
    "explanation": "Phenprocoumon wird teilweise über CYP2C9 und CYP3A4 abgebaut. Fluconazol hemmt beide Enzyme und kann den INR deutlich anheben. Engmaschige INR-Kontrollen sind nötig.",
    "id": 623
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient unter Phenprocoumon möchte jeden Tag große Mengen Spinat und Brokkoli essen. Wie wirkt sich das aus?",
    "options": {
      "A": "Vitamin K aus der Nahrung beeinflusst Phenprocoumon nicht, weil beide in verschiedenen Organen wirken",
      "B": "Vitamin K aus der Nahrung verstärkt die Wirkung, der INR steigt und die Blutungsgefahr wächst",
      "C": "Vitamin K aus der Nahrung schwächt die Wirkung ab, daher gleichmäßig ernähren",
      "D": "Vitamin K wird im Darm durch Phenprocoumon gebunden und ist deshalb nicht verfügbar"
    },
    "answer": "C",
    "explanation": "Phenprocoumon hemmt die Vitamin-K-Epoxid-Reduktase. Mehr Vitamin K in der Nahrung gleicht die Hemmung teilweise aus. Entscheidend ist eine gleichmäßige Zufuhr, nicht der Verzicht auf Gemüse.",
    "id": 624
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient unter Clozapin hört mit dem Rauchen auf. Welche Folge ist zu erwarten?",
    "options": {
      "A": "Der Wegfall der CYP1A2-Induktion lässt den Clozapinspiegel sinken, die Dosis ist zu erhöhen",
      "B": "Der Rauchstopp verändert den Clozapinspiegel nicht, weil Nikotin ein anderes Enzym beeinflusst",
      "C": "Der Rauchstopp führt zu einer sofortigen Hemmung von CYP2D6 und damit zu Unwirksamkeit",
      "D": "Ohne CYP1A2-Induktion steigt der Clozapinspiegel, daher Dosis anpassen und Spiegel prüfen"
    },
    "answer": "D",
    "explanation": "Polyzyklische aromatische Kohlenwasserstoffe aus dem Tabakrauch induzieren CYP1A2. Nach dem Rauchstopp sinkt die Induktion binnen Tagen bis Wochen. Der Clozapinspiegel kann deutlich steigen, Sedierung und Krampfgefahr nehmen zu.",
    "id": 625
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient nimmt Codein gegen Husten und gleichzeitig Fluoxetin. Welche Wirkung ist wahrscheinlich?",
    "options": {
      "A": "Fluoxetin hemmt CYP2D6, die Umwandlung von Codein zu Morphin sinkt und die Wirkung lässt nach",
      "B": "Fluoxetin bindet an Opioidrezeptoren und verdrängt Codein vom Rezeptor",
      "C": "Fluoxetin hemmt CYP3A4, der Codeinspiegel steigt und die Morphinbildung bleibt gleich",
      "D": "Fluoxetin induziert CYP2D6, die Umwandlung von Codein zu Morphin steigt und es droht eine Überdosierung"
    },
    "answer": "A",
    "explanation": "Codein ist ein Prodrug und wird über CYP2D6 zu Morphin aktiviert. CYP2D6-Hemmer wie Fluoxetin oder Paroxetin senken die Morphinbildung, der Effekt bleibt schwach. Ultraschnelle Metabolisierer erleiden dagegen Überdosierungen.",
    "id": 626
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Arzneistoff hat ohne Hemmstoff eine AUC von 40 mg·h/l. Ein Enzymhemmer senkt die Clearance auf ein Viertel, die Dosis bleibt gleich und die Bioverfügbarkeit unverändert. Wie hoch ist die AUC?",
    "options": {
      "A": "160 mg·h/l",
      "B": "80 mg·h/l",
      "C": "10 mg·h/l",
      "D": "120 mg·h/l"
    },
    "answer": "A",
    "explanation": "Die AUC ist gleich Dosis mal Bioverfügbarkeit geteilt durch Clearance. Sinkt die Clearance auf ein Viertel, vervierfacht sich die AUC, also 4 mal 40 gleich 160 mg·h/l. Die Dosis müsste entsprechend reduziert werden.",
    "id": 627
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Arzneistoff hat eine AUC von 40 mg·h/l. Nach Beginn von Rifampicin verdoppelt sich die Clearance, Dosis und Bioverfügbarkeit bleiben gleich. Wie hoch ist die neue AUC?",
    "options": {
      "A": "40 mg·h/l",
      "B": "10 mg·h/l",
      "C": "80 mg·h/l",
      "D": "20 mg·h/l"
    },
    "answer": "D",
    "explanation": "AUC ist umgekehrt proportional zur Clearance. Eine Verdopplung der Clearance halbiert die AUC auf 20 mg·h/l. Die Wirkung kann dadurch unterschreiten, die Dosis wäre anzupassen.",
    "id": 628
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Arzneistoff hat ein Verteilungsvolumen von 70 l und eine Clearance von 7 l/h. Wie lang ist die Halbwertszeit (ln 2 gleich 0,693)?",
    "options": {
      "A": "Etwa 3,5 Stunden",
      "B": "Etwa 14 Stunden",
      "C": "Etwa 10 Stunden",
      "D": "Etwa 6,9 Stunden"
    },
    "answer": "D",
    "explanation": "Die Halbwertszeit ist 0,693 mal Verteilungsvolumen geteilt durch Clearance, also 0,693 mal 70 durch 7 gleich 6,93 Stunden. Der Steady State wird nach etwa fünf Halbwertszeiten erreicht, hier nach rund 35 Stunden.",
    "id": 629
  },
  {
    "domain": "wechselwirkungen",
    "question": "Derselbe Arzneistoff (Verteilungsvolumen 70 l, Clearance 7 l/h) wird mit einem Hemmstoff kombiniert, der die Clearance halbiert. Wie ändert sich die Halbwertszeit und wann ist der neue Steady State erreicht?",
    "options": {
      "A": "Die Halbwertszeit verdoppelt sich auf etwa 13,9 Stunden, der neue Steady State liegt bei etwa 69 Stunden",
      "B": "Die Halbwertszeit verdoppelt sich auf etwa 13,9 Stunden, der neue Steady State liegt bereits bei etwa 14 Stunden",
      "C": "Die Halbwertszeit bleibt gleich, der Steady State verschiebt sich auf etwa 70 Stunden",
      "D": "Die Halbwertszeit halbiert sich auf etwa 3,5 Stunden, der neue Steady State liegt bei etwa 17 Stunden"
    },
    "answer": "A",
    "explanation": "Bei halber Clearance beträgt die Halbwertszeit 0,693 mal 70 durch 3,5 gleich 13,9 Stunden. Fünf Halbwertszeiten ergeben etwa 69 Stunden. Auswirkungen einer Hemmung zeigen sich deshalb erst nach Tagen voll.",
    "id": 630
  },
  {
    "domain": "wechselwirkungen",
    "question": "Welche Aussage beschreibt eine pharmakodynamische Wechselwirkung korrekt?",
    "options": {
      "A": "Ein Arzneistoff verdrängt einen anderen aus der Plasmaeiweißbindung und erhöht so die ausgeschiedene Menge",
      "B": "Ein Arzneistoff verändert die Resorption eines anderen und senkt dadurch dessen Plasmaspiegel",
      "C": "Ein Arzneistoff induziert Leberenzyme und beschleunigt dadurch den Abbau eines anderen",
      "D": "Zwei Stoffe beeinflussen sich am Wirkort, ohne dass sich ihre Konzentrationen ändern"
    },
    "answer": "D",
    "explanation": "Pharmakodynamische Interaktionen betreffen Wirkung und Nebenwirkung, zum Beispiel additive Sedierung oder QT-Verlängerung. Veränderte Resorption, Verteilung, Metabolisierung oder Ausscheidung sind pharmakokinetische Wechselwirkungen.",
    "id": 631
  },
  {
    "domain": "wechselwirkungen",
    "question": "Welcher Stoff gilt als starker Induktor von CYP3A4?",
    "options": {
      "A": "Clarithromycin",
      "B": "Rifampicin",
      "C": "Ketoconazol",
      "D": "Ritonavir"
    },
    "answer": "B",
    "explanation": "Rifampicin, Carbamazepin, Phenytoin, Phenobarbital und Johanniskraut sind typische Induktoren. Clarithromycin, Ketoconazol und Ritonavir hemmen CYP3A4 dagegen stark.",
    "id": 632
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient mit Diabetes nimmt Metformin und erhält vor einer Computertomographie ein jodhaltiges Kontrastmittel. Welche Vorsicht gilt?",
    "options": {
      "A": "Metformin wird rund um die Untersuchung pausiert, danach Nierenfunktion kontrollieren",
      "B": "Metformin wird verdoppelt, damit die Wirkung des Kontrastmittels ausgeglichen wird",
      "C": "Metformin wird erst eine Stunde nach Untersuchung pausiert, weil die Nierenwerte nicht relevant sind",
      "D": "Metformin und Kontrastmittel wirken gegensätzlich, daher ist die Kombination unproblematisch"
    },
    "answer": "A",
    "explanation": "Jodhaltige Kontrastmittel können die Nierenfunktion vorübergehend verschlechtern. Metformin wird renal eliminiert, bei Niereninsuffizienz droht eine Laktatazidose. Daher wird es rund um die Untersuchung pausiert und die Nierenfunktion kontrolliert.",
    "id": 633
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient nach Nierentransplantation nimmt Ciclosporin und beginnt Johanniskraut gegen depressive Verstimmung. Welche Folge ist zu erwarten?",
    "options": {
      "A": "Johanniskraut verdrängt Ciclosporin aus der Eiweißbindung, die Wirkung bleibt gleich",
      "B": "Johanniskraut hemmt CYP3A4, der Ciclosporinspiegel steigt und es droht eine Nephrotoxizität",
      "C": "Johanniskraut verändert den Ciclosporinspiegel nicht, weil Ciclosporin ein Peptid ist",
      "D": "Johanniskraut induziert CYP3A4, der Ciclosporinspiegel sinkt, Abstoßung droht"
    },
    "answer": "D",
    "explanation": "Johanniskraut induziert die Enzyme und Transporter, die Ciclosporin abbauen. Der Spiegel kann deutlich fallen und akute Abstoßungen auslösen. Das Phytopharmakon ist bei Transplantierten zu meiden.",
    "id": 634
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient mit Depression soll von Fluoxetin auf den irreversiblen MAO-Hemmer Tranylcypromin wechseln. Welche Regel ist zu beachten?",
    "options": {
      "A": "Der Wechsel kann am nächsten Tag erfolgen, weil beide Antidepressiva sind",
      "B": "Nach Absetzen von Fluoxetin ist wegen der langen Halbwertszeit etwa fünf Wochen zu warten",
      "C": "Fluoxetin wird abgesetzt und Tranylcypromin am selben Tag mit halber Dosis begonnen",
      "D": "Ein Abstand von zwei Tagen genügt, weil die Halbwertszeit von Fluoxetin kurz ist"
    },
    "answer": "B",
    "explanation": "Fluoxetin und sein Metabolit Norfluoxetin haben lange Halbwertszeiten. Eine Kombination mit MAO-Hemmern kann ein lebensbedrohliches Serotoninsyndrom auslösen. Deshalb gilt eine Wartezeit von etwa fünf Wochen.",
    "id": 635
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient mit Angina pectoris nimmt Metoprolol und soll zusätzlich Verapamil erhalten. Welche Gefahr besteht?",
    "options": {
      "A": "Additive Verstärkung der Herzkraft mit Tachykardie und Angina pectoris",
      "B": "Additive Hemmung von Sinusknoten und AV-Überleitung mit Bradykardie und AV-Block",
      "C": "Additive Hyperkaliämie mit Rhythmusstörungen im EKG und Muskelschwäche",
      "D": "Additive Blutzuckersenkung mit Hypoglykämie unter körperlicher Belastung"
    },
    "answer": "B",
    "explanation": "Betablocker und Verapamil senken Herzfrequenz und AV-Leitung über verschiedene Mechanismen. Besonders bei intravenöser Gabe drohen Bradykardie, AV-Block und Herzinsuffizienz. Die Kombination erfordert strenge Überwachung oder wird vermieden.",
    "id": 636
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient nimmt Sotalol und erhält zusätzlich Hydrochlorothiazid. Welche Kontrolle ist besonders wichtig?",
    "options": {
      "A": "Kreatinin im Serum, weil Sotalol überwiegend nephrotoxisch wirkt und Thiazide es verstärken",
      "B": "Kalium und Magnesium im Serum, weil Hypokaliämie die QT-Verlängerung und Torsade-Gefahr verstärkt",
      "C": "Natrium im Serum, weil Hyponatriämie zu Hypertonie führt",
      "D": "Blutzucker im Verlauf, weil Thiazide die Insulinwirkung stark steigern können"
    },
    "answer": "B",
    "explanation": "Sotalol verlängert das QT-Intervall. Thiazide senken Kalium und Magnesium, was das Risiko für Torsade de pointes zusätzlich erhöht. Elektrolyte und EKG werden kontrolliert, Kalium bei Bedarf substituiert.",
    "id": 637
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient nimmt Simvastatin und soll zusätzlich Amlodipin gegen Bluthochdruck erhalten. Welche Empfehlung gilt?",
    "options": {
      "A": "Amlodipin ist mit Simvastatin unbedenklich, eine Dosisbegrenzung ist nicht nötig",
      "B": "Simvastatin auf höchstens 20 mg täglich begrenzen",
      "C": "Simvastatin auf 80 mg erhöhen, weil Amlodipin den Abbau steigert",
      "D": "Simvastatin sofort absetzen, weil beide Stoffe sich gegenseitig unwirksam machen"
    },
    "answer": "B",
    "explanation": "Amlodipin erhöht die Simvastatin-Exposition moderat. Zur Verringerung des Myopathierisikos wird Simvastatin in dieser Kombination auf 20 mg täglich begrenzt. Alternative Statine wie Atorvastatin oder Rosuvastatin sind je nach Fall möglich.",
    "id": 638
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient unter Phenprocoumon nimmt zeitweise Ibuprofen gegen Schmerzen. Wie ist das zu bewerten?",
    "options": {
      "A": "Es besteht eine Kontraindikation bei Einnahme von mehr als 2400 mg täglich",
      "B": "Das Blutungsrisiko steigt, Paracetamol ist vorzuziehen",
      "C": "Es besteht ein verringertes Blutungsrisiko, weil Ibuprofen den INR senkt",
      "D": "Es besteht kein Risiko, weil Ibuprofen die Gerinnung verstärkt"
    },
    "answer": "B",
    "explanation": "NSAR schädigen die Magenschleimhaut und hemmen die Thrombozytenfunktion. Mit Phenprocoumon summieren sich die Blutungsrisiken. Paracetamol in üblicher Dosis ist für kurze Zeit meist besser geeignet, der INR sollte beobachtet werden.",
    "id": 639
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient unter Ramipril erhält wegen eines Harnwegsinfekts Cotrimoxazol. Welche Gefahr besteht?",
    "options": {
      "A": "Hyperkaliämie, weil Trimethoprim ähnlich wie ein kaliumsparendes Diuretikum wirkt",
      "B": "Hypokaliämie, weil Trimethoprim die Kaliumausscheidung in der Niere steigert",
      "C": "Hypernatriämie, weil Trimethoprim die Wasserausscheidung in der Niere hemmt",
      "D": "Hypoglykämie, weil Trimethoprim die Insulinsekretion der Betazellen verstärkt"
    },
    "answer": "A",
    "explanation": "Trimethoprim blockiert den epithelialen Natriumkanal im distalen Tubulus, ähnlich wie Amilorid. Zusammen mit ACE-Hemmern steigt das Risiko für gefährlich hohe Kaliumwerte, besonders bei älteren Patienten. Kalium sollte kontrolliert werden.",
    "id": 640
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient nimmt Itraconazol-Kapseln und zusätzlich regelmäßig Pantoprazol. Warum kann die Wirkung nachlassen?",
    "options": {
      "A": "Pantoprazol bindet Itraconazol im Blut und verhindert die Verteilung ins Gewebe",
      "B": "Pantoprazol hemmt die renale Ausscheidung von Itraconazol und steigert den Spiegel",
      "C": "Pantoprazol induziert CYP3A4 so stark, dass Itraconazol sofort abgebaut wird",
      "D": "Itraconazol-Kapseln brauchen sauren Magensaft, Pantoprazol senkt die Aufnahme"
    },
    "answer": "D",
    "explanation": "Itraconazol-Kapseln lösen sich nur in saurem Milieu gut. Bei höherem Magen-pH sinkt die Bioverfügbarkeit. Möglich sind die Einnahme mit einem säurehaltigen Getränk oder eine Lösung bzw. Formulierung, die weniger pH-abhängig ist.",
    "id": 641
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient mit Herzinsuffizienz nimmt Digoxin und beginnt Johanniskraut. Welche Folge ist zu erwarten?",
    "options": {
      "A": "Johanniskraut induziert P-Glykoprotein, der Digoxinspiegel sinkt und die Wirkung lässt nach",
      "B": "Johanniskraut bindet an Natrium-Kalium-ATPase und verstärkt die Digoxinwirkung",
      "C": "Johanniskraut hat keinen Einfluss auf Digoxin, weil es nicht metabolisiert wird",
      "D": "Johanniskraut hemmt P-Glykoprotein, der Digoxinspiegel steigt und es droht eine Intoxikation"
    },
    "answer": "A",
    "explanation": "Digoxin ist ein Substrat des Transporters P-Glykoprotein. Johanniskraut steigert dessen Aktivität, die Bioverfügbarkeit sinkt. Beim Absetzen steigt der Spiegel wieder, deshalb ist die Dosis begleitend zu kontrollieren.",
    "id": 642
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient unter Citalopram 20 mg nimmt zusätzlich Omeprazol. Was ist zu beachten?",
    "options": {
      "A": "Omeprazol induziert CYP2C19, der Citalopramspiegel sinkt und die Dosis kann verdoppelt werden",
      "B": "Omeprazol hemmt CYP2C19, der Citalopramspiegel steigt, höchstens 20 mg Citalopram",
      "C": "Omeprazol bindet Citalopram im Magen und senkt die Resorption",
      "D": "Omeprazol hemmt CYP2D6, der Citalopramspiegel sinkt auf ein Viertel"
    },
    "answer": "B",
    "explanation": "Citalopram wird teilweise über CYP2C19 abgebaut. Omeprazol und Esomeprazol erhöhen den Spiegel, was das QT-Risiko steigert. Bei dieser Kombination wird die Tageshöchstdosis auf 20 mg begrenzt.",
    "id": 643
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient nimmt wegen Epilepsie Carbamazepin und wegen Vorhofflimmerns Apixaban. Wie ist die Kombination einzuordnen?",
    "options": {
      "A": "Carbamazepin ist mit Apixaban sinnvoll, weil es die antithrombotische Wirkung verstärkt",
      "B": "Carbamazepin verändert die Apixaban-Wirkung nicht, weil Apixaban renal eliminiert wird",
      "C": "Carbamazepin induziert CYP3A4, der Apixabanspiegel sinkt, Kombination meiden",
      "D": "Carbamazepin hemmt CYP3A4, der Apixabanspiegel steigt und die Blutungsgefahr wächst"
    },
    "answer": "C",
    "explanation": "Starke Induktoren wie Carbamazepin, Phenytoin, Rifampicin und Johanniskraut senken die Konzentration von DOAK. Ein Therapieversagen mit Schlaganfallrisiko ist möglich. Die Fachinformationen raten von der Kombination ab.",
    "id": 644
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Apotheker prüft die Medikation eines Patienten mit der Interaktionsdatenbank und erhält die Meldung schwerwiegende Interaktion zwischen zwei verordneten Stoffen. Was ist das richtige Vorgehen?",
    "options": {
      "A": "Eines der beiden Arzneimittel eigenmächtig weglassen und den Patienten nicht informieren",
      "B": "Mit dem Arzt Rücksprache halten, Alternativen vorschlagen und das Ergebnis dokumentieren",
      "C": "Den Patienten wegschicken und den Arzt nicht kontaktieren",
      "D": "Beide Arzneimittel ohne Rücksprache abgeben, weil der Arzt die Therapie bewusst gewählt hat"
    },
    "answer": "B",
    "explanation": "Eine Interaktionsmeldung verlangt Bewertung von Schweregrad, Patientensituation und Alternativen. Der Apotheker spricht mit dem Arzt und dokumentiert das Ergebnis. Eigenmächtiges Weglassen ist nicht zulässig.",
    "id": 645
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient nimmt Hydrochlorothiazid, Ramipril und Spironolacton und bekommt wegen Fieber Ibuprofen empfohlen. Was ist die sicherere Alternative?",
    "options": {
      "A": "Paracetamol in üblicher Dosierung, weil es die Nierendurchblutung nicht wesentlich beeinflusst",
      "B": "Diclofenac, weil es eine höhere Nierenselektivität besitzt und die Prostaglandine schont",
      "C": "Naproxen, weil es sich nicht auf Prostaglandine und die Nierendurchblutung auswirkt",
      "D": "Ibuprofen mit Zusatz von Aliskiren, damit der Blutdruck gleich bleibt"
    },
    "answer": "A",
    "explanation": "NSAR vermindern die Nierendurchblutung und erhöhen unter ACE-Hemmer und Diuretika das Risiko für Nierenversagen und Hyperkaliämie. Paracetamol ist bei kurzfristiger Anwendung meist die bessere Wahl.",
    "id": 646
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient mit Diabetes nimmt Glibenclamid und erhält wegen eines Pilzbefalls Fluconazol. Welche Gefahr besteht?",
    "options": {
      "A": "Fluconazol hemmt CYP2C9, der Glibenclamidspiegel steigt und es droht eine schwere Hypoglykämie",
      "B": "Fluconazol hemmt CYP1A2, der Blutzucker bleibt unverändert, weil Glibenclamid nicht abgebaut wird",
      "C": "Fluconazol induziert CYP2C9, der Glibenclamidspiegel sinkt und der Blutzucker steigt",
      "D": "Fluconazol bindet Glibenclamid im Darm, die Resorption sinkt auf die Hälfte"
    },
    "answer": "A",
    "explanation": "Sulfonylharnstoffe wie Glibenclamid und Glimepirid werden über CYP2C9 abgebaut. Fluconazol als CYP2C9-Hemmer erhöht die Exposition und damit das Risiko für Unterzuckerungen. Blutzuckerkontrollen sind erforderlich.",
    "id": 647
  },
  {
    "domain": "wechselwirkungen",
    "question": "Eine Patientin unter Fluoxetin wird wegen Migräne mit einem Triptan behandelt. Welche Aussage ist zutreffend?",
    "options": {
      "A": "Die Kombination kann ein Serotoninsyndrom auslösen, das Risiko ist selten",
      "B": "Die Kombination ist kontraindiziert, weil sie regelmäßig zu einem Serotoninsyndrom führt",
      "C": "Die Kombination ist unproblematisch, weil Triptane keine Serotoninrezeptoren ansprechen",
      "D": "Die Kombination hebt die Wirkung des Triptans auf, deshalb ist sie wirkungslos"
    },
    "answer": "A",
    "explanation": "Triptane sind 5-HT1B/1D-Agonisten. Das Risiko für ein Serotoninsyndrom mit SSRI gilt als gering, die Fachinformationen warnen dennoch. Patienten sollten Warnzeichen kennen, die Therapie wird nicht pauschal ausgeschlossen.",
    "id": 648
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient nimmt Colchicin gegen Gicht und erhält zusätzlich Clarithromycin. Welche Gefahr droht?",
    "options": {
      "A": "Verdrängung aus der Eiweißbindung führt zu einem kurzzeitigen Anstieg ohne klinische Folgen",
      "B": "Induktion von CYP3A4 führt zu niedrigen Colchicinspiegeln und Gichtanfällen",
      "C": "Hemmung von CYP2D6 führt zu einer verstärkten Wirkung des Antibiotikums",
      "D": "Colchicinspiegel steigen durch Hemmung von CYP3A4 und P-Glykoprotein, Intoxikation droht"
    },
    "answer": "D",
    "explanation": "Colchicin hat eine geringe therapeutische Breite und ist Substrat von CYP3A4 und P-Glykoprotein. Clarithromycin hemmt beides und kann zu schweren, teils tödlichen Vergiftungen führen. Die Kombination ist zu vermeiden.",
    "id": 649
  },
  {
    "domain": "wechselwirkungen",
    "question": "Ein Patient nimmt Atorvastatin und trinkt täglich einen großen Becher Grapefruitsaft. Wie ist zu beraten?",
    "options": {
      "A": "Grapefruitsaft senkt den Atorvastatinspiegel, die Dosis ist zu erhöhen",
      "B": "Grapefruitsaft verändert den Atorvastatinspiegel nicht, weil er CYP2D6 beeinflusst",
      "C": "Große Mengen Grapefruitsaft erhöhen den Atorvastatinspiegel, daher einschränken",
      "D": "Grapefruitsaft verstärkt die Wirkung von Rosuvastatin, nicht aber von Atorvastatin"
    },
    "answer": "C",
    "explanation": "Atorvastatin wird über CYP3A4 abgebaut, intestinales CYP3A4 wird von Grapefruit gehemmt. Große Mengen können die Exposition merklich steigern. Pravastatin und Rosuvastatin sind kaum betroffen.",
    "id": 650
  },
  {
    "domain": "herz_kreislauf",
    "question": "Ein Patient unter Ramipril klagt über trockenen Reizhusten. Welcher Mechanismus erklärt diese Nebenwirkung am besten?",
    "options": {
      "A": "Blockade der AT1-Rezeptoren in der Bronchialschleimhaut mit konsekutiver Schleimhautschwellung",
      "B": "Ansammlung von Bradykinin und Substanz P, da das Angiotensin-Converting-Enzym diese Peptide nicht mehr abbaut",
      "C": "Direkte Hemmung der Reninfreisetzung in der Niere mit reflektorischer Vagusreizung",
      "D": "Histaminfreisetzung aus Mastzellen durch das Prodrug-Molekül nach Aktivierung in der Leber"
    },
    "answer": "B",
    "explanation": "ACE baut auch Bradykinin ab. Wird es gehemmt, reichern sich Bradykinin und Substanz P an und reizen die Atemwege. Sartane hemmen das Enzym nicht und lösen den Husten deshalb kaum aus.",
    "id": 651
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welche Aussage zu Sartanen im Vergleich zu ACE-Hemmern trifft zu?",
    "options": {
      "A": "Sartane blockieren den AT1-Rezeptor und verursachen seltener Reizhusten",
      "B": "Sartane hemmen das Angiotensin-Converting-Enzym und erhöhen dadurch den Bradykininspiegel wie ACE-Hemmer",
      "C": "Sartane sind in der Schwangerschaft im zweiten Trimenon im Gegensatz zu ACE-Hemmern ausdrücklich zugelassen",
      "D": "Sartane senken den Kaliumspiegel im Serum deutlich, weshalb eine Kombination mit Spironolacton günstig ist"
    },
    "answer": "A",
    "explanation": "Sartane wirken am AT1-Rezeptor und lassen den Bradykininabbau unberührt. Wie ACE-Hemmer sind sie fetotoxisch und können Kalium erhöhen.",
    "id": 652
  },
  {
    "domain": "herz_kreislauf",
    "question": "Eine 34-jährige Patientin unter Enalapril teilt mit, dass sie schwanger ist. Was ist die richtige Empfehlung?",
    "options": {
      "A": "Weiternehmen bis zur Geburt, weil ACE-Hemmer in der Schwangerschaft als Mittel der Wahl gegen Hypertonie gelten",
      "B": "Dosis halbieren und im dritten Trimenon wieder auf die volle Dosis steigern, um die Plazentadurchblutung zu sichern",
      "C": "Rücksprache mit dem Arzt zur Umstellung, da ACE-Hemmer fetotoxisch wirken",
      "D": "Auf ein Sartan wechseln, weil dessen Risiko für das Ungeborene im Vergleich deutlich geringer eingestuft wird"
    },
    "answer": "C",
    "explanation": "ACE-Hemmer und Sartane schädigen die fetale Niere und können Oligohydramnion verursachen. Bevorzugt werden Methyldopa, Labetalol oder Nifedipin.",
    "id": 653
  },
  {
    "domain": "herz_kreislauf",
    "question": "Ein Patient mit Herzinsuffizienz nimmt Ramipril und Spironolacton. Welche Laborkontrolle ist besonders wichtig?",
    "options": {
      "A": "Natrium und Calcium im Serum, da beide Arzneistoffe zu einer Hypokaliämie mit Hypocalcämie führen",
      "B": "Kalium und Kreatinin im Serum, da beide Arzneistoffe eine Hyperkaliämie begünstigen",
      "C": "Blutzucker und HbA1c, da beide Arzneistoffe die Insulinfreisetzung des Pankreas stark steigern",
      "D": "Leukozyten und Thrombozyten, da beide Arzneistoffe typischerweise das Knochenmark unterdrücken"
    },
    "answer": "B",
    "explanation": "ACE-Hemmer vermindern die Aldosteronwirkung, Spironolacton blockiert den Mineralocorticoidrezeptor. Beide halten Kalium zurück, besonders bei Niereninsuffizienz.",
    "id": 654
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welche Kombination aus Wirkstoff und typischer Nebenwirkung ist richtig zugeordnet?",
    "options": {
      "A": "Verapamil und Durchfall durch gesteigerte Darmmotilität wegen Kalziumeinstrom",
      "B": "Bisoprolol und Reflextachykardie durch Aktivierung der beta-1-Rezeptoren am Herzen",
      "C": "Hydrochlorothiazid und Hypercalciurie mit Neigung zu Nierensteinen aus Calciumoxalat",
      "D": "Amlodipin und periphere Knöchelödeme durch Gefäßweitstellung vor den Kapillaren"
    },
    "answer": "D",
    "explanation": "Dihydropyridine erweitern die Arteriolen stärker als die Venolen, das Ödem entsteht durch den erhöhten Kapillardruck. Verapamil verursacht eher Obstipation, Thiazide senken die Calciumausscheidung.",
    "id": 655
  },
  {
    "domain": "herz_kreislauf",
    "question": "Warum sollte ein Patient mit insulinpflichtigem Diabetes unter einem Betablocker besonders beraten werden?",
    "options": {
      "A": "Betablocker heben die Insulinwirkung auf und führen deshalb zu stark erhöhten Blutzuckerwerten am Morgen",
      "B": "Betablocker verstärken die Anzeichen einer Hypoglykämie und lösen eine verfrühte Alarmreaktion aus",
      "C": "Warnzeichen wie Herzklopfen und Zittern können abgeschwächt sein, Schwitzen bleibt",
      "D": "Betablocker hemmen die Insulinresorption aus dem Unterhautfettgewebe und verlangsamen den Wirkeintritt"
    },
    "answer": "C",
    "explanation": "Die adrenerge Gegenregulation (Tachykardie, Tremor) wird blockiert, die Hypoglykämie bleibt unbemerkt. Die cholinerge Schweißreaktion ist nicht betroffen.",
    "id": 656
  },
  {
    "domain": "herz_kreislauf",
    "question": "Eine Patientin mit Asthma bronchiale erhält ein Rezept über Propranolol 40 mg. Wie reagieren Sie?",
    "options": {
      "A": "Abgabe ohne Bedenken, da Propranolol bronchialselektiv wirkt und die Bronchien erweitert",
      "B": "Abgabe mit dem Hinweis, das Notfallspray vorsorglich gleichzeitig einzunehmen, um die Bronchien zu schützen",
      "C": "Rücksprache mit dem Arzt, da unselektive Betablocker eine Bronchokonstriktion auslösen können",
      "D": "Abgabe mit halbierter Dosis, weil die Bronchokonstriktion erst ab 80 mg auftritt"
    },
    "answer": "C",
    "explanation": "Propranolol blockiert beta-1- und beta-2-Rezeptoren. Die Blockade der beta-2-Rezeptoren in der Bronchialmuskulatur kann einen Asthmaanfall auslösen. Bevorzugt werden beta-1-selektive Wirkstoffe, aber auch diese nur mit Vorsicht.",
    "id": 657
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welche Kombination ist wegen des Risikos eines hochgradigen AV-Blocks und einer Bradykardie besonders problematisch?",
    "options": {
      "A": "Amlodipin zusammen mit Ramipril",
      "B": "Verapamil zusammen mit Metoprolol",
      "C": "Hydrochlorothiazid zusammen mit Losartan",
      "D": "Atorvastatin zusammen mit Ezetimib"
    },
    "answer": "B",
    "explanation": "Verapamil und Betablocker bremsen beide die Erregungsleitung im AV-Knoten und verringern die Herzfrequenz. Die anderen Paare wirken nicht in dieser Weise auf das Reizleitungssystem.",
    "id": 658
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welche Nebenwirkung ist für Thiaziddiuretika wie Hydrochlorothiazid typisch?",
    "options": {
      "A": "Hyperkaliämie, Hypernatriämie und ein Abfall der Harnsäure im Serum",
      "B": "Hypercalcämie mit Ausscheidung zu hoher Calciummengen im Urin und Osteoporose",
      "C": "Hypokaliämie, Hyponatriämie und ein Anstieg der Harnsäure im Serum",
      "D": "Hypoglykämie mit gesteigerter Insulinfreisetzung und Gewichtsabnahme in den ersten Wochen"
    },
    "answer": "C",
    "explanation": "Thiazide steigern die Natrium- und Kaliumausscheidung und hemmen die Harnsäuresekretion. Gleichzeitig senken sie die Calciumausscheidung und können den Blutzucker erhöhen.",
    "id": 659
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welche Nebenwirkung gilt als besonders typisch für hoch dosiertes Furosemid, vor allem bei schneller intravenöser Gabe?",
    "options": {
      "A": "Ototoxizität mit Tinnitus und Hörminderung",
      "B": "Photosensibilität mit Blasenbildung an Sonnenlicht ausgesetzter Haut",
      "C": "Gingivahyperplasie mit Zahnfleischwucherungen nach mehreren Wochen",
      "D": "Bradykardie mit AV-Block durch Hemmung des Natriumkanals"
    },
    "answer": "A",
    "explanation": "Schleifendiuretika können vor allem bei hohen Dosen, schneller Injektion oder Kombination mit Aminoglykosiden das Innenohr schädigen. Gingivahyperplasie tritt dagegen unter Ciclosporin oder Nifedipin auf.",
    "id": 660
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welcher Vorteil zeichnet Eplerenon gegenüber Spironolacton aus?",
    "options": {
      "A": "Es wirkt zusätzlich als Schleifendiuretikum und erhöht dadurch die Natriumausscheidung stärker als Spironolacton",
      "B": "Es bindet kaum an Androgen- und Progesteronrezeptoren und verursacht daher seltener eine Gynäkomastie",
      "C": "Es verursacht keine Hyperkaliämie, auch nicht bei eingeschränkter Nierenfunktion",
      "D": "Es ist wasserlöslich und kann deshalb im Gegensatz zu Spironolacton intravenös gegeben werden"
    },
    "answer": "B",
    "explanation": "Beide sind Aldosteronantagonisten. Eplerenon ist selektiver am Mineralocorticoidrezeptor, daher treten Gynäkomastie und Zyklusstörungen seltener auf. Das Hyperkaliämierisiko bleibt.",
    "id": 661
  },
  {
    "domain": "herz_kreislauf",
    "question": "Ein Patient nimmt Simvastatin 40 mg und bekommt wegen einer Bronchitis Clarithromycin verordnet. Was ist zu beachten?",
    "options": {
      "A": "Das Myopathierisiko steigt durch CYP3A4-Hemmung, Statin pausieren oder wechseln",
      "B": "Die Statinwirkung lässt nach, weil Clarithromycin CYP3A4 induziert. Eine Dosiserhöhung wird empfohlen",
      "C": "Die Kombination ist unbedenklich, da Simvastatin überwiegend über die Niere ausgeschieden wird",
      "D": "Es besteht das Risiko einer Hypoglykämie, weil beide Wirkstoffe die Insulinfreisetzung steigern"
    },
    "answer": "A",
    "explanation": "Simvastatin wird stark über CYP3A4 abgebaut. Hemmstoffe wie Clarithromycin erhöhen den Spiegel und damit das Risiko für Myopathie und Rhabdomyolyse.",
    "id": 662
  },
  {
    "domain": "herz_kreislauf",
    "question": "Warum wird Simvastatin traditionell abends eingenommen, Atorvastatin aber zu jeder Tageszeit?",
    "options": {
      "A": "Simvastatin wird durch Tageslicht zersetzt, Atorvastatin ist lichtstabil und kann deshalb morgens genommen werden",
      "B": "Simvastatin muss mit fetter Nahrung resorbiert werden, Atorvastatin benötigt keine Nahrung zur Aufnahme",
      "C": "Simvastatin hemmt ein Enzym, das nachts aktiv ist, Atorvastatin hemmt ein anderes Enzym des Tagesrhythmus",
      "D": "Simvastatin hat eine kurze Halbwertszeit, Atorvastatin wirkt dank langer Halbwertszeit rund um die Uhr"
    },
    "answer": "D",
    "explanation": "Die Cholesterinsynthese in der Leber ist nachts besonders aktiv. Statine mit kurzer Halbwertszeit sollten abends genommen werden, Atorvastatin und Rosuvastatin haben lange Halbwertszeiten.",
    "id": 663
  },
  {
    "domain": "herz_kreislauf",
    "question": "Wie wirkt Ezetimib?",
    "options": {
      "A": "Es hemmt den NPC1L1-Transporter im Dünndarm und vermindert die Aufnahme von Cholesterin",
      "B": "Es hemmt die HMG-CoA-Reduktase in der Leber und senkt die Cholesterinsynthese",
      "C": "Es bindet Gallensäuren im Darm und verhindert deren enterohepatischen Kreislauf",
      "D": "Es blockiert das Enzym PCSK9 und erhöht dadurch die Zahl der LDL-Rezeptoren auf den Leberzellen"
    },
    "answer": "A",
    "explanation": "Ezetimib vermindert die intestinale Cholesterinresorption und wird mit einem Statin kombiniert. Die Hemmung der HMG-CoA-Reduktase ist das Prinzip der Statine, die PCSK9-Hemmung gilt für Evolocumab.",
    "id": 664
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welche Aussage zu PCSK9-Hemmern wie Evolocumab ist richtig?",
    "options": {
      "A": "Es handelt sich um orale Kleinmoleküle, die zusammen mit einer fettreichen Mahlzeit eingenommen werden",
      "B": "Sie hemmen die Gallensäureresorption im terminalen Ileum und werden als Pulver dosiert",
      "C": "Sie werden über CYP3A4 abgebaut und dürfen deshalb nicht mit Antibiotika kombiniert werden",
      "D": "Es handelt sich um monoklonale Antikörper zur subkutanen Injektion, die den LDL-Cholesterinspiegel stark senken"
    },
    "answer": "D",
    "explanation": "Evolocumab und Alirocumab binden PCSK9, sodass mehr LDL-Rezeptoren erhalten bleiben und mehr LDL aus dem Blut aufgenommen wird. Die Anwendung erfolgt subkutan.",
    "id": 665
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welche Kombination erhöht das Risiko einer Rhabdomyolyse besonders stark?",
    "options": {
      "A": "Statin zusammen mit Ezetimib",
      "B": "Statin zusammen mit Gemfibrozil",
      "C": "Statin zusammen mit Colestyramin",
      "D": "Statin zusammen mit Omega-3-Fettsäuren"
    },
    "answer": "B",
    "explanation": "Gemfibrozil hemmt die Glucuronidierung der Statine und erhöht deren Spiegel. Die anderen Partner steigern das Myopathierisiko nicht oder kaum.",
    "id": 666
  },
  {
    "domain": "herz_kreislauf",
    "question": "Phenprocoumon ist ein Vitamin-K-Antagonist. Welcher Mechanismus trifft zu?",
    "options": {
      "A": "Direkte Hemmung der aktivierten Faktoren Xa und IIa im Plasma ohne Beteiligung von Vitamin K",
      "B": "Verstärkung der Wirkung von Antithrombin III, wodurch Thrombin und Faktor Xa schneller inaktiviert werden, ähnlich wie bei Heparin",
      "C": "Irreversible Hemmung der Cyclooxygenase der Thrombozyten und Abnahme der Thromboxan-A2-Bildung",
      "D": "Hemmung der Vitamin-K-Epoxid-Reduktase, sodass die Gamma-Carboxylierung der Faktoren II, VII, IX und X ausbleibt"
    },
    "answer": "D",
    "explanation": "Cumarine hemmen die Regeneration des reduzierten Vitamin K. Die Vitamin-K-abhängigen Gerinnungsfaktoren werden dann funktionslos gebildet.",
    "id": 667
  },
  {
    "domain": "herz_kreislauf",
    "question": "Warum wird bei Beginn einer Therapie mit Phenprocoumon häufig zunächst Heparin überlappend gegeben?",
    "options": {
      "A": "Heparin mindert den Wirkstoffabbau und verlängert die Halbwertszeit von Phenprocoumon",
      "B": "Phenprocoumon wird in den ersten Tagen nicht resorbiert und braucht eine Aufsättigung",
      "C": "Phenprocoumon wirkt anfangs prothrombotisch durch Hemmung des Antithrombins",
      "D": "Die Wirkung setzt erst nach mehreren Tagen ein, da bereits gebildete Faktoren abgebaut werden müssen"
    },
    "answer": "D",
    "explanation": "Die Faktorenhalbwertszeiten sind unterschiedlich lang, Faktor II etwa 60 Stunden. Der volle Effekt entsteht erst nach 2 bis 3 Tagen, deshalb wird überbrückt. Zusätzlich fallen Protein C und S früh ab, was kurz prothrombotisch wirkt.",
    "id": 668
  },
  {
    "domain": "herz_kreislauf",
    "question": "Ein Patient unter Phenprocoumon hat einen INR von 7 ohne Blutung. Welche Maßnahme ist am ehesten angezeigt?",
    "options": {
      "A": "Phenprocoumon pausieren und nach ärztlicher Entscheidung Vitamin K (Phytomenadion) geben",
      "B": "Protamin intravenös zur sofortigen Neutralisation der Wirkung geben",
      "C": "Idarucizumab als Antidot einsetzen und den INR nach etwa einer Stunde erneut kontrollieren lassen",
      "D": "Die Dosis verdoppeln, damit die Gerinnungsfaktoren schneller aufgebaut werden"
    },
    "answer": "A",
    "explanation": "Vitamin K stellt die Bildung funktionsfähiger Faktoren wieder her. Bei lebensbedrohlicher Blutung kommt zusätzlich PPSB zum Einsatz. Protamin wirkt bei Heparin, Idarucizumab bei Dabigatran.",
    "id": 669
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welche Wechselwirkung kann bei einem Patienten unter Phenprocoumon zu einem Abfall des INR führen?",
    "options": {
      "A": "Zusätzliche Einnahme von Amiodaron, das den Abbau hemmt",
      "B": "Behandlung eines Harnwegsinfekts mit Metronidazol über sieben Tage",
      "C": "Gabe von Fluconazol bei einer Pilzinfektion der Mundhöhle",
      "D": "Beginn einer Selbstmedikation mit Johanniskrautextrakt, das CYP-Enzyme induziert"
    },
    "answer": "D",
    "explanation": "Johanniskraut beschleunigt den Abbau von Phenprocoumon, dadurch sinkt die Wirkung. Amiodaron, Metronidazol und Fluconazol hemmen den Abbau und erhöhen den INR.",
    "id": 670
  },
  {
    "domain": "herz_kreislauf",
    "question": "Eine Schwangere benötigt wegen einer tiefen Beinvenenthrombose eine Antikoagulation. Welche Wahl ist sinnvoll?",
    "options": {
      "A": "Phenprocoumon, da es die Plazenta nicht passiert und gut steuerbar ist",
      "B": "Niedermolekulares Heparin, da es nicht plazentagängig ist und keine Embryopathie verursacht",
      "C": "Rivaroxaban, da es in der Schwangerschaft die größte Erfahrung und Zulassung hat",
      "D": "Dabigatran, da es wegen der Eiweißbindung nicht in den fetalen Kreislauf übergeht"
    },
    "answer": "B",
    "explanation": "Niedermolekulare Heparine passieren die Plazenta nicht und sind Mittel der Wahl. Cumarine verursachen die Warfarin-Embryopathie, DOAK sind in der Schwangerschaft nicht empfohlen.",
    "id": 671
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welche Aussage zum Antidot Protamin ist richtig?",
    "options": {
      "A": "Es neutralisiert Rivaroxaban und Apixaban innerhalb weniger Minuten durch Bindung im Plasma",
      "B": "Es hebt die Wirkung von Phenprocoumon auf, weil es Vitamin K ersetzt und Faktoren bildet",
      "C": "Es neutralisiert Dabigatran, indem es das Molekül im Plasma bindet",
      "D": "Es neutralisiert unfraktioniertes Heparin vollständig und niedermolekulares Heparin nur teilweise"
    },
    "answer": "D",
    "explanation": "Protamin ist ein basisches Peptid, das das saure Heparin bindet. Bei niedermolekularen Heparinen bleibt die Anti-Xa-Aktivität teilweise bestehen.",
    "id": 672
  },
  {
    "domain": "herz_kreislauf",
    "question": "Bei einem Patienten fällt unter Heparin am achten Behandlungstag die Thrombozytenzahl von 250 auf 90 pro Nanoliter. Woran denken Sie?",
    "options": {
      "A": "An eine harmlose Verdünnungsreaktion, die sich ohne Änderung der Therapie von selbst bessert",
      "B": "An eine Vitamin-K-Mangel-Blutung, die mit Phytomenadion behandelt werden sollte",
      "C": "An eine HIT Typ II, Heparin absetzen und auf Argatroban oder Danaparoid wechseln",
      "D": "An eine Folsäuremangelanämie, die durch eine Gabe von Folsäure behoben werden kann"
    },
    "answer": "C",
    "explanation": "Die HIT II ist eine immunvermittelte, paradoxerweise prothrombotische Reaktion typischerweise nach 5 bis 14 Tagen. Heparine müssen ersetzt werden, bei NMH besteht Kreuzreaktivität.",
    "id": 673
  },
  {
    "domain": "herz_kreislauf",
    "question": "Wie wird die Therapie mit unfraktioniertem Heparin im Routinefall üblicherweise überwacht?",
    "options": {
      "A": "Mit dem INR-Wert aus der Quick-Messung",
      "B": "Mit der Blutungszeit nach Duke am Ohrläppchen",
      "C": "Mit der Bestimmung des Fibrinogenspiegels und der Thrombinzeit im Plasma",
      "D": "Mit der aktivierten partiellen Thromboplastinzeit (aPTT)"
    },
    "answer": "D",
    "explanation": "UFH verlängert die aPTT, der Zielbereich liegt meist beim 1,5- bis 2,5-Fachen des Ausgangswerts. Der INR dient der Cumarinkontrolle.",
    "id": 674
  },
  {
    "domain": "herz_kreislauf",
    "question": "Was gilt für Fondaparinux?",
    "options": {
      "A": "Es hemmt Thrombin direkt und wird überwiegend über die Leber metabolisiert",
      "B": "Es ist ein Vitamin-K-Antagonist mit einer Wirkdauer von mehreren Tagen",
      "C": "Indirekte Faktor-Xa-Hemmung über Antithrombin, überwiegend renale Ausscheidung",
      "D": "Es ist ein Thrombozytenaggregationshemmer und blockiert den P2Y12-Rezeptor der Blutplättchen"
    },
    "answer": "C",
    "explanation": "Fondaparinux ist ein synthetisches Pentasaccharid. Es ist bei stark eingeschränkter Nierenfunktion kontraindiziert, da es sich anreichert.",
    "id": 675
  },
  {
    "domain": "herz_kreislauf",
    "question": "Was ist bei der Einnahme von Rivaroxaban 20 mg zu beachten?",
    "options": {
      "A": "Die Tablette sollte mit einer Mahlzeit eingenommen werden, damit die Aufnahme ausreichend ist",
      "B": "Die Tablette muss auf nüchternen Magen mit viel Wasser eingenommen werden",
      "C": "Die Tablette sollte zerkaut und mit Milch geschluckt werden, um die Aufnahme deutlich zu steigern",
      "D": "Die Tablette muss abends und zusammen mit einem Protonenpumpenhemmer eingenommen werden"
    },
    "answer": "A",
    "explanation": "Rivaroxaban 15 und 20 mg haben mit Nahrung eine deutlich bessere Bioverfügbarkeit. Es ist ein direkter Faktor-Xa-Hemmer.",
    "id": 676
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welche Aussage zu Dabigatranetexilat-Kapseln ist richtig?",
    "options": {
      "A": "Die Kapseln können zur Erleichterung des Schluckens geöffnet und der Inhalt in Joghurt gegeben werden",
      "B": "Die Kapseln können in einem Wochendispenser für vier Wochen vorgerichtet werden",
      "C": "Die Kapseln werden überwiegend hepatisch eliminiert und sind bei Niereninsuffizienz unbedenklich",
      "D": "Die Kapseln dürfen nicht geöffnet werden und sind im Originalbehältnis vor Feuchtigkeit zu schützen"
    },
    "answer": "D",
    "explanation": "Die Kapsel enthält Pellets mit einer Weinsäure-Matrix. Das Öffnen erhöht die Bioverfügbarkeit stark, Feuchtigkeit macht den Wirkstoff instabil. Etwa 80 Prozent werden renal eliminiert.",
    "id": 677
  },
  {
    "domain": "herz_kreislauf",
    "question": "Für welchen Zweck ist Idarucizumab zugelassen?",
    "options": {
      "A": "Aufhebung der Wirkung von Rivaroxaban und Apixaban bei Blutungen",
      "B": "Aufhebung der Wirkung von Phenprocoumon durch Ersatz der Gerinnungsfaktoren",
      "C": "Aufhebung der Wirkung von Heparin durch Bindung an Antithrombin",
      "D": "Aufhebung der Dabigatranwirkung bei Notfalloperationen oder lebensbedrohlichen Blutungen"
    },
    "answer": "D",
    "explanation": "Idarucizumab ist ein Antikörperfragment, das spezifisch Dabigatran bindet. Für Faktor-Xa-Hemmer gelten andere Maßnahmen.",
    "id": 678
  },
  {
    "domain": "herz_kreislauf",
    "question": "Eine 82-jährige Patientin mit Vorhofflimmern wiegt 58 kg, ihr Serumkreatinin liegt bei 1,6 mg/dl. Wie ist die Apixaban-Dosis bei nicht valvulärem Vorhofflimmern einzustufen?",
    "options": {
      "A": "2,5 mg zweimal täglich, da mindestens zwei Reduktionskriterien erfüllt sind",
      "B": "5 mg zweimal täglich, da ein Reduktionskriterium vorliegt",
      "C": "10 mg zweimal täglich, weil das Alter ein erhöhtes Schlaganfallrisiko begründet",
      "D": "2,5 mg einmal täglich, weil die Halbwertszeit bei älteren Frauen verdoppelt ist"
    },
    "answer": "A",
    "explanation": "Alle drei Kriterien liegen vor, nötig sind zwei. Die Standarddosis von 5 mg zweimal täglich wird dann auf 2,5 mg zweimal täglich reduziert.",
    "id": 679
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welche Arzneistoffe erhöhen die Plasmaspiegel von Rivaroxaban und Apixaban am stärksten und sollten nicht gemeinsam gegeben werden?",
    "options": {
      "A": "Schwache Hemmstoffe von CYP1A2 wie Fluvoxamin in niedriger Dosis",
      "B": "Starke Hemmstoffe von CYP3A4 und P-Glykoprotein wie Ketoconazol oder Ritonavir",
      "C": "Protonenpumpenhemmer wie Pantoprazol durch Anhebung des Magen-pH",
      "D": "Betablocker wie Metoprolol durch Hemmung der Leberdurchblutung"
    },
    "answer": "B",
    "explanation": "Rivaroxaban und Apixaban werden über CYP3A4 und das Transportprotein P-gp eliminiert. Starke Doppelhemmer erhöhen das Blutungsrisiko deutlich.",
    "id": 680
  },
  {
    "domain": "herz_kreislauf",
    "question": "Eine Patientin mit mechanischer Mitralklappe wurde bisher mit Phenprocoumon eingestellt. Der Arzt erwägt den Wechsel auf ein DOAK. Wie ist das zu bewerten?",
    "options": {
      "A": "Das ist die bevorzugte Strategie, da DOAK bei mechanischen Klappen sicherer wirken und seltener Blutungen verursachen als Cumarine",
      "B": "Das ist bei der Mitralklappe möglich, bei der Aortenklappe jedoch kontraindiziert",
      "C": "Das ist möglich, wenn die Dosis auf das Doppelte der Standarddosis erhöht wird",
      "D": "Davon ist abzuraten, da DOAK bei mechanischen Herzklappen schlechter wirken und kontraindiziert sind"
    },
    "answer": "D",
    "explanation": "Studien zeigten mehr thromboembolische Ereignisse und Blutungen unter Dabigatran bei mechanischen Klappen. Vitamin-K-Antagonisten bleiben Standard.",
    "id": 681
  },
  {
    "domain": "herz_kreislauf",
    "question": "Wie wirkt Acetylsalicylsäure in niedriger Dosis (100 mg) auf die Thrombozyten?",
    "options": {
      "A": "Sie hemmt die COX-1 irreversibel, die Wirkung hält etwa die Lebensdauer der Thrombozyten an",
      "B": "Sie hemmt den P2Y12-Rezeptor reversibel, die Wirkung klingt nach etwa 24 Stunden wieder ab, der Effekt ist schwächer als bei ASS",
      "C": "Sie blockiert den Glykoprotein-IIb/IIIa-Rezeptor und verhindert die Fibrinogenbindung",
      "D": "Sie hemmt die Phosphodiesterase und erhöht cAMP in den Thrombozyten"
    },
    "answer": "A",
    "explanation": "Thrombozyten haben keinen Zellkern und können das Enzym nicht neu bilden. Deshalb ist die Hemmung bis zu etwa 8 bis 10 Tage nachweisbar.",
    "id": 682
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welche Wechselwirkung ist für Clopidogrel besonders relevant?",
    "options": {
      "A": "Omeprazol erhöht die Wirkung, weil es CYP2C19 induziert und mehr aktiven Metaboliten bildet",
      "B": "Omeprazol kann über CYP2C19 die Aktivierung des Prodrugs mindern, Pantoprazol wird bevorzugt",
      "C": "Pantoprazol blockiert die Aktivierung von Clopidogrel stark und ist deshalb kontraindiziert",
      "D": "Johanniskraut vermindert die Thrombozytenhemmung, da es die Resorption im Magen vermindert"
    },
    "answer": "B",
    "explanation": "Clopidogrel muss durch CYP2C19 in seinen aktiven Metaboliten umgewandelt werden. Omeprazol und Esomeprazol hemmen dieses Enzym.",
    "id": 683
  },
  {
    "domain": "herz_kreislauf",
    "question": "Eine Patientin unter Ticagrelor berichtet über Atemnot ohne Herz- oder Lungenerkrankung. Wie ist das einzuordnen?",
    "options": {
      "A": "Atemnot tritt vor allem bei Clopidogrel auf und ist bei Ticagrelor nicht beschrieben",
      "B": "Atemnot weist auf eine Allergie gegen Thrombozytenhemmer hin und erfordert ein Antihistaminikum",
      "C": "Die Dyspnoe ist Folge einer Wirkung auf die Schilddrüse und bessert sich mit Levothyroxin",
      "D": "Dyspnoe ist eine bekannte, häufige Nebenwirkung von Ticagrelor, ärztliche Abklärung ist dennoch angezeigt"
    },
    "answer": "D",
    "explanation": "Ticagrelor erhöht vermutlich über Adenosin die Atemempfindung. Die Dyspnoe ist meist mild und selbstlimitierend, kann aber zum Absetzen führen.",
    "id": 684
  },
  {
    "domain": "herz_kreislauf",
    "question": "Bei einem Patienten mit Digoxin-Therapie ist die Toxizitätsgefahr besonders erhöht, wenn gleichzeitig …",
    "options": {
      "A": "eine Hypokaliämie besteht, etwa durch ein Schleifendiuretikum",
      "B": "eine Hyperkaliämie durch einen ACE-Hemmer besteht",
      "C": "die Einnahme mit einer Mahlzeit erfolgt",
      "D": "ein niedriger Blutdruck vorliegt"
    },
    "answer": "A",
    "explanation": "Niedriges Kalium begünstigt die Bindung von Digoxin an die Na/K-ATPase und damit Arrhythmien. Hohes Kalium vermindert die Bindung.",
    "id": 685
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welche Aussage zu Amiodaron trifft zu?",
    "options": {
      "A": "Es hat eine kurze Halbwertszeit von wenigen Stunden und wird überwiegend über die Niere ausgeschieden",
      "B": "Es verbessert die Schilddrüsenfunktion und wird zur Behandlung der Hypothyreose eingesetzt",
      "C": "Lange Halbwertszeit von Wochen, Schilddrüsenstörungen, Lungenfibrose und Hornhautablagerungen möglich",
      "D": "Es ist ein beta-1-selektiver Blocker ohne Wirkung auf Kaliumkanäle"
    },
    "answer": "C",
    "explanation": "Amiodaron enthält Iod, ist stark lipophil und reichert sich im Gewebe an. Kontrolle von TSH, Lungenfunktion und Augen sind sinnvoll.",
    "id": 686
  },
  {
    "domain": "herz_kreislauf",
    "question": "Was ist bei der Anwendung von Nitroglycerin-Pflastern im Dauergebrauch zu beachten?",
    "options": {
      "A": "Das Pflaster sollte ununterbrochen getragen werden, damit die Wirkung konstant bleibt",
      "B": "Ein nitratfreies Intervall von mehreren Stunden vermeidet eine Toleranzentwicklung",
      "C": "Das Pflaster muss auf entzündeter Haut aufgeklebt werden, damit die Aufnahme steigt",
      "D": "Das Pflaster ist mit Sildenafil gut kombinierbar, weil beide Wirkungen sich ergänzen"
    },
    "answer": "B",
    "explanation": "Dauerhafte Nitratzufuhr führt zur Toleranz. Die Kombination mit PDE-5-Hemmern kann lebensbedrohliche Blutdruckabfälle auslösen.",
    "id": 687
  },
  {
    "domain": "herz_kreislauf",
    "question": "Ivabradin wird bei Herzinsuffizienz eingesetzt. Welche Aussage trifft zu?",
    "options": {
      "A": "Es blockiert beta-1-Rezeptoren und verursacht daher häufig eine Bronchokonstriktion mit Atemnot bei Asthmatikern",
      "B": "Es hemmt die Natrium-Kalium-ATPase und erhöht die Kontraktionskraft des Herzmuskels",
      "C": "Es hemmt den If-Kanal im Sinusknoten, senkt die Herzfrequenz und löst mitunter Phosphene aus",
      "D": "Es erweitert die Venen über Stickstoffmonoxid und senkt die Vorlast"
    },
    "answer": "C",
    "explanation": "Ivabradin senkt die Herzfrequenz ohne negativ inotrope Wirkung. Visuelle Phänomene sind eine typische Nebenwirkung.",
    "id": 688
  },
  {
    "domain": "herz_kreislauf",
    "question": "Wann sollte Metformin vorübergehend abgesetzt werden?",
    "options": {
      "A": "Bei Erkältungen, weil Metformin die Immunabwehr dämpft",
      "B": "Vor jodhaltigem Kontrastmittel bei eingeschränkter Nierenfunktion, wegen der Laktatazidosegefahr",
      "C": "Bei Einnahme von Vitamin C, weil beide Stoffe die Resorption gegenseitig blockieren",
      "D": "Bei sportlicher Aktivität, weil Metformin die Muskelaufnahme von Glukose blockiert"
    },
    "answer": "B",
    "explanation": "Metformin wird renal eliminiert. Bei akuter Nierenschädigung etwa nach Kontrastmittel kann es sich anreichern und eine Laktatazidose auslösen.",
    "id": 689
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welche Langzeitwirkung ist unter Metformin zu beachten?",
    "options": {
      "A": "Ein Vitamin-B12-Mangel durch verminderte Resorption im Ileum",
      "B": "Ein Vitamin-K-Mangel mit verlängerter Blutungszeit",
      "C": "Ein Calciummangel mit Tetanie nach wenigen Wochen",
      "D": "Ein Eisenüberschuss mit Hämochromatose"
    },
    "answer": "A",
    "explanation": "Bei längerer Anwendung kann die B12-Aufnahme beeinträchtigt sein. Kontrollen sind besonders bei Neuropathie oder Anämie sinnvoll.",
    "id": 690
  },
  {
    "domain": "herz_kreislauf",
    "question": "Warum gilt Glibenclamid bei älteren Patienten als ungünstig?",
    "options": {
      "A": "Es hemmt die Gluconeogenese so stark, dass Lactat im Blut ansteigt und eine Azidose droht",
      "B": "Es erhöht oft den Blutdruck und verstärkt die Wirkung von Diuretika und Betablockern",
      "C": "Es hat aktive Metaboliten mit langer Wirkdauer und verursacht häufiger anhaltende Hypoglykämien",
      "D": "Es wird zum Teil in der Lunge gespeichert und verursacht Atemnot"
    },
    "answer": "C",
    "explanation": "Sulfonylharnstoffe stimulieren die Insulinfreisetzung unabhängig vom Blutzucker. Glibenclamid steht auf der PRISCUS-Liste und gilt bei Älteren wegen der Hypoglykämiegefahr als potenziell ungeeignet.",
    "id": 691
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welche Nebenwirkung ist für SGLT2-Hemmer wie Empagliflozin typisch?",
    "options": {
      "A": "Schwere Hypoglykämien durch gesteigerte Insulinfreisetzung der Betazellen",
      "B": "Gewichtszunahme durch Wassereinlagerung und Zunahme einer Herzinsuffizienz",
      "C": "Genitale Mykosen, Harnwegsinfekte und selten eine euglykämische Ketoazidose",
      "D": "Sehr häufige Pankreatitis und Gallensteinbildung unter der Therapie"
    },
    "answer": "C",
    "explanation": "SGLT2-Hemmer fördern die Glukoseausscheidung im Urin, das begünstigt Pilzinfektionen. Bei akuter Erkrankung, Fasten oder vor Operationen sollte man sie pausieren.",
    "id": 692
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welche Aussage zu GLP-1-Rezeptoragonisten wie Semaglutid ist richtig?",
    "options": {
      "A": "Sie werden subkutan gespritzt und verursachen häufig Übelkeit, die oft im Verlauf nachlässt",
      "B": "Sie werden als Tablette zum Frühstück genommen und blockieren die Glucoseaufnahme im Darm",
      "C": "Sie führen zu starker Gewichtszunahme und werden bei Adipositas vermieden",
      "D": "Sie steigern die Insulinfreisetzung unabhängig vom Blutzucker und verursachen häufig Hypoglykämien"
    },
    "answer": "A",
    "explanation": "GLP-1-Agonisten steigern glukoseabhängig die Insulinsekretion, hemmen Glucagon und verzögern die Magenentleerung. Das senkt Blutzucker und Gewicht.",
    "id": 693
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welche Beratung gehört zur Abgabe von Acarbose?",
    "options": {
      "A": "Reine Glukose geben, da Haushaltszucker zu langsam gespalten wird",
      "B": "Acarbose wird nach dem Essen genommen, damit die Magenverträglichkeit steigt",
      "C": "Bei einer Hypoglykämie ist Haushaltszucker wirksamer als Traubenzucker",
      "D": "Acarbose verursacht Verstopfung und sollte mit Abführmitteln kombiniert werden"
    },
    "answer": "A",
    "explanation": "Acarbose hemmt die alpha-Glucosidasen im Dünndarm, daher wird Saccharose nur langsam gespalten. Typisch sind Blähungen. Die Einnahme erfolgt zu Beginn der Mahlzeit.",
    "id": 694
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welche Aussage zu Pioglitazon trifft zu?",
    "options": {
      "A": "Es senkt das Körpergewicht und wird bei Herzinsuffizienz bevorzugt",
      "B": "Es wirkt als Sulfonylharnstoff und steigert die Insulinfreisetzung",
      "C": "Es kann Ödeme verursachen und ist bei Herzinsuffizienz kontraindiziert",
      "D": "Es hemmt die Dipeptidylpeptidase 4 und verlängert die Wirkung von GLP-1"
    },
    "answer": "C",
    "explanation": "Pioglitazon aktiviert PPAR-gamma, erhöht die Insulinsensitivität und führt zu Flüssigkeitsretention.",
    "id": 695
  },
  {
    "domain": "herz_kreislauf",
    "question": "Wie sollte ein in Gebrauch befindlicher Insulinpen im Alltag aufbewahrt werden?",
    "options": {
      "A": "Bei Raumtemperatur, geschützt vor Hitze und Licht, meist etwa vier Wochen",
      "B": "Ständig im Kühlschrank bei 2 bis 8 Grad, um die Haltbarkeit zu sichern",
      "C": "Im Gefrierfach bei minus 18 Grad, damit sich der Wirkstoff nicht zersetzt",
      "D": "Im Handschuhfach des Autos, damit er jederzeit griffbereit ist"
    },
    "answer": "A",
    "explanation": "Ungeöffnete Vorräte gehören in den Kühlschrank. Der angebrochene Pen wird kühl-temperiert aufbewahrt, kaltes Insulin ist beim Spritzen schmerzhafter. Frieren zerstört das Insulin.",
    "id": 696
  },
  {
    "domain": "herz_kreislauf",
    "question": "Wie unterscheiden sich Normalinsulin und NPH-Insulin in der Anwendung?",
    "options": {
      "A": "Normalinsulin ist eine Suspension und muss geschüttelt werden, NPH-Insulin ist klar",
      "B": "Beide sind klare Lösungen und müssen intravenös gespritzt werden",
      "C": "NPH-Insulin ist eine Suspension und wird vor dem Spritzen gleichmäßig durchmischt",
      "D": "Beide sind Suspensionen, die vor der Injektion kräftig geschüttelt werden"
    },
    "answer": "C",
    "explanation": "NPH-Insulin enthält Protamin und ist trüb. Es wird mehrmals geschwenkt. Normalinsulin ist eine klare Lösung und kann bei Bedarf intravenös gegeben werden.",
    "id": 697
  },
  {
    "domain": "herz_kreislauf",
    "question": "Ein Patient fragt, wie lange er nach einer Injektion von Normalinsulin bis zum Essen warten soll. Was ist richtig?",
    "options": {
      "A": "Es muss keine Wartezeit eingehalten werden, auch bei Normalinsulin kann sofort gegessen werden, ohne Folgen",
      "B": "Etwa 15 bis 30 Minuten, schnell wirksame Analoga können unmittelbar vor der Mahlzeit gespritzt werden",
      "C": "Etwa zwei Stunden, damit das Insulin resorbiert ist",
      "D": "Mindestens eine Stunde nach der Mahlzeit, damit der Blutzucker bereits gestiegen ist"
    },
    "answer": "B",
    "explanation": "Normalinsulin setzt langsamer ein als Analoga wie Insulin lispro oder aspart. Der Spritz-Ess-Abstand verhindert eine Unterzuckerung vor dem Essen.",
    "id": 698
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welche Aussage zu Insulin glargin (U100) ist richtig?",
    "options": {
      "A": "Es ist eine Suspension und muss vor dem Spritzen gut durchmischt werden",
      "B": "Es hat einen ausgeprägten Wirkgipfel nach zwei Stunden und wird zu den Mahlzeiten gespritzt",
      "C": "Es kann mit Normalinsulin in einer Spritze gemischt werden, um die Wirkdauer zu verlängern",
      "D": "Klare Lösung, einmal täglich, nicht in einer Spritze mit anderen Insulinen mischen"
    },
    "answer": "D",
    "explanation": "Glargin fällt im Gewebe aus und wirkt langsam und flach über etwa 24 Stunden. Es ist wegen des sauren pH nicht mischbar.",
    "id": 699
  },
  {
    "domain": "herz_kreislauf",
    "question": "Ein Patient mit Diabetes ist bei Bewusstsein, schwitzt und zittert, der Blutzucker liegt bei 48 mg/dl. Was ist die richtige erste Maßnahme?",
    "options": {
      "A": "Eine Tafel Schokolade essen, damit das enthaltene Fett die Aufnahme des Zuckers verlangsamt",
      "B": "Schnelle Kohlenhydrate wie Traubenzucker oder Saft, etwa 15 bis 20 Gramm",
      "C": "Insulin spritzen, um die Gegenregulation anzuregen",
      "D": "Eine Stunde abwarten und den Blutzucker erneut messen"
    },
    "answer": "B",
    "explanation": "Schnelle Kohlenhydrate heben den Blutzucker rasch. Fett verzögert die Resorption. Bei Bewusstlosigkeit wird Glukagon intramuskulär, subkutan oder nasal gegeben.",
    "id": 700
  },
  {
    "domain": "herz_kreislauf",
    "question": "Ein Patient mit Typ-1-Diabetes hat einen Faktor von 1,5 IE Normalinsulin pro BE. Er isst eine Mahlzeit mit 6 BE. Welche Dosis ergibt sich rechnerisch für das Essen?",
    "options": {
      "A": "4 IE",
      "B": "7,5 IE",
      "C": "9 IE",
      "D": "12 IE"
    },
    "answer": "C",
    "explanation": "6 BE mal 1,5 IE pro BE ergeben 9 IE. Korrekturdosen für erhöhte Blutzuckerwerte kommen hinzu.",
    "id": 701
  },
  {
    "domain": "herz_kreislauf",
    "question": "Ein Patient benötigt 30 IE eines U100-Insulins. Welches Volumen ist aufzuziehen?",
    "options": {
      "A": "0,03 ml",
      "B": "3 ml",
      "C": "0,3 ml",
      "D": "0,6 ml"
    },
    "answer": "C",
    "explanation": "U100 bedeutet 100 IE pro ml. 30 IE geteilt durch 100 IE pro ml ergeben 0,3 ml.",
    "id": 702
  },
  {
    "domain": "herz_kreislauf",
    "question": "Ein Heparin-Perfusor enthält 25.000 IE in 50 ml Lösung. Er läuft mit 2 ml pro Stunde. Wie viele IE Heparin erhält der Patient pro Stunde?",
    "options": {
      "A": "500 IE pro Stunde",
      "B": "1000 IE pro Stunde",
      "C": "2000 IE pro Stunde",
      "D": "250 IE pro Stunde"
    },
    "answer": "B",
    "explanation": "25.000 IE in 50 ml entsprechen 500 IE pro ml. Bei 2 ml pro Stunde ergeben sich 1000 IE pro Stunde.",
    "id": 703
  },
  {
    "domain": "herz_kreislauf",
    "question": "Ein Patient mit 72 kg erhält Enoxaparin therapeutisch mit 1 mg pro kg alle 12 Stunden. Wie hoch ist die Einzeldosis und die Tagesdosis?",
    "options": {
      "A": "72 mg pro Gabe, 144 mg pro Tag",
      "B": "36 mg pro Gabe, 72 mg pro Tag",
      "C": "72 mg pro Gabe, 72 mg pro Tag",
      "D": "144 mg pro Gabe, 288 mg pro Tag"
    },
    "answer": "A",
    "explanation": "1 mg pro kg mal 72 kg ergibt 72 mg pro Gabe. Bei zwei Gaben am Tag sind es 144 mg.",
    "id": 704
  },
  {
    "domain": "herz_kreislauf",
    "question": "Phenprocoumon-Tabletten enthalten 3 mg. Ein Patient soll an einem Tag 4,5 mg einnehmen. Wie viele Tabletten sind das?",
    "options": {
      "A": "1 Tablette",
      "B": "1,5 Tabletten",
      "C": "2 Tabletten",
      "D": "0,75 Tabletten"
    },
    "answer": "B",
    "explanation": "4,5 mg geteilt durch 3 mg ergeben 1,5 Tabletten. Phenprocoumon-Tabletten besitzen eine Bruchkerbe.",
    "id": 705
  },
  {
    "domain": "herz_kreislauf",
    "question": "Die verordnete Bisoprolol-Dosis beträgt 7,5 mg täglich, verfügbar sind Tabletten zu 5 mg. Wie viele Tabletten sind einzunehmen?",
    "options": {
      "A": "1,5 Tabletten",
      "B": "0,75 Tabletten",
      "C": "2 Tabletten",
      "D": "3 Tabletten"
    },
    "answer": "A",
    "explanation": "7,5 mg geteilt durch 5 mg ergeben 1,5 Tabletten.",
    "id": 706
  },
  {
    "domain": "herz_kreislauf",
    "question": "Furosemid-Ampullen enthalten 20 mg in 2 ml. Der Arzt verordnet 60 mg intravenös. Welches Volumen wird aufgezogen?",
    "options": {
      "A": "3 ml",
      "B": "12 ml",
      "C": "0,6 ml",
      "D": "6 ml"
    },
    "answer": "D",
    "explanation": "20 mg pro 2 ml entsprechen 10 mg pro ml. 60 mg geteilt durch 10 mg pro ml ergeben 6 ml.",
    "id": 707
  },
  {
    "domain": "herz_kreislauf",
    "question": "Ein 70-jähriger Mann wiegt 80 kg, das Serumkreatinin beträgt 1,2 mg/dl. Welche Kreatinin-Clearance ergibt die Formel nach Cockcroft und Gault (Männer: (140 minus Alter) mal Gewicht geteilt durch 72 mal Kreatinin)?",
    "options": {
      "A": "Etwa 45 ml/min",
      "B": "Etwa 90 ml/min",
      "C": "Etwa 65 ml/min",
      "D": "Etwa 30 ml/min"
    },
    "answer": "C",
    "explanation": "(140 minus 70) mal 80 ergibt 5600. Der Nenner lautet 72 mal 1,2 gleich 86,4. 5600 geteilt durch 86,4 ergibt etwa 65 ml/min.",
    "id": 708
  },
  {
    "domain": "herz_kreislauf",
    "question": "Ein Nitroglycerin-Perfusor enthält 50 mg in 50 ml. Der Patient soll 3 mg pro Stunde erhalten. Welche Laufrate ist einzustellen?",
    "options": {
      "A": "3 ml pro Stunde",
      "B": "1,5 ml pro Stunde",
      "C": "30 ml pro Stunde",
      "D": "0,3 ml pro Stunde"
    },
    "answer": "A",
    "explanation": "50 mg in 50 ml ergeben 1 mg pro ml. 3 mg pro Stunde entsprechen deshalb 3 ml pro Stunde.",
    "id": 709
  },
  {
    "domain": "herz_kreislauf",
    "question": "Eine 78-jährige Patientin mit Vorhofflimmern hat Bluthochdruck und Diabetes mellitus. Welcher CHA2DS2-VASc-Wert ergibt sich?",
    "options": {
      "A": "3 Punkte",
      "B": "5 Punkte",
      "C": "4 Punkte",
      "D": "6 Punkte"
    },
    "answer": "B",
    "explanation": "Alter ab 75 gibt 2 Punkte, Hypertonie 1, Diabetes 1, weibliches Geschlecht 1. Die Summe ist 5. Das spricht für eine orale Antikoagulation.",
    "id": 710
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welcher INR-Zielbereich gilt üblicherweise bei Vorhofflimmern unter Phenprocoumon?",
    "options": {
      "A": "1,0 bis 1,5",
      "B": "3,5 bis 4,5",
      "C": "4,0 bis 5,0",
      "D": "2,0 bis 3,0"
    },
    "answer": "D",
    "explanation": "Der Standardzielbereich ist 2,0 bis 3,0. Bei mechanischem Mitralklappenersatz wird häufig ein höherer Bereich um 2,5 bis 3,5 angestrebt.",
    "id": 711
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welche Besonderheit gilt für Doxazosin zu Therapiebeginn?",
    "options": {
      "A": "Anstieg des Blutdrucks bei der ersten Einnahme, daher ist eine Blutdruckkontrolle nach zwei Stunden nötig und sinnvoll",
      "B": "Orthostatische Hypotonie mit Synkopengefahr bei der ersten Dosis, daher abends mit niedriger Dosis beginnen",
      "C": "Starke Bradykardie, die eine Kombination mit Atropin erfordert",
      "D": "Verfärbung des Urins nach der Einnahme, die auf eine Leberschädigung hindeutet"
    },
    "answer": "B",
    "explanation": "Alpha-1-Blocker erweitern die Gefäße und können beim ersten Mal zu Blutdruckabfall führen. Aufstehen sollte langsam erfolgen.",
    "id": 712
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welche Gefahr besteht beim abrupten Absetzen von Clonidin?",
    "options": {
      "A": "Eine hypertensive Krise durch Rebound mit Tachykardie und Unruhe",
      "B": "Ein Abfall des Blutdrucks mit Kollaps",
      "C": "Eine Hypoglykämie mit Krampfanfall",
      "D": "Eine Blutungsneigung mit verlängerter Gerinnungszeit"
    },
    "answer": "A",
    "explanation": "Clonidin senkt über zentrale alpha-2-Rezeptoren den Sympathikustonus. Beim abrupten Absetzen steigt dieser überschießend an. Daher ausschleichen.",
    "id": 713
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welcher Wirkstoff gilt als bewährtes Mittel der ersten Wahl bei Hypertonie in der Schwangerschaft?",
    "options": {
      "A": "Ramipril",
      "B": "Valsartan",
      "C": "Methyldopa",
      "D": "Spironolacton"
    },
    "answer": "C",
    "explanation": "Methyldopa hat eine lange Erfahrung in der Schwangerschaft. Weitere Optionen sind Labetalol und Nifedipin. ACE-Hemmer und Sartane sind fetotoxisch.",
    "id": 714
  },
  {
    "domain": "herz_kreislauf",
    "question": "Ein Patient nimmt täglich ASS 100 mg zur Herzprotektion und möchte bei Kopfschmerzen regelmäßig Ibuprofen anwenden. Welche Beratung ist richtig?",
    "options": {
      "A": "Ibuprofen verstärkt die Wirkung von ASS und erlaubt eine Reduktion der ASS-Dosis",
      "B": "Ibuprofen kann den Thrombozytenhemmeffekt von ASS abschwächen, daher Abstand halten oder Paracetamol",
      "C": "Ibuprofen ist problemlos mit ASS kombinierbar, die Einnahme zur gleichen Zeit ist ideal",
      "D": "Ibuprofen löst ASS aus der Eiweißbindung und senkt dadurch das Blutungsrisiko"
    },
    "answer": "B",
    "explanation": "Ibuprofen besetzt die Bindungsstelle der COX-1 reversibel und blockiert den Zugang von ASS. Außerdem steigt das Risiko für Magenblutungen.",
    "id": 715
  },
  {
    "domain": "herz_kreislauf",
    "question": "Bei welcher Kombination droht das Risiko eines akuten Nierenversagens, die sogenannte Triple Whammy?",
    "options": {
      "A": "Betablocker zusammen mit Statin und niedrig dosierter ASS",
      "B": "Calciumantagonist zusammen mit Metformin und einem Basalinsulin",
      "C": "ACE-Hemmer oder Sartan zusammen mit einem Diuretikum und einem NSAR",
      "D": "Digoxin zusammen mit Phenprocoumon und Pantoprazol bei Herzinsuffizienz"
    },
    "answer": "C",
    "explanation": "Das NSAR verengt die Vasa afferentia, das RAAS-Hemmstoff erweitert die Vasa efferentia, das Diuretikum senkt das Volumen. Die glomeruläre Filtration bricht ein.",
    "id": 716
  },
  {
    "domain": "herz_kreislauf",
    "question": "Ein Patient mit Herzinsuffizienz wird von Enalapril auf Sacubitril/Valsartan umgestellt. Was ist zu beachten?",
    "options": {
      "A": "Beide Wirkstoffe sollen in den ersten Wochen gleichzeitig eingenommen werden",
      "B": "Die Umstellung kann am selben Tag ohne Pause erfolgen",
      "C": "Sacubitril/Valsartan ist mit ACE-Hemmern gleichzeitig zugelassen",
      "D": "Mindestens 36 Stunden Abstand zur letzten ACE-Hemmer-Dosis, wegen des Angioödemrisikos"
    },
    "answer": "D",
    "explanation": "Sacubitril hemmt Neprilysin, Valsartan blockiert den AT1-Rezeptor. Zusammen mit ACE-Hemmern steigt das Angioödemrisiko, deshalb gilt ein Abstand von 36 Stunden.",
    "id": 717
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welche Aussage zu Kalziumkanalblockern vom Verapamil-Typ im Vergleich zu Amlodipin ist richtig?",
    "options": {
      "A": "Verapamil wirkt auch am Herzen, senkt Frequenz und Kontraktilität und verursacht häufig Obstipation",
      "B": "Verapamil wirkt vorwiegend gefäßerweiternd und verursacht deshalb häufig Knöchelödeme",
      "C": "Verapamil beschleunigt die Herzfrequenz und ist bei Herzinsuffizienz bevorzugt",
      "D": "Verapamil hemmt Natriumkanäle und wird gegen Krampfanfälle eingesetzt"
    },
    "answer": "A",
    "explanation": "Verapamil und Diltiazem sind Nicht-Dihydropyridine mit kardialer Wirkung. Sie sind bei Herzinsuffizienz mit reduzierter Ejektionsfraktion zu meiden.",
    "id": 718
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welche Wirkung hat Acetylsalicylsäure bei einem 8-jährigen Kind mit Virusinfekt, und was ist deshalb zu beachten?",
    "options": {
      "A": "ASS ist Mittel der Wahl bei Fieber im Kindesalter und gut verträglich",
      "B": "ASS verursacht bei Kindern eine Hypoglykämie und wird deshalb mit Zucker gegeben",
      "C": "ASS ist bei Kindern wirkungslos, weil die Cyclooxygenase noch nicht ausgebildet ist",
      "D": "Es besteht das Risiko eines Reye-Syndroms, daher meidet man ASS bei Virusinfekten"
    },
    "answer": "D",
    "explanation": "ASS kann in Verbindung mit Influenza oder Varizellen ein Reye-Syndrom mit Leberverfettung und Enzephalopathie auslösen. Paracetamol oder Ibuprofen sind Alternativen.",
    "id": 719
  },
  {
    "domain": "herz_kreislauf",
    "question": "Welche Aussage zu Torasemid und Furosemid ist richtig?",
    "options": {
      "A": "Beide wirken im distalen Tubulus und gehören zur Gruppe der Thiaziddiuretika",
      "B": "Beide hemmen den Na-K-2Cl-Cotransporter in der Henle-Schleife",
      "C": "Beide blockieren den Aldosteronrezeptor und sparen Kalium",
      "D": "Beide hemmen die Carboanhydrase im proximalen Tubulus"
    },
    "answer": "B",
    "explanation": "Schleifendiuretika wirken am NKCC2 und sind stark wirksam, sie erhöhen die Ausscheidung von Natrium, Kalium und Calcium.",
    "id": 720
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Wie wirken Penicilline antibakteriell?",
    "options": {
      "A": "Sie blockieren die 30S-Untereinheit des Ribosoms und stören das Ablesen der Boten-RNA",
      "B": "Sie hemmen die bakterielle DNA-Gyrase und verhindern das Entwinden der DNA",
      "C": "Sie hemmen die Folsäuresynthese durch Verdrängung der Paraaminobenzoesäure",
      "D": "Sie hemmen die Transpeptidasen und damit die Quervernetzung der Zellwand"
    },
    "answer": "D",
    "explanation": "Beta-Laktame binden an PBP und hemmen die letzte Stufe der Peptidoglykansynthese. Sie wirken bakterizid auf sich teilende Keime.",
    "id": 721
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Warum wird Amoxicillin häufig mit Clavulansäure kombiniert?",
    "options": {
      "A": "Clavulansäure verlängert die Halbwertszeit von Amoxicillin durch Hemmung der renalen Sekretion im Tubulus",
      "B": "Clavulansäure erweitert das Spektrum auf Pilze und Viren",
      "C": "Clavulansäure verhindert Allergien auf Amoxicillin durch Bindung an IgE",
      "D": "Clavulansäure hemmt Beta-Laktamasen und schützt Amoxicillin vor dem Abbau durch resistente Keime"
    },
    "answer": "D",
    "explanation": "Clavulansäure ist ein Beta-Laktamase-Inhibitor mit geringer eigener antibakterieller Wirkung. Die Kombination erfasst Beta-Laktamase-bildende Stämme.",
    "id": 722
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Ein Jugendlicher mit infektiöser Mononukleose erhält Amoxicillin und entwickelt ein Exanthem. Wie ist das einzuordnen?",
    "options": {
      "A": "Bei Epstein-Barr-Virus-Infektion tritt ein Exanthem auf, das keine echte Allergie bedeuten muss",
      "B": "Es handelt sich um eine sichere IgE-vermittelte Allergie, die lebenslang Penicilline ausschließt",
      "C": "Es ist die übliche Folge des Wirkmechanismus von Amoxicillin an der Haut",
      "D": "Es beweist das Vorliegen einer Sulfonamidallergie"
    },
    "answer": "A",
    "explanation": "Das Exanthem bei Mononukleose ist kein Beweis einer Allergie, eine spätere Abklärung kann sinnvoll sein. Aminopenicilline sollten bei Verdacht auf EBV vermieden werden.",
    "id": 723
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Wofür ist Flucloxacillin besonders geeignet?",
    "options": {
      "A": "Für Infektionen mit Pseudomonas aeruginosa als Mittel der ersten Wahl bei Mukoviszidose",
      "B": "Für Pilzinfektionen der Haut und Schleimhaut durch Candida und Dermatophyten",
      "C": "Für Infektionen mit penicillinasebildenden, nicht methicillinresistenten Staphylococcus aureus",
      "D": "Für Infektionen mit Chlamydien und Mykoplasmen der Atemwege und des Urogenitaltrakts"
    },
    "answer": "C",
    "explanation": "Flucloxacillin ist ein penicillinasefestes Penicillin. Es wird eine Stunde vor dem Essen genommen, selten kann es Cholestase verursachen.",
    "id": 724
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Welche Aussage zu Makroliden trifft zu?",
    "options": {
      "A": "Sie hemmen die 30S-Untereinheit und binden irreversibel an die Boten-RNA",
      "B": "Sie induzieren CYP3A4 und senken die Spiegel vieler anderer Arzneistoffe",
      "C": "Sie sind Beta-Laktame und gegen Zellwandsynthese gerichtet",
      "D": "Sie hemmen die 50S-Untereinheit, Clarithromycin hemmt CYP3A4 und verlängert die QT-Zeit"
    },
    "answer": "D",
    "explanation": "Makrolide binden an die 50S-Untereinheit. Clarithromycin und Erythromycin hemmen CYP3A4, Azithromycin ist hier schwächer.",
    "id": 725
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Welche Beratung zu Ciprofloxacin ist richtig?",
    "options": {
      "A": "Gemeinsam mit einem Magnesiumpräparat einnehmen, damit die Magenverträglichkeit deutlich steigt",
      "B": "Bei Sehnenschmerzen die Dosis verdoppeln, bis die Beschwerden verschwinden",
      "C": "Abstand zu Calcium-, Magnesium- oder Eisenpräparaten halten, bei Sehnenschmerzen abbrechen",
      "D": "Während der Einnahme viel in der Sonne aufhalten, damit die Wirkung besser einsetzt"
    },
    "answer": "C",
    "explanation": "Zweiwertige Kationen bilden Chelate und mindern die Resorption. Fluorchinolone können Sehnenentzündungen und Sehnenrisse auslösen, besonders im Alter und mit Kortikoiden.",
    "id": 726
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Welche Anwendung ist bei Doxycyclin richtig?",
    "options": {
      "A": "Mit reichlich Wasser in aufrechter Haltung einnehmen und Sonnenlicht meiden",
      "B": "Zusammen mit Milchprodukten für bessere Aufnahme und Magenverträglichkeit einnehmen",
      "C": "Kurz vor dem Schlafengehen im Liegen einnehmen",
      "D": "Bei Kindern ab dem ersten Lebensjahr als Standard einsetzen, auch bei Zahnentwicklung"
    },
    "answer": "A",
    "explanation": "Tetracycline reizen die Speiseröhre und bilden mit Calcium Chelate. Sie lagern sich in Knochen und Zähnen ab, bei Kindern unter acht Jahren sind sie nur bei strenger Indikation erlaubt.",
    "id": 727
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Welche Nebenwirkung ist für Aminoglykoside wie Gentamicin besonders typisch?",
    "options": {
      "A": "Hepatotoxizität mit Cholestase und Gelbsucht bei Dauergabe",
      "B": "Photosensibilisierung mit Blasenbildung an sonnenexponierter Haut",
      "C": "Verfärbung der Zähne bei Kindern unter acht Jahren",
      "D": "Nephro- und Ototoxizität, die Spiegel werden daher überwacht"
    },
    "answer": "D",
    "explanation": "Aminoglykoside reichern sich in der Niere und im Innenohr an. Bei der einmal täglichen Dosierung wird ein Talspiegel kontrolliert.",
    "id": 728
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Was ist bei der Infusion von Vancomycin zu beachten?",
    "options": {
      "A": "Möglichst als Bolus spritzen, damit der Spitzenspiegel hoch genug wird",
      "B": "Langsam infundieren, da sonst ein Red-Man-Syndrom droht",
      "C": "Mit Calciumlösungen mischen, damit die Verträglichkeit steigt",
      "D": "Zusammen mit Aminoglykosiden in einer Infusion kombinieren, damit die Wirkung steigt"
    },
    "answer": "B",
    "explanation": "Rasche Gabe führt zu Rötung, Juckreiz und Blutdruckabfall. Vancomycin ist ein Glykopeptid, die Dosis wird über Talspiegel oder AUC gesteuert.",
    "id": 729
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Welche Wechselwirkung ist bei Linezolid zu beachten?",
    "options": {
      "A": "Es induziert CYP3A4 und senkt dadurch die Spiegel von Antikoagulanzien und Kontrazeptiva",
      "B": "Schwache MAO-Hemmung, mit serotonergen Mitteln droht ein Serotoninsyndrom",
      "C": "Es bindet Calcium im Darm und mindert die Aufnahme von Eisen",
      "D": "Es erhöht die Ausscheidung von Lithium über die Niere"
    },
    "answer": "B",
    "explanation": "Linezolid ist ein Oxazolidinon und hemmt die bakterielle Proteinsynthese. Als schwacher MAO-Hemmer kann es mit SSRI, Tramadol oder Triptanen ein Serotoninsyndrom auslösen.",
    "id": 730
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Welche Aussage zu Co-trimoxazol ist richtig?",
    "options": {
      "A": "Hemmung zweier Schritte der Folsäuresynthese, Hyperkaliämie möglich",
      "B": "Die Kombination hemmt die Zellwandsynthese und ist bei Schwangeren im ersten Trimenon bevorzugt",
      "C": "Die Kombination wirkt auf die 50S-Untereinheit und ist gegen Pilze wirksam",
      "D": "Die Kombination senkt den Kaliumspiegel und wird bei Hypokaliämie eingesetzt"
    },
    "answer": "A",
    "explanation": "Sulfamethoxazol und Trimethoprim blockieren Dihydropteroatsynthase und Dihydrofolatreduktase. Trimethoprim kann das Kalium erhöhen.",
    "id": 731
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Ein Patient soll Metronidazol einnehmen und möchte abends Wein trinken. Wie lautet die Beratung?",
    "options": {
      "A": "Alkohol während der Therapie und bis zu zwei Tage danach meiden",
      "B": "Ein Glas Wein ist unbedenklich, weil Metronidazol den Alkoholabbau beschleunigt",
      "C": "Alkohol steigert die antibakterielle Wirkung, daher ist ein Glas Wein erwünscht",
      "D": "Alkohol ist erlaubt, wenn Metronidazol zum Essen eingenommen wird"
    },
    "answer": "A",
    "explanation": "Es kann Flush, Übelkeit und Tachykardie auftreten. Außerdem ist Metronidazol bei längerer Anwendung neurotoxisch.",
    "id": 732
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Welche Aussage zu Fosfomycin-Trometamol bei unkomplizierter Zystitis ist richtig?",
    "options": {
      "A": "Die Einnahme erfolgt über zehn Tage dreimal täglich nach dem Essen",
      "B": "Es ist bei Frauen ab dem zweiten Trimenon kontraindiziert, weil es plazentagängig ist",
      "C": "Es wirkt gegen Pilze im Harntrakt",
      "D": "Eine Einzeldosis von 3 g wird abends nach Entleerung der Blase eingenommen"
    },
    "answer": "D",
    "explanation": "Fosfomycin hemmt die Zellwandsynthese in einem frühen Schritt. Die Einmalgabe erhöht die Therapietreue.",
    "id": 733
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Welche Aussage zu Rifampicin ist richtig?",
    "options": {
      "A": "Es hemmt CYP-Enzyme stark und verstärkt die Wirkung von Antikoagulanzien",
      "B": "Starke CYP-Induktion, Orangefärbung der Körperflüssigkeiten, Wirkverlust der Pille",
      "C": "Es ist wasserlöslich und färbt den Urin blau",
      "D": "Es wird überwiegend über die Niere ausgeschieden und ist bei Leberschäden unbedenklich"
    },
    "answer": "B",
    "explanation": "Rifampicin hemmt die bakterielle RNA-Polymerase. Die Induktion von CYP3A4 und P-gp senkt die Spiegel vieler Arzneistoffe, auch von Phenprocoumon und Kontrazeptiva.",
    "id": 734
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Welche Substanz wird bei der Standardtherapie der Tuberkulose zur Vorbeugung einer Neuropathie unter Isoniazid ergänzt?",
    "options": {
      "A": "Pyridoxin (Vitamin B6)",
      "B": "Cyanocobalamin (Vitamin B12)",
      "C": "Phytomenadion (Vitamin K)",
      "D": "Retinol (Vitamin A)"
    },
    "answer": "A",
    "explanation": "Isoniazid hemmt die Aktivierung von Vitamin B6. Pyridoxin beugt der peripheren Neuropathie vor. Die Initialtherapie besteht aus Isoniazid, Rifampicin, Pyrazinamid und Ethambutol.",
    "id": 735
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Was beschreibt MRSA?",
    "options": {
      "A": "Staphylococcus aureus, der Beta-Laktamasen bildet, aber gegen Flucloxacillin empfindlich ist",
      "B": "Streptococcus pneumoniae mit veränderter Gyrase",
      "C": "Pseudomonas aeruginosa mit Ausschleusungspumpen",
      "D": "Staphylococcus aureus mit verändertem Penicillin-bindenden Protein 2a (mecA), das Beta-Laktame unwirksam macht"
    },
    "answer": "D",
    "explanation": "MRSA besitzt das mecA-Gen und damit PBP2a mit niedriger Affinität zu fast allen Beta-Laktamen. Therapiealternativen sind Vancomycin, Linezolid oder Daptomycin.",
    "id": 736
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Bei Infektionen mit ESBL-bildenden Enterobakterien ist bei schwerem Verlauf welche Antibiotikagruppe meist Mittel der Wahl?",
    "options": {
      "A": "Aminopenicilline",
      "B": "Cephalosporine der ersten Generation",
      "C": "Carbapeneme",
      "D": "Makrolide"
    },
    "answer": "C",
    "explanation": "ESBL spalten Penicilline und Cephalosporine. Carbapeneme sind stabil. Aminopenicilline und Cephalosporine sind unwirksam.",
    "id": 737
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Welche Therapie ist bei einer ersten Episode einer Clostridioides-difficile-Infektion empfohlen?",
    "options": {
      "A": "Intravenöses Vancomycin, weil es die Darmschleimhaut erreicht",
      "B": "Loperamid zur Hemmung der Darmbewegung, damit die Toxine im Darm bleiben und ausgeschieden werden",
      "C": "Fidaxomicin oder orales Vancomycin, auf Loperamid sollte verzichtet werden",
      "D": "Ciprofloxacin als Breitspektrum-Antibiotikum"
    },
    "answer": "C",
    "explanation": "Intravenöses Vancomycin erreicht das Darmlumen nicht ausreichend. Die auslösende Antibiotikagabe sollte beendet werden.",
    "id": 738
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Wie wirken Azol-Antimykotika wie Fluconazol?",
    "options": {
      "A": "Sie binden an Ergosterol und bilden Poren in der Pilzmembran",
      "B": "Sie hemmen die Squalenepoxidase und führen zur Ansammlung von Squalen",
      "C": "Sie hemmen die Beta-1,3-Glucansynthase der Pilzzellwand",
      "D": "Sie hemmen die Lanosterol-14-alpha-Demethylase und damit die Ergosterolsynthese"
    },
    "answer": "D",
    "explanation": "Azole blockieren ein CYP-Enzym der Pilze. Amphotericin B bindet Ergosterol, Terbinafin hemmt die Squalenepoxidase, Echinocandine die Glucansynthase.",
    "id": 739
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Warum wird Nystatin nur lokal bei Soor im Mund oder Darm eingesetzt?",
    "options": {
      "A": "Es wird aus dem Magen-Darm-Trakt praktisch nicht resorbiert und wirkt am Ort der Anwendung",
      "B": "Es wird gut resorbiert und im ganzen Körper wirksam, hat aber starke Nebenwirkungen auf die Nieren",
      "C": "Es wird in der Leber zu einem toxischen Metaboliten aktiviert",
      "D": "Es wirkt über den Kreislauf und gelangt bei Injektion in die Gewebe"
    },
    "answer": "A",
    "explanation": "Nystatin ist ein Polyen-Antimykotikum. Wegen der fehlenden Resorption sind systemische Nebenwirkungen kaum zu erwarten.",
    "id": 740
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Aciclovir wirkt selektiv auf infizierte Zellen. Warum?",
    "options": {
      "A": "Es wird durch die zelluläre Thymidinkinase aktiviert und hemmt dann die Reverse Transkriptase des Virus",
      "B": "Es wird zuerst durch die virale Thymidinkinase phosphoryliert und hemmt dann die DNA-Polymerase",
      "C": "Es bindet an die Neuraminidase und verhindert die Freisetzung der Viren",
      "D": "Es blockiert die Fusion der Virushülle mit der Zellmembran"
    },
    "answer": "B",
    "explanation": "Nur in infizierten Zellen entsteht genügend Aciclovirtriphosphat. Bei intravenöser Gabe ist auf ausreichende Flüssigkeitszufuhr zu achten, weil Kristalle in der Niere ausfallen können.",
    "id": 741
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Oseltamivir wird bei Influenza am wirksamsten angewendet, wenn…",
    "options": {
      "A": "sie erst nach Abklingen des Fiebers beginnt",
      "B": "die Behandlung innerhalb von 48 Stunden nach Symptombeginn startet",
      "C": "sie als Impfung eine Woche vor Krankheitsbeginn erfolgt",
      "D": "sie über zwei Wochen in doppelter Dosis erfolgt"
    },
    "answer": "B",
    "explanation": "Oseltamivir hemmt die Neuraminidase und verkürzt die Krankheitsdauer. Je früher die Gabe beginnt, desto besser der Effekt.",
    "id": 742
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Warum ist bei Nirmatrelvir mit Ritonavir eine gründliche Medikationsprüfung wichtig?",
    "options": {
      "A": "Ritonavir hemmt CYP3A4 stark und erhöht die Spiegel vieler Begleitmedikamente",
      "B": "Ritonavir induziert CYP3A4 und mindert die Wirkung vieler Begleitmedikamente deutlich",
      "C": "Ritonavir bindet Calcium und mindert die Aufnahme von Tabletten",
      "D": "Ritonavir hemmt die Niere und führt zum Anstieg von Kreatinin"
    },
    "answer": "A",
    "explanation": "Ritonavir dient als pharmakokinetischer Booster. Statine, Antikoagulanzien, Immunsuppressiva und viele andere Wirkstoffe sind betroffen.",
    "id": 743
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Welche Aussage zu Dolutegravir ist richtig?",
    "options": {
      "A": "Es hemmt die Protease des HI-Virus und wird mit Ritonavir gegeben",
      "B": "Es blockiert den CCR5-Korezeptor an der Zelloberfläche",
      "C": "Polyvalente Kationen mindern die Aufnahme, daher Abstand einhalten",
      "D": "Es ist ein Nukleosidanalogon und wird in der Zelle zu einem Triphosphat umgewandelt"
    },
    "answer": "C",
    "explanation": "Dolutegravir ist ein Integrasehemmer. Es bildet Chelate mit Kationen, Antazida und Mineralstoffpräparate müssen zeitlich getrennt werden.",
    "id": 744
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Wann sind Lebendimpfstoffe in der Regel kontraindiziert?",
    "options": {
      "A": "Bei Menschen über 60 Jahren, unabhängig von weiteren Faktoren",
      "B": "Bei Kindern im ersten Lebensjahr ohne Ausnahmen",
      "C": "Bei Allergie gegen Hühnereiweiß bei Impfungen mit Lebendvakzinen",
      "D": "Bei ausgeprägter Immunsuppression sowie in der Schwangerschaft"
    },
    "answer": "D",
    "explanation": "Lebendimpfstoffe enthalten vermehrungsfähige abgeschwächte Erreger. Bei geschwächter Abwehr oder Schwangerschaft können sie Erkrankungen auslösen.",
    "id": 745
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Ein Patient mit rheumatoider Arthritis erhält Methotrexat. Welche Einnahme ist richtig?",
    "options": {
      "A": "Täglich morgens, Folsäure gleichzeitig am selben Tag zur Verstärkung der Wirkung",
      "B": "Dreimal täglich, ergänzt durch Alkohol am Abend",
      "C": "Einmal wöchentlich, am Folgetag wird häufig Folsäure ergänzt, tägliche Einnahme kann tödlich sein",
      "D": "Zweimonatlich als Einmaldosis, um Nebenwirkungen zu vermeiden"
    },
    "answer": "C",
    "explanation": "Methotrexat hemmt die Dihydrofolatreduktase. Verwechslungen von wöchentlicher und täglicher Gabe führten zu schweren Intoxikationen. Folsäure mindert Mukositis und Leberbelastung.",
    "id": 746
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Welche Maßnahme gehört zur Vorbeugung der Nierenschäden unter Cisplatin?",
    "options": {
      "A": "Gabe gemeinsam mit einem NSAR zur Schmerzbekämpfung",
      "B": "Ausreichende Hydratation vor und nach der Gabe",
      "C": "Trinken von reichlich Grapefruitsaft",
      "D": "Dosisverdopplung bei verminderter Kreatinin-Clearance"
    },
    "answer": "B",
    "explanation": "Cisplatin ist nephro-, oto- und neurotoxisch und stark emetogen. Hydratation und Antiemetika, etwa 5-HT3-Antagonisten mit Aprepitant, sind Standard.",
    "id": 747
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Welche Nebenwirkung begrenzt die kumulative Gesamtdosis von Doxorubicin?",
    "options": {
      "A": "Ototoxizität mit Innenohrschäden, Dexrazoxan kann sie verhindern",
      "B": "Hämorrhagische Zystitis, Mesna ist das Antidot",
      "C": "Kardiotoxizität mit Kardiomyopathie, Dexrazoxan schützt das Herz",
      "D": "Neurotoxizität mit Polyneuropathie, Pyridoxin ist das Antidot"
    },
    "answer": "C",
    "explanation": "Anthrazykline schädigen den Herzmuskel dosisabhängig. Der Urin kann rötlich verfärbt sein, das ist unbedenklich.",
    "id": 748
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Warum ist bei Vincristin besondere Vorsicht geboten?",
    "options": {
      "A": "Intrathekal tödlich, nur intravenös geben, Neuropathie möglich",
      "B": "Die intravenöse Gabe ist tödlich, es darf oral angewendet werden",
      "C": "Es muss mit Calcium gemischt werden, weil es sonst ausfällt",
      "D": "Es verursacht bevorzugt eine Hämorrhagische Zystitis"
    },
    "answer": "A",
    "explanation": "Vincristin ist ein Vinca-Alkaloid, das die Mikrotubuli stört. Die Zubereitungen tragen den Hinweis, dass sie ausschließlich intravenös anzuwenden sind.",
    "id": 749
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Wofür wird Mesna bei Cyclophosphamid eingesetzt?",
    "options": {
      "A": "Zum Schutz des Herzmuskels vor kardiotoxischen Anthrazyklinen",
      "B": "Zur Hemmung der Knochenmarkdepression und der Neutropenie nach der Chemotherapie",
      "C": "Zum Schutz der Harnblase vor Acrolein und hämorrhagischer Zystitis",
      "D": "Zur Neutralisierung der Neurotoxizität von Vincristin"
    },
    "answer": "C",
    "explanation": "Mesna bindet Acrolein im Urin und wird zusammen mit reichlich Flüssigkeit gegeben. Auch Ifosfamid benötigt Mesna.",
    "id": 750
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Welche Wechselwirkung ist bei Tamoxifen besonders relevant?",
    "options": {
      "A": "CYP2D6-Hemmstoffe erhöhen die Bildung des aktiven Metaboliten und verstärken die Wirkung von Tamoxifen deutlich",
      "B": "Starke CYP2D6-Hemmstoffe wie Paroxetin mindern die Bildung des aktiven Metaboliten Endoxifen",
      "C": "Calciumpräparate binden Tamoxifen im Darm und mindern seine Aufnahme",
      "D": "Grapefruitsaft aktiviert Tamoxifen im Magen"
    },
    "answer": "B",
    "explanation": "Tamoxifen ist ein Prodrug und wird über CYP2D6 zu Endoxifen aktiviert. Paroxetin und Fluoxetin hemmen dieses Enzym.",
    "id": 751
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Welche Aussage zu Aromatasehemmern wie Anastrozol ist richtig?",
    "options": {
      "A": "Sie hemmen die Östrogensynthese bei postmenopausalen Frauen und können die Knochendichte vermindern",
      "B": "Sie blockieren den Östrogenrezeptor in der Brust und wirken auch bei prämenopausalen Frauen allein, ohne Zusatz",
      "C": "Sie erhöhen die Knochendichte und werden gegen Osteoporose eingesetzt",
      "D": "Sie hemmen die Androgenbildung beim Mann und werden beim Prostatakarzinom verwendet"
    },
    "answer": "A",
    "explanation": "Bei Frauen vor den Wechseljahren würde die Ovarfunktion gegenregulieren. Eine Osteoporoseprophylaxe ist sinnvoll.",
    "id": 752
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Welcher Mechanismus passt zu Imatinib?",
    "options": {
      "A": "Hemmung der BCR-ABL-Tyrosinkinase, Abbau über CYP3A4",
      "B": "Hemmung der Topoisomerase II und Bildung freier Radikale",
      "C": "Bindung an CD20 auf B-Zellen mit Komplementaktivierung",
      "D": "Hemmung der Dihydrofolatreduktase und der Purinsynthese"
    },
    "answer": "A",
    "explanation": "Imatinib ist ein Tyrosinkinasehemmer bei Philadelphia-positiver chronischer myeloischer Leukämie. Grapefruit und starke CYP3A4-Hemmer erhöhen den Spiegel.",
    "id": 753
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Welche Aussage zu Rituximab ist richtig?",
    "options": {
      "A": "Es ist ein Tyrosinkinasehemmer und wird einmal täglich eingenommen",
      "B": "Es ist ein gegen TNF gerichteter Antikörper und gegen Morbus Crohn zugelassen",
      "C": "Es ist ein Alkylans und verursacht Haarausfall durch DNA-Quervernetzung",
      "D": "Chimärer Anti-CD20-Antikörper, vorher auf Hepatitis B testen"
    },
    "answer": "D",
    "explanation": "Die Endung ximab kennzeichnet chimäre Antikörper. Unter Rituximab kann eine Hepatitis-B-Reaktivierung auftreten.",
    "id": 754
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Welche Endung der Antikörpernamen weist auf einen vollständig humanen monoklonalen Antikörper hin?",
    "options": {
      "A": "ximab, etwa bei Rituximab",
      "B": "umab, etwa bei Adalimumab",
      "C": "zumab, etwa bei Trastuzumab",
      "D": "omab, etwa bei Ibritumomab"
    },
    "answer": "B",
    "explanation": "Umab steht für humane, zumab für humanisierte, ximab für chimäre und omab für murine Antikörper.",
    "id": 755
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Vor dem Beginn einer Therapie mit einem TNF-alpha-Inhibitor ist besonders wichtig…",
    "options": {
      "A": "ein Screening auf Vitamin-D-Mangel und Hyperthyreose",
      "B": "eine Bestimmung des Cholesterinspiegels und der Triglyzeride",
      "C": "eine Untersuchung auf Gicht und Harnsäurekristalle",
      "D": "ein Screening auf latente Tuberkulose und Hepatitis B"
    },
    "answer": "D",
    "explanation": "TNF-Hemmer erhöhen das Risiko für Reaktivierung von Tuberkulose. Zusätzlich sind Fertigspritzen im Kühlschrank zu lagern.",
    "id": 756
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Pembrolizumab ist ein Immuncheckpoint-Inhibitor. Welche Besonderheit gilt für seine Nebenwirkungen?",
    "options": {
      "A": "Es treten vor allem Hautreaktionen innerhalb der ersten Stunde nach der Infusion auf",
      "B": "Es kommt zu einer ausgeprägten Immunsuppression mit schweren Pilzinfektionen",
      "C": "Immunvermittelte Kolitis, Pneumonitis oder Hepatitis auch Monate nach Beginn möglich",
      "D": "Nebenwirkungen entstehen vor allem durch die direkte Zerstörung von Tumorzellen"
    },
    "answer": "C",
    "explanation": "PD-1-Blockade enthemmt T-Zellen. Autoimmunphänomene können jedes Organ betreffen. Behandlung erfolgt meist mit Kortikosteroiden.",
    "id": 757
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Welche Aussage zu Ciclosporin ist richtig?",
    "options": {
      "A": "Es hemmt die Inosinmonophosphat-Dehydrogenase und ist teratogen, daher ist eine Schwangerschaft auszuschließen",
      "B": "Es hemmt Calcineurin, wirkt nephrotoxisch, der Spiegel wird kontrolliert",
      "C": "Es ist ein Antimetabolit und wird einmal wöchentlich gegeben",
      "D": "Es ist ein Anti-CD20-Antikörper und wird intravenös gegeben"
    },
    "answer": "B",
    "explanation": "Ciclosporin und Tacrolimus hemmen Calcineurin und die IL-2-Bildung. Beide werden über CYP3A4 abgebaut.",
    "id": 758
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Ein Patient unter Tacrolimus beginnt eine Selbstmedikation mit Johanniskraut. Welche Folge ist zu befürchten?",
    "options": {
      "A": "Abfall des Tacrolimus-Spiegels durch CYP3A4-Induktion mit Gefahr einer Abstoßung",
      "B": "Anstieg des Tacrolimus-Spiegels mit Nephrotoxizität",
      "C": "Verlängerung der Halbwertszeit durch Hemmung der Niere",
      "D": "Aufhebung der Immunsuppression durch Bindung an das Medikament im Darm"
    },
    "answer": "A",
    "explanation": "Johanniskraut aktiviert CYP3A4 und P-gp. Auch bei Ciclosporin, Phenprocoumon und Kontrazeptiva droht Wirkverlust.",
    "id": 759
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Welche Beratung ist bei Mycophenolatmofetil wichtig?",
    "options": {
      "A": "Es ist in der Schwangerschaft sicher und wird bevorzugt eingesetzt",
      "B": "Es ist teratogen, Frauen im gebärfähigen Alter benötigen eine sichere Verhütung",
      "C": "Es erhöht die Aufnahme von Calcium und führt zu Nierensteinen bei Dauergabe",
      "D": "Es wirkt über die Hemmung von Calcineurin in T-Zellen"
    },
    "answer": "B",
    "explanation": "Mycophenolat hemmt die Purinsynthese in Lymphozyten und kann Fehlbildungen verursachen. Zudem sind Magen-Darm-Beschwerden häufig.",
    "id": 760
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Ein Patient nimmt Azathioprin und erhält zusätzlich Allopurinol. Was ist zu beachten?",
    "options": {
      "A": "Die Azathioprindosis muss verdoppelt werden, da Allopurinol die Wirkung abschwächt",
      "B": "Beide Wirkstoffe können ohne Anpassung kombiniert werden",
      "C": "Allopurinol muss zwei Stunden früher eingenommen werden, danach ist die Kombination unproblematisch",
      "D": "Die Azathioprindosis muss deutlich reduziert werden, da Allopurinol den Abbau über die Xanthinoxidase hemmt"
    },
    "answer": "D",
    "explanation": "Azathioprin wird zu 6-Mercaptopurin umgewandelt, das teils über die Xanthinoxidase abgebaut wird. Bei Hemmung drohen Knochenmarkschäden.",
    "id": 761
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Welche Aussage zur Zubereitung parenteraler Zytostatika in der Apotheke ist richtig?",
    "options": {
      "A": "Zentral im Reinraum mit Sicherheitswerkbank und Schutzkleidung",
      "B": "Sie erfolgt am normalen Rezepturarbeitsplatz ohne besondere Schutzmaßnahmen",
      "C": "Sie erfolgt auf der Station direkt am Patientenbett.",
      "D": "Sie erfolgt ohne Handschuhe, damit das Fingerspitzengefühl erhalten bleibt"
    },
    "answer": "A",
    "explanation": "Zytostatika sind mutagen, teratogen und teils karzinogen. Die Herstellung erfordert aseptische Bedingungen und Personenschutz.",
    "id": 762
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Ein Patient (170 cm, 70 kg) soll einen Wirkstoff mit 75 mg pro m² Körperoberfläche erhalten. Die KOF nach Mosteller beträgt Wurzel aus (Größe in cm mal Gewicht in kg geteilt durch 3600). Welche Dosis ergibt sich?",
    "options": {
      "A": "Etwa 136 mg",
      "B": "Etwa 75 mg",
      "C": "Etwa 180 mg",
      "D": "Etwa 98 mg"
    },
    "answer": "A",
    "explanation": "170 mal 70 gleich 11.900, geteilt durch 3600 gleich 3,31. Die Wurzel ergibt etwa 1,82 m². Mal 75 mg pro m² ergeben ungefähr 136 mg.",
    "id": 763
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Ein Patient mit 80 kg soll Vancomycin mit 15 mg pro kg erhalten. Welche Einzeldosis ist das?",
    "options": {
      "A": "800 mg",
      "B": "1200 mg",
      "C": "1500 mg",
      "D": "120 mg"
    },
    "answer": "B",
    "explanation": "15 mg pro kg mal 80 kg ergeben 1200 mg.",
    "id": 764
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Ein 70 kg schwerer Patient soll Gentamicin einmal täglich mit 5 mg pro kg erhalten. Wie hoch ist die Tagesdosis?",
    "options": {
      "A": "70 mg",
      "B": "140 mg",
      "C": "350 mg",
      "D": "700 mg"
    },
    "answer": "C",
    "explanation": "5 mg pro kg mal 70 kg ergeben 350 mg.",
    "id": 765
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Ein Kind (12 kg) soll Amoxicillin mit 50 mg pro kg und Tag in drei Einzelgaben erhalten. Der Saft enthält 250 mg pro 5 ml. Welches Volumen pro Einzelgabe ist richtig?",
    "options": {
      "A": "2 ml",
      "B": "6 ml",
      "C": "12 ml",
      "D": "4 ml"
    },
    "answer": "D",
    "explanation": "50 mg pro kg mal 12 kg ergeben 600 mg am Tag. Geteilt durch 3 sind es 200 mg. Bei 50 mg pro ml sind das 4 ml.",
    "id": 766
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Ein Patient mit 60 kg soll Aciclovir mit 10 mg pro kg erhalten. Die Infusionslösung enthält 25 mg pro ml. Welches Volumen ist erforderlich?",
    "options": {
      "A": "6 ml",
      "B": "24 ml",
      "C": "15 ml",
      "D": "60 ml"
    },
    "answer": "B",
    "explanation": "10 mg pro kg mal 60 kg ergeben 600 mg. 600 mg geteilt durch 25 mg pro ml ergeben 24 ml.",
    "id": 767
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Welche Aussage zu Penicillinallergie und Cephalosporinen ist richtig?",
    "options": {
      "A": "Cephalosporine sind bei Penicillinallergie kontraindiziert, auch bei vager Vorgeschichte ohne Reaktion",
      "B": "Cephalosporine enthalten Penicillin und lösen daher dieselbe Reaktion aus",
      "C": "Die Kreuzreaktivität ist gering, bei Soforttyp-Allergie ist Vorsicht nötig",
      "D": "Die Kreuzreaktivität liegt bei über 90 Prozent"
    },
    "answer": "C",
    "explanation": "Die Allergiegefahr hängt von der Seitenkette ab. Eine Abklärung und ärztliche Entscheidung sind bei schwerer Reaktion nötig.",
    "id": 768
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Welche Aussage zur Lagerung von Biologika in der Apotheke ist richtig?",
    "options": {
      "A": "Sie werden bei Raumtemperatur im Regal aufbewahrt, damit sie nicht ausflocken oder trüb werden",
      "B": "Meist im Kühlschrank bei 2 bis 8 Grad, nicht einfrieren, Kühlkette dokumentieren",
      "C": "Sie werden im Gefrierfach gelagert und vor Abgabe aufgetaut",
      "D": "Sie werden bei 30 Grad im Wärmeschrank aufbewahrt"
    },
    "answer": "B",
    "explanation": "Proteine denaturieren bei Hitze und beim Einfrieren. Auch kurze Unterbrechungen der Kühlkette können die Qualität mindern.",
    "id": 769
  },
  {
    "domain": "infektiologie_onkologie",
    "question": "Welche Nebenwirkung ist für Ethambutol charakteristisch?",
    "options": {
      "A": "Ototoxizität mit Hörverlust und Gleichgewichtsstörungen, daher Audiometrie",
      "B": "Orangefärbung von Urin und Tränen, daher Hinweis auf Kontaktlinsen",
      "C": "Retrobulbäre Neuritis mit Sehstörungen und Störung des Farbsehens, daher Sehkontrollen",
      "D": "Periphere Neuropathie durch Vitamin-B6-Mangel, daher Pyridoxin"
    },
    "answer": "C",
    "explanation": "Ethambutol schädigt den Sehnerv dosisabhängig. Rot-Grün-Sehschwäche ist ein Frühzeichen. Die Orangefärbung gehört zu Rifampicin.",
    "id": 770
  },
  {
    "domain": "zns_schmerz",
    "question": "Eine Mutter möchte für ihr zehnjähriges Kind einen codeinhaltigen Hustenstiller kaufen. Wie reagieren Sie?",
    "options": {
      "A": "Codein ist ab sechs Jahren in halber Erwachsenendosis zugelassen, Sie geben es ab.",
      "B": "Codein ist bei Kindern erlaubt, wenn zusätzlich ein Schleimlöser gegeben wird.",
      "C": "Codein ist ab acht Jahren zulässig, wenn das Kind höchstens drei Tage behandelt wird.",
      "D": "Codein ist unter 12 Jahren wegen möglicher Atemdepression kontraindiziert, Sie raten ab."
    },
    "answer": "D",
    "explanation": "Codein wird über CYP2D6 zu Morphin umgewandelt, bei ultraschnellen Metabolisierern kann das zu gefährlicher Atemdepression führen. Deshalb ist es bei Kindern unter 12 Jahren kontraindiziert. Ein Schleimlöser ändert daran nichts.",
    "id": 771
  },
  {
    "domain": "zns_schmerz",
    "question": "Ein Kind wiegt 20 kg. Ibuprofen darf mit 7 bis 10 mg/kg pro Einzeldosis und höchstens 30 mg/kg pro Tag dosiert werden. Wie hoch ist die Tagesmaximaldosis?",
    "options": {
      "A": "400 mg pro Tag",
      "B": "800 mg pro Tag",
      "C": "600 mg pro Tag",
      "D": "1200 mg pro Tag"
    },
    "answer": "C",
    "explanation": "30 mg/kg mal 20 kg ergibt 600 mg pro Tag. 1200 mg ist die Obergrenze für Erwachsene bei Selbstmedikation, nicht für ein Kind dieses Gewichts. Die Einzeldosis läge bei 140 bis 200 mg.",
    "id": 772
  },
  {
    "domain": "zns_schmerz",
    "question": "Ein Kleinkind mit 15 kg Körpergewicht hat Fieber. Die maximale Paracetamol-Einzeldosis beträgt 15 mg/kg. Welche Einzeldosis ist höchstens zulässig?",
    "options": {
      "A": "225 mg als Einzeldosis",
      "B": "112,5 mg als Einzeldosis",
      "C": "300 mg als Einzeldosis",
      "D": "450 mg als Einzeldosis"
    },
    "answer": "A",
    "explanation": "15 mg/kg mal 15 kg ergibt 225 mg. 450 mg entspräche 30 mg/kg und wäre doppelt so hoch wie erlaubt. Typische Fehler sind das Verwechseln mit dem Erwachsenenzäpfchen oder ein Rechenfehler beim Gewicht.",
    "id": 773
  },
  {
    "domain": "zns_schmerz",
    "question": "Ein Patient nimmt täglich 90 mg Morphin oral und soll auf Oxycodon oral umgestellt werden (Umrechnung Morphin zu Oxycodon etwa 2:1). Welche Tagesdosis Oxycodon ist als Startpunkt rechnerisch passend?",
    "options": {
      "A": "Etwa 30 mg Oxycodon pro Tag",
      "B": "Etwa 90 mg Oxycodon pro Tag",
      "C": "Etwa 180 mg Oxycodon pro Tag",
      "D": "Etwa 45 mg Oxycodon pro Tag"
    },
    "answer": "D",
    "explanation": "Oxycodon ist oral etwa doppelt so stark wie Morphin, daher 90 geteilt durch 2 gleich 45 mg. Wer 90 mg wählt, übersieht die höhere Potenz, wer 180 mg wählt, rechnet in die falsche Richtung. Wegen der individuellen Variabilität wird die Dosis klinisch angepasst.",
    "id": 774
  },
  {
    "domain": "zns_schmerz",
    "question": "Ein Patient erhält 60 mg Morphin oral pro Tag. Als Faustregel gilt oral zu parenteral etwa 3:1. Welche parenterale Tagesdosis entspricht dem ungefähr?",
    "options": {
      "A": "Etwa 6 mg Morphin parenteral",
      "B": "Etwa 40 mg Morphin parenteral",
      "C": "Etwa 20 mg Morphin parenteral",
      "D": "Etwa 180 mg Morphin parenteral"
    },
    "answer": "C",
    "explanation": "Wegen des ausgeprägten First-Pass-Effekts ist die parenterale Dosis deutlich kleiner: 60 geteilt durch 3 gleich 20 mg. Multiplikation statt Division ergäbe 180 mg und eine lebensgefährliche Überdosierung.",
    "id": 775
  },
  {
    "domain": "zns_schmerz",
    "question": "Metamizol-Tropfen enthalten 500 mg pro ml, 1 ml entspricht 20 Tropfen. Der Arzt verordnet 1000 mg als Einzeldosis. Wie viele Tropfen sind das?",
    "options": {
      "A": "40 Tropfen",
      "B": "20 Tropfen",
      "C": "30 Tropfen",
      "D": "80 Tropfen"
    },
    "answer": "A",
    "explanation": "1000 mg entsprechen 2 ml, und 2 ml mal 20 Tropfen ergibt 40 Tropfen. 20 Tropfen wären nur 500 mg. Wer 80 Tropfen nennt, hat die Dosis doppelt umgerechnet.",
    "id": 776
  },
  {
    "domain": "zns_schmerz",
    "question": "Eine Patientin berichtet, sie nehme seit Jahren fast täglich ein Kombinationsanalgetikum gegen Kopfschmerzen, die inzwischen häufiger auftreten. Woran denken Sie zuerst?",
    "options": {
      "A": "An eine zu niedrige Dosierung, die Sie vorsichtig erhöhen können",
      "B": "An einen medikamenteninduzierten Kopfschmerz und die ärztliche Abklärung",
      "C": "An einen Vitaminmangel, den Sie mit Magnesium behandeln",
      "D": "An eine Gewöhnung an die Packungsgröße, die Sie wechseln"
    },
    "answer": "B",
    "explanation": "Häufige Einnahme von Schmerzmitteln (Selbstmedikation meist höchstens an 10 Tagen im Monat) kann Kopfschmerzen selbst unterhalten. Die Patientin braucht eine ärztliche Abklärung und eine Pause, keine Dosissteigerung.",
    "id": 777
  },
  {
    "domain": "zns_schmerz",
    "question": "Welche Aussage zu Tilidin-Naloxon in Retardform trifft zu?",
    "options": {
      "A": "Es unterliegt wegen des Naloxonzusatzes nicht dem BtMG, ist aber verschreibungspflichtig.",
      "B": "Es ist ein Betäubungsmittel der Anlage III und braucht ein BtM-Rezept.",
      "C": "Es ist apothekenpflichtig und in kleiner Packung ohne Rezept erhältlich, wie viele Schmerzmittel.",
      "D": "Es ist ein Betäubungsmittel der Anlage II mit Höchstmengenbegrenzung."
    },
    "answer": "A",
    "explanation": "Der Naloxonzusatz soll bei i.v.-Missbrauch die Wirkung blockieren, deshalb sind die festen oralen Retardzubereitungen vom BtMG ausgenommen. Sie bleiben aber verschreibungspflichtig.",
    "id": 778
  },
  {
    "domain": "zns_schmerz",
    "question": "Ein Patient unter Tramadol und Sertralin klagt über Unruhe, Schwitzen, Muskelzucken und Durchfall. Welche Ursache ist am wahrscheinlichsten?",
    "options": {
      "A": "Eine opioidtypische Entzugssymptomatik durch zu niedrige Tramadoldosis",
      "B": "Eine allergische Reaktion vom Soforttyp auf Sertralin",
      "C": "Eine anticholinerge Intoxikation durch Sertralin",
      "D": "Ein Serotoninsyndrom durch die Kombination beider Arzneistoffe"
    },
    "answer": "D",
    "explanation": "Tramadol hemmt zusätzlich die Wiederaufnahme von Serotonin und Noradrenalin, mit einem SSRI addiert sich das. Unruhe, Schwitzen, Myoklonien und Durchfall sind klassische Zeichen. Anticholinerge Intoxikation verursacht eher trockene Haut.",
    "id": 779
  },
  {
    "domain": "zns_schmerz",
    "question": "Warum ist bei Niereninsuffizienz Morphin problematisch?",
    "options": {
      "A": "Morphin hemmt die glomeruläre Filtration und verschlechtert die Nierenfunktion rasch.",
      "B": "Der aktive Metabolit Morphin-6-glucuronid reichert sich an und verstärkt die Sedierung.",
      "C": "Morphin wird in der Niere zu einem inaktiven Metaboliten, die Wirkung fällt aus.",
      "D": "Morphin bindet an Nierenproteine und verlängert dadurch die Dosisintervalle."
    },
    "answer": "B",
    "explanation": "Morphin-6-glucuronid ist analgetisch wirksam und wird renal ausgeschieden. Bei eingeschränkter Nierenfunktion akkumuliert er, es drohen Atemdepression und Sedierung. Alternativen sind etwa Hydromorphon oder Fentanyl.",
    "id": 780
  },
  {
    "domain": "zns_schmerz",
    "question": "Welche Aussage zu Buprenorphin trifft zu?",
    "options": {
      "A": "Es ist ein Partialagonist am µ-Rezeptor, die Wirkung ist durch Naloxon schwer aufzuheben.",
      "B": "Es ist ein reiner Agonist am µ-Rezeptor, die Wirkung lässt sich leicht durch Naloxon aufheben.",
      "C": "Es ist ein Antagonist am µ-Rezeptor und wird bei Opioidentzug eingesetzt.",
      "D": "Es ist ein Agonist am κ-Rezeptor ohne Abhängigkeitspotenzial."
    },
    "answer": "A",
    "explanation": "Buprenorphin bindet sehr fest an den µ-Rezeptor, hat aber nur partielle intrinsische Aktivität und daher einen Ceiling-Effekt bei der Atemdepression. Wegen der hohen Affinität ist Naloxon nur schwer wirksam. Es unterliegt dem BtMG.",
    "id": 781
  },
  {
    "domain": "zns_schmerz",
    "question": "Ein Patient wird mit Opioiden behandelt. Welche Begleitmedikation ist von Beginn an sinnvoll?",
    "options": {
      "A": "Ein Antazidum, weil Opioide regelmäßig die Magensäure erhöhen",
      "B": "Ein Antihistaminikum, weil Opioide regelmäßig starken Juckreiz am ganzen Körper auslösen und den Schlaf stören",
      "C": "Ein Laxans wie Macrogol, weil gegen die opioidbedingte Obstipation keine Toleranz entsteht",
      "D": "Ein Diuretikum, weil Opioide Wassereinlagerungen verursachen"
    },
    "answer": "C",
    "explanation": "Die Hemmung der Darmmotilität bleibt unter Opioiden bestehen, eine Gewöhnung gibt es nicht. Deshalb wird früh ein Laxans eingesetzt. Bei Therapieresistenz kommt der periphere Antagonist Methylnaltrexon in Betracht.",
    "id": 782
  },
  {
    "domain": "zns_schmerz",
    "question": "Welcher Arzneistoff wird bei opioidinduzierter Obstipation eingesetzt, ohne die zentrale Analgesie aufzuheben?",
    "options": {
      "A": "Naloxon intravenös, ein zentral wirksamer µ-Antagonist",
      "B": "Methylnaltrexon, ein peripher wirkender µ-Antagonist",
      "C": "Loperamid, ein Opioidagonist mit Wirkung im Darm",
      "D": "Metoclopramid, ein Dopaminantagonist mit prokinetischer Wirkung"
    },
    "answer": "B",
    "explanation": "Methylnaltrexon passiert die Blut-Hirn-Schranke kaum und blockiert nur die Opioidrezeptoren im Darm. Loperamid würde die Obstipation verstärken. Metoclopramid wirkt im oberen Magen-Darm-Trakt und ist hier kaum geeignet.",
    "id": 783
  },
  {
    "domain": "zns_schmerz",
    "question": "Ein Patient nimmt Ibuprofen gegen Schmerzen und täglich 100 mg ASS zur Thrombozytenaggregationshemmung. Worauf weisen Sie hin?",
    "options": {
      "A": "Ibuprofen verstärkt die Wirkung der ASS, die Dosis der ASS kann halbiert werden.",
      "B": "Beide Wirkstoffe wirken an verschiedenen Rezeptoren, es besteht keine Wechselwirkung zwischen ihnen.",
      "C": "Ibuprofen wird durch ASS inaktiviert, Sie empfehlen die doppelte Ibuprofendosis.",
      "D": "Ibuprofen kann den Thrombozytenschutz der ASS abschwächen, zeitlich getrennt einnehmen."
    },
    "answer": "D",
    "explanation": "Ibuprofen blockiert die Bindungsstelle der ASS an der COX-1 der Thrombozyten und kann deren irreversible Hemmung verhindern. Empfohlen wird ASS mindestens 30 Minuten vor Ibuprofen oder Ibuprofen mindestens 8 Stunden vor ASS.",
    "id": 784
  },
  {
    "domain": "zns_schmerz",
    "question": "Wann sollte ein PPI wie Pantoprazol üblicherweise eingenommen werden?",
    "options": {
      "A": "Direkt nach dem Abendessen, damit die nächtliche Säureproduktion gebremst wird",
      "B": "Gemeinsam mit einem Antazidum, damit der Säureschutz rasch einsetzt",
      "C": "Etwa 30 bis 60 Minuten vor der ersten Mahlzeit, wenn die Protonenpumpen aktiv werden",
      "D": "Zur Mahlzeit mit viel Flüssigkeit, damit die Kapsel schneller zerfällt"
    },
    "answer": "C",
    "explanation": "PPI hemmen die H+/K+-ATPase nur, wenn sie durch Nahrungsaufnahme aktiv ist. Morgens vor dem Essen ist die Wirkung am besten. Magensaftresistente Formen dürfen nicht zerkaut werden.",
    "id": 785
  },
  {
    "domain": "zns_schmerz",
    "question": "Ein Patient nimmt Clopidogrel. Welcher PPI ist wegen einer möglichen Wechselwirkung eher zu meiden?",
    "options": {
      "A": "Omeprazol, weil es CYP2C19 hemmt und die Aktivierung von Clopidogrel mindert",
      "B": "Pantoprazol, weil es CYP3A4 induziert und Clopidogrel beschleunigt abbaut, der Gerinnungsschutz sinkt",
      "C": "Esomeprazol, weil es Clopidogrel in der Niere verdrängt",
      "D": "Rabeprazol, weil es die Resorption von Clopidogrel im Dünndarm blockiert"
    },
    "answer": "A",
    "explanation": "Clopidogrel ist ein Prodrug und wird über CYP2C19 aktiviert. Omeprazol und Esomeprazol hemmen dieses Enzym. Pantoprazol hat die geringste Wechselwirkung und wird bevorzugt.",
    "id": 786
  },
  {
    "domain": "zns_schmerz",
    "question": "Welche Folge ist bei jahrelanger PPI-Einnahme beschrieben?",
    "options": {
      "A": "Hyperkaliämie und Vitamin-C-Mangel",
      "B": "Hypercalcämie und Vitamin-A-Überschuss",
      "C": "Hypomagnesiämie und Vitamin-B12-Mangel",
      "D": "Hypernatriämie und Vitamin-K-Mangel"
    },
    "answer": "C",
    "explanation": "Die verminderte Magensäure beeinträchtigt die Aufnahme von Magnesium und Vitamin B12, auch das Frakturrisiko steigt. Deshalb sollte die Indikation regelmäßig überprüft werden.",
    "id": 787
  },
  {
    "domain": "zns_schmerz",
    "question": "Welche Aussage zu Metoclopramid trifft zu?",
    "options": {
      "A": "Es wirkt als Serotoninagonist und senkt den Blutdruck deutlich.",
      "B": "Es blockiert Dopaminrezeptoren und kann Spätdyskinesien und akute Dyskinesien auslösen.",
      "C": "Es wirkt als Histaminantagonist und ist für eine lange Dauertherapie des Magens gedacht.",
      "D": "Es wirkt als Cholinesterasehemmer, die typische Folge ist ausgeprägte Mundtrockenheit und Sehstörung."
    },
    "answer": "B",
    "explanation": "Metoclopramid blockiert zentrale D2-Rezeptoren und kann daher extrapyramidale Störungen auslösen, vor allem bei Kindern und jungen Erwachsenen. Die Anwendung ist auf kurze Zeit begrenzt, die Höchstdosis liegt bei 30 mg pro Tag.",
    "id": 788
  },
  {
    "domain": "zns_schmerz",
    "question": "Eine Patientin mit Chemotherapie soll gegen Übelkeit Ondansetron erhalten. Welche Eigenschaft ist zu beachten?",
    "options": {
      "A": "Ondansetron kann das QT-Intervall verlängern und Obstipation verursachen.",
      "B": "Ondansetron blockiert Dopaminrezeptoren und löst Dyskinesien aus.",
      "C": "Ondansetron ist ein NK1-Antagonist und hemmt CYP3A4 stark.",
      "D": "Ondansetron ist ein Antihistaminikum und macht deutlich müde."
    },
    "answer": "A",
    "explanation": "Ondansetron ist ein 5-HT3-Antagonist. Typische Nebenwirkungen sind Kopfschmerz, Obstipation und QT-Verlängerung. NK1-Antagonisten sind dagegen Aprepitant und Verwandte.",
    "id": 789
  },
  {
    "domain": "zns_schmerz",
    "question": "Aprepitant wird zur Prophylaxe von chemotherapiebedingtem Erbrechen eingesetzt. Welchen Wirkmechanismus hat es?",
    "options": {
      "A": "Antagonismus an 5-HT3-Rezeptoren im Darm",
      "B": "Antagonismus an H1-Rezeptoren im Vestibularkern",
      "C": "Antagonismus an Neurokinin-1-Rezeptoren",
      "D": "Agonismus an Cannabinoidrezeptoren im Zentralnervensystem"
    },
    "answer": "C",
    "explanation": "Aprepitant blockiert Substanz P am NK1-Rezeptor und wirkt besonders gegen verzögertes Erbrechen. Es wird über CYP3A4 abgebaut und beeinflusst dieses Enzym.",
    "id": 790
  },
  {
    "domain": "zns_schmerz",
    "question": "Ein Patient möchte für eine Reise ein Mittel gegen Reiseübelkeit. Er hat ein Engwinkelglaukom. Was gilt für Dimenhydrinat?",
    "options": {
      "A": "Es wirkt anticholinerg und ist beim Engwinkelglaukom nur mit Vorsicht anzuwenden.",
      "B": "Es ist ein Anticholinergikum ohne Wirkung auf den Augeninnendruck und beim Glaukom unbedenklich.",
      "C": "Es ist ein Mittel, das den Augeninnendruck deutlich senkt.",
      "D": "Es ist ein Prokinetikum und wird beim Glaukom bevorzugt eingesetzt."
    },
    "answer": "A",
    "explanation": "Dimenhydrinat ist ein H1-Antihistaminikum mit anticholinergen Eigenschaften und macht müde. Beim Engwinkelglaukom kann der Augeninnendruck steigen, daher ist es dort nicht geeignet.",
    "id": 791
  },
  {
    "domain": "zns_schmerz",
    "question": "Welche Altersgrenze gilt bei Loperamid zur Selbstmedikation bei akutem Durchfall?",
    "options": {
      "A": "Es ist ab dem ersten Lebensmonat zugelassen und in der Selbstmedikation frei dosierbar.",
      "B": "Es ist ab dem ersten Lebensjahr zugelassen und bei Kindern frei dosierbar, auch bei Fieber.",
      "C": "Es ist bei Kindern unter zwölf Jahren bei blutigem Durchfall besonders wirksam.",
      "D": "Zur Selbstmedikation erst ab zwölf Jahren, unter zwei Jahren kontraindiziert, bei blutigem Durchfall nicht angezeigt."
    },
    "answer": "D",
    "explanation": "Loperamid hemmt die Darmmotilität und kann bei Kleinkindern gefährliche Nebenwirkungen auslösen. Rezeptfrei ist es erst ab zwölf Jahren, unter zwei Jahren ist es kontraindiziert. Bei blutigem Durchfall oder Fieber ist es nicht angezeigt, dann muss ärztlich abgeklärt werden.",
    "id": 792
  },
  {
    "domain": "zns_schmerz",
    "question": "Ein Patient mit Asthma bronchiale erhält einen ICS/LABA-Inhalator. Was sollte er nach der Inhalation tun?",
    "options": {
      "A": "Das Mundstück mit heißem Wasser auskochen, um Rückstände zu entfernen",
      "B": "Den Mund mit Wasser ausspülen, um Soor und Heiserkeit durch das Kortikoid zu verringern",
      "C": "Direkt danach etwas Süßes essen, damit die Wirkung des Kortikoids anhält",
      "D": "Den Inhalator im Kühlschrank lagern, damit der Wirkstoff stabil bleibt"
    },
    "answer": "B",
    "explanation": "Inhalative Kortikoide lagern sich im Mund-Rachen-Raum ab und können Candidose oder Heiserkeit verursachen. Spülen und, wenn möglich, ein Spacer mindern das Risiko.",
    "id": 793
  },
  {
    "domain": "zns_schmerz",
    "question": "Warum darf Salmeterol bei Asthma nicht als alleinige Dauertherapie gegeben werden?",
    "options": {
      "A": "Salmeterol ist ein Kortikoid und führt ohne Beta-Agonist zu Soor.",
      "B": "Salmeterol wirkt zu kurz, daher muss es mehrmals pro Stunde angewendet werden.",
      "C": "Salmeterol ist ein Kortikoid und führt ohne Beta-Agonist zu Soor, deshalb wird es mit einem LABA kombiniert.",
      "D": "Ein LABA ohne inhalatives Kortikoid erhöht bei Asthma das Risiko schwerer Anfälle."
    },
    "answer": "D",
    "explanation": "Beim Asthma bleibt die Entzündung unter einem reinen LABA unbehandelt, das Risiko schwerer Anfälle steigt. Deshalb wird er mit einem ICS kombiniert. Die Wirkung hält etwa 12 Stunden an.",
    "id": 794
  },
  {
    "domain": "zns_schmerz",
    "question": "Welcher Beta-2-Agonist wirkt lang und zugleich rasch und kann daher auch als Bedarfsmedikation in fester Kombination mit einem ICS dienen?",
    "options": {
      "A": "Salmeterol",
      "B": "Tiotropium",
      "C": "Montelukast",
      "D": "Formoterol"
    },
    "answer": "D",
    "explanation": "Formoterol hat einen schnellen Wirkeintritt und eine lange Wirkdauer. Salmeterol setzt langsamer ein. Tiotropium ist ein Anticholinergikum, Montelukast ein Leukotrienantagonist.",
    "id": 795
  },
  {
    "domain": "zns_schmerz",
    "question": "Ein COPD-Patient erhält Tiotropium. Welche Nebenwirkung ist typisch?",
    "options": {
      "A": "Tremor und Tachykardie durch Beta-Stimulation",
      "B": "Heiserkeit und Soor durch Kortikoidwirkung",
      "C": "Schlafstörungen und psychische Veränderungen durch Leukotrienblockade",
      "D": "Mundtrockenheit und bei Prädisposition Harnverhalt"
    },
    "answer": "D",
    "explanation": "Tiotropium ist ein langwirksamer Muskarinrezeptorantagonist. Typisch sind anticholinerge Effekte wie Mundtrockenheit, bei Prostatahyperplasie ein Harnverhalt. Tremor gehört zu den Beta-2-Agonisten.",
    "id": 796
  },
  {
    "domain": "zns_schmerz",
    "question": "Welche Warnung gilt für Montelukast?",
    "options": {
      "A": "Neuropsychiatrische Ereignisse wie Schlafstörungen, Depression und Aggression sind beschrieben.",
      "B": "Es verlängert die Blutungszeit und darf nicht mit ASS kombiniert werden.",
      "C": "Es verlängert die Blutungszeit und darf deshalb nicht gemeinsam mit ASS oder Heparin gegeben werden.",
      "D": "Es führt zu Zahnverfärbungen bei Kindern unter acht Jahren."
    },
    "answer": "A",
    "explanation": "Montelukast blockiert den Cysteinyl-Leukotrien-Rezeptor. Die Fachinformation warnt vor neuropsychiatrischen Reaktionen, Patienten und Eltern sollen darüber informiert werden.",
    "id": 797
  },
  {
    "domain": "zns_schmerz",
    "question": "Theophyllin hat eine geringe therapeutische Breite. Welche Maßnahme ist bei Beginn einer Ciprofloxacin-Therapie sinnvoll?",
    "options": {
      "A": "Theophyllindosis verdoppeln, weil Ciprofloxacin den Abbau beschleunigt",
      "B": "Keine Maßnahme, weil beide Substanzen über unterschiedliche Organe ausgeschieden werden",
      "C": "Theophyllinspiegel kontrollieren, weil Ciprofloxacin CYP1A2 hemmt und den Spiegel erhöht",
      "D": "Theophyllin abends statt morgens geben, weil Ciprofloxacin morgens wirkt"
    },
    "answer": "C",
    "explanation": "Ciprofloxacin hemmt CYP1A2, Theophyllin wird dort abgebaut. Der Spiegel steigt, es drohen Krampfanfälle und Herzrhythmusstörungen. Auch Rauchen verändert den Abbau, aber in die andere Richtung.",
    "id": 798
  },
  {
    "domain": "zns_schmerz",
    "question": "Was ist ein typischer Grund, bei der Abgabe eines Pulverinhalators (DPI) nach der Inspirationskraft zu fragen?",
    "options": {
      "A": "Der Patient muss nach der Inhalation lange und langsam ausatmen, damit sich der Wirkstoff in der Lunge löst.",
      "B": "Der Patient muss den Inhalator vorher kräftig schütteln, damit das Pulver aufgewirbelt wird.",
      "C": "Der Patient muss ausreichend schnell und tief einatmen, damit das Pulver die Bronchien erreicht.",
      "D": "Der Patient muss den Inhalator mit warmem Wasser befeuchten, damit sich das Pulver löst."
    },
    "answer": "C",
    "explanation": "Pulverinhalatoren sind atemzuggetriggert und brauchen einen ausreichenden Atemfluss. Bei sehr schwacher Inspiration, etwa im Kindesalter oder bei schwerer COPD, ist ein Treibgasdosieraerosol mit Spacer geeigneter.",
    "id": 799
  },
  {
    "domain": "zns_schmerz",
    "question": "Wofür ist ein Spacer bei Dosieraerosolen sinnvoll?",
    "options": {
      "A": "Er erhöht die Wirkstoffmenge pro Hub und ersetzt dadurch die Dosissteigerung bei schwerem Anfall oder Husten.",
      "B": "Er kühlt den Wirkstoff und verlängert dadurch die Haltbarkeit des Sprays.",
      "C": "Er verringert die Ablagerung im Rachen und erleichtert die Koordination von Auslösen und Einatmen.",
      "D": "Er verhindert Allergien gegen das Treibgas und dient dem Wirkstoffschutz."
    },
    "answer": "C",
    "explanation": "Der Spacer lässt grobe Tröpfchen sedimentieren, mehr Wirkstoff erreicht die Bronchien und weniger bleibt im Rachen. Er ist besonders bei ICS und bei Kindern nützlich.",
    "id": 800
  },
  {
    "domain": "zns_schmerz",
    "question": "Ein Patient nimmt Lithium und erhält vom Arzt zusätzlich Ibuprofen für akute Rückenschmerzen. Welche Gefahr besteht?",
    "options": {
      "A": "Der Lithiumspiegel sinkt, weil NSAR die Resorption im Darm blockieren.",
      "B": "Lithium verliert die Wirkung, weil Ibuprofen es an Albumin bindet und inaktiviert.",
      "C": "Der Lithiumspiegel kann steigen, weil NSAR die renale Lithiumausscheidung verringern.",
      "D": "Es besteht keine Gefahr, da Lithium über die Leber abgebaut wird."
    },
    "answer": "C",
    "explanation": "Lithium wird ausschließlich renal eliminiert. NSAR, ACE-Hemmer, Sartane und Thiazide vermindern die Ausscheidung, der Spiegel steigt, es drohen Tremor, Übelkeit und Intoxikation. Spiegelkontrollen sind nötig.",
    "id": 801
  },
  {
    "domain": "zns_schmerz",
    "question": "Welcher Zielbereich gilt etwa für den Lithiumspiegel in der Erhaltungstherapie bipolarer Störungen?",
    "options": {
      "A": "Etwa 0,6 bis 0,8 mmol/l",
      "B": "Etwa 0,1 bis 0,2 mmol/l",
      "C": "Etwa 1,5 bis 2,0 mmol/l",
      "D": "Etwa 3,0 bis 4,0 mmol/l"
    },
    "answer": "A",
    "explanation": "Der Zielbereich ist eng, oberhalb von etwa 1,5 mmol/l treten toxische Wirkungen auf. Spiegelmessung erfolgt etwa 12 Stunden nach der letzten Einnahme.",
    "id": 802
  },
  {
    "domain": "zns_schmerz",
    "question": "Ein 72-jähriger Mann mit Prostatahyperplasie soll Amitriptylin erhalten. Wie bewerten Sie das?",
    "options": {
      "A": "Amitriptylin senkt die Prostatagröße und ist daher besonders geeignet.",
      "B": "Wegen anticholinerger Wirkung droht Harnverhalt, Amitriptylin steht auf der PRISCUS-Liste.",
      "C": "Amitriptylin hat keine anticholinergen Effekte und ist bei Prostatahyperplasie auch im Alter unbedenklich.",
      "D": "Amitriptylin ist bei Frauen kontraindiziert und bei Männern erste Wahl."
    },
    "answer": "B",
    "explanation": "Trizyklika blockieren Muskarinrezeptoren, was Harnverhalt, Verwirrtheit, Obstipation und Mundtrockenheit fördert. Für ältere Patienten gilt Amitriptylin als potenziell inadäquat.",
    "id": 803
  },
  {
    "domain": "zns_schmerz",
    "question": "Welche Aussage zu Citalopram ist richtig?",
    "options": {
      "A": "Die Dosis darf bei Älteren auf 80 mg gesteigert werden, weil CYP2C19 schwächer wirkt.",
      "B": "Die Dosis ist wegen dosisabhängiger QT-Verlängerung begrenzt, bei Älteren auf 20 mg pro Tag.",
      "C": "Citalopram verkürzt das QT-Intervall und eignet sich bei Long-QT-Syndrom.",
      "D": "Citalopram ist ein irreversibler MAO-Hemmer und braucht eine tyraminarme Diät."
    },
    "answer": "B",
    "explanation": "Citalopram und Escitalopram verlängern dosisabhängig das QT-Intervall. Bei über 60-Jährigen liegt die maximale Citalopramdosis bei 20 mg, sonst bei 40 mg.",
    "id": 804
  },
  {
    "domain": "zns_schmerz",
    "question": "Ein Patient nimmt Tranylcypromin (MAO-Hemmer). Welcher Rat ist wichtig?",
    "options": {
      "A": "Täglich Grapefruitsaft trinken, damit der Wirkstoff besser aufgenommen wird und die Wirkung rascher einsetzt",
      "B": "Vitamin K meiden, weil die Gerinnung gehemmt wird",
      "C": "Milchprodukte zusammen mit der Tablette einnehmen, damit sie den Magen schützen",
      "D": "Tyraminreiche Nahrung wie gereifter Käse meiden, weil eine Blutdruckkrise droht"
    },
    "answer": "D",
    "explanation": "Irreversible MAO-Hemmer verhindern den Abbau von Tyramin, dadurch werden große Mengen Noradrenalin freigesetzt. Auch Kombinationen mit SSRI oder Sympathomimetika sind gefährlich.",
    "id": 805
  },
  {
    "domain": "zns_schmerz",
    "question": "Warum sollte Johanniskraut nicht gemeinsam mit Sertralin eingenommen werden?",
    "options": {
      "A": "Die Kombination kann ein Serotoninsyndrom auslösen.",
      "B": "Johanniskraut hemmt CYP2D6 und führt zu einem Wirkverlust von Sertralin.",
      "C": "Johanniskraut bindet Sertralin im Darm und verhindert die Resorption.",
      "D": "Die beiden Stoffe fällen sich im Magen und bilden ein unlösliches Salz."
    },
    "answer": "A",
    "explanation": "Johanniskraut erhöht serotonerg die Konzentration im synaptischen Spalt. Zusätzlich induziert es CYP3A4 und P-Glykoprotein. Die Kombination mit SSRI ist daher zu vermeiden.",
    "id": 806
  },
  {
    "domain": "zns_schmerz",
    "question": "Ein Fentanyl-Matrixpflaster gibt 25 µg pro Stunde ab und wird alle 72 Stunden gewechselt. Wie viel Fentanyl wird rechnerisch pro Tag abgegeben?",
    "options": {
      "A": "25 µg pro Tag",
      "B": "600 µg pro Tag",
      "C": "300 µg pro Tag",
      "D": "1800 µg pro Tag"
    },
    "answer": "B",
    "explanation": "25 µg/h mal 24 h ergibt 600 µg am Tag, das sind 0,6 mg. 1800 µg wäre die Menge über die gesamte Tragedauer von 72 Stunden. Die Dosis ist ohnehin nur eine Näherung, da die Freisetzung nach der Anlaufzeit steigt.",
    "id": 807
  },
  {
    "domain": "zns_schmerz",
    "question": "Ein Patient mit Fentanylpflaster möchte abends in die Sauna gehen. Wie beraten Sie?",
    "options": {
      "A": "Zur Sauna zuraten, da Wärme den Wirkstoff gleichmäßiger freigibt",
      "B": "Das Pflaster vorher abziehen und danach das gleiche Pflaster wieder aufkleben",
      "C": "Die Dosis vorher durch Zerschneiden des Pflasters halbieren",
      "D": "Von Wärmeeinwirkung auf das Pflaster abraten, da vermehrt Fentanyl aufgenommen werden kann"
    },
    "answer": "D",
    "explanation": "Fieber, Heizkissen und Sauna erhöhen die Hautdurchblutung und die Freisetzung, es droht eine Überdosierung mit Atemdepression. Pflaster dürfen nicht zerschnitten werden, da das Reservoir oder die Matrix zerstört wird.",
    "id": 808
  },
  {
    "domain": "zns_schmerz",
    "question": "Welche Besonderheit hat Naloxon als Antidot bei Opioidüberdosierung?",
    "options": {
      "A": "Die Wirkdauer ist kürzer als die vieler Opioide, daher kann erneut Atemdepression auftreten.",
      "B": "Es wirkt länger als die meisten Opioide, daher genügt eine einmalige Gabe in der Regel.",
      "C": "Es aktiviert den µ-Rezeptor stärker als Morphin und kehrt dadurch die Wirkung der Opioide wieder um.",
      "D": "Es hemmt den Abbau der Opioide in der Leber und beschleunigt die Elimination."
    },
    "answer": "A",
    "explanation": "Naloxon ist ein kompetitiver Antagonist mit Halbwertszeit von etwa einer Stunde. Opioide mit längerer Wirkdauer wie Methadon können nach dem Abklingen erneut zu Atemdepression führen, daher ist Überwachung nötig.",
    "id": 809
  },
  {
    "domain": "zns_schmerz",
    "question": "Ein Patient unter Methadon soll zusätzlich Citalopram erhalten. Worauf achten Sie?",
    "options": {
      "A": "Auf eine Wirkungsabschwächung beider Stoffe durch Bindung im Darm",
      "B": "Auf eine mögliche additive QT-Verlängerung und ein EKG vor Beginn",
      "C": "Auf einen drohenden Blutzuckerabfall durch Insulinfreisetzung",
      "D": "Auf eine Abnahme der Thrombozyten innerhalb weniger Stunden"
    },
    "answer": "B",
    "explanation": "Sowohl Methadon als auch Citalopram können das QT-Intervall verlängern, die Kombination erhöht das Risiko für Torsades de pointes. Weitere Risikofaktoren sind Hypokaliämie und Bradykardie.",
    "id": 810
  },
  {
    "domain": "zns_schmerz",
    "question": "Für Clozapin gilt eine besondere Überwachung. Welche?",
    "options": {
      "A": "Regelmäßige Blutbildkontrollen wegen des Risikos einer Agranulozytose, anfangs wöchentlich",
      "B": "Regelmäßige Kaliumkontrollen wegen des Risikos einer Hyperkaliämie, anfangs täglich",
      "C": "Regelmäßige Lungenfunktionstests wegen des Risikos einer Fibrose, anfangs monatlich",
      "D": "Regelmäßige Hörtests wegen des Risikos einer Ototoxizität, anfangs wöchentlich"
    },
    "answer": "A",
    "explanation": "Clozapin kann eine lebensbedrohliche Agranulozytose auslösen. In den ersten 18 Wochen wird das Blutbild wöchentlich kontrolliert, danach in größeren Abständen. Außerdem sind Myokarditis und Speichelfluss zu beachten.",
    "id": 811
  },
  {
    "domain": "zns_schmerz",
    "question": "Welche Nebenwirkung steht bei Haloperidol im Vordergrund?",
    "options": {
      "A": "Extrapyramidalmotorische Störungen durch starke D2-Blockade",
      "B": "Starke Gewichtszunahme durch Histaminblockade wie bei Olanzapin",
      "C": "Orthostatische Hypotonie mit ausgeprägter Sedierung wie bei Clozapin",
      "D": "Blutdruckkrisen durch Hemmung der Monoaminoxidase"
    },
    "answer": "A",
    "explanation": "Haloperidol ist ein hochpotentes klassisches Neuroleptikum. Frühdyskinesien, Parkinsonoid und Akathisie sind typisch, bei Langzeittherapie auch Spätdyskinesien. Gewichtszunahme betrifft vor allem Olanzapin und Clozapin.",
    "id": 812
  },
  {
    "domain": "zns_schmerz",
    "question": "Ein Patient unter Antipsychotikum entwickelt Fieber, Muskelsteifigkeit, Bewusstseinstrübung und stark erhöhte Kreatinkinase. Woran denken Sie?",
    "options": {
      "A": "An eine harmlose Erkältung, die Sie mit Paracetamol behandeln",
      "B": "An ein Serotoninsyndrom durch ein Lebensmittel, das nach der Mahlzeit nachlässt",
      "C": "An ein malignes neuroleptisches Syndrom, das ein Notfall ist",
      "D": "An eine Allergie gegen die Tablettenhülle, die eine Wechsel der Marke löst"
    },
    "answer": "C",
    "explanation": "Fieber, Rigor, Vigilanzminderung, vegetative Entgleisung und CK-Erhöhung sind typisch für das maligne neuroleptische Syndrom. Das Antipsychotikum muss sofort abgesetzt und der Patient intensivmedizinisch behandelt werden.",
    "id": 813
  },
  {
    "domain": "zns_schmerz",
    "question": "Welche Aussage zu Olanzapin trifft zu?",
    "options": {
      "A": "Es verursacht typischerweise starken Gewichtsverlust und Hypoglykämie.",
      "B": "Es kann deutliche Gewichtszunahme sowie Störungen von Glucose- und Fettstoffwechsel verursachen.",
      "C": "Es hemmt die Ausschüttung von Prolaktin und senkt den Cholesterinwert.",
      "D": "Es wirkt überwiegend als Opioidagonist und verursacht Obstipation, Juckreiz und eine Verlangsamung der Atmung."
    },
    "answer": "B",
    "explanation": "Atypische Antipsychotika wie Olanzapin und Clozapin haben ein hohes metabolisches Risiko. Gewicht, Blutzucker und Lipide sollten regelmäßig kontrolliert werden.",
    "id": 814
  },
  {
    "domain": "zns_schmerz",
    "question": "Welche Kombination ist bei Carbamazepin als Enzyminduktor relevant?",
    "options": {
      "A": "Die Wirkung hormoneller Kontrazeptiva wird verstärkt, daher ist die Dosis der Pille ärztlich zu halbieren.",
      "B": "Die Wirkung hormoneller Kontrazeptiva kann nachlassen, eine andere Verhütung ist zu empfehlen.",
      "C": "Die Wirkung von Alkohol wird aufgehoben, daher darf er in größeren Mengen getrunken werden.",
      "D": "Die Wirkung von Paracetamol wird verlängert, daher ist die Dosis zu steigern."
    },
    "answer": "B",
    "explanation": "Carbamazepin induziert CYP3A4 und seinen eigenen Abbau (Autoinduktion). Dadurch sinken Spiegel von Ethinylestradiol und vielen anderen Arzneistoffen. Sichere Verhütung ist besonders wegen der teratogenen Wirkung wichtig.",
    "id": 815
  },
  {
    "domain": "zns_schmerz",
    "question": "Warum benötigen Frauen im gebärfähigen Alter unter Valproat besondere Beratung?",
    "options": {
      "A": "Valproat senkt die Wirkung von Kontrazeptiva, daher ist es vor der Pille einzunehmen.",
      "B": "Valproat ist stark teratogen, Aufklärung und Schwangerschaftsverhütungsprogramm sind nötig.",
      "C": "Valproat ist in der Schwangerschaft das Mittel der Wahl und wird ohne Einschränkung empfohlen.",
      "D": "Valproat wird über die Plazenta nicht aufgenommen, Fehlbildungen sind unbekannt."
    },
    "answer": "B",
    "explanation": "Valproat erhöht das Risiko für Neuralrohrdefekte, andere Fehlbildungen und Entwicklungsstörungen deutlich. Bei Frauen im gebärfähigen Alter darf es nur unter strengen Bedingungen eingesetzt werden. Eine Packungsbeilage und Patientenkarte begleiten die Abgabe.",
    "id": 816
  },
  {
    "domain": "zns_schmerz",
    "question": "Was ist die Besonderheit der Phenytoin-Kinetik?",
    "options": {
      "A": "Sie folgt einer strengen Kinetik nullter Ordnung bei hohen Dosen, der Spiegel ist unabhängig von der Dosis.",
      "B": "Sie ist vom Körpergewicht unabhängig, der Spiegel hängt vor allem von der Nahrung ab.",
      "C": "Sie führt zu einer Wirkverkürzung bei höherer Dosis, die Halbwertszeit sinkt deshalb.",
      "D": "Sie ist dosisabhängig sättigbar, kleine Dosissteigerungen können den Spiegel überproportional erhöhen."
    },
    "answer": "D",
    "explanation": "Phenytoin wird in einem sättigbaren Prozess abgebaut (Michaelis-Menten-Kinetik). Im oberen therapeutischen Bereich führt eine kleine Dosiserhöhung zu starkem Spiegelanstieg. Deshalb sind Spiegelkontrollen wichtig.",
    "id": 817
  },
  {
    "domain": "zns_schmerz",
    "question": "Welche Nebenwirkung ist für Lamotrigin besonders zu beachten?",
    "options": {
      "A": "Schwere Hörstörungen bis zur Taubheit, besonders bei zu niedriger Dosierung",
      "B": "Schwere Hautreaktionen bis zum Stevens-Johnson-Syndrom, besonders bei zu rascher Aufdosierung",
      "C": "Schwere Lungenfibrose bis zur Atemnot, besonders bei Langzeitanwendung",
      "D": "Schwere Nierenschäden bis zur Dialysepflicht, besonders bei Kombination mit Kaffee"
    },
    "answer": "B",
    "explanation": "Lamotrigin muss langsam aufdosiert werden. Valproat verdoppelt die Lamotriginspiegel, daher ist die Anfangsdosis dann deutlich zu reduzieren. Bei Hautausschlag soll der Arzt sofort aufgesucht werden.",
    "id": 818
  },
  {
    "domain": "zns_schmerz",
    "question": "Welche Aussage zu Levetiracetam ist richtig?",
    "options": {
      "A": "Es wird über CYP3A4 abgebaut und induziert Leberenzyme so stark, dass viele Wechselwirkungen entstehen.",
      "B": "Es führt häufig zu Gingivahyperplasie und Hirsutismus.",
      "C": "Es wird überwiegend renal ausgeschieden, bei Niereninsuffizienz ist die Dosis anzupassen.",
      "D": "Es bindet zu mehr als 90 Prozent an Albumin und verdrängt andere Stoffe."
    },
    "answer": "C",
    "explanation": "Levetiracetam hat kaum Wechselwirkungen und wird zu großen Teilen unverändert renal eliminiert. Nebenwirkungen sind Müdigkeit, Reizbarkeit und selten psychische Veränderungen.",
    "id": 819
  },
  {
    "domain": "zns_schmerz",
    "question": "Welches Antidot wird bei Benzodiazepinüberdosierung eingesetzt, und was ist dabei zu beachten?",
    "options": {
      "A": "Naloxon, dessen Wirkdauer länger ist als die vieler Benzodiazepine, sodass keine Überwachung nötig ist",
      "B": "Physostigmin, das die Benzodiazepinwirkung zuverlässig und langanhaltend aufhebt",
      "C": "Flumazenil, dessen Wirkdauer kürzer ist als die vieler Benzodiazepine, sodass Resedierung droht",
      "D": "Acetylcystein, das den Abbau der Benzodiazepine in der Niere beschleunigt"
    },
    "answer": "C",
    "explanation": "Flumazenil ist ein kompetitiver Antagonist am GABA-A-Benzodiazepin-Rezeptor. Bei langwirksamen Benzodiazepinen wie Diazepam kann die Sedierung zurückkehren. Bei Abhängigen kann es Entzugskrämpfe auslösen.",
    "id": 820
  },
  {
    "domain": "zns_schmerz",
    "question": "Warum wird bei älteren Patienten mit Leberfunktionsstörung eher Lorazepam oder Oxazepam als Diazepam gewählt?",
    "options": {
      "A": "Sie werden über CYP3A4 aktiviert und wirken dadurch länger.",
      "B": "Sie besitzen aktive Metabolite, die den Effekt über Tage verlängern.",
      "C": "Sie werden direkt glucuronidiert, bilden keine aktiven Metabolite und kumulieren weniger.",
      "D": "Sie werden unverändert über die Lunge ausgeatmet und belasten deshalb weder Leber noch Nieren des Patienten."
    },
    "answer": "C",
    "explanation": "Diazepam wird oxidativ abgebaut, der aktive Metabolit Desmethyldiazepam hat eine sehr lange Halbwertszeit. Oxazepam und Lorazepam werden konjugiert, das Risiko für Kumulation ist geringer.",
    "id": 821
  },
  {
    "domain": "zns_schmerz",
    "question": "Ein 78-jähriger Patient nimmt seit Jahren abends Zopiclon und stürzt nachts häufiger. Wie bewerten Sie das?",
    "options": {
      "A": "Z-Substanzen erhöhen bei Älteren das Sturz- und Frakturrisiko, eine Überprüfung ist sinnvoll.",
      "B": "Z-Substanzen stärken bei Älteren die Muskelkraft und senken das Sturzrisiko.",
      "C": "Z-Substanzen sind bei Älteren die Mittel der Wahl und müssen verdoppelt werden.",
      "D": "Z-Substanzen führen zu keiner Abhängigkeit und sind deshalb bei Älteren für eine lange Zeit geeignet."
    },
    "answer": "A",
    "explanation": "Zopiclon und Zolpidem verursachen Sedierung, Schwindel und Gangunsicherheit. Auch sie können abhängig machen, die Anwendung soll kurz bleiben, eine Dauertherapie ist zu hinterfragen.",
    "id": 822
  },
  {
    "domain": "zns_schmerz",
    "question": "Levodopa wird mit Benserazid kombiniert. Welchen Zweck hat Benserazid?",
    "options": {
      "A": "Es hemmt die Catechol-O-Methyltransferase im Gehirn und verlängert die Wirkung.",
      "B": "Es wirkt als zentraler Dopaminagonist und ersetzt einen Teil der Levodopa.",
      "C": "Es bindet Eisen im Darm und verbessert dadurch die Resorption von Levodopa.",
      "D": "Es hemmt die periphere Dopa-Decarboxylase und verringert periphere Nebenwirkungen."
    },
    "answer": "D",
    "explanation": "Ohne Decarboxylasehemmer würde Levodopa schon in der Peripherie zu Dopamin umgewandelt. Übelkeit und Hypotonie nähmen zu, und weniger Wirkstoff erreichte das Gehirn.",
    "id": 823
  },
  {
    "domain": "zns_schmerz",
    "question": "Ein Parkinsonpatient klagt, dass die Wirkung von Levodopa nach eiweißreichen Mahlzeiten nachlässt. Welcher Rat ist richtig?",
    "options": {
      "A": "Levodopa gemeinsam mit einem Glas Milch und einer eiweißreichen Mahlzeit einnehmen, damit die Aufnahme steigt",
      "B": "Levodopa nach dem Essen nachdosieren und die Dosis verdoppeln",
      "C": "Levodopa 30 bis 60 Minuten vor den Mahlzeiten einnehmen, da Aminosäuren die Aufnahme behindern",
      "D": "Auf eiweißfreie Kost langfristig umstellen und Levodopa absetzen"
    },
    "answer": "C",
    "explanation": "Große neutrale Aminosäuren konkurrieren mit Levodopa um den Transport im Darm und über die Blut-Hirn-Schranke. Ein zeitlicher Abstand zur Mahlzeit verbessert die Wirkung.",
    "id": 824
  },
  {
    "domain": "zns_schmerz",
    "question": "Ein Patient mit Migräne soll ein Triptan erhalten. In welcher Situation ist es kontraindiziert?",
    "options": {
      "A": "Bei Heuschnupfen oder Neurodermitis wegen der abwehrschwächenden Wirkung auf das Immunsystem",
      "B": "Bei koronarer Herzkrankheit oder nach Schlaganfall wegen der gefäßverengenden Wirkung",
      "C": "Bei Diabetes mellitus Typ 2 wegen der hypoglykämischen Wirkung",
      "D": "Bei Eisenmangel oder Anämie wegen der blutbildenden Wirkung"
    },
    "answer": "B",
    "explanation": "Triptane sind 5-HT1B/1D-Agonisten und verengen Gefäße. Bei KHK, nicht eingestelltem Bluthochdruck oder früherem Schlaganfall sind sie kontraindiziert. Zudem begünstigen sie bei häufiger Einnahme Kopfschmerz durch Medikamentenübergebrauch.",
    "id": 825
  },
  {
    "domain": "zns_schmerz",
    "question": "Welche Aussage zu Metamizol trifft zu?",
    "options": {
      "A": "Es kann Gerinnungsstörungen auslösen, bei Nasenbluten ist die Dosis zu erhöhen und zu verlängern.",
      "B": "Es kann eine Agranulozytose auslösen, bei Fieber oder Halsschmerzen ist das Blutbild zu prüfen.",
      "C": "Es kann den Blutdruck langfristig steigern, bei Kopfschmerz ist es zu verdoppeln.",
      "D": "Es kann den Blutzucker senken, bei Schwitzen sind Kohlenhydrate zuzuführen."
    },
    "answer": "B",
    "explanation": "Metamizol ist stark analgetisch und spasmolytisch. Die seltene, aber schwere Agranulozytose kann jederzeit auftreten. Schnelle intravenöse Gabe kann außerdem einen Blutdruckabfall verursachen.",
    "id": 826
  },
  {
    "domain": "zns_schmerz",
    "question": "Warum sollen Kinder mit Fieber und Virusinfekt keine Acetylsalicylsäure erhalten?",
    "options": {
      "A": "Wegen des Risikos eines Kawasaki-Syndroms mit Gefäßentzündung",
      "B": "Wegen des Risikos eines Stevens-Johnson-Syndroms mit Hautablösung",
      "C": "Wegen des Risikos eines Cushing-Syndroms mit Gewichtszunahme",
      "D": "Wegen des Risikos eines Reye-Syndroms mit Leber- und Hirnschädigung"
    },
    "answer": "D",
    "explanation": "Das Reye-Syndrom ist eine seltene, aber lebensbedrohliche Enzephalopathie mit Leberverfettung nach viralen Infekten und ASS. Paracetamol und Ibuprofen sind die Mittel der Wahl.",
    "id": 827
  },
  {
    "domain": "zns_schmerz",
    "question": "Ein Patient mit Paracetamolintoxikation kommt in die Notaufnahme. Welches Antidot ist angezeigt?",
    "options": {
      "A": "Acetylcystein, das Glutathion auffüllt und den toxischen Metaboliten NAPQI bindet",
      "B": "Fomepizol, das Alkoholdehydrogenase hemmt und die Methanolwirkung bremst",
      "C": "Atropin, das muskarinische Rezeptoren blockiert und die Leber schützt",
      "D": "Naloxon, das µ-Rezeptoren blockiert und die Leberzellen stabilisiert"
    },
    "answer": "A",
    "explanation": "Bei Überdosierung ist der Glutathionvorrat erschöpft, NAPQI schädigt die Leberzellen. Acetylcystein ist am wirksamsten, wenn es früh gegeben wird, die Dosierung richtet sich nach dem Nomogramm.",
    "id": 828
  },
  {
    "domain": "zns_schmerz",
    "question": "Welches Risiko besteht bei langfristiger Einnahme von Diclofenac besonders?",
    "options": {
      "A": "Eine Verminderung des Herzinfarktrisikos durch starke Thrombozytenhemmung",
      "B": "Eine Senkung des Blutdrucks durch Natriurese und Gefäßerweiterung",
      "C": "Ein erhöhtes Risiko für kardiovaskuläre Ereignisse, ähnlich wie bei COX-2-Hemmern",
      "D": "Eine Verbesserung der Nierendurchblutung durch Prostaglandinhemmung"
    },
    "answer": "C",
    "explanation": "Diclofenac zeigt in Studien ein kardiovaskuläres Risiko, vergleichbar mit Coxiben, und ist bei bestimmten Herzerkrankungen kontraindiziert. Von den klassischen NSAR hat Naproxen das günstigste kardiovaskuläre Profil.",
    "id": 829
  },
  {
    "domain": "zns_schmerz",
    "question": "Welche Patientengruppe sollte NSAR besonders vorsichtig oder gar nicht einnehmen?",
    "options": {
      "A": "Patienten mit Heuschnupfen oder Migräne ohne weitere Begleiterkrankungen",
      "B": "Patienten mit gut eingestellter Hypothyreose oder leichter Akne",
      "C": "Patienten mit Zahnfleischentzündung, Fußpilz oder Warzen",
      "D": "Patienten mit Herzinsuffizienz, Niereninsuffizienz oder früherem Magengeschwür"
    },
    "answer": "D",
    "explanation": "NSAR hemmen die Prostaglandine, die Nieren, Magenschleimhaut und Gefäße schützen. Bei Herz- und Niereninsuffizienz drohen Wasserretention und Nierenversagen, bei Ulkus Blutungen.",
    "id": 830
  },
  {
    "domain": "zns_schmerz",
    "question": "Eine Kundin nimmt täglich ein Antazidum mit Aluminium und Magnesium und zusätzlich Ciprofloxacin. Was ist zu beachten?",
    "options": {
      "A": "Die gleichzeitige Einnahme, da das Antazidum die Resorption von Ciprofloxacin im Darm verbessert und steigert",
      "B": "Die Einnahme zusammen mit Milch, da Calcium Ciprofloxacin aktiviert",
      "C": "Ein Abstand von mehreren Stunden, da mehrwertige Kationen Chinolone komplexieren",
      "D": "Keinen Abstand, da beide Stoffe an verschiedenen Orten resorbiert werden"
    },
    "answer": "C",
    "explanation": "Aluminium-, Magnesium-, Calcium- und Eisenionen chelatieren Fluorchinolone und Tetracycline. Laut Fachinformation wird Ciprofloxacin 1 bis 2 Stunden vor oder frühestens 4 Stunden nach dem Antazidum eingenommen.",
    "id": 831
  },
  {
    "domain": "zns_schmerz",
    "question": "Welche Aussage zu Domperidon ist richtig?",
    "options": {
      "A": "Es wirkt als 5-HT3-Agonist, senkt das QT-Intervall und eignet sich deshalb auch bei Herzrhythmusstörungen.",
      "B": "Es ist ein Opioid und unterliegt dem Betäubungsmittelgesetz.",
      "C": "Es passiert die Blut-Hirn-Schranke gut und löst bei Kindern häufig Dyskinesien und Krämpfe aus.",
      "D": "Die Anwendung ist wegen der QT-Verlängerung zeitlich und in der Dosis begrenzt."
    },
    "answer": "D",
    "explanation": "Domperidon ist ein peripherer Dopaminantagonist. Wegen des kardialen Risikos soll die Dosis höchstens 10 mg dreimal täglich betragen und die Behandlung in der Regel eine Woche nicht überschreiten.",
    "id": 832
  },
  {
    "domain": "zns_schmerz",
    "question": "Ein Patient mit Colitis ulcerosa nimmt Mesalazin. Welche Kontrolle ist sinnvoll?",
    "options": {
      "A": "Kontrolle der Nierenfunktion, da selten eine interstitielle Nephritis auftreten kann",
      "B": "Kontrolle des Cholesterins, da Mesalazin den Fettstoffwechsel deutlich verändert und Plaques fördert",
      "C": "Regelmäßige Kontrolle des Augeninnendrucks, da es ein Glaukom auslösen kann",
      "D": "Regelmäßige Kontrolle der Schilddrüse, da es die Iodaufnahme blockiert"
    },
    "answer": "A",
    "explanation": "Mesalazin wirkt lokal entzündungshemmend im Darm. Selten sind Nierenschäden beschrieben, deshalb werden Kreatinin und Urinstatus kontrolliert.",
    "id": 833
  },
  {
    "domain": "zns_schmerz",
    "question": "Wie wird Bisacodyl in der Regel angewendet, wenn es oral eingenommen wird?",
    "options": {
      "A": "Abends, die Wirkung setzt nach etwa sechs bis zwölf Stunden ein.",
      "B": "Morgens nüchtern, die Wirkung setzt nach etwa zehn Minuten ein.",
      "C": "Direkt zur Mahlzeit, die Wirkung setzt nach etwa einer Stunde ein.",
      "D": "Zusammen mit Milch, die Wirkung setzt nach etwa drei Tagen ein."
    },
    "answer": "A",
    "explanation": "Bisacodyl ist ein stimulierendes Laxans mit Wirkeintritt nach 6 bis 12 Stunden (Tabletten). Zäpfchen wirken nach etwa 15 bis 60 Minuten. Milch und Antazida können die magensaftresistente Hülle vorzeitig lösen.",
    "id": 834
  },
  {
    "domain": "zns_schmerz",
    "question": "Welche Aussage zu Dextromethorphan trifft zu?",
    "options": {
      "A": "Es ist ein Schleimlöser, erhöht die Sekretmenge in den Bronchien und wird bei festsitzendem Husten eingesetzt.",
      "B": "Es ist ein starker Opioidagonist mit Atemdepression schon bei üblicher Dosierung und eignet sich für Kinder.",
      "C": "Es ist ein Bronchodilatator und wird bei akutem Asthmaanfall gegeben.",
      "D": "Es ist ein zentral wirksamer Hustenstiller, bei hoher Dosis sind Missbrauch und Serotoninsyndrom möglich."
    },
    "answer": "D",
    "explanation": "Dextromethorphan ist kein klassisches Opioid, es wirkt hustenreizdämpfend. In hoher Dosis wirkt es als NMDA-Antagonist und kann halluzinogen sein. Mit SSRI und MAO-Hemmern droht ein Serotoninsyndrom.",
    "id": 835
  },
  {
    "domain": "zns_schmerz",
    "question": "Warum sollten Hustenstiller und Schleimlöser wie Acetylcystein nicht ohne Weiteres kombiniert werden?",
    "options": {
      "A": "Der Hustenstiller unterdrückt das Abhusten des verflüssigten Sekrets, ein Sekretstau droht.",
      "B": "Der Schleimlöser hemmt die Wirkung des Hustenstillers im Gehirn.",
      "C": "Beide Stoffe bilden einen unlöslichen Komplex im Magen.",
      "D": "Der Hustenstiller verhindert die Aufnahme des Schleimlösers im Darm und hebt seine Wirkung auf die Bronchien auf."
    },
    "answer": "A",
    "explanation": "Schleimlöser sollen Sekret verflüssigen und das Abhusten erleichtern. Ein gleichzeitiger Hustenreizstiller kann zu Sekretstau und Infektion führen. Die Kombination sollte nur bei Reizhusten mit Schlafstörung bedacht werden.",
    "id": 836
  },
  {
    "domain": "zns_schmerz",
    "question": "Eine Patientin mit Fibromyalgie erhält Pregabalin. Welche Nebenwirkung erwähnen Sie in der Beratung?",
    "options": {
      "A": "Haarausfall, Hörverlust und Gewichtsabnahme, bei Leberinsuffizienz muss die Dosis angepasst werden",
      "B": "Schwindel, Müdigkeit und Gewichtszunahme, bei Niereninsuffizienz muss die Dosis angepasst werden",
      "C": "Nachtblindheit, Sonnenempfindlichkeit und Gewichtszunahme, bei Herzinsuffizienz muss die Dosis angepasst werden",
      "D": "Mundtrockenheit, Harnverhalt und Gewichtsabnahme, bei Anämie muss die Dosis angepasst werden"
    },
    "answer": "B",
    "explanation": "Pregabalin und Gabapentin werden renal ausgeschieden, bei verminderter Kreatinin-Clearance ist die Dosis zu reduzieren. Sedierung, Schwindel und periphere Ödeme sind häufig. Abruptes Absetzen sollte vermieden werden.",
    "id": 837
  },
  {
    "domain": "zns_schmerz",
    "question": "Welche Wirkung hat Mirtazapin?",
    "options": {
      "A": "Es hemmt die Wiederaufnahme von Dopamin und wirkt dadurch antriebssteigernd, schlafhemmend und appetitzügelnd.",
      "B": "Es blockiert Alpha-2-, H1- und 5-HT2-Rezeptoren und wirkt dämpfend und appetitsteigernd.",
      "C": "Es hemmt die MAO irreversibel und erfordert eine Tyramindiät.",
      "D": "Es blockiert Dopaminrezeptoren und wirkt deshalb stark antipsychotisch."
    },
    "answer": "B",
    "explanation": "Mirtazapin ist ein noradrenerges und spezifisch serotonerges Antidepressivum. Häufige Nebenwirkungen sind Müdigkeit und Gewichtszunahme, das macht es bei Schlafstörungen nützlich.",
    "id": 838
  },
  {
    "domain": "zns_schmerz",
    "question": "Venlafaxin ist ein SNRI. Welche Nebenwirkung ist dosisabhängig besonders zu beachten?",
    "options": {
      "A": "Blutdruckabfall mit Synkope",
      "B": "Verlängerung der Blutungszeit mit Hämatomen",
      "C": "Kaliumverlust mit Muskelschwäche",
      "D": "Blutdruckanstieg"
    },
    "answer": "D",
    "explanation": "Venlafaxin verstärkt die noradrenerge Wirkung und kann den Blutdruck erhöhen, vor allem bei höheren Dosen. Regelmäßige Messung ist sinnvoll. Abruptes Absetzen führt zu Absetzsymptomen.",
    "id": 839
  },
  {
    "domain": "zns_schmerz",
    "question": "Bupropion wird zur Raucherentwöhnung eingesetzt. Welche Kontraindikation ist wichtig?",
    "options": {
      "A": "Heuschnupfen, weil die Nasenschleimhaut abschwillt",
      "B": "Anfallsleiden, weil die Krampfschwelle gesenkt wird",
      "C": "Gicht, weil der Harnsäurespiegel im Blut steigt und Anfälle auslöst",
      "D": "Hautpilz, weil die Abwehr der Haut gegen Erreger sinkt und die Heilung verzögert wird"
    },
    "answer": "B",
    "explanation": "Bupropion ist ein Noradrenalin-Dopamin-Wiederaufnahmehemmer und senkt dosisabhängig die Krampfschwelle. Anfallsleiden, Essstörungen und Alkoholentzug sind Kontraindikationen.",
    "id": 840
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Ein 80-jähriger Mann wiegt 70 kg, sein Serumkreatinin beträgt 1,5 mg/dl. Nach Cockcroft-Gault gilt für Männer (140 minus Alter) mal Gewicht geteilt durch (72 mal Kreatinin). Welche Kreatinin-Clearance ergibt sich ungefähr?",
    "options": {
      "A": "Etwa 29 ml/min",
      "B": "Etwa 52 ml/min",
      "C": "Etwa 78 ml/min",
      "D": "Etwa 39 ml/min"
    },
    "answer": "D",
    "explanation": "Rechnung: (140 minus 80) mal 70 ergibt 4200, geteilt durch 72 mal 1,5 gleich 108 ergibt etwa 38,9 ml/min. Viele Arzneistoffe benötigen bei diesem Wert eine Dosisanpassung.",
    "id": 841
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Eine 75-jährige Frau wiegt 60 kg, ihr Serumkreatinin liegt bei 1,2 mg/dl. Für Frauen wird das Ergebnis der Cockcroft-Gault-Formel mit 0,85 multipliziert. Wie hoch ist die geschätzte Kreatinin-Clearance?",
    "options": {
      "A": "Etwa 45 ml/min",
      "B": "Etwa 53 ml/min",
      "C": "Etwa 25 ml/min",
      "D": "Etwa 38 ml/min"
    },
    "answer": "D",
    "explanation": "Männerwert: (140 minus 75) mal 60 gleich 3900, geteilt durch 72 mal 1,2 gleich 86,4 ergibt 45,1 ml/min. Mal 0,85 sind es etwa 38 ml/min. Wer den Faktor vergisst, landet bei 45 ml/min.",
    "id": 842
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Der Laborbericht gibt Kreatinin mit 133 µmol/l an. Wie rechnen Sie näherungsweise in mg/dl um (1 mg/dl entspricht etwa 88,4 µmol/l)?",
    "options": {
      "A": "Etwa 1,5 mg/dl",
      "B": "Etwa 0,15 mg/dl",
      "C": "Etwa 11,8 mg/dl",
      "D": "Etwa 2,5 mg/dl"
    },
    "answer": "A",
    "explanation": "133 geteilt durch 88,4 ergibt etwa 1,5 mg/dl. Die Umrechnung ist wichtig, weil die Cockcroft-Gault-Formel mit mg/dl arbeitet. Falsche Einheiten führen zu Dosierungsfehlern um den Faktor 10 oder mehr.",
    "id": 843
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Für ein Zytostatikum gilt eine Dosis von 75 mg pro m² Körperoberfläche. Der Patient ist 170 cm groß und wiegt 72 kg (Mosteller: Wurzel aus Größe in cm mal Gewicht in kg geteilt durch 3600). Wie hoch ist die Dosis ungefähr?",
    "options": {
      "A": "Etwa 105 mg",
      "B": "Etwa 153 mg",
      "C": "Etwa 138 mg",
      "D": "Etwa 180 mg"
    },
    "answer": "C",
    "explanation": "170 mal 72 gleich 12240, geteilt durch 3600 gleich 3,4. Die Wurzel daraus beträgt etwa 1,84 m². Mal 75 mg/m² sind es etwa 138 mg.",
    "id": 844
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Ein Wirkstoff hat eine Halbwertszeit von 12 Stunden und wird zweimal täglich gegeben. Nach welcher Zeit ist ungefähr der Steady State erreicht?",
    "options": {
      "A": "Nach etwa 12 Stunden, also einer Halbwertszeit, bei zweimal täglicher Gabe",
      "B": "Nach etwa 24 Stunden, also zwei Halbwertszeiten",
      "C": "Nach etwa 10 Tagen, also zwanzig Halbwertszeiten",
      "D": "Nach etwa 60 Stunden, also vier bis fünf Halbwertszeiten"
    },
    "answer": "D",
    "explanation": "Der Fließgleichgewichtszustand wird nach etwa vier bis fünf Halbwertszeiten erreicht, hier 48 bis 60 Stunden. Eine Spiegelmessung vorher spiegelt noch keine stabile Konzentration.",
    "id": 845
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Wann sollte bei der Spiegelbestimmung von Lithium oder Vancomycin üblicherweise Blut abgenommen werden?",
    "options": {
      "A": "Eine halbe Stunde nach der Dosis als Spitzenspiegel, vor dem Steady State",
      "B": "Zwei Stunden nach der Dosis, unabhängig vom Dosierungsschema",
      "C": "Direkt vor der nächsten Dosis als Talspiegel, im Steady State",
      "D": "Zu einem wechselnden Zeitpunkt am Vormittag, gleich nach dem Frühstück"
    },
    "answer": "C",
    "explanation": "Der Talspiegel ist reproduzierbar und spiegelt die niedrigste Konzentration im Dosisintervall. Bei Lithium wird 12 Stunden nach der letzten Dosis bestimmt. Eine Messung nach der Gabe wäre durch die Verteilungsphase verfälscht.",
    "id": 846
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Wann ist bei Digoxin die Blutentnahme für die Spiegelbestimmung sinnvoll?",
    "options": {
      "A": "Frühestens sechs bis acht Stunden nach der Einnahme, nach der Verteilungsphase",
      "B": "Eine Stunde nach der Einnahme, wenn das Maximum im Blut erreicht ist und die Wirkung am größten ist",
      "C": "Direkt bei der Einnahme, wenn der Spiegel am niedrigsten ist",
      "D": "Unmittelbar nach dem Essen, um die Resorption zu erfassen"
    },
    "answer": "A",
    "explanation": "Digoxin verteilt sich langsam in das Gewebe, in dieser Phase sind die Plasmaspiegel scheinbar sehr hoch. Erst nach sechs bis acht Stunden korrelieren sie mit der Wirkung.",
    "id": 847
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Welcher Zielspiegel wird bei Herzinsuffizienz für Digoxin heute angestrebt?",
    "options": {
      "A": "Etwa 0,05 bis 0,10 ng/ml",
      "B": "Etwa 2,0 bis 3,0 ng/ml",
      "C": "Etwa 5,0 bis 8,0 ng/ml",
      "D": "Etwa 0,5 bis 0,9 ng/ml"
    },
    "answer": "D",
    "explanation": "Studien zeigen, dass niedrigere Spiegel bei gleicher Wirkung weniger Nebenwirkungen verursachen. Hypokaliämie erhöht die Toxizität von Digoxin.",
    "id": 848
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Eine 32-jährige Frau plant eine Schwangerschaft. Welche Supplementierung wird empfohlen?",
    "options": {
      "A": "Vitamin A 10000 IE täglich, ab dem Zeitpunkt der Empfängnis bis zur Geburt, zum Schutz des kindlichen Sehvermögens",
      "B": "Folsäure 400 µg täglich, mindestens vier Wochen vor der Empfängnis bis zum Ende des ersten Trimenons",
      "C": "Calcium 5 g täglich, in der Stillzeit",
      "D": "Eisen 500 mg täglich, ab der ersten Woche ohne Laborkontrolle"
    },
    "answer": "B",
    "explanation": "Folsäure senkt das Risiko für Neuralrohrdefekte. Bei höherem Risiko, etwa unter Antiepileptika oder bei früherer Schwangerschaft mit Neuralrohrdefekt, sind höhere Dosen nötig. Hohe Vitamin-A-Dosen sind teratogen.",
    "id": 849
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Eine Schwangere im zweiten Trimenon nimmt wegen Bluthochdruck einen ACE-Hemmer. Wie beurteilen Sie das?",
    "options": {
      "A": "Es besteht keine Gefahr, da ACE-Hemmer die Plazenta nicht passieren.",
      "B": "Es besteht die Gefahr fetotoxischer Wirkungen, ein Wechsel auf Methyldopa ist ärztlich zu klären.",
      "C": "Es besteht eine Gefahr im ersten Monat, danach ist die Anwendung problemlos, weil die Plazenta schützt.",
      "D": "Es besteht eine Gefahr bei Frauen mit Diabetes mellitus."
    },
    "answer": "B",
    "explanation": "ACE-Hemmer und Sartane können im zweiten und dritten Trimenon zu Oligohydramnion, Nierenversagen und Schädelfehlbildungen des Kindes führen. Mittel der Wahl sind Methyldopa, Labetalol oder retardiertes Nifedipin.",
    "id": 850
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Welches Analgetikum ist bei Schwangeren in der Selbstmedikation das Mittel der ersten Wahl?",
    "options": {
      "A": "Paracetamol in der niedrigsten wirksamen Dosis und über möglichst kurze Zeit",
      "B": "Acetylsalicylsäure in hoher Dosis über mehrere Wochen zur Schmerzlinderung",
      "C": "Diclofenac im letzten Schwangerschaftsdrittel bei starken Schmerzen",
      "D": "Metamizol als Dauertherapie in jeder Schwangerschaftswoche"
    },
    "answer": "A",
    "explanation": "Paracetamol gilt in allen Trimestern als am besten untersucht. NSAR sind im letzten Drittel wegen des vorzeitigen Verschlusses des Ductus arteriosus kontraindiziert. ASS in hohen Dosen birgt Blutungsrisiken.",
    "id": 851
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Eine stillende Mutter fragt nach Schmerzmitteln. Welche Beratung trifft zu?",
    "options": {
      "A": "Ibuprofen und Paracetamol sind in üblichen Dosen verträglich, Codein sollte gemieden werden.",
      "B": "Codein ist in hoher Dosis unbedenklich, Ibuprofen ist verboten.",
      "C": "Die meisten Schmerzmittel gehen in großen Mengen in die Muttermilch über und sind deshalb in der Stillzeit zu meiden.",
      "D": "Ibuprofen ist erst nach dem Abstillen erlaubt, Paracetamol ist verboten."
    },
    "answer": "A",
    "explanation": "Ibuprofen und Paracetamol gehen nur in sehr geringen Mengen in die Muttermilch über. Codein und seine Metabolite können beim Säugling zu Atemdepression führen, insbesondere bei ultraschnellen CYP2D6-Metabolisierern der Mutter.",
    "id": 852
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Eine stillende Mutter benötigt eine Therapie mit Tetracyclin. Was ist richtig?",
    "options": {
      "A": "Tetracycline sind in der Stillzeit das Antibiotikum der ersten Wahl.",
      "B": "Tetracycline sind geeignet, wenn die Mutter zugleich Milch trinkt.",
      "C": "Tetracycline gehen kaum in die Muttermilch über und sind für das gestillte Kind daher unbedenklich einsetzbar.",
      "D": "Tetracycline sind in der Stillzeit nicht geeignet, ein anderes Antibiotikum ist zu wählen."
    },
    "answer": "D",
    "explanation": "Tetracycline lagern sich in Knochen und Zähnen ein und können Zahnverfärbungen und Wachstumsstörungen beim Kind verursachen. Penicilline und Cephalosporine sind in der Regel geeignete Alternativen.",
    "id": 853
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Eine Patientin mit Hypothyreose unter Levothyroxin wird schwanger. Was ist zu erwarten?",
    "options": {
      "A": "Der Bedarf sinkt, Levothyroxin wird abgesetzt.",
      "B": "Der Bedarf steigt häufig, die Dosis wird nach TSH-Kontrolle ärztlich angepasst.",
      "C": "Der Bedarf bleibt gleich, Kontrollen sind unnötig.",
      "D": "Der Bedarf wird durch Folsäure ersetzt, die Levothyroxintherapie ist damit während der Schwangerschaft beendet."
    },
    "answer": "B",
    "explanation": "In der Schwangerschaft steigt der Schilddrüsenhormonbedarf, oft um 25 bis 50 Prozent. Eine Unterversorgung kann die kindliche Entwicklung beeinträchtigen. Einnahme getrennt von Eisen und Calcium.",
    "id": 854
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Welche Substanz steht in der PRISCUS-Liste als potenziell inadäquat für ältere Patienten?",
    "options": {
      "A": "Diazepam wegen langer Halbwertszeit und Sturzgefahr",
      "B": "Paracetamol wegen Leberschädigung bei normaler Dosis",
      "C": "Pantoprazol wegen Hyperkaliämie bei kurzer Einnahme",
      "D": "Levothyroxin wegen starker Sedierung bei korrekter Dosis"
    },
    "answer": "A",
    "explanation": "Die PRISCUS-Liste nennt Arzneistoffe, die bei Älteren ein ungünstiges Nutzen-Risiko-Verhältnis haben. Langwirksame Benzodiazepine, trizyklische Antidepressiva und einige NSAR zählen dazu.",
    "id": 855
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Was beschreibt die FORTA-Klassifikation?",
    "options": {
      "A": "Eine Liste verbotener Arzneimittel, die für Personen über 65 Jahre in der Apotheke nicht abgegeben werden dürfen",
      "B": "Eine Zulassungsstufe der EMA für Arzneimittel in der Pädiatrie",
      "C": "Eine Einteilung der Betäubungsmittel nach Wirkstärke im BtMG",
      "D": "Eine Bewertung von Arzneimitteln für Ältere nach Eignung und Evidenz, auch fehlende Therapie wird erfasst"
    },
    "answer": "D",
    "explanation": "FORTA (Fit fOR The Aged) ordnet Arzneimittel Klassen A bis D zu, von unverzichtbar bis zu vermeiden. Im Unterschied zu PRISCUS bewertet sie auch, ob nötige Therapien fehlen.",
    "id": 856
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Eine 85-jährige Patientin erhält mehrere Arzneistoffe mit anticholinergen Eigenschaften und wirkt zunehmend verwirrt. Welche Maßnahme ist sinnvoll?",
    "options": {
      "A": "Die Dosis aller Mittel verdoppeln, weil sich die gegensätzlichen Wirkungen der Stoffe gegenseitig wieder aufheben",
      "B": "Die Mittel nach Gutdünken absetzen und die Patientin allein lassen",
      "C": "Die anticholinerge Last in einer Medikationsanalyse prüfen und Alternativen mit dem Arzt besprechen",
      "D": "Die Verwirrtheit als normales Altern werten und nichts ändern"
    },
    "answer": "C",
    "explanation": "Anticholinerge Substanzen können bei Älteren Delir, Verwirrtheit, Harnverhalt und Obstipation auslösen. Eine Medikationsanalyse hilft, die Last zu senken. Das Absetzen entscheidet die Ärztin oder der Arzt.",
    "id": 857
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Metformin wird bei Niereninsuffizienz nicht mehr empfohlen. Ab welcher geschätzten GFR gilt es als kontraindiziert?",
    "options": {
      "A": "Unter 90 ml/min, bei 90 bis 120 ml/min ist die Dosis zu verdoppeln",
      "B": "Unter 60 ml/min, bei 60 bis 90 ml/min ist die Dosis zu halbieren und der Stoff zu wechseln",
      "C": "Unter 30 ml/min, bei 30 bis 45 ml/min ist die Dosis zu reduzieren",
      "D": "Unter 5 ml/min, bei 5 bis 10 ml/min ist die Dosis zu erhöhen"
    },
    "answer": "C",
    "explanation": "Metformin akkumuliert bei Niereninsuffizienz und kann zu einer Laktatazidose führen. Vor Kontrastmittelgabe und größeren Operationen ist es zu pausieren.",
    "id": 858
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Warum sollen NSAR bei Patienten mit Niereninsuffizienz und Diuretikum plus ACE-Hemmer vermieden werden?",
    "options": {
      "A": "Die Kombination verstärkt die Wirkung der Diuretika und senkt den Blutdruck zu stark.",
      "B": "Die Kombination hebt die Wirkung des ACE-Hemmers weitgehend auf und erhöht die Herzfrequenz.",
      "C": "Die Kombination führt zu Niereninsuffizienz erst nach zehn Jahren Einnahme.",
      "D": "Die Kombination (sogenannter Triple Whammy) erhöht das Risiko für akutes Nierenversagen."
    },
    "answer": "D",
    "explanation": "NSAR verengen die afferente Arteriole, ACE-Hemmer weiten die efferente, Diuretika senken das Volumen. Zusammen droht ein akutes Nierenversagen, besonders bei Dehydratation.",
    "id": 859
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Ein Kunde mit Bluthochdruck möchte ein Erkältungsmittel mit Pseudoephedrin. Wie beraten Sie?",
    "options": {
      "A": "Davon abraten, da Sympathomimetika den Blutdruck erhöhen können, und Alternativen empfehlen",
      "B": "Zuraten, da Pseudoephedrin den Blutdruck senkt, die Nase befreit und deshalb bei Hypertonie besonders geeignet ist",
      "C": "Zuraten, wenn der Kunde zusätzlich zwei bis drei Tassen Kaffee am Tag trinkt, um die Wirkung abzumildern",
      "D": "Dosis verdoppeln, damit die Nasenschleimhaut wirksam abschwillt"
    },
    "answer": "A",
    "explanation": "Pseudoephedrin wirkt sympathomimetisch und kann Blutdruck, Herzfrequenz und Unruhe steigern. Bei Hypertonie, Hyperthyreose, Prostatahyperplasie und Herzerkrankung ist Vorsicht nötig.",
    "id": 860
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Ein Kunde nimmt seit zwei Wochen mehrmals täglich Xylometazolin-Nasenspray und kann ohne es nicht mehr atmen. Was ist die wahrscheinliche Ursache?",
    "options": {
      "A": "Eine Nasenpolypose durch eine Allergie gegen das Konservierungsmittel",
      "B": "Eine Rhinitis medicamentosa durch Gewöhnung und Schleimhautschädigung",
      "C": "Eine Sinusitis durch Bakterien, die Antibiotika benötigt",
      "D": "Ein Nasenbluten durch die Kälte des Sprays"
    },
    "answer": "B",
    "explanation": "Abschwellende Nasensprays sollen höchstens 5 bis 7 Tage angewendet werden. Danach droht eine Schleimhautschwellung als Rebound. Als Ausweg hilft Absetzen, zunächst nur auf einer Seite, und Meerwasserspray.",
    "id": 861
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Eine Frau bittet am Sonntagabend um die Pille danach, der Geschlechtsverkehr war vor 48 Stunden. Welche Aussage trifft zu?",
    "options": {
      "A": "Levonorgestrel ist verfügbar, es wirkt bis zu 12 Tage nach dem Geschlechtsverkehr zuverlässig",
      "B": "Sowohl Levonorgestrel als auch Ulipristal sind verfügbar, Ulipristal wirkt bis 120 Stunden",
      "C": "Beide Präparate sind erst nach 96 Stunden wirksam und vorher nicht abgebbar",
      "D": "Die Pille danach ist nach ärztlicher Verordnung abzugeben, eine Beratung entfällt"
    },
    "answer": "B",
    "explanation": "Levonorgestrel wird innerhalb von 72 Stunden empfohlen, Ulipristal bis 120 Stunden. Beide sind in Deutschland rezeptfrei, aber apothekenpflichtig. Zur Beratung gehört auch Hinweis auf Wechselwirkungen und Erbrechen.",
    "id": 862
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Eine Patientin nimmt die Pille und erbricht eine Stunde nach der Einnahme. Wie beraten Sie?",
    "options": {
      "A": "Die Tablette gilt als nicht ausreichend resorbiert, die Einnahme ist nach Packungsbeilage zu ersetzen.",
      "B": "Die Tablette gilt als ausreichend resorbiert, weil die Wirkstoffe rasch ins Blut gelangen, nichts ist zu tun.",
      "C": "Die Pille ist abzusetzen und die Packung zu verwerfen.",
      "D": "Die nächste Tablette wird auf die doppelte Dosis erhöht."
    },
    "answer": "A",
    "explanation": "Bei Erbrechen innerhalb von drei bis vier Stunden nach der Einnahme gilt die Resorption als unsicher. Je nach Zyklustag sind zusätzliche Verhütung oder eine Nachholung der Tablette nötig, die Packungsbeilage enthält die Regeln.",
    "id": 863
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Ein Patient soll Alendronat einnehmen. Welche Anwendungshinweise sind wichtig?",
    "options": {
      "A": "Abends zum Essen mit Milch, danach hinlegen, damit die Tablette sich im Magen löst",
      "B": "Mittags zusammen mit einem Antazidum, damit der Magen geschützt wird und die Aufnahme steigt",
      "C": "Morgens nüchtern mit einem Glas Leitungswasser, danach mindestens 30 Minuten aufrecht bleiben",
      "D": "Kurz vor dem Schlafengehen mit Kaffee, damit die Aufnahme steigt"
    },
    "answer": "C",
    "explanation": "Bisphosphonate können die Speiseröhre schädigen. Nahrung, Milch und Calcium behindern die Resorption stark. Aufrechte Haltung verringert das Risiko für Ösophagitis.",
    "id": 864
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Welche Einnahmeempfehlung gilt für Levothyroxin?",
    "options": {
      "A": "Mit dem Mittagessen und einer Kalziumtablette zusammen",
      "B": "Abends mit einem Eisenpräparat gemeinsam",
      "C": "Zu wechselnden Zeiten, gemeinsam mit Kaffee und Milch",
      "D": "Morgens nüchtern, etwa 30 bis 60 Minuten vor dem Frühstück"
    },
    "answer": "D",
    "explanation": "Nahrung, Kaffee, Calcium und Eisen mindern die Resorption. Konstante Einnahmebedingungen sind wichtig, damit der TSH-Wert stabil bleibt.",
    "id": 865
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Ein Patient berichtet von plötzlich einsetzendem, schlimmstem Kopfschmerz seines Lebens mit Nackensteifigkeit und Fieber. Wie handeln Sie?",
    "options": {
      "A": "Ibuprofen in hoher Dosis empfehlen und die Entwicklung der Beschwerden in den nächsten Stunden beobachten",
      "B": "Ein Migränemittel verkaufen und Ruhe empfehlen",
      "C": "Selbstmedikation ausschließen und die ärztliche Notfallversorgung rasch veranlassen",
      "D": "Einen Magnesiumsaft empfehlen und am nächsten Tag Kontrolle raten"
    },
    "answer": "C",
    "explanation": "Plötzlicher Vernichtungskopfschmerz und Meningismus mit Fieber sind Alarmzeichen für Subarachnoidalblutung oder Meningitis. Eine Selbstmedikation ist ungeeignet, es besteht Lebensgefahr.",
    "id": 866
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Welches Symptom bei Sodbrennen ist ein Alarmzeichen, das gegen reine Selbstmedikation spricht?",
    "options": {
      "A": "Sodbrennen nach üppigen Mahlzeiten ab und zu",
      "B": "Schluckbeschwerden mit ungewolltem Gewichtsverlust",
      "C": "Aufstoßen nach kohlensäurehaltigen Getränken",
      "D": "Völlegefühl nach dem Verzehr von Fett"
    },
    "answer": "B",
    "explanation": "Dysphagie, Gewichtsverlust, Bluterbrechen oder Teerstuhl und Beginn nach dem 50. Lebensjahr deuten auf ernste Ursachen wie Tumor oder Blutung. Die Abklärung beim Arzt ist erforderlich.",
    "id": 867
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Ein Vater fragt nach Durchfall bei seinem zweijährigen Kind seit einem Tag mit mehrfachen wässrigen Stühlen. Was ist die wichtigste Maßnahme?",
    "options": {
      "A": "Loperamid in halber Erwachsenendosis zur schnellen Linderung des Durchfalls, danach etwas Zwieback und Tee",
      "B": "Fasten für 24 Stunden mit Wasser als einziger Flüssigkeit",
      "C": "Flüssigkeits- und Elektrolytersatz mit Glucose-Elektrolyt-Lösung, bei Warnzeichen ärztliche Abklärung",
      "D": "Reiner Fruchtsaft in großen Mengen zur Flüssigkeitszufuhr"
    },
    "answer": "C",
    "explanation": "Bei Kleinkindern droht rasch eine Dehydratation. Orale Rehydratationslösung ist Basismaßnahme. Loperamid ist unter zwei Jahren kontraindiziert, reiner Fruchtsaft kann den Durchfall verstärken.",
    "id": 868
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Wie lange sind Augentropfen in Mehrdosenbehältnissen mit Konservierungsmittel nach dem Öffnen üblicherweise haltbar?",
    "options": {
      "A": "Etwa vier Wochen, sofern die Packungsbeilage nichts anderes angibt",
      "B": "Etwa sechs Monate, auch bei unsachgemäßer Lagerung der Flasche",
      "C": "Etwa zwei Tage, weil sie rasch verkeimen und trüb werden",
      "D": "Etwa ein Jahr, solange sie im Kühlschrank gelagert werden"
    },
    "answer": "A",
    "explanation": "Nach Anbruch besteht das Risiko der Keimbesiedlung. Üblich sind vier Wochen Haltbarkeit, konservierungsmittelfreie Einzeldosisbehältnisse sind sofort zu verwerfen oder nur kurz nutzbar.",
    "id": 869
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Welche zusätzlichen Hinweise gehören zur Abgabe von Nitroglycerin-Spray?",
    "options": {
      "A": "Liegend anwenden, kräftig schütteln, bei Schwindel zusätzlich ein Glas Wein trinken und abwarten",
      "B": "Mit dem Daumen auf die Zunge drücken und tief einatmen",
      "C": "Sitzend anwenden, nicht schütteln, bei fehlender Besserung nach der ersten Dosis den Notruf wählen",
      "D": "Nach dem Sprühen aufstehen und Treppen steigen, um den Kreislauf anzuregen"
    },
    "answer": "C",
    "explanation": "Nitrate können Blutdruckabfall und Kopfschmerz auslösen. Sitzende Haltung verhindert Synkopen. Bei anhaltender Brustschmerzsymptomatik besteht der Verdacht auf Infarkt. Phosphodiesterasehemmer sind kontraindiziert.",
    "id": 870
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Was gehört zu den pharmazeutischen Dienstleistungen in der Apotheke nach SGB V?",
    "options": {
      "A": "Die Ausstellung von Rezepten für verschreibungspflichtige Arzneimittel",
      "B": "Die erweiterte Medikationsberatung bei Polymedikation",
      "C": "Die Durchführung klinischer Prüfungen von Fertigarzneimitteln",
      "D": "Die Zulassung von Arzneimitteln bei der Behörde"
    },
    "answer": "B",
    "explanation": "Seit 2022 können Apotheken pharmazeutische Dienstleistungen anbieten, etwa erweiterte Medikationsberatung bei Polymedikation und Blutdruckmessung. Die Verordnung bleibt ärztliche Aufgabe.",
    "id": 871
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Wer sollte bei Verdacht auf eine unerwünschte Arzneimittelwirkung, die in der Apotheke bekannt wird, informiert werden?",
    "options": {
      "A": "Die Arzneimittelkommission der Deutschen Apotheker, die an die Behörden weiterleitet",
      "B": "Das Gewerbeaufsichtsamt, das die Meldung an den Hersteller weitergibt und dort archiviert",
      "C": "Die Verbraucherzentrale, die den Patienten entschädigt",
      "D": "Das Finanzamt, das die Zuordnung vornimmt"
    },
    "answer": "A",
    "explanation": "Apotheker melden Verdachtsfälle an die AMK, diese leitet sie an BfArM oder PEI weiter. Auch die Meldung direkt an die Bundesoberbehörden ist möglich. Patienten können selbst melden.",
    "id": 872
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Was bedeutet das schwarze Dreieck in der Fachinformation eines Arzneimittels?",
    "options": {
      "A": "Das Arzneimittel unterliegt zusätzlicher Überwachung, Nebenwirkungen sind besonders zu melden.",
      "B": "Das Arzneimittel ist ein Betäubungsmittel und darf mit einem besonderen Rezept abgegeben werden.",
      "C": "Das Arzneimittel ist ein Generikum ohne Zulassung.",
      "D": "Das Arzneimittel ist vom Markt genommen worden."
    },
    "answer": "A",
    "explanation": "Das Symbol kennzeichnet Arzneimittel unter zusätzlicher Überwachung, etwa neue Wirkstoffe oder solche mit Auflagen. Meldungen sind dabei besonders erwünscht.",
    "id": 873
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Ein Patient lässt seine blutdrucksenkende Tablette regelmäßig weg, weil er sich gesund fühlt. Welcher Ansatz fördert die Adhärenz am besten?",
    "options": {
      "A": "Drohung mit Schlaganfall und Hinweis auf die Verantwortung gegenüber der Familie bei den Besuchen",
      "B": "Verschweigen des Problems und Abgabe der nächsten Packung ohne Kommentar",
      "C": "Verdoppelung der Dosis bei der nächsten Einnahme",
      "D": "Gespräch über den Nutzen ohne Symptome, seine Ziele einbeziehen und das Schema vereinfachen"
    },
    "answer": "D",
    "explanation": "Bluthochdruck verursacht oft keine Beschwerden, daher fehlt der unmittelbare Nutzen. Motivierende Gesprächsführung, Erinnerungshilfen und einfache Regime verbessern die Einnahme. Drohungen und Dosissprünge schaden.",
    "id": 874
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Ein Patient fragt, ob er eine Retardtablette teilen oder zerkleinern darf. Wie beraten Sie?",
    "options": {
      "A": "Retardtabletten dürfen zerkleinert werden, da die Wirkung dadurch gleichmäßiger wird und der Magen geschont bleibt",
      "B": "Retardformen dürfen nicht zerkleinert werden, da der Wirkstoff sonst auf einmal frei wird",
      "C": "Retardtabletten müssen vor der Einnahme gemörsert und in Wasser gelöst werden, damit sie besser wirken",
      "D": "Retardtabletten sind nach dem Teilen zu verwerfen, die Packung ist ungültig"
    },
    "answer": "B",
    "explanation": "Bei Retardformen steuert die Matrix oder Hülle die Freisetzung. Zerkleinern führt zu Dose Dumping mit Überdosierung. Manche Retardtabletten dürfen laut Fachinformation gleichmäßig geteilt werden.",
    "id": 875
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Wie lautet die Voraussetzung für den bundeseinheitlichen Medikationsplan nach SGB V?",
    "options": {
      "A": "Anspruch haben Versicherte über 18 Jahren mit einer Arzneimittelverordnung innerhalb der letzten zwölf Monate.",
      "B": "Anspruch haben Versicherte mit mindestens zehn rezeptfreien Arzneimitteln, die sie selbst gekauft haben.",
      "C": "Anspruch haben Versicherte in Pflegeheimen.",
      "D": "Anspruch haben Versicherte, die gleichzeitig mindestens drei systemisch wirkende Arzneimittel erhalten."
    },
    "answer": "D",
    "explanation": "Der Medikationsplan wird vom Arzt erstellt und kann von der Apotheke aktualisiert werden. Er enthält Wirkstoff, Stärke, Form, Dosierung und Einnahmegrund und ist als Barcode auslesbar.",
    "id": 876
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Was versteht man unter Polymedikation im Sinne der Medikationsanalyse?",
    "options": {
      "A": "Die Gabe eines Wirkstoffs in mehreren Darreichungsformen am gleichen Tag",
      "B": "Die Verwendung von einem einzigen Generikum über viele Jahre",
      "C": "Die gleichzeitige dauerhafte Anwendung mehrerer Arzneimittel, häufig ab fünf Wirkstoffen",
      "D": "Die Anwendung von Arzneimitteln, die nicht zugelassen sind"
    },
    "answer": "C",
    "explanation": "Mit der Zahl der Arzneimittel steigen Wechselwirkungen, Nebenwirkungen und Einnahmefehler. Medikationsanalysen decken arzneimittelbezogene Probleme auf und liefern Vorschläge an die Ärztin oder den Arzt.",
    "id": 877
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Welche Information gehört zur Inhalationsberatung bei einem Kortikoid-Dosieraerosol mit Spacer?",
    "options": {
      "A": "Schnell und kurz durch den Spacer einatmen, gleich ausatmen und danach reichlich Wasser trinken",
      "B": "Langsam tief durch den Spacer einatmen, Atem kurz anhalten und den Mund spülen",
      "C": "Den Spacer nach der Anwendung heiß auswaschen und trocken föhnen",
      "D": "Zehn Hübe nacheinander in den Spacer geben, danach einmal einatmen"
    },
    "answer": "B",
    "explanation": "Langsames tiefes Einatmen und Atemanhalten erhöhen die Lungendeposition. Spacer werden mit Wasser und Spülmittel gereinigt und lufttrocknen gelassen, Reiben lädt sie statisch auf. Mehrere Hübe gleichzeitig verringern die Wirkung.",
    "id": 878
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Ein Kunde fragt nach einem Mittel gegen Fußpilz zwischen den Zehen. Welche Beratung ist sinnvoll?",
    "options": {
      "A": "Ein topisches Antimykotikum wie Clotrimazol auch nach Abklingen der Symptome weiter anwenden",
      "B": "Ein Kortison-Präparat über viele Wochen anwenden, bis die Haut gerötet ist und die Schuppung nachlässt",
      "C": "Ein Antibiotikum aus der Hausapotheke einnehmen",
      "D": "Eine Fettsalbe dick auftragen und das Pilzmittel weglassen"
    },
    "answer": "A",
    "explanation": "Antimykotika müssen oft bis zu zwei Wochen über das Abklingen hinaus angewendet werden, sonst sind Rezidive häufig. Trockenhalten der Zehenzwischenräume und Wechsel der Socken unterstützen die Therapie.",
    "id": 879
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Ein Mann mit Schmerzen beim Wasserlassen und Fieber verlangt in der Apotheke ein Mittel gegen Blasenentzündung. Wie handeln Sie?",
    "options": {
      "A": "Ein Cranberrypräparat abgeben, bei Männern ist dies ausreichend und ein Arztbesuch kann entfallen",
      "B": "Zur ärztlichen Abklärung raten, da Männer mit Harnwegsinfekt und Fieber als kompliziert gelten",
      "C": "Ein Breitbandantibiotikum aus der Hausapotheke empfehlen, bis die Beschwerden verschwunden sind",
      "D": "Eine Wärmflasche empfehlen und abwarten"
    },
    "answer": "B",
    "explanation": "Harnwegsinfekte bei Männern und solche mit Fieber, Flankenschmerz oder Blut werden ärztlich abgeklärt. Die Selbstmedikation beschränkt sich auf unkomplizierte Fälle bei nicht schwangeren Frauen.",
    "id": 880
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Welche Wirkstoffkombination ist bei der Gabe von Eisentabletten und einem Tetracyclin zu beachten?",
    "options": {
      "A": "Beide sollten gemeinsam eingenommen werden, da Eisen die Resorption von Tetracyclin im Darm verbessert und steigert",
      "B": "Beide sind gleichzeitig mit Milch einzunehmen, da Calcium die Resorption sichert",
      "C": "Beide sollten dann vermieden werden, wenn Vitamin C eingenommen wird",
      "D": "Beide sollten mit mehreren Stunden Abstand eingenommen werden, da Eisen Tetracyclin komplexiert"
    },
    "answer": "D",
    "explanation": "Zwei- und dreiwertige Kationen bilden mit Tetracyclinen unlösliche Chelate. Das gilt auch für Antazida und Milchprodukte. Ein Abstand von mehreren Stunden ist nötig.",
    "id": 881
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Welche Antwort passt zu einem Patienten mit Warfarin, der Johanniskrauttee trinkt?",
    "options": {
      "A": "Johanniskraut induziert CYP-Enzyme, der INR kann sinken und der Gerinnungsschutz nachlassen.",
      "B": "Johanniskraut hemmt CYP-Enzyme, der INR steigt rasch und bei Verletzungen drohen schwere Blutungen.",
      "C": "Johanniskraut bindet an Vitamin K, der Gerinnungsschutz verstärkt sich.",
      "D": "Johanniskraut ist unbedenklich, weil es oberflächlich wirkt."
    },
    "answer": "A",
    "explanation": "Johanniskraut induziert CYP3A4, CYP2C9 und P-Glykoprotein und senkt so die Spiegel vieler Arzneistoffe, darunter Phenprocoumon und Warfarin. Beim Absetzen kehrt sich der Effekt um.",
    "id": 882
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Ein Patient berichtet, dass er unter Simvastatin Muskelschmerzen hat und dazu Clarithromycin einnimmt. Was vermuten Sie?",
    "options": {
      "A": "Eine Wechselwirkung über CYP3A4-Hemmung mit erhöhtem Myopathierisiko, ärztlich zu klären",
      "B": "Eine Allergie gegen Clarithromycin, die sich auf die Haut beschränkt und nach einigen Tagen abklingt",
      "C": "Eine erwartete Wirkung des Statins, die nach zwei Tagen verschwindet",
      "D": "Eine Folge zu geringer Flüssigkeitszufuhr ohne Bezug zur Medikation"
    },
    "answer": "A",
    "explanation": "Clarithromycin hemmt CYP3A4 stark, Simvastatin steigt im Plasma, das Risiko für Myopathie und Rhabdomyolyse nimmt zu. Statin pausieren oder Antibiotikum wechseln, nach ärztlicher Rücksprache.",
    "id": 883
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Ein Patient klagt über Husten unter einem ACE-Hemmer. Was ist die wahrscheinlichste Ursache und mögliche Lösung?",
    "options": {
      "A": "Allergie gegen die Tablette, ein Wechsel auf einen anderen ACE-Hemmer ist die Lösung",
      "B": "Bradykinin-vermittelter Reizhusten, ein Wechsel auf einen Sartan ist ärztlich zu erwägen",
      "C": "Infektion der Bronchien, ein Antibiotikum ist erforderlich",
      "D": "Überdosierung von Kalium, ein Diuretikum ist die Lösung"
    },
    "answer": "B",
    "explanation": "ACE-Hemmer hemmen den Abbau von Bradykinin, das den trockenen Reizhusten auslöst. Sartane verursachen diese Nebenwirkung kaum. Sehr selten kann ein Angioödem auftreten.",
    "id": 884
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Ein Patient mit Diabetes erhält Insulin und fragt nach der Lagerung der Ersatzpens. Was gilt?",
    "options": {
      "A": "Ungeöffnete Pens im Gefrierfach bei minus 18 Grad, der angebrochene Pen auf der warmen Heizung im Flur",
      "B": "Ungeöffnete Pens im Auto bei Sommerhitze, der angebrochene Pen im Kühlschrank",
      "C": "Ungeöffnete Pens im Kühlschrank bei 2 bis 8 Grad, der angebrochene Pen bei Raumtemperatur",
      "D": "Ungeöffnete und angebrochene Pens im Badezimmer bei Feuchtigkeit"
    },
    "answer": "C",
    "explanation": "Eingefrorenes oder überhitztes Insulin verliert die Wirkung. Der in Gebrauch befindliche Pen ist je nach Insulin etwa vier bis sechs Wochen bei Raumtemperatur haltbar.",
    "id": 885
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Wie sollte ein Patient Colecalciferol und Calcium in der Osteoporosetherapie sinnvoll einnehmen?",
    "options": {
      "A": "Calcium in einer einzigen hohen Dosis am Morgen gemeinsam mit Levothyroxin und Bisphosphonat einnehmen",
      "B": "Calcium morgens nüchtern zusammen mit Alendronat",
      "C": "Calcium gemeinsam mit Eisen und Tetracyclin einnehmen, damit die Aufnahme aller Stoffe im Darm steigt",
      "D": "Calcium in mehreren kleinen Dosen über den Tag, Abstand zu Levothyroxin und Bisphosphonaten einhalten"
    },
    "answer": "D",
    "explanation": "Die Calciumresorption ist pro Dosis begrenzt, kleinere Einzelgaben sind günstiger. Calcium bindet Levothyroxin, Bisphosphonate und Tetracycline und mindert deren Resorption.",
    "id": 886
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Welche Information gehört in die Beratung zu einem Antibiotikum, das ein Kind drei Tage erhalten hat und dem es nun besser geht?",
    "options": {
      "A": "Das Antibiotikum wird abgesetzt, da es dem Kind besser geht und die Beschwerden nicht mehr bestehen",
      "B": "Das Antibiotikum wird wie verordnet zu Ende genommen, solange die Ärztin nichts anderes sagt",
      "C": "Das Antibiotikum wird bei Fieber verdoppelt, ohne Rückfrage",
      "D": "Der Rest wird für spätere Infekte aufbewahrt"
    },
    "answer": "B",
    "explanation": "Ein zu frühes Absetzen kann zu Rückfällen und Resistenzen führen. Reste dürfen nicht aufbewahrt werden. Die Dauer richtet sich nach der Erkrankung und wird ärztlich festgelegt.",
    "id": 887
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Ein Patient nimmt Ibuprofen zur Selbstmedikation bei Rückenschmerzen seit zwei Wochen täglich. Wann sollte er ärztlichen Rat suchen?",
    "options": {
      "A": "Erst nach etwa drei Monaten täglicher Einnahme, falls bis dahin keine Magenbeschwerden aufgetreten sind",
      "B": "Kein Arztbesuch nötig, solange er die Packungsbeilage gelesen hat",
      "C": "Wenn die Schmerzen länger als wenige Tage anhalten, zunehmen oder Ausfälle auftreten",
      "D": "Erst wenn er die Schmerzmittel gewechselt hat"
    },
    "answer": "C",
    "explanation": "Selbstmedikation bei Schmerzen soll zeitlich begrenzt sein, meist wenige Tage. Taubheit, Lähmung, Blasen- oder Darmstörungen sind Alarmsymptome. Länger dauernde Schmerzen brauchen Diagnostik.",
    "id": 888
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Ein Patient mit Schmerzen nimmt Kombinationspräparate mit Analgetikum und Koffein. Ab welcher Häufigkeit droht ein Kopfschmerz durch Medikamentenübergebrauch bei Kombinationsanalgetika?",
    "options": {
      "A": "Bei Einnahme an 2 Tagen pro Monat über mehr als eine Woche",
      "B": "Bei Einnahme an 10 oder mehr Tagen pro Monat über mehr als drei Monate",
      "C": "Bei Einnahme an 4 Tagen pro Jahr über einen ganzen Monat",
      "D": "Bei Einnahme an 28 Tagen pro Jahr über zwei Tage hinweg"
    },
    "answer": "B",
    "explanation": "Für Kombinationsanalgetika gilt eine Grenze von 10 Tagen pro Monat, für Monoanalgetika etwa 15 Tage. Wer diese Grenze überschreitet, soll ärztlich beraten werden.",
    "id": 889
  },
  {
    "domain": "klinische_pharmazie",
    "question": "Welche Aussage zur Verabreichung von Vancomycin-Talspiegeln ist richtig, wenn der Patient dreimal täglich dosiert wird und der Steady State erreicht ist?",
    "options": {
      "A": "Der Talspiegel wird unmittelbar nach Ende der Infusion abgenommen",
      "B": "Der Talspiegel wird um Mitternacht unabhängig von der Gabe abgenommen",
      "C": "Der Talspiegel wird kurz vor der nächsten Infusion abgenommen",
      "D": "Der Talspiegel wird vor der ersten Dosis nach zehn Minuten abgenommen"
    },
    "answer": "C",
    "explanation": "Der Talspiegel spiegelt das Minimum im Dosisintervall und steuert die Dosierung, damit Wirkung erreicht und Nephrotoxizität vermieden wird. Vor dem Steady State ist die Aussagekraft eingeschränkt.",
    "id": 890
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Zur Gehaltsbestimmung von Salzsäure werden 12,4 mL Natronlauge (c = 0,1 mol/L) bis zum Äquivalenzpunkt verbraucht. Wie viele Milligramm HCl (M = 36,46 g/mol) enthält die Probe?",
    "options": {
      "A": "45,2 mg",
      "B": "452 mg",
      "C": "90,4 mg",
      "D": "4,52 mg"
    },
    "answer": "A",
    "explanation": "Stoffmenge: 12,4 mL x 0,1 mmol/mL = 1,24 mmol NaOH, also 1,24 mmol HCl. Masse: 1,24 mmol x 36,46 mg/mmol = 45,2 mg. Die anderen Werte entstehen durch Kommafehler oder Verdopplung.",
    "id": 891
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Eine Einwaage von 400,0 mg Acetylsalicylsäure (M = 180,16 g/mol) wird vereinfacht direkt mit Natronlauge (c = 0,1 mol/L) titriert. Verbraucht werden 20,0 mL. Wie hoch ist der Gehalt, wenn 1 mL Maßlösung 18,02 mg entspricht?",
    "options": {
      "A": "99,0 Prozent",
      "B": "45,1 Prozent",
      "C": "90,1 Prozent",
      "D": "81,1 Prozent"
    },
    "answer": "C",
    "explanation": "Gefunden werden 20,0 mL x 18,02 mg/mL = 360,4 mg. Bezogen auf 400,0 mg ergibt das 90,1 Prozent. 45,1 entsteht durch Halbierung, die anderen Werte durch falsche Rechenwege.",
    "id": 892
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Ibuprofen ist eine schwache Säure mit pKs = 4,4. Welcher Anteil liegt bei pH 6,4 etwa ionisiert vor?",
    "options": {
      "A": "Etwa 50 Prozent",
      "B": "Etwa 90 Prozent",
      "C": "Etwa 99 Prozent",
      "D": "Etwa 1 Prozent"
    },
    "answer": "C",
    "explanation": "Henderson-Hasselbalch: pH - pKs = 2, also Verhältnis ionisiert zu nicht ionisiert = 10^2 = 100 zu 1. Das entspricht 100/101, also etwa 99 Prozent. Bei 50 Prozent läge pH = pKs.",
    "id": 893
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Eine schwache Base hat pKs (der konjugierten Säure) = 9,0. In welchem Verhältnis stehen protonierte Form und freie Base bei pH 7,0?",
    "options": {
      "A": "Etwa 1 zu 1, weil der pH neutral ist",
      "B": "Etwa 100 zu 1 zugunsten der protonierten Form",
      "C": "Etwa 10 zu 1 zugunsten der protonierten Form",
      "D": "Etwa 1 zu 100 zugunsten der freien Base"
    },
    "answer": "B",
    "explanation": "pKs - pH = 2, also ist das Verhältnis protoniert zu frei 10^2 = 100 zu 1. Eine Base ist bei einem pH unterhalb des pKs überwiegend protoniert.",
    "id": 894
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Eine Wirkstofflösung hat bei 270 nm die molare Absorptivität 12000 L/(mol x cm). Die Konzentration beträgt 5,0 x 10^-5 mol/L, die Küvette ist 1 cm dick. Welche Absorbanz wird erwartet?",
    "options": {
      "A": "0,60",
      "B": "6,0",
      "C": "0,060",
      "D": "1,20"
    },
    "answer": "A",
    "explanation": "Lambert-Beer: A = e x c x d = 12000 x 5,0 x 10^-5 x 1 = 0,60. Der Wert liegt im günstigen Messbereich.",
    "id": 895
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Ein Wirkstoff hat bei 280 nm e = 9000 L/(mol x cm). Bei 1 cm Schichtdicke wird A = 0,45 gemessen. Wie hoch ist die Konzentration?",
    "options": {
      "A": "2,0 x 10^-5 mol/L",
      "B": "5,0 x 10^-4 mol/L",
      "C": "4,05 x 10^3 mol/L",
      "D": "5,0 x 10^-5 mol/L"
    },
    "answer": "D",
    "explanation": "c = A / (e x d) = 0,45 / 9000 = 5,0 x 10^-5 mol/L. Die anderen Werte entstehen durch Verschieben des Kommas oder durch Multiplikation statt Division.",
    "id": 896
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "In der HPLC erscheint der Totzeitmarker nach 1,0 min und ein Wirkstoff nach 6,0 min. Wie groß ist der Retentionsfaktor k'?",
    "options": {
      "A": "1,2",
      "B": "6,0",
      "C": "5,0",
      "D": "0,2"
    },
    "answer": "C",
    "explanation": "k' = (tR - t0) / t0 = (6,0 - 1,0) / 1,0 = 5,0. Die Totzeit wird abgezogen, deshalb ist 6,0 falsch.",
    "id": 897
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Zwei Peaks haben bei t0 = 1,0 min die Retentionszeiten 5,0 min und 6,0 min. Wie groß ist die Selektivität (Trennfaktor) alpha?",
    "options": {
      "A": "1,25",
      "B": "0,80",
      "C": "1,20",
      "D": "1,00"
    },
    "answer": "A",
    "explanation": "k1' = 4,0 und k2' = 5,0, alpha = k2'/k1' = 1,25. Das Verhältnis der rohen Zeiten (1,2) berücksichtigt die Totzeit nicht, bei 1,00 gäbe es keine Trennung.",
    "id": 898
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Zwei Peaks in der HPLC haben die Retentionszeiten 5,0 und 6,2 min und je 0,4 min Halbwertsbreite. Wie groß ist die Auflösung R (R = 1,18 x (t2 - t1)/(wh1 + wh2))?",
    "options": {
      "A": "Etwa 0,9, die Peaks überlappen deutlich",
      "B": "Etwa 1,0, die Peaks sind gerade trennbar",
      "C": "Etwa 3,5, die Peaks sind nicht reproduzierbar",
      "D": "Etwa 1,8, die Peaks sind basisliniengetrennt"
    },
    "answer": "D",
    "explanation": "R = 1,18 x 1,2 / 0,8 = 1,77. Ein Wert von mindestens 1,5 gilt als Basislinientrennung. Die anderen Zahlen folgen nicht aus den Angaben.",
    "id": 899
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Auf einer DC-Platte legt eine Substanz 3,6 cm zurück, die Fließmittelfront 6,0 cm. Wie groß ist der Rf-Wert?",
    "options": {
      "A": "1,67",
      "B": "0,60",
      "C": "0,36",
      "D": "6,0"
    },
    "answer": "B",
    "explanation": "Rf = Laufstrecke der Substanz / Laufstrecke der Front = 3,6 / 6,0 = 0,60. 1,67 entsteht durch Kehrwert, der Rf-Wert liegt immer zwischen 0 und 1.",
    "id": 900
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Eine Lösung mit 5,0 g Substanz in 100 mL Lösungsmittel dreht im 1-dm-Rohr um +2,40 Grad. Wie groß ist die spezifische Drehung?",
    "options": {
      "A": "+12 Grad",
      "B": "+48 Grad",
      "C": "+2,4 Grad",
      "D": "+480 Grad"
    },
    "answer": "B",
    "explanation": "Spezifische Drehung = 100 x alpha / (l x c) = 100 x 2,40 / (1 x 5,0) = 48 Grad. Die anderen Werte folgen aus falscher Behandlung von Konzentration und Faktor 100.",
    "id": 901
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Welchen pH-Wert hat eine Salzsäure mit c = 0,01 mol/L (vollständige Dissoziation)?",
    "options": {
      "A": "3",
      "B": "1",
      "C": "12",
      "D": "2"
    },
    "answer": "D",
    "explanation": "pH = -log(0,01) = 2. Der Wert 12 ergäbe sich für eine starke Base derselben Konzentration.",
    "id": 902
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Welchen pH-Wert hat eine Essigsäurelösung mit c = 0,1 mol/L (pKs = 4,76)?",
    "options": {
      "A": "Etwa 4,8",
      "B": "Etwa 1,0",
      "C": "Etwa 2,9",
      "D": "Etwa 7,0"
    },
    "answer": "C",
    "explanation": "Für schwache Säuren gilt pH = 0,5 x (pKs - log c) = 0,5 x (4,76 + 1) = 2,88. Eine vollständige Dissoziation (pH 1) trifft für Essigsäure nicht zu.",
    "id": 903
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Ein Acetatpuffer enthält 0,20 mol/L Acetat und 0,10 mol/L Essigsäure (pKs = 4,76). Welchen pH-Wert hat er?",
    "options": {
      "A": "Etwa 5,36",
      "B": "Etwa 4,76",
      "C": "Etwa 4,46",
      "D": "Etwa 5,06"
    },
    "answer": "D",
    "explanation": "pH = pKs + log(c(Base)/c(Säure)) = 4,76 + log 2 = 4,76 + 0,30 = 5,06. Bei gleichen Konzentrationen wäre pH = pKs, bei der umgekehrten Zusammensetzung 4,46.",
    "id": 904
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Eine Einwaage von 1,000 g wird getrocknet und wiegt danach 0,985 g. Wie groß ist der Trocknungsverlust?",
    "options": {
      "A": "0,15 Prozent",
      "B": "15 Prozent",
      "C": "1,5 Prozent",
      "D": "98,5 Prozent"
    },
    "answer": "C",
    "explanation": "Verlust = 0,015 g von 1,000 g = 1,5 Prozent. 98,5 Prozent wäre der Rückstand.",
    "id": 905
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Für eine komplexometrische Calciumbestimmung werden 10,0 mL EDTA-Lösung (c = 0,05 mol/L) verbraucht, Komplex 1:1. Wie viel Calcium (M = 40,08 g/mol) enthält die Probe?",
    "options": {
      "A": "2,00 mg",
      "B": "40,1 mg",
      "C": "20,0 mg",
      "D": "200 mg"
    },
    "answer": "C",
    "explanation": "n = 10,0 mL x 0,05 mmol/mL = 0,50 mmol, m = 0,50 mmol x 40,08 mg/mmol = 20,0 mg. Das Verhältnis EDTA zu Calcium ist 1:1.",
    "id": 906
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Eine physiologische Kochsalzlösung enthält 9,0 g NaCl (M = 58,44 g/mol) pro Liter. Wie hoch ist die Stoffmengenkonzentration?",
    "options": {
      "A": "Etwa 15,4 mmol/L",
      "B": "Etwa 154 mmol/L",
      "C": "Etwa 308 mmol/L",
      "D": "Etwa 526 mmol/L"
    },
    "answer": "B",
    "explanation": "9,0 g / 58,44 g/mol = 0,154 mol/L = 154 mmol/L. 308 wäre die Osmolarität durch zwei Ionen, 526 entsteht durch Multiplikation statt Division.",
    "id": 907
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Was unterscheidet zwei Enantiomere eines Arzneistoffs in einer achiralen Umgebung?",
    "options": {
      "A": "Unterschiedliche Retentionszeiten auf einer achiralen HPLC-Säule unter gleichen Bedingungen",
      "B": "Unterschiedliche Summenformeln und Molmassen bei sonst gleicher Struktur der Moleküle",
      "C": "Unterschiedliche Schmelzpunkte und Dichten in derselben achiralen Umgebung bei gleicher Temperatur",
      "D": "Gegenläufige Drehung der Ebene des polarisierten Lichts, sonst gleiche physikalische Eigenschaften"
    },
    "answer": "D",
    "explanation": "Enantiomere verhalten sich wie Bild und Spiegelbild, ihre Eigenschaften sind in achiraler Umgebung gleich bis auf die Drehrichtung. Unterschiede zeigen sich erst gegenüber chiralen Partnern.",
    "id": 908
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Ein Racemat von Ibuprofen wird polarimetrisch vermessen. Welche Beobachtung ist zu erwarten?",
    "options": {
      "A": "Es dreht dann, wenn die Probe vor der Messung erwärmt wird",
      "B": "Es dreht schwach nach links, weil die R-Form im Gemisch überwiegt",
      "C": "Es dreht doppelt so stark wie das reine S-Enantiomer, weil beide Formen addiert werden",
      "D": "Es dreht nicht, weil sich die Drehungen beider Enantiomere in gleicher Menge aufheben"
    },
    "answer": "D",
    "explanation": "Ein Racemat enthält beide Enantiomere im Verhältnis 1:1 und ist optisch inaktiv. Eine Drehung würde einen Überschuss eines Enantiomers anzeigen.",
    "id": 909
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Warum löste die Verwendung des reinen R- oder S-Enantiomers von Thalidomid das Problem der Teratogenität nicht?",
    "options": {
      "A": "Weil sich die Enantiomere im Körper ineinander umwandeln (racemisieren) können",
      "B": "Weil das S-Enantiomer chemisch nicht darstellbar ist und als Racemat vorliegt",
      "C": "Weil die Teratogenität durch Verunreinigungen mit Schwermetallen im Wirkstoff entsteht",
      "D": "Weil beide Enantiomere gleiche Löslichkeit und Aktivität besitzen und sich nicht unterscheiden"
    },
    "answer": "A",
    "explanation": "Thalidomid racemisiert unter physiologischen Bedingungen, deshalb entstehen auch aus einem reinen Enantiomer beide Formen. Das Problem ist die Struktur, nicht eine Verunreinigung.",
    "id": 910
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Esomeprazol ist als Wirkstoff gegenüber Omeprazol abgegrenzt. Wie lässt sich der Zusammenhang richtig beschreiben?",
    "options": {
      "A": "Esomeprazol ist das reine S-Enantiomer von Omeprazol, einem Racemat.",
      "B": "Esomeprazol ist ein Diastereomer von Omeprazol mit anderer Summenformel.",
      "C": "Esomeprazol ist ein Salz von Omeprazol mit Magnesium und enthält dasselbe Racemat.",
      "D": "Esomeprazol ist das reine R-Enantiomer von Omeprazol, das als Prodrug wirkt."
    },
    "answer": "A",
    "explanation": "Omeprazol liegt als Racemat vor, Esomeprazol ist das S-Enantiomer. Magnesiumsalze sind Darreichungsformen, die Summenformel bleibt unverändert.",
    "id": 911
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Ephedrin besitzt zwei Stereozentren. Wie viele Stereoisomere sind maximal möglich?",
    "options": {
      "A": "Acht",
      "B": "Vier",
      "C": "Sechs",
      "D": "Zwei"
    },
    "answer": "B",
    "explanation": "Bei n Stereozentren sind höchstens 2^n Stereoisomere möglich, hier 2^2 = 4 (Ephedrin und Pseudoephedrin mit jeweils zwei Enantiomeren).",
    "id": 912
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Ein Arzneistoff besitzt drei voneinander unabhängige Stereozentren und keine Symmetrieebene. Wie viele Stereoisomere sind möglich?",
    "options": {
      "A": "Neun",
      "B": "Acht",
      "C": "Vier",
      "D": "Sechs"
    },
    "answer": "B",
    "explanation": "2^3 = 8. Sechs oder neun ergeben sich aus falscher Rechnung, vier wäre der Wert bei zwei Zentren.",
    "id": 913
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Welche Struktureinheit ist für die antibakterielle Wirkung der Penicilline entscheidend?",
    "options": {
      "A": "Der Chinolon-Grundkörper, der die Gyrase bindet",
      "B": "Der Benzolring mit einer Sulfonamidgruppe, der die Folsäuresynthese hemmt",
      "C": "Der viergliedrige Beta-Lactam-Ring, der die Transpeptidasen der Zellwandsynthese acyliert",
      "D": "Der Makrolidring, der die ribosomale Untereinheit blockiert"
    },
    "answer": "C",
    "explanation": "Penicilline hemmen über den Beta-Lactam-Ring die Zellwandsynthese. Die anderen Strukturen gehören zu Sulfonamiden, Chinolonen oder Makroliden.",
    "id": 914
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Warum sind Sulfonamide strukturell mit p-Aminobenzoesäure verwandt, und welche Folge hat das?",
    "options": {
      "A": "Sie sind Salze der Benzoesäure und hemmen die Zellwandsynthese.",
      "B": "Sie sind Abkömmlinge der Benzoesäure und hemmen die Proteinsynthese.",
      "C": "Sie sind Abkömmlinge der Folsäure und aktivieren die Dihydrofolat-Reduktase.",
      "D": "Sie sind Strukturanaloga und hemmen kompetitiv die Dihydropteroat-Synthase."
    },
    "answer": "D",
    "explanation": "Sulfonamide ahmen PABA nach und blockieren kompetitiv die Dihydropteroat-Synthase. Die Folsäuresynthese bricht ab, das Wachstum der Bakterien wird gehemmt.",
    "id": 915
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Warum wird Enalapril in der Therapie als Prodrug bezeichnet?",
    "options": {
      "A": "Es wird mit einem Mannose-Rest verknüpft und erst im Blut abgespalten.",
      "B": "Es wird als Racemat gegeben und erst in der Leber zum S-Enantiomer umgewandelt.",
      "C": "Es wird als Aldehyd gegeben und erst im Darm zum Wirkstoff reduziert.",
      "D": "Es wird als Ethylester gegeben und erst im Körper zum wirksamen Enalaprilat hydrolysiert."
    },
    "answer": "D",
    "explanation": "Der Ethylester erhöht die orale Bioverfügbarkeit, die Esterhydrolyse in Leber und Blut setzt das wirksame Enalaprilat frei. Die anderen Aussagen beschreiben keine Eigenschaft von Enalapril.",
    "id": 916
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Welche Bedeutung haben die Abkürzungen Ph. Eur. und NRF in der Apothekenpraxis?",
    "options": {
      "A": "Ph. Eur. ist das Europäische Arzneibuch, das NRF ein Rezepturformularium mit geprüften Vorschriften.",
      "B": "Ph. Eur. ist die Verordnung über Betriebsräume, das NRF regelt die Notdienstzeiten der Apotheken.",
      "C": "Ph. Eur. ist ein Register für Heilpflanzen, das NRF ein Verzeichnis der Arzneimittelnebenwirkungen.",
      "D": "Ph. Eur. ist ein Verzeichnis der Preise für Arzneistoffe, das NRF listet zugelassene Fertigarzneimittel."
    },
    "answer": "A",
    "explanation": "Das Europäische Arzneibuch legt Qualitätsanforderungen fest, das Neue Rezeptur-Formularium liefert erprobte Herstellungsvorschriften für Rezepturen. Die anderen Zuordnungen sind falsch.",
    "id": 917
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Was erfasst die Prüfung auf Sulfatasche nach dem Arzneibuch?",
    "options": {
      "A": "Den Gehalt flüchtiger Anteile bei Erhitzen im Trockenschrank",
      "B": "Den Wassergehalt einer Probe nach Titration mit Iod und Schwefeldioxid",
      "C": "Den anorganischen Rückstand, der nach Verbrennung mit Schwefelsäure verbleibt",
      "D": "Den Gehalt an Schwermetallen durch Fällung mit Thioacetamid"
    },
    "answer": "C",
    "explanation": "Die Sulfatasche gibt den anorganischen Rest nach Veraschung mit Schwefelsäure an und zeigt anorganische Verunreinigungen. Die anderen Beschreibungen gehören zur Karl-Fischer-Titration, zum Trocknungsverlust und zur Schwermetallprüfung.",
    "id": 918
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Welches Verfahren dient im Arzneibuch der spezifischen Bestimmung des Wassergehalts?",
    "options": {
      "A": "Die Gehaltsbestimmung durch Säure-Base-Titration",
      "B": "Die Karl-Fischer-Titration mit Iod und Schwefeldioxid",
      "C": "Die Messung der Sulfatasche nach Veraschen",
      "D": "Die Bestimmung des Trocknungsverlusts im Trockenschrank"
    },
    "answer": "B",
    "explanation": "Die Karl-Fischer-Titration erfasst gezielt Wasser. Der Trocknungsverlust erfasst alle flüchtigen Anteile, nicht nur Wasser.",
    "id": 919
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Wie wird im Arzneibuch die Grenzprüfung auf Schwermetalle typischerweise durchgeführt?",
    "options": {
      "A": "Ein Vergleich der Probe mit einer Blei-Referenzlösung unter definierten Bedingungen",
      "B": "Eine Messung des Brechungsindex der Probenlösung bei 20 Grad Celsius",
      "C": "Eine Bestimmung der spezifischen Drehung der Probenlösung mit einem Polarimeter",
      "D": "Eine Titration der Probe mit Natronlauge bis zum sichtbaren Farbumschlag"
    },
    "answer": "A",
    "explanation": "Bei der Grenzprüfung wird die Probe visuell mit einer definierten Bleilösung verglichen, ob die Verunreinigung unterhalb einer Grenze liegt. Refraktometrie, Polarimetrie und Titration prüfen andere Eigenschaften.",
    "id": 920
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Welche Bande ist im IR-Spektrum einer Carbonylverbindung wie Aceton typisch?",
    "options": {
      "A": "Eine starke Bande der C=O-Valenzschwingung bei etwa 1700 cm^-1",
      "B": "Eine starke Bande der C-Cl-Valenzschwingung bei etwa 3300 cm^-1",
      "C": "Eine schwache Bande der C-H-Deformation bei etwa 3300 cm^-1",
      "D": "Eine breite Bande der O-H-Valenzschwingung bei etwa 1700 cm^-1"
    },
    "answer": "A",
    "explanation": "C=O-Gruppen absorbieren stark bei etwa 1700 cm^-1. O-H-Valenzbanden liegen breit bei 3200 bis 3600 cm^-1.",
    "id": 921
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Ein Wirkstoff erhält durch zusätzliche konjugierte Doppelbindungen ein längerwelliges UV-Absorptionsmaximum. Wie nennt man diese Verschiebung?",
    "options": {
      "A": "Hypsochrome Verschiebung",
      "B": "Hypochrome Verschiebung",
      "C": "Hyperchrome Verschiebung",
      "D": "Bathochrome Verschiebung"
    },
    "answer": "D",
    "explanation": "Ein ausgedehnteres konjugiertes System verschiebt das Maximum zu längeren Wellenlängen (bathochrom). Hypsochrom ist die Verschiebung zu kürzeren Wellenlängen, hyper- und hypochrom betreffen die Intensität.",
    "id": 922
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Beim Öffnen einer alten Packung Acetylsalicylsäure riecht es nach Essig. Welche chemische Reaktion liegt zugrunde?",
    "options": {
      "A": "Decarboxylierung zu Phenol und Kohlendioxid",
      "B": "Oxidation der Carboxylgruppe zu Kohlendioxid und Wasser",
      "C": "Reduktion der Estergruppe zu einem Alkohol und Wasserstoff",
      "D": "Hydrolyse der Esterbindung zu Salicylsäure und Essigsäure"
    },
    "answer": "D",
    "explanation": "Die Acetylgruppe wird durch Feuchtigkeit hydrolytisch abgespalten, es entstehen Salicylsäure und Essigsäure. Der Essiggeruch zeigt den Zerfall an.",
    "id": 923
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Procain wird im Körper deutlich schneller gespalten als das Amid Procainamid. Welche Erklärung trifft zu?",
    "options": {
      "A": "Estergruppen werden leichter hydrolysiert als Amidgruppen, auch durch Plasma-Esterasen.",
      "B": "Amidgruppen werden leichter hydrolysiert als Estergruppen.",
      "C": "Procain enthält keine hydrolysierbare Gruppe.",
      "D": "Beide Gruppen sind gleich stabil, der Unterschied liegt am Molekulargewicht."
    },
    "answer": "A",
    "explanation": "Amide sind chemisch und enzymatisch stabiler als Ester. Procain wird daher durch Esterasen rasch abgebaut, was seine kurze Wirkdauer erklärt.",
    "id": 924
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Tetracycline sollen nicht gleichzeitig mit Milch oder calciumhaltigen Antazida eingenommen werden. Welcher chemische Vorgang erklärt das?",
    "options": {
      "A": "Die Bildung schwer löslicher Chelatkomplexe mit zweiwertigen Kationen, die die Aufnahme senkt",
      "B": "Die Reduktion der Tetracycline durch den Milchzucker im Magen-Darm-Trakt",
      "C": "Die Fällung des Tetracyclins durch den hohen pH-Wert des Magensafts nach Milchaufnahme",
      "D": "Die Hydrolyse der Tetracycline durch das Milcheiweiß im sauren Magensaft"
    },
    "answer": "A",
    "explanation": "Tetracycline binden Calcium, Magnesium und Eisen als Chelate, diese werden schlechter resorbiert. Milcheiweiß oder Milchzucker spielen keine Rolle.",
    "id": 925
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Welche Aussage über die Lipinski-Regel (Rule of Five) ist richtig?",
    "options": {
      "A": "Mindestens fünf Stereozentren als Hinweis auf gute Verträglichkeit des Wirkstoffs",
      "B": "Molmasse unter 500 und logP unter 5 als Hinweis auf gute orale Bioverfügbarkeit",
      "C": "Fünf Prüfparameter sind für Monographien im Arzneibuch vorgeschrieben",
      "D": "Fünf Wasserstoffbrücken-Donoren sind für die Wirkung zwingend erforderlich"
    },
    "answer": "B",
    "explanation": "Die Regel von Lipinski beschreibt Eigenschaftsgrenzen (Molmasse unter 500, logP unter 5, höchstens fünf Donoren, höchstens zehn Akzeptoren), die auf gute Resorption hinweisen. Sie ist keine Zulassungs- oder Arzneibuchvorschrift.",
    "id": 926
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Welche Kennzahl beschreibt in der Methodenvalidierung die Nachweisgrenze (LOD) üblicherweise?",
    "options": {
      "A": "Ein Signal-Rausch-Verhältnis von etwa 10 zu 1",
      "B": "Ein Signal-Rausch-Verhältnis von etwa 1 zu 1",
      "C": "Ein Signal-Rausch-Verhältnis von etwa 3 zu 1",
      "D": "Ein Signal-Rausch-Verhältnis von etwa 100 zu 1"
    },
    "answer": "C",
    "explanation": "Die Nachweisgrenze entspricht etwa S/N = 3 zu 1, die Bestimmungsgrenze etwa 10 zu 1. Bei 1 zu 1 wäre das Signal nicht vom Rauschen unterscheidbar.",
    "id": 927
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Welcher Indikator eignet sich für die Titration von Essigsäure mit Natronlauge?",
    "options": {
      "A": "Methylorange, weil der Äquivalenzpunkt im stark sauren Bereich liegt",
      "B": "Phenolphthalein, weil der Äquivalenzpunkt im schwach basischen Bereich liegt",
      "C": "Methylrot, weil der Äquivalenzpunkt bei pH 3 liegt",
      "D": "Kein Indikator, weil der Äquivalenzpunkt nicht sichtbar ist"
    },
    "answer": "B",
    "explanation": "Schwache Säure mit starker Base ergibt am Äquivalenzpunkt ein basisches Acetat, pH über 7. Phenolphthalein schlägt bei etwa pH 8 bis 10 um.",
    "id": 928
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Welche Reaktion dient als Identitätsreaktion für Chlorid-Ionen nach dem Arzneibuch?",
    "options": {
      "A": "Die Blaufärbung mit Iodlösung nach Zugabe von Stärke",
      "B": "Die Bildung eines weißen Niederschlags mit Silbernitrat, der sich in Ammoniaklösung löst",
      "C": "Die Rotfärbung mit Eisen(III)-chlorid im alkalischen Medium",
      "D": "Die Bildung eines gelben Niederschlags mit Bariumchlorid, der sich in Salzsäure löst"
    },
    "answer": "B",
    "explanation": "Chlorid fällt mit Silbernitrat als weißes Silberchlorid, das in Ammoniak löslich ist. Die anderen Reaktionen gehören zu anderen Ionen.",
    "id": 929
  },
  {
    "domain": "pharm_chemie_analytik",
    "question": "Welches Enantiomer von Ibuprofen ist hauptsächlich für die Cyclooxygenase-Hemmung verantwortlich?",
    "options": {
      "A": "Das R-Enantiomer, das im Körper nicht umgewandelt wird und unwirksam bleibt",
      "B": "Keines der Enantiomere allein, erst das Racemat bindet an das Enzym",
      "C": "Das S-Enantiomer, das als Dexibuprofen auch einzeln erhältlich ist",
      "D": "Beide Enantiomere mit gleicher Stärke und gleichem Wirkprofil"
    },
    "answer": "C",
    "explanation": "Das S-Enantiomer ist der aktive Anteil. Das R-Enantiomer wird teilweise im Körper in die S-Form umgewandelt, sodass das Racemat dennoch wirkt.",
    "id": 930
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welches Strukturmerkmal unterscheidet Cardenolide von Bufadienoliden?",
    "options": {
      "A": "Cardenolide tragen einen sechsgliedrigen Pyronring, Bufadienolide einen fünfgliedrigen Butenolidring",
      "B": "Cardenolide haben einen Fünfring, Bufadienolide einen Sechsring",
      "C": "Cardenolide sind Alkaloide, Bufadienolide sind Saponine",
      "D": "Cardenolide enthalten ein Alkaloidgerüst, Bufadienolide dagegen ein Steroidgerüst"
    },
    "answer": "B",
    "explanation": "Herzglykoside haben ein Steroidgerüst mit ungesättigtem Lactonring. Cardenolide (Digitalis, Strophanthus) tragen den Fünfring, Bufadienolide (Meerzwiebel, Krötengift) den Sechsring.",
    "id": 931
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welche Pflanze liefert Digoxin und Lanatosid C?",
    "options": {
      "A": "Der Rote Fingerhut (Digitalis purpurea)",
      "B": "Das Maiglöckchen (Convallaria majalis)",
      "C": "Der Wollige Fingerhut (Digitalis lanata)",
      "D": "Die Meerzwiebel (Drimia maritima)"
    },
    "answer": "C",
    "explanation": "Digitalis lanata liefert Digoxin und Lanatosid C. Der Rote Fingerhut enthält überwiegend Digitoxin. Maiglöckchen und Meerzwiebel enthalten andere Herzglykoside.",
    "id": 932
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Wie wirken Herzglykoside auf die Herzmuskelzelle?",
    "options": {
      "A": "Sie aktivieren die Na+/K+-ATPase und senken die Calciumkonzentration",
      "B": "Sie blockieren L-Typ-Calciumkanäle und senken die Kontraktilität",
      "C": "Sie hemmen die Na+/K+-ATPase, intrazellulär steigt Calcium an",
      "D": "Sie hemmen die Phosphodiesterase und erhöhen die cAMP-Konzentration"
    },
    "answer": "C",
    "explanation": "Die Hemmung der Natrium-Kalium-Pumpe erhöht intrazelluläres Natrium, der Natrium-Calcium-Austauscher arbeitet langsamer und Calcium reichert sich an. Das erklärt die positiv inotrope Wirkung.",
    "id": 933
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welche Droge liefert die Sennoside A und B?",
    "options": {
      "A": "Rhabarberwurzel und Faulbaumrinde",
      "B": "Sennesblätter und Sennesfrüchte",
      "C": "Aloeblätter und Aloesaft",
      "D": "Kreuzdornbeeren"
    },
    "answer": "B",
    "explanation": "Sennosid A und B stammen aus Cassia-Arten, den Sennesfrüchten und Sennesblättern. Andere Anthranoid-Drogen haben andere Hauptinhaltsstoffe.",
    "id": 934
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Wie wirken Anthranoid-Laxanzien?",
    "options": {
      "A": "Sie quellen im Darm und dehnen die Darmwand mechanisch, der Wirkeintritt liegt bei 12 bis 24 Stunden",
      "B": "Sie binden Wasser osmotisch im Dünndarm und wirken nach 30 Minuten bis zwei Stunden",
      "C": "Sie hemmen im Dickdarm die Wasserresorption und fördern die Sekretion, der Wirkeintritt liegt bei etwa 6 bis 12 Stunden",
      "D": "Sie hemmen die Gallensäuresekretion und wirken erst nach 24 Stunden bis zu zwei Tagen"
    },
    "answer": "C",
    "explanation": "Die Glykoside werden im Dickdarm durch Bakterien zu den aktiven Anthronen gespalten. Das erklärt die Latenz von 6 bis 12 Stunden.",
    "id": 935
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welche Beobachtung kann bei der Einnahme von Anthranoiden im alkalischen Urin auftreten?",
    "options": {
      "A": "Eine Rotfärbung des Urins",
      "B": "Eine Blaufärbung des Urins",
      "C": "Eine Grünfärbung des Urins",
      "D": "Eine Dunkelbraunfärbung des Stuhls"
    },
    "answer": "A",
    "explanation": "Anthrachinonderivate färben alkalischen Urin rot und sauren gelb. Das ist harmlos. Chronische Anwendung kann zur Pseudomelanosis coli führen.",
    "id": 936
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welche Droge enthält Menthol als Hauptinhaltsstoff des ätherischen Öls?",
    "options": {
      "A": "Kamillenblüten und Kamillenöl",
      "B": "Thymiankraut",
      "C": "Pfefferminzblätter",
      "D": "Fenchelfrüchte"
    },
    "answer": "C",
    "explanation": "Pfefferminzöl enthält vor allem Menthol und Menthon. Kamille liefert Bisabolol und Chamazulen, Thymian Thymol und Carvacrol, Fenchel Anethol und Fenchon.",
    "id": 937
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Warum dürfen Menthol-haltige Zubereitungen bei Säuglingen und Kleinkindern nicht im Gesicht angewendet werden?",
    "options": {
      "A": "Es kann eine Leberschädigung mit Anstieg der Transaminasen entstehen",
      "B": "Es kann eine Photosensibilisierung mit Rötung der Haut auftreten",
      "C": "Es kann eine Hyperkaliämie mit Herzrhythmusstörungen ausgelöst werden",
      "D": "Es kann ein Kehlkopfkrampf mit Atemstillstand ausgelöst werden"
    },
    "answer": "D",
    "explanation": "Der Kältereiz von Menthol kann bei Kleinkindern unter zwei Jahren einen Laryngospasmus auslösen. Deshalb ist die Anwendung im Gesicht kontraindiziert.",
    "id": 938
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welcher Inhaltsstoff verleiht dem Kamillenöl seine blaue Farbe?",
    "options": {
      "A": "Bisabolol und Farnesen",
      "B": "Thymol",
      "C": "Cineol",
      "D": "Chamazulen"
    },
    "answer": "D",
    "explanation": "Chamazulen entsteht beim Destillieren aus Matricin und ist blau. Bisabolol ist farblos und entzündungshemmend.",
    "id": 939
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welcher Hauptinhaltsstoff prägt das Eukalyptusöl?",
    "options": {
      "A": "Menthol und Menthon",
      "B": "1,8-Cineol",
      "C": "Thymol und Carvacrol",
      "D": "Linalool"
    },
    "answer": "B",
    "explanation": "Eukalyptusöl enthält überwiegend 1,8-Cineol. Es wirkt sekretolytisch und wird bei Atemwegserkrankungen eingesetzt.",
    "id": 940
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welcher Naturstoff stammt aus dem Schlafmohn und wirkt als Opioid?",
    "options": {
      "A": "Morphin",
      "B": "Atropin",
      "C": "Chinin",
      "D": "Colchicin"
    },
    "answer": "A",
    "explanation": "Das Opium des Papaver somniferum enthält Morphin, Codein, Papaverin und Noscapin. Atropin stammt aus Nachtschattengewächsen, Chinin aus Chinarinde, Colchicin aus der Herbstzeitlose.",
    "id": 941
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welche Droge liefert Chinin?",
    "options": {
      "A": "Chinarinde (Cinchona)",
      "B": "Ipecacuanha-Wurzel (Brechwurzel)",
      "C": "Rauwolfiawurzel (Rauvolfia)",
      "D": "Brechnuss (Strychnos nux-vomica)"
    },
    "answer": "A",
    "explanation": "Chinin und verwandte Alkaloide stammen aus der Rinde des Cinchona-Baumes.",
    "id": 942
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Aus welcher Pflanze werden Vincristin und Vinblastin gewonnen?",
    "options": {
      "A": "Eibe (Taxus baccata), Nadeln und Rinde",
      "B": "Herbstzeitlose (Colchicum autumnale), Samen",
      "C": "Catharanthus roseus (Madagaskar-Immergrün)",
      "D": "Maiapfel (Podophyllum peltatum), Wurzelstock"
    },
    "answer": "C",
    "explanation": "Die Vinca-Alkaloide hemmen die Tubulin-Polymerisation und wirken als Zytostatika. Taxane der Eibe stabilisieren dagegen die Mikrotubuli.",
    "id": 943
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Wie wirken Taxane wie Paclitaxel auf die Zelle?",
    "options": {
      "A": "Sie hemmen die Tubulin-Polymerisation und den Spindelaufbau",
      "B": "Sie stabilisieren die Mikrotubuli und hemmen deren Depolymerisation",
      "C": "Sie hemmen die Topoisomerase I und verhindern die DNA-Entspiralisierung",
      "D": "Sie alkylieren die DNA-Basen und vernetzen die beiden Stränge"
    },
    "answer": "B",
    "explanation": "Paclitaxel aus der Eibe fixiert die Mikrotubuli und blockiert die Zellteilung. Vinca-Alkaloide verhindern die Polymerisation.",
    "id": 944
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welcher Hauptinhaltsstoff des Johanniskrauts ist für die Enzyminduktion verantwortlich?",
    "options": {
      "A": "Hypericin über Hemmung von CYP2D6 mit Anstieg anderer Arzneimittelspiegel",
      "B": "Rutin über Hemmung von CYP1A2 mit verlängerter Wirkdauer von Koffein",
      "C": "Quercetin über Aktivierung von CYP2E1 mit gesteigertem Alkoholabbau",
      "D": "Hyperforin über Aktivierung des PXR mit Induktion von CYP3A4 und P-Glykoprotein"
    },
    "answer": "D",
    "explanation": "Hyperforin aktiviert den Pregnan-X-Rezeptor und induziert CYP3A4 und P-Glykoprotein. Dadurch sinken Spiegel von Ciclosporin, oralen Kontrazeptiva oder Phenprocoumon.",
    "id": 945
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welche unerwünschte Wirkung ist bei Johanniskraut besonders zu beachten?",
    "options": {
      "A": "Photosensibilisierung",
      "B": "Hepatotoxizität durch Pyrrolizidinalkaloide",
      "C": "Hyperkaliämie",
      "D": "Bradykardie"
    },
    "answer": "A",
    "explanation": "Hypericin kann die Haut lichtempfindlich machen. Pyrrolizidinalkaloide sind für Huflattich oder Beinwell relevant.",
    "id": 946
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Wofür wird Weißdorn (Crataegus) eingesetzt?",
    "options": {
      "A": "Bei nachlassender Herzleistung (NYHA II)",
      "B": "Bei akuter Angina pectoris als Notfallmittel",
      "C": "Zur Blutdrucksenkung in der hypertensiven Krise",
      "D": "Zur Rhythmuskontrolle bei Vorhofflimmern"
    },
    "answer": "A",
    "explanation": "Standardisierte Extrakte aus Blättern und Blüten werden bei leichter Herzinsuffizienz verwendet. Für Notfälle sind sie nicht geeignet.",
    "id": 947
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welcher Inhaltsstoff ist für die Leberwirkung der Mariendistel verantwortlich?",
    "options": {
      "A": "Hypericin und Hyperforin",
      "B": "Aescin",
      "C": "Silymarin (Silibinin)",
      "D": "Glycyrrhizin und Glycyrrhetinsäure"
    },
    "answer": "C",
    "explanation": "Silymarin ist ein Flavonolignan-Gemisch aus den Früchten von Silybum marianum und wird bei toxischen Leberschäden eingesetzt.",
    "id": 948
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welche unerwünschte Wirkung kann Süßholzwurzel bei längerer Einnahme hervorrufen?",
    "options": {
      "A": "Hyperkaliämie mit Bradykardie und Muskelschwäche",
      "B": "Hypoglykämie mit Schwitzen und Zittern",
      "C": "Hyponatriämie mit Krampfanfällen und Verwirrtheit",
      "D": "Pseudohyperaldosteronismus mit Hypokaliämie"
    },
    "answer": "D",
    "explanation": "Glycyrrhizin hemmt die 11-beta-Hydroxysteroid-Dehydrogenase, Cortisol wirkt dann am Mineralocorticoid-Rezeptor. Folgen sind Natrium- und Wasserretention und Kaliumverlust.",
    "id": 949
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welcher Inhaltsstoff ist für die Venenwirkung der Rosskastaniensamen verantwortlich?",
    "options": {
      "A": "Silymarin, ein Flavonolignan",
      "B": "Rutin, ein Flavonoid",
      "C": "Hyperforin, ein Phloroglucinderivat",
      "D": "Aescin, ein Triterpensaponin"
    },
    "answer": "D",
    "explanation": "Aescin vermindert die Kapillarpermeabilität und wird bei chronisch venöser Insuffizienz verwendet.",
    "id": 950
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welche Droge enthält Pyrrolizidinalkaloide, die hepatotoxisch und kanzerogen sein können?",
    "options": {
      "A": "Kamillenblüten",
      "B": "Huflattichblätter",
      "C": "Pfefferminzblätter",
      "D": "Fenchelfrüchte"
    },
    "answer": "B",
    "explanation": "Pyrrolizidinalkaloide mit ungesättigtem Necingerüst schädigen die Leber. Betroffen sind unter anderem Huflattich, Beinwell und Pestwurz.",
    "id": 951
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welche Pflanze enthält Aristolochiasäure?",
    "options": {
      "A": "Johanniskraut (Hypericum perforatum)",
      "B": "Baldrian (Valeriana officinalis)",
      "C": "Ginkgo (Ginkgo biloba)",
      "D": "Osterluzei (Aristolochia)"
    },
    "answer": "D",
    "explanation": "Aristolochiasäure ist nephrotoxisch und kanzerogen. Die Verwendung ist verboten.",
    "id": 952
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Wie lässt sich der Gehalt an Bitterstoffen einer Droge angeben?",
    "options": {
      "A": "Als Gehalt in Prozent des Gesamtalkaloids, bestimmt durch Titration mit Perchlorsäure",
      "B": "Als Schaumzahl in Millilitern, bestimmt am Schüttelversuch einer wässrigen Abkochung",
      "C": "Als Bitterwert, der die größte Verdünnung angibt, bei der noch ein bitterer Geschmack wahrnehmbar ist",
      "D": "Als Quellungszahl in Millilitern je Gramm Droge nach Quellung in Wasser"
    },
    "answer": "C",
    "explanation": "Der Bitterwert wird über eine Verdünnungsreihe bestimmt. Schaumzahl und Quellungszahl gehören zu Saponinen und Schleimdrogen.",
    "id": 953
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Wie viel Droge ist rechnerisch für 20 g Extrakt nötig, wenn das Droge-Extrakt-Verhältnis (DEV) 5:1 beträgt?",
    "options": {
      "A": "4 g",
      "B": "100 g",
      "C": "125 g",
      "D": "50 g"
    },
    "answer": "B",
    "explanation": "Ein DEV von 5:1 bedeutet, dass 5 Teile Droge ein Teil Extrakt liefern. Für 20 g Extrakt braucht man 5 mal 20 g gleich 100 g Droge.",
    "id": 954
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Eine Tinktur wird im Verhältnis Droge zu Ethanol 1:5 hergestellt. Wie viel Auszugsmittel braucht man für 40 g Droge?",
    "options": {
      "A": "8 g",
      "B": "80 g",
      "C": "400 g",
      "D": "200 g"
    },
    "answer": "D",
    "explanation": "Ein Verhältnis 1:5 bedeutet 1 Teil Droge auf 5 Teile Auszugsmittel. Für 40 g Droge werden 200 g Ethanol benötigt.",
    "id": 955
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Was bedeutet die Potenzangabe D4 bei einem homöopathischen Arzneimittel?",
    "options": {
      "A": "Einmalige Verdünnung im Verhältnis 1:4 mit Ethanol, ohne Verschütteln",
      "B": "Viermalige Verdünnung im Verhältnis 1:100 mit Verschüttelung oder Verreibung",
      "C": "Viermalige Verdünnung im Verhältnis 1:10 mit Verschüttelung oder Verreibung",
      "D": "Vierfache Konzentration der Urtinktur durch Einengen"
    },
    "answer": "C",
    "explanation": "D steht für dezimal. Jeder Schritt verdünnt 1:10, D4 entspricht also 1:10 000.",
    "id": 956
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welche Regelung gilt für die Marktzulassung homöopathischer Arzneimittel ohne Heilanzeige?",
    "options": {
      "A": "Sie benötigen eine Zulassung wie jedes Fertigarzneimittel",
      "B": "Sie sind freiverkäuflich ohne Registrierung",
      "C": "Sie werden vom G-BA zugelassen",
      "D": "Sie werden nach § 38 AMG registriert, nicht zugelassen"
    },
    "answer": "D",
    "explanation": "Homöopathische Arzneimittel ohne Anwendungsgebiet werden registriert. Eine Registrierung ist keine Zulassung.",
    "id": 957
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welcher Impfstofftyp gehört zu den Lebendimpfstoffen?",
    "options": {
      "A": "Hepatitis-B-Impfstoff",
      "B": "Tetanus-Impfstoff",
      "C": "Inaktivierter Poliomyelitis-Impfstoff",
      "D": "Masern-Mumps-Röteln-Impfstoff"
    },
    "answer": "D",
    "explanation": "MMR und Varizellen sind attenuierte Lebendimpfstoffe. Hepatitis B ist ein Subunit-Impfstoff, Tetanus ein Toxoid, IPV ein Totimpfstoff.",
    "id": 958
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welcher Abstand ist zwischen zwei nicht gleichzeitig gegebenen Lebendimpfstoffen nach STIKO einzuhalten?",
    "options": {
      "A": "Mindestens 4 Tage",
      "B": "Mindestens 4 Wochen",
      "C": "Mindestens 12 Wochen",
      "D": "Mindestens 6 Monate"
    },
    "answer": "B",
    "explanation": "Lebendimpfstoffe können gleichzeitig verabreicht werden. Erfolgt die Gabe nicht am selben Tag, ist ein Abstand von mindestens vier Wochen einzuhalten.",
    "id": 959
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Bei welcher Patientengruppe sind Lebendimpfstoffe in der Regel kontraindiziert?",
    "options": {
      "A": "Bei Kindern über 12 Monate mit gesundem Immunsystem",
      "B": "Bei Personen über 60 Jahre",
      "C": "Bei Personen nach einer Tetanusimpfung",
      "D": "Bei Schwangeren und stark Immunsupprimierten"
    },
    "answer": "D",
    "explanation": "Lebendimpfstoffe können bei Immunsuppression Erkrankungen auslösen. In der Schwangerschaft sind sie kontraindiziert.",
    "id": 960
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welche Lagerung gilt für die meisten Impfstoffe in der Apotheke?",
    "options": {
      "A": "Kühlschrank bei 2 bis 8 Grad, nicht einfrieren",
      "B": "Raumtemperatur bis 25 Grad Celsius in lichtgeschützter Packung",
      "C": "Tiefkühlung bei minus 20 Grad Celsius",
      "D": "Kühlschrank bei 8 bis 15 Grad Celsius"
    },
    "answer": "A",
    "explanation": "Die Kühlkette ist wichtig. Gefrorene Impfstoffe verlieren oft Wirksamkeit, besonders Adsorbat-Impfstoffe.",
    "id": 961
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welche Endung kennzeichnet humane monoklonale Antikörper in der INN?",
    "options": {
      "A": "-umab",
      "B": "-ximab",
      "C": "-zumab",
      "D": "-cept"
    },
    "answer": "A",
    "explanation": "-ximab steht für chimäre, -zumab für humanisierte, -umab für humane Antikörper. -cept bezeichnet Fusionsproteine.",
    "id": 962
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Aus welchem Mikroorganismus wird Penicillin gewonnen?",
    "options": {
      "A": "Streptomyces griseus",
      "B": "Saccharopolyspora erythraea",
      "C": "Penicillium chrysogenum",
      "D": "Tolypocladium inflatum"
    },
    "answer": "C",
    "explanation": "Penicillin G stammt aus Penicillium. Streptomycin kommt aus Streptomyces, Erythromycin aus Saccharopolyspora, Ciclosporin aus Tolypocladium.",
    "id": 963
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welches Arzneimittel wird aus dem Pilz Tolypocladium inflatum gewonnen?",
    "options": {
      "A": "Lovastatin",
      "B": "Vancomycin",
      "C": "Ciclosporin",
      "D": "Cefalosporin C"
    },
    "answer": "C",
    "explanation": "Ciclosporin ist ein zyklisches Peptid, das aus Pilzen gewonnen wird. Lovastatin stammt aus Aspergillus terreus.",
    "id": 964
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welche Droge wird als Quellstoff bei Obstipation eingesetzt?",
    "options": {
      "A": "Sennesfrüchte und Sennesblätter",
      "B": "Flohsamen (Plantago ovata)",
      "C": "Pfefferminzblätter und Pfefferminzöl",
      "D": "Süßholzwurzel (Glycyrrhiza)"
    },
    "answer": "B",
    "explanation": "Flohsamen quellen im Darm, vergrößern das Stuhlvolumen und erfordern ausreichend Flüssigkeit.",
    "id": 965
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welche Droge enthält den Wirkstoff Colchicin?",
    "options": {
      "A": "Eisenhut (Aconitum napellus), Wurzelknolle",
      "B": "Herbstzeitlose (Colchicum autumnale)",
      "C": "Tollkirsche (Atropa belladonna)",
      "D": "Maiglöckchen (Convallaria majalis)"
    },
    "answer": "B",
    "explanation": "Colchicin bindet an Tubulin und hemmt die Mitose. Es wird bei Gicht eingesetzt und ist bei Überdosierung hochtoxisch.",
    "id": 966
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welche Droge enthält Atropin und Scopolamin?",
    "options": {
      "A": "Tollkirsche (Atropa belladonna)",
      "B": "Schlafmohn (Papaver somniferum)",
      "C": "Mutterkorn (Claviceps purpurea)",
      "D": "Rauwolfia (Rauvolfia serpentina)"
    },
    "answer": "A",
    "explanation": "Atropin und Scopolamin sind Tropanalkaloide der Nachtschattengewächse und wirken anticholinerg.",
    "id": 967
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welche Droge liefert Reserpin?",
    "options": {
      "A": "Rauwolfia (Rauvolfia serpentina)",
      "B": "Ephedra (Ephedra sinica)",
      "C": "Pilocarpus (Pilocarpus jaborandi)",
      "D": "Brechwurzel (Cephaelis ipecacuanha)"
    },
    "answer": "A",
    "explanation": "Reserpin entleert die Speicher biogener Amine und hat blutdrucksenkende Wirkung, wird aber kaum noch verwendet.",
    "id": 968
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welche Prüfung zählt bei der Arzneibuch-Untersuchung einer Droge zur Identitätsprüfung?",
    "options": {
      "A": "Die makroskopische und mikroskopische Beschreibung sowie die Dünnschichtchromatographie",
      "B": "Die Bestimmung von Asche, Trocknungsverlust und Gehalt an ätherischem Öl",
      "C": "Der Gehalt an Schwermetallen und Pestiziden nach Arzneibuchvorschrift",
      "D": "Die Prüfung auf fremde Bestandteile durch Sieben und Auslesen"
    },
    "answer": "A",
    "explanation": "Identität wird durch Morphologie und Chromatographie belegt. Asche, Trocknungsverlust und Fremdbestandteile gehören zur Reinheit.",
    "id": 969
  },
  {
    "domain": "pharmakognosie_biologie",
    "question": "Welche Bedeutung hat die HMPC-Monographie für pflanzliche Arzneimittel?",
    "options": {
      "A": "Sie ersetzt die Zulassung für Phytopharmaka und gilt rechtsverbindlich in den EU-Staaten",
      "B": "Sie bewertet Wirksamkeit und Unbedenklichkeit pflanzlicher Stoffe als europäische Wissensgrundlage",
      "C": "Sie legt den Preis pflanzlicher Arzneimittel bei der Erstattung fest",
      "D": "Sie regelt die Abgabe in der Apotheke und die Beratung der Kunden"
    },
    "answer": "B",
    "explanation": "Der Ausschuss für pflanzliche Arzneimittel bei der EMA veröffentlicht Monographien zu Anwendung und Sicherheit. Sie sind keine Zulassung.",
    "id": 970
  },
  {
    "domain": "toxikologie",
    "question": "Ein Erwachsener hat vor drei Stunden eine große Menge Paracetamol eingenommen. Welches Antidot wird eingesetzt?",
    "options": {
      "A": "Naloxon, das den Abbau des Wirkstoffs beschleunigt",
      "B": "Acetylcystein, das Glutathion-Vorräte der Leber auffüllt",
      "C": "Flumazenil, das die toxischen Metaboliten bindet",
      "D": "Atropin, das die Leberenzyme aktiviert"
    },
    "answer": "B",
    "explanation": "Acetylcystein ist das Antidot bei Paracetamolvergiftung. Es liefert Cystein für die Glutathionsynthese und entgiftet den toxischen Metaboliten. Naloxon wirkt bei Opioiden, Flumazenil bei Benzodiazepinen, Atropin bei Cholinesterasehemmern.",
    "id": 971
  },
  {
    "domain": "toxikologie",
    "question": "Welcher Metabolit verursacht bei der Paracetamolvergiftung den Leberschaden?",
    "options": {
      "A": "Paracetamolglucuronid, das sich in der Leber anreichert und die Zellen schädigt",
      "B": "Paracetamolsulfat, das die Gallensäuren blockiert",
      "C": "Acetylsalicylsäure, die beim Abbau von Paracetamol entsteht",
      "D": "NAPQI, das bei erschöpftem Glutathion Leberproteine bindet"
    },
    "answer": "D",
    "explanation": "Bei normalen Dosen wird NAPQI durch Glutathion entgiftet. Nach Überdosierung ist Glutathion erschöpft, NAPQI bindet an Proteine und führt zur Leberzellnekrose. Glucuronid und Sulfat sind ungiftige Konjugate.",
    "id": 972
  },
  {
    "domain": "toxikologie",
    "question": "Ein Kind mit 20 kg Körpergewicht hat unbekannte Mengen Paracetamol geschluckt. Ab welcher Einzeldosis gilt als Faustregel Behandlungsbedarf, wenn 150 mg pro kg Körpergewicht als Grenze angesetzt werden?",
    "options": {
      "A": "Ab etwa 300 mg",
      "B": "Ab etwa 30 g",
      "C": "Ab etwa 3 g",
      "D": "Ab etwa 1,5 g"
    },
    "answer": "C",
    "explanation": "20 kg mal 150 mg/kg ergibt 3000 mg, also 3 g. Bei unsicherer Menge wird früh Kontakt zum Giftinformationszentrum aufgenommen und der Plasmaspiegel kontrolliert.",
    "id": 973
  },
  {
    "domain": "toxikologie",
    "question": "Wozu dient das Rumack-Matthew-Nomogramm?",
    "options": {
      "A": "Zur Risikobeurteilung einer Leberschädigung nach Paracetamolspiegel und Einnahmezeit",
      "B": "Zur Dosisberechnung von Naloxon bei einer Opioidvergiftung beim Erwachsenen im Notfall",
      "C": "Zur Abschätzung der Digoxinspiegel bei Niereninsuffizienz im Verlauf der Therapie",
      "D": "Zur Bestimmung des Alkoholspiegels im Blut"
    },
    "answer": "A",
    "explanation": "Das Nomogramm setzt die Paracetamolkonzentration ins Verhältnis zur Zeit seit Einnahme und zeigt, ob eine Antidotbehandlung nötig ist. Es gilt für eine einmalige Einnahme mit bekanntem Zeitpunkt, in der Regel ab 4 Stunden danach.",
    "id": 974
  },
  {
    "domain": "toxikologie",
    "question": "Welches Antidot steht bei schwerer Digoxin-Vergiftung zur Verfügung?",
    "options": {
      "A": "Protamin, das Digoxin im Blut bindet und neutralisiert",
      "B": "Physostigmin, das Digoxin abbaut",
      "C": "Digitalis-Antitoxin, also Antikörperfragmente",
      "D": "Deferoxamin, das Digoxin chelatiert"
    },
    "answer": "C",
    "explanation": "Fab-Fragmente (Digitalis-Antitoxin) binden Digoxin und Digitoxin und beschleunigen die Elimination. Protamin ist das Heparinantidot, Deferoxamin chelatiert Eisen, Physostigmin wirkt bei anticholinergem Syndrom.",
    "id": 975
  },
  {
    "domain": "toxikologie",
    "question": "Welcher Elektrolytbefund begünstigt Rhythmusstörungen bei Digoxin-Therapie?",
    "options": {
      "A": "Hypernatriämie, weil Natrium die Digoxin-Bindung an der Na/K-ATPase verdrängt",
      "B": "Hypomagnesiämie, die die Wirkung aufhebt",
      "C": "Hypophosphatämie, die die Aufnahme verhindert",
      "D": "Hypokaliämie, da Kalium mit Digoxin an der Na/K-ATPase konkurriert"
    },
    "answer": "D",
    "explanation": "Bei niedrigem Kalium bindet Digoxin stärker an die Na/K-ATPase, die Toxizität nimmt zu. Bei akuter Überdosierung dagegen steigt das Kalium im Blut. Daher werden Diuretika und Digoxin sorgfältig kontrolliert.",
    "id": 976
  },
  {
    "domain": "toxikologie",
    "question": "Ein Patient mit stecknadelkopfgroßen Pupillen, flacher Atmung und Bewusstseinsstörung hat vermutlich eine Opioidvergiftung. Welches Antidot kommt in Betracht?",
    "options": {
      "A": "Naloxon, ein Opioidrezeptor-Antagonist",
      "B": "Flumazenil, ein Benzodiazepin-Antagonist am GABA-Rezeptor",
      "C": "Atropin, ein Muskarinrezeptor-Antagonist",
      "D": "Physostigmin, ein Cholinesterasehemmer"
    },
    "answer": "A",
    "explanation": "Miosis, Atemdepression und Koma sind die klassische Trias der Opioidvergiftung. Naloxon hebt die Wirkung am Rezeptor auf. Flumazenil wirkt bei Benzodiazepinen, Atropin und Physostigmin bei cholinergen Störungen.",
    "id": 977
  },
  {
    "domain": "toxikologie",
    "question": "Warum muss ein Patient nach Naloxon-Gabe bei Vergiftung mit einem Opioid mit langer Wirkdauer weiter überwacht werden?",
    "options": {
      "A": "Naloxon verstärkt die Wirkung des Opioids nach einer Stunde zusätzlich",
      "B": "Naloxon wirkt kürzer als das Opioid, die Atemdepression kann wiederkehren",
      "C": "Naloxon wird im Körper zum Opioid umgewandelt",
      "D": "Naloxon hemmt den Abbau des Opioids in der Leber"
    },
    "answer": "B",
    "explanation": "Naloxon hat eine Halbwertszeit von etwa ein bis zwei Stunden und wirkt kürzer als manche Opioide. Es kann zum Wiederauftreten der Atemdepression kommen, daher sind Überwachung und eventuell Nachdosierung nötig.",
    "id": 978
  },
  {
    "domain": "toxikologie",
    "question": "Welches Antidot wird bei einer reinen Benzodiazepin-Vergiftung mit Atemdepression eingesetzt, und worauf ist zu achten?",
    "options": {
      "A": "Naloxon, das bei Benzodiazepinen Entzugskrämpfe sicher verhindert",
      "B": "Atropin, das die Pupillen enger stellt und die Atmung stärkt",
      "C": "Acetylcystein, dessen Leberwerte zu kontrollieren sind",
      "D": "Flumazenil, das bei Langzeitanwendung Entzugskrämpfe auslösen kann"
    },
    "answer": "D",
    "explanation": "Flumazenil antagonisiert Benzodiazepine am GABA-A-Rezeptor. Bei abhängigen Patienten oder gemischten Intoxikationen mit krampfauslösenden Stoffen kann es Krämpfe provozieren. Es wird daher mit Vorsicht angewendet.",
    "id": 979
  },
  {
    "domain": "toxikologie",
    "question": "Welche Behandlung ist bei Vergiftung mit Methanol oder Ethylenglykol sinnvoll?",
    "options": {
      "A": "Acetylcystein, das die Alkoholdehydrogenase aktiviert",
      "B": "Naloxon, das die Methanolbildung hemmt",
      "C": "Fomepizol, das die Alkoholdehydrogenase hemmt",
      "D": "Vitamin K, das die Ausscheidung beschleunigt"
    },
    "answer": "C",
    "explanation": "Methanol und Ethylenglykol sind selbst weniger giftig, ihre Metaboliten (Ameisensäure bzw. Oxalsäure) verursachen den Schaden. Fomepizol oder Ethanol hemmen die Alkoholdehydrogenase und verhindern die Bildung der Metaboliten.",
    "id": 980
  },
  {
    "domain": "toxikologie",
    "question": "Welche Folge hat die Methanolvergiftung typischerweise?",
    "options": {
      "A": "Leberzellnekrose durch Glutathionmangel mit Gerinnungsstörung",
      "B": "Sehstörungen bis zur Erblindung und metabolische Azidose",
      "C": "Atemdepression mit Miosis",
      "D": "Methämoglobinämie mit Zyanose"
    },
    "answer": "B",
    "explanation": "Ameisensäure hemmt die Cytochrom-c-Oxidase und schädigt den Sehnerv. Das führt zu Sehstörungen und zu einer Azidose mit Anionenlücke. Leberschaden ist typisch für Paracetamol, Miosis für Opioide.",
    "id": 981
  },
  {
    "domain": "toxikologie",
    "question": "Welche Maßnahme steht bei Kohlenmonoxidvergiftung im Vordergrund?",
    "options": {
      "A": "Hochdosierte Sauerstoffgabe, notfalls hyperbar",
      "B": "Gabe von Acetylcystein intravenös zur Bindung des Gases",
      "C": "Gabe von Naloxon intravenös zur Verdrängung des Gases",
      "D": "Gabe von Protamin zur Bindung des Gases"
    },
    "answer": "A",
    "explanation": "CO bindet etwa 200- bis 250-fach stärker an Hämoglobin als Sauerstoff. Hochdosierter Sauerstoff verkürzt die Halbwertszeit von COHb. Acetylcystein, Naloxon und Protamin spielen keine Rolle.",
    "id": 982
  },
  {
    "domain": "toxikologie",
    "question": "Warum kann die Pulsoxymetrie bei Kohlenmonoxidvergiftung trügerisch sein?",
    "options": {
      "A": "Das Gerät misst bei CO zu niedrige Werte, weil Kohlenmonoxid Licht absorbiert",
      "B": "Carboxyhämoglobin wird wie Oxyhämoglobin gemessen, der Wert wirkt normal",
      "C": "Das Gerät funktioniert bei Gasen nicht",
      "D": "Das Gerät zeigt bei CO regelmäßig 100 Prozent an"
    },
    "answer": "B",
    "explanation": "Die Pulsoxymetrie unterscheidet COHb und O2Hb nicht zuverlässig. Daher liegt die gemessene Sättigung oft im Normbereich, obwohl ein Großteil des Hämoglobins CO-belegt ist. Eine Co-Oximetrie ist nötig.",
    "id": 983
  },
  {
    "domain": "toxikologie",
    "question": "Eine Familie erkrankt 8 bis 12 Stunden nach einem Pilzgericht mit Erbrechen und Durchfall, nach Besserung steigen die Leberwerte. Woran ist am ehesten zu denken?",
    "options": {
      "A": "An eine Vergiftung durch den Fliegenpilz mit Muscarin und frühem Beginn",
      "B": "An eine Vergiftung durch den Pantherpilz mit Ibotensäure",
      "C": "An den Grünen Knollenblätterpilz mit Amatoxinen",
      "D": "An eine Magenverstimmung ohne Giftwirkung"
    },
    "answer": "C",
    "explanation": "Amatoxine hemmen die RNA-Polymerase II und schädigen Leber und Niere. Die lange Latenz von 6 bis 24 Stunden ist typisch. Muscarin-Pilze lösen Beschwerden früher aus. Die Behandlung umfasst Aktivkohle, Flüssigkeit und gegebenenfalls Silibinin.",
    "id": 984
  },
  {
    "domain": "toxikologie",
    "question": "Bei einer Vergiftung mit einem Organophosphat-Insektizid zeigen sich Miosis, Speichelfluss und Bradykardie. Welche Therapie ist angezeigt?",
    "options": {
      "A": "Naloxon und Flumazenil zur Aufhebung der Wirkung",
      "B": "Protamin und Vitamin K",
      "C": "Acetylcystein und Deferoxamin",
      "D": "Atropin und ein Oxim wie Obidoxim"
    },
    "answer": "D",
    "explanation": "Organophosphate hemmen irreversibel die Acetylcholinesterase und führen zu einem cholinergen Syndrom. Atropin blockiert die muskarinergen Wirkungen, Oxime reaktivieren die Cholinesterase, solange die Bindung noch nicht gealtert ist.",
    "id": 985
  },
  {
    "domain": "toxikologie",
    "question": "Welches Antidot wird bei Cyanid-Vergiftung, zum Beispiel nach Rauchgas, verwendet?",
    "options": {
      "A": "Hydroxocobalamin, das Cyanid bindet",
      "B": "Atropin, das Cyanid blockiert",
      "C": "Naloxon, das Cyanid abbaut",
      "D": "Vitamin K, das Cyanid ausleitet"
    },
    "answer": "A",
    "explanation": "Hydroxocobalamin bindet Cyanid zu Cyanocobalamin, das über den Urin ausgeschieden wird. Alternativ kommen Natriumthiosulfat oder 4-DMAP in Betracht.",
    "id": 986
  },
  {
    "domain": "toxikologie",
    "question": "Welches Antidot hebt die Wirkung von unfraktioniertem Heparin auf?",
    "options": {
      "A": "Vitamin K",
      "B": "Protamin",
      "C": "Idarucizumab",
      "D": "Fomepizol"
    },
    "answer": "B",
    "explanation": "Protamin ist ein basisches Protein, das das saure Heparin neutralisiert. Vitamin K wirkt bei Cumarinen, Idarucizumab bei Dabigatran, Fomepizol bei Alkoholvergiftungen.",
    "id": 987
  },
  {
    "domain": "toxikologie",
    "question": "Ein Patient unter Phenprocoumon blutet nach einer Überdosierung. Was ist die kausale Antidot-Therapie?",
    "options": {
      "A": "Protamin als Standardantidot bei oralen Antikoagulanzien",
      "B": "Naloxon zur Aufhebung der Antikoagulation",
      "C": "Atropin zur Hemmung der Gerinnungsfaktoren",
      "D": "Vitamin K, bei schweren Blutungen zusätzlich PPSB"
    },
    "answer": "D",
    "explanation": "Cumarine hemmen die Vitamin-K-abhängige Synthese der Faktoren II, VII, IX, X. Vitamin K stellt sie nach Stunden wieder her, bei akuter Blutung wird schneller PPSB gegeben.",
    "id": 988
  },
  {
    "domain": "toxikologie",
    "question": "Welches Antidot ist für den direkten Thrombininhibitor Dabigatran zugelassen?",
    "options": {
      "A": "Idarucizumab",
      "B": "Protamin",
      "C": "Vitamin K",
      "D": "Acetylcystein"
    },
    "answer": "A",
    "explanation": "Idarucizumab ist ein Antikörperfragment, das Dabigatran spezifisch bindet. Protamin und Vitamin K wirken bei Heparin und Cumarinen.",
    "id": 989
  },
  {
    "domain": "toxikologie",
    "question": "Welches Mittel wird bei schwerer Methämoglobinämie eingesetzt, und welche Einschränkung gilt?",
    "options": {
      "A": "Acetylcystein, das bei Niereninsuffizienz unwirksam und gefährlich ist",
      "B": "Naloxon, das bei Opioidabhängigkeit unwirksam ist",
      "C": "Methylenblau, bei G6PD-Mangel unwirksam und gefährlich",
      "D": "Flumazenil, das bei Epilepsie unwirksam ist"
    },
    "answer": "C",
    "explanation": "Methylenblau reduziert Methämoglobin über NADPH-abhängige Systeme. Bei G6PD-Mangel fehlt NADPH, die Wirkung bleibt aus und es droht eine Hämolyse.",
    "id": 990
  },
  {
    "domain": "toxikologie",
    "question": "Wie wird bei einer ausgeprägten Salicylatvergiftung die Elimination gefördert?",
    "options": {
      "A": "Durch Ansäuern des Urins mit Ascorbinsäure und Flüssigkeitszufuhr",
      "B": "Durch Gabe von Naloxon",
      "C": "Durch Beschränkung der Flüssigkeitszufuhr",
      "D": "Durch Alkalisierung des Urins mit Natriumhydrogencarbonat"
    },
    "answer": "D",
    "explanation": "Salicylsäure ist eine schwache Säure. Im alkalischen Urin liegt sie ionisiert vor und wird kaum rückresorbiert. Ansäuern würde die Rückresorption erhöhen und ist falsch.",
    "id": 991
  },
  {
    "domain": "toxikologie",
    "question": "Wann ist die Gabe von medizinischer Kohle bei akuter Vergiftung nicht sinnvoll oder kontraindiziert?",
    "options": {
      "A": "Bei Vergiftungen mit Paracetamol innerhalb der ersten Stunde nach Einnahme",
      "B": "Bei Vergiftungen mit Digoxin innerhalb der ersten Stunde nach Einnahme",
      "C": "Bei Säuren oder Laugen und bei Bewusstseinsstörung ohne gesicherte Atemwege",
      "D": "Bei Vergiftungen mit Carbamazepin innerhalb der ersten Stunde nach Einnahme"
    },
    "answer": "C",
    "explanation": "Aktivkohle bindet viele Wirkstoffe, bei Ätzmitteln verdeckt sie die Endoskopie, bei Bewusstseinsstörung droht Aspiration. Für Paracetamol, Digoxin und Carbamazepin ist sie in der ersten Stunde sinnvoll.",
    "id": 992
  },
  {
    "domain": "toxikologie",
    "question": "Ein Kind hat Geschirrspülmittel getrunken. Von welcher Maßnahme wird abgeraten?",
    "options": {
      "A": "Auslösen von Erbrechen wegen der Aspiration von Schaum",
      "B": "Gabe von Simeticon als Entschäumer",
      "C": "Anruf beim Giftinformationszentrum und Befolgen der Hinweise",
      "D": "Mundspülung mit Wasser"
    },
    "answer": "A",
    "explanation": "Tenside bilden Schaum, der beim Erbrechen aspiriert werden kann. Der Giftnotruf wird kontaktiert, Simeticon kann als Entschäumer gegeben werden.",
    "id": 993
  },
  {
    "domain": "toxikologie",
    "question": "Wer berät Ärzte und Laien bei Vergiftungen rund um die Uhr?",
    "options": {
      "A": "Die Bundesapothekerkammer mit einer bundesweiten Servicenummer",
      "B": "Das Giftinformationszentrum, hier der Giftnotruf Berlin unter 030 19240",
      "C": "Das Robert Koch-Institut als Beratungsstelle für Vergiftungen",
      "D": "Die kassenärztliche Vereinigung mit dem Bereitschaftsdienst"
    },
    "answer": "B",
    "explanation": "Giftinformationszentren geben telefonisch Auskunft zu Substanzen, Mengen und Maßnahmen. Für Berlin und Brandenburg ist der Giftnotruf Berlin unter 030 19240 zuständig.",
    "id": 994
  },
  {
    "domain": "toxikologie",
    "question": "Welche Maßnahme gehört bei einer Vergiftung mit trizyklischen Antidepressiva mit verbreitertem QRS-Komplex zur Therapie?",
    "options": {
      "A": "Naloxon zur Aufhebung der Antagonisierung am Opioidrezeptor",
      "B": "Natriumhydrogencarbonat bei Natriumkanalblockade",
      "C": "Atropin als alleiniges Antidot gegen die Kardiotoxizität",
      "D": "Protamin zur Bindung des Wirkstoffs"
    },
    "answer": "B",
    "explanation": "Trizyklika blockieren Natriumkanäle, was den QRS verbreitert. Natriumbicarbonat erhöht Natrium und pH und verbessert die Leitung. Die anticholinerge Wirkung wird symptomatisch behandelt.",
    "id": 995
  },
  {
    "domain": "toxikologie",
    "question": "Welche Therapie ist bei schwerer Lithiumintoxikation mit neurologischen Symptomen und stark erhöhtem Spiegel angezeigt?",
    "options": {
      "A": "Gabe von Naloxon als Antidot bei Lithium",
      "B": "Gabe von Hydroxocobalamin als Antidot bei Lithium",
      "C": "Hämodialyse zur Entfernung von Lithium",
      "D": "Gabe von Fomepizol als Antidot bei Lithium"
    },
    "answer": "C",
    "explanation": "Lithium wird renal ausgeschieden und ist gut dialysierbar. Bei schwerer Intoxikation mit Krampfneigung oder Niereninsuffizienz ist Hämodialyse die wirksamste Maßnahme.",
    "id": 996
  },
  {
    "domain": "toxikologie",
    "question": "Ein Patient hat Pilze der Gattung Risspilz gegessen und zeigt Schwitzen, Speichelfluss und Bradykardie. Was liegt vor und was hilft?",
    "options": {
      "A": "Ein anticholinerges Syndrom, das mit Atropin behandelt wird",
      "B": "Ein Amatoxin-Syndrom, das mit Atropin behandelt wird",
      "C": "Ein Serotoninsyndrom, das mit Naloxon behandelt wird",
      "D": "Ein Muscarin-Syndrom, das mit Atropin behandelt wird"
    },
    "answer": "D",
    "explanation": "Risspilze und Trichterlinge enthalten Muscarin und lösen cholinerge Symptome aus. Atropin blockiert die muskarinergen Rezeptoren. Ein anticholinerges Syndrom zeigt trockene Haut und Tachykardie.",
    "id": 997
  },
  {
    "domain": "toxikologie",
    "question": "Ein Patient nach Einnahme von Pflanzen mit Atropin zeigt Tachykardie, trockene gerötete Haut und weite Pupillen. Welches Antidot kann bei schwerer Ausprägung eingesetzt werden?",
    "options": {
      "A": "Physostigmin als Cholinesterasehemmer",
      "B": "Atropin zur Verstärkung der Wirkung",
      "C": "Naloxon zur Aufhebung des Syndroms",
      "D": "Flumazenil zur Dämpfung der Erregung"
    },
    "answer": "A",
    "explanation": "Das anticholinerge Syndrom entsteht durch Blockade der Muskarinrezeptoren. Physostigmin erhöht Acetylcholin und hebt die Wirkung auf. Es wird wegen der Nebenwirkungen nur bei schwerer Ausprägung genutzt.",
    "id": 998
  },
  {
    "domain": "toxikologie",
    "question": "Ein Patient hat Frostschutzmittel mit Ethylenglykol getrunken. Welcher Befund ist typisch?",
    "options": {
      "A": "Metabolische Azidose und Calciumoxalat-Kristalle im Urin",
      "B": "Methämoglobinämie mit Zyanose und schokoladenbraunem Blut",
      "C": "Hyperkaliämie durch Digitalis",
      "D": "Leberzellnekrose durch Glutathionmangel"
    },
    "answer": "A",
    "explanation": "Ethylenglykol wird zu Oxalsäure verstoffwechselt, die mit Calcium unlösliche Kristalle bildet und die Niere schädigt. Fomepizol hemmt die Bildung der Metaboliten.",
    "id": 999
  },
  {
    "domain": "toxikologie",
    "question": "Was beschreibt der LD50-Wert?",
    "options": {
      "A": "Die Dosis, bei der die Hälfte des Wirkstoffs ausgeschieden ist",
      "B": "Die Dosis, bei der die Hälfte der Versuchstiere in einem Test stirbt",
      "C": "Die Dosis, die bei der Hälfte der Patienten wirksam ist",
      "D": "Die Dosis, die nach 50 Tagen noch wirksam ist"
    },
    "answer": "B",
    "explanation": "Die LD50 ist ein Maß der akuten Toxizität im Tierversuch. Die Dosis, die bei der Hälfte wirksam ist, heißt ED50. Die Halbwertszeit beschreibt dagegen die Ausscheidung.",
    "id": 1000
  }
];
