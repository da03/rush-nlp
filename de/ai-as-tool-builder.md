---
layout: tool-builder
essay_locale: de
lang: de
text_direction: ltr
permalink: /de/ai-as-tool-builder/
title: KI wird vom Problemlöser zum Werkzeugentwickler – Wie große Modelle kleine, spezialisierte Modelle erzeugen
description: Yuntian Deng erklärt, wie man Modelle darauf vortrainiert, andere Modelle zu erzeugen, und wie mit Program-as-Weights aus natürlicher Sprache wiederverwendbare neuronale Programme entstehen.
read_more: Den ganzen Artikel lesen
date_label: 5. Juni 2026
original_en: Englisches Original
original_x: Originalbeitrag auf X
date: 2026-12-20
last_modified_at: 2026-12-20
author: Yuntian Deng
og_type: article
helper: false
---

Stellen Sie sich vor, in Zukunft gäbe es ein „SoftwareGPT“.

Sie kaufen sich einen neuen Putzroboter. Sie machen ein paar Fotos von Ihren Zimmern. Sie geben ein paar Regeln vor, etwa dass der Roboter um die Kabel dort in der Ecke herumfahren soll.

Dann erzeugt SoftwareGPT ein 20 MB großes neuronales Programm.

Sie laden es auf Ihren Roboter.

Das war’s. Der Roboter putzt Ihr Zuhause jetzt perfekt, ohne je wieder ein großes Modell in der Cloud aufrufen zu müssen.

Diese Zukunft beginnt gerade.

## Wenn KI vom Problemlöser zum Werkzeugentwickler wird

Heute nutzen wir KI vor allem, um Probleme zu lösen.

Sie stellen eine Frage, die KI gibt eine Antwort.

Doch viele Aufgaben sind mit einer einzigen Frage nicht erledigt.

Es sind Routinen, die sich **wiederholen**.

Ein Putzroboter putzt Ihre Wohnung nicht nur einmal. Er putzt sie jeden Tag.

Genau dafür wurde herkömmliche Software erfunden.

Wenn sich eine Aufgabe wiederholt, wollen wir das Problem nicht jedes Mal von Grund auf neu lösen. Wir wollen ein Werkzeug, das wir immer wieder verwenden können.

Ich finde, mit KI sollten wir es genauso machen, nur mit **Modellen** anstelle von Code.

## Mit KI Aufgaben in wiederverwendbare neuronale Programme kompilieren

Statt ein riesiges Modell immer wieder mit derselben Aufgabe zu betrauen, bitten wir es **ein einziges Mal**, ein kleines, spezialisiertes neuronales Modell zu kompilieren, das diese Aufgabe für immer übernimmt.

Das erzeugte Modell ist das neuronale Programm, eine neue Form von Software.

Und wenn ich von Software spreche, meine ich keinen Code. Ich meine Modelle.

## Entwickeln wir nicht längst Software mit KI?

Wir nutzen KI schon heute, um Code zu erzeugen. Das Ergebnis ist aber immer noch herkömmlicher Code, der auf dem gewohnten Softwarestack läuft.

In der Zukunft, die ich beschreibe, kommt dabei kein Code mehr heraus.

Es entsteht ein Modell, ein neuronales Programm.

## Wie sieht diese Zukunft aus?

Jedes Gerät ist von Grund auf für KI ausgelegt.

Ihr Laptop, Ihr Handy, Ihr Auto, Ihr Kühlschrank und Ihr Putzroboter können alle neuronale Programme ausführen, so wie heutige Hardware Binärprogramme ausführt.

Neuronale Programme könnten sogar noch universeller einsetzbar sein als herkömmliche Software. Im Kern geht es vor allem um Matrixmultiplikationen und nichtlineare Funktionen. Sätze wie „Diese App läuft nicht mehr, weil der neue Mac keine 32-Bit-Programme mehr unterstützt“ gehören der Vergangenheit an.

Sie müssen nicht jedes Mal das große Modell in der Cloud fragen.

Sie müssen keinem Unternehmen auf Dauer Zugriff auf Ihre privaten Daten geben.

Ihr Kühlschrank muss weder eine Goldmedaille in Mathematik gewinnen noch Shakespeare rezitieren können.

Sie kompilieren ein neuronales Programm einmal und führen es dann beliebig oft aus.

Zurück zum Putzroboter. Das große SoftwareGPT kann in der Cloud laufen und sich mit ganz unterschiedlichen Wohnungen und den jeweiligen Anforderungen an die Reinigung auskennen. Das Modell, das es für Ihren Roboter erzeugt, muss sich aber nur bei Ihnen zu Hause auskennen.

Wenn Sie später Ihr Wohnzimmer neu einrichten, sagen Sie es einfach SoftwareGPT.

„Hier sehen Sie, was sich geändert hat. Bitte aktualisieren Sie die Software meines Roboters.“

Die neuronale Software bekommt ein Update, genau wie herkömmliche Software.

## Warum nicht einfach ein kleines vortrainiertes Modell lokal ausführen?

Ein kleines Allzweckmodell muss die ganze Welt komprimieren. Es kann sich unmöglich ausgerechnet in **Ihrer** Wohnung perfekt auskennen.

Ein spezialisiertes neuronales Programm setzt seine **gesamte** Kapazität genau für das ein, was Ihnen wichtig ist.

Prompts allein reichen für die Spezialisierung nicht aus. Sie können nur zum Vorschein bringen, was bereits im Modell angelegt ist.

Für das Feintuning braucht man Daten, die die meisten Nutzer nicht selbst erheben wollen.

## Warum nicht stattdessen Code erzeugen?

In der Praxis lässt sich nicht jede Aufgabe mit Code lösen. Das Kabel in der Ecke erkennen, einschätzen, ob eine Nachricht dringend ist – bei solchen Aufgaben sind die Grenzen von Natur aus unscharf. Sie in Code auszudrücken ist mühsam, wenn nicht gar unmöglich.

Aus technischer Sicht ist es schwierig, ein Modell durchgängig darauf zu trainieren, diskrete Code-Tokens zu erzeugen. Die Erzeugung kontinuierlicher Gewichte ist differenzierbar. Damit können wir tatsächlich einen Compiler darauf trainieren, Werkzeuge zu entwickeln, so wie wir Modelle darauf trainieren, Probleme zu lösen.

Aus philosophischer Sicht haben wir Programmiersprachen für Menschen erfunden. Wenn eine Maschine das Programm erstellt und eine Maschine es ausführt, warum dann den Umweg über eine menschliche Sprache nehmen? Geben wir doch gleich die Gewichte aus.

## Was brauchen wir dafür?

Mit unserem heutigen Trainingsparadigma bilden wir vor allem Problemlöser aus.

Wir trainieren ChatGPT darauf, zu einer vorgegebenen Frage die richtige Antwort zu liefern.

Damit KI zum Werkzeugentwickler wird, brauchen wir ein neues Trainingsparadigma.

Wir sollten Modelle darauf vortrainieren, andere Modelle zu erzeugen, die Fragen beantworten.

Bisher fragen wir uns „Was ist für diese Eingabe die richtige Ausgabe?“

Künftig fragen wir uns „Welches Modell muss ich für diese Aufgabe erzeugen, damit es für jede beliebige Eingabe die richtige Ausgabe liefert?“

## Genau daran arbeiten wir mit ProgramAsWeights

Wir haben einen Compiler trainiert, der Beschreibungen in natürlicher Sprache in neuronale Programme übersetzt.

„Schreib mir eine Funktion, die eine Nachricht als dringend oder nicht dringend einstuft“ wäre zum Beispiel eine solche Beschreibung.

Der Compiler erzeugt dann ein neuronales Programm, das lokal läuft und um Längen besser abschneidet als ein gleich großes Modell, dem man einen Prompt gibt.

Drei konkrete Anwendungen können Sie schon heute ausprobieren. Alle laufen auf der CPU Ihres Geräts.

1. Der Assistent auf meiner persönlichen Website ([yuntiandeng.com/#ask](https://yuntiandeng.com/#ask))

2. Ein 3D-Avatar, den Sie mit Anweisungen in natürlicher Sprache steuern können ([programasweights.com/avatar](https://programasweights.com/avatar))

3. Ein Ratespiel, bei dem ein Außerirdischer anhand Ihrer Hinweise Ihr geheimes Wort erraten muss ([programasweights.com/alien](https://programasweights.com/alien))

## Von Softwarekonsumenten zu Softwareentwicklern

Durch das Web sind wir von Konsumenten zu Produzenten von Inhalten geworden.

Mit Software wird die KI bald dasselbe machen.

In Zukunft werden ganz normale Menschen nicht mehr bloß Software kaufen, die Unternehmen entwickelt haben.

Wir werden unsere eigene Software in natürlicher Sprache kompilieren, für die wiederkehrenden Aufgaben in unserem Alltag.

Dank des Webs erstellt jeder selbst Inhalte.

Dank der KI wird jeder selbst Software entwickeln.

---

## Forschung zu Program-as-Weights

[Program-as-Weights: A Programming Paradigm for Fuzzy Functions](https://arxiv.org/abs/2607.02512) von Wentao Zhang, Liliana Hotsko, Woojeong Kim, Pengyu Nie, Stuart Shieber und Yuntian Deng. NeurIPS 2026. Erstmals veröffentlicht am 2. Juli 2026.

PAW führt die Programmierung mit unscharfen Funktionen und die Schnittstelle zwischen Compiler und Interpreter ein, mit der sich wiederverwendbare neuronale Programme für die lokale Ausführung erstellen lassen. Lesen Sie, [wie PAW neuronale Werkzeuge erstellt und ausführt](https://programasweights.com/research/ai-as-tool-builder/), sehen Sie sich die [Forschungsübersicht](https://programasweights.com/research/) an oder [laden Sie den BibTeX-Eintrag zum Artikel herunter](https://programasweights.com/reading-list/papers/2607.02512/citation.bib).
