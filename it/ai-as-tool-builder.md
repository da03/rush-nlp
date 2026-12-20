---
layout: tool-builder
essay_locale: it
lang: it
text_direction: ltr
permalink: /it/ai-as-tool-builder/
title: Dall’IA che risolve problemi all’IA che costruisce strumenti – Come i grandi modelli generano piccoli modelli specializzati
description: Yuntian Deng spiega come preaddestrare modelli a produrre altri modelli e come creare programmi neurali riutilizzabili in linguaggio naturale con Program-as-Weights.
read_more: Leggi l’articolo completo
date_label: 5 giugno 2026
original_en: Originale in inglese
original_x: Articolo originale su X
date: 2026-12-20
last_modified_at: 2026-12-20
author: Yuntian Deng
og_type: article
helper: false
---

Immagina un futuro in cui esista «SoftwareGPT».

Compri un nuovo robot per pulire la casa. Scatti qualche foto alle stanze. Gli dai alcune indicazioni, come quella di evitare i cavi in quell’angolo.

A quel punto SoftwareGPT genera un programma neurale da 20 MB.

Lo carichi sul robot.

E il gioco è fatto. Ora il robot ti pulisce la casa alla perfezione senza mai più dover interrogare un grande modello nel cloud.

È questo il futuro in cui stiamo entrando.

## Dall’IA che risolve problemi all’IA che costruisce strumenti

Oggi usiamo l’IA soprattutto per risolvere problemi.

Tu fai una domanda e lei ti dà una risposta.

Ma molti compiti non si esauriscono con una singola domanda.

Sono attività che **si ripetono**.

Un robot per le pulizie non ti pulisce la casa una volta sola. La pulisce tutti i giorni.

È proprio per questo che abbiamo inventato il software tradizionale.

Quando un compito si ripete, non vogliamo ripartire da zero ogni volta. Vogliamo uno strumento che possiamo riutilizzare.

Credo che l’IA debba fare lo stesso, ma con i **modelli** al posto del codice.

## Usare l’IA per compilare compiti in programmi neurali riutilizzabili

Anziché chiedere a un modello gigantesco di svolgere lo stesso compito all’infinito, gli chiediamo **una volta sola** di compilare un piccolo modello neurale specializzato che svolgerà quel compito per sempre.

Il modello così generato è il programma neurale, una nuova forma di software.

E quando parlo di software, non intendo codice. Intendo modelli.

## Ma non usiamo già l’IA per creare software?

Usiamo già l’IA per generare codice. Il risultato, però, è ancora codice tradizionale che gira nel solito ambiente software.

Nel futuro che sto descrivendo, quello che otteniamo non è più codice.

È un modello, un programma neurale.

## Come sarà questo futuro?

Ogni dispositivo nasce con l’IA integrata.

Il portatile, il telefono, l’auto, il frigorifero e il robot per le pulizie potranno tutti eseguire programmi neurali come oggi l’hardware esegue i programmi binari.

Anzi, i programmi neurali potrebbero diventare ancora più universali del software tradizionale. Alla base ci sono soprattutto moltiplicazioni tra matrici e funzioni non lineari. Basta con frasi come «Quest’app non funziona più perché il nuovo Mac non supporta i programmi a 32 bit».

Non devi interrogare ogni volta il grande modello nel cloud.

Non c’è bisogno che un’azienda abbia accesso per sempre ai tuoi dati privati.

Non ti serve un frigorifero che vinca una medaglia d’oro in matematica o reciti Shakespeare.

Compili un programma neurale una volta e poi lo esegui tutte le volte che vuoi.

Torniamo al robot per le pulizie. Il grande modello SoftwareGPT può girare nel cloud e conoscere tanti tipi di case e sapere quali accorgimenti servono per pulirle. Ma al modello che genera per il tuo robot basta conoscere casa tua.

Se un domani cambi l’arredamento del soggiorno, ti basta dirlo a SoftwareGPT.

«Ecco cosa è cambiato. Per favore, aggiorna il software del mio robot.»

Il software neurale si aggiorna proprio come qualsiasi altro software.

## Perché non eseguire direttamente in locale un piccolo modello preaddestrato?

Un piccolo modello generalista deve comprimere il mondo intero. Non può conoscere a menadito proprio casa **tua**.

Un programma neurale specializzato dedica **tutta** la sua capacità esattamente a ciò che ti interessa.

I prompt da soli non bastano a specializzare un modello. Possono solo far emergere ciò che è già latente al suo interno.

Il fine-tuning richiede dati che la maggior parte degli utenti non vuole raccogliere di persona.

## Perché non generare codice?

In pratica, ci sono compiti che il codice non può risolvere. Riconoscere il cavo in quell’angolo o capire se un messaggio è urgente sono compiti dai contorni intrinsecamente sfumati. Esprimerli in codice è faticoso, a volte impossibile.

Dal punto di vista tecnico, è difficile addestrare un modello end-to-end a generare token discreti di codice. La generazione di pesi a valori continui è differenziabile. Possiamo quindi addestrare davvero un compilatore a costruire strumenti, proprio come addestriamo i modelli a risolvere problemi.

Dal punto di vista filosofico, i linguaggi di programmazione sono stati inventati per gli esseri umani. Se a creare il programma e a eseguirlo sono due macchine, perché far passare tutto per un linguaggio umano? Basta produrre direttamente i pesi.

## Cosa ci serve per arrivarci?

Con il paradigma di addestramento attuale, insegniamo ai modelli soprattutto a risolvere problemi.

ChatGPT viene addestrato a dare la risposta giusta alla domanda che riceve.

Ma se vogliamo che l’IA costruisca strumenti, ci serve un nuovo paradigma di addestramento.

Dovremmo preaddestrare modelli a produrre altri modelli che rispondano alle domande.

Oggi l’obiettivo è rispondere alla domanda «Dato questo input, qual è l’output corretto?».

La domanda diventa «Dato questo compito, quale modello devo generare perché produca l’output corretto per qualsiasi input?».

## È quello che stiamo costruendo con ProgramAsWeights

Abbiamo addestrato un compilatore che trasforma descrizioni in linguaggio naturale in programmi neurali.

Per esempio, gli chiedi «Scrivimi una funzione che stabilisca se un messaggio è urgente».

Il compilatore genera un programma neurale che gira in locale e ottiene risultati di gran lunga migliori di quelli che si ottengono dando un prompt a un modello delle stesse dimensioni.

Abbiamo già messo online esempi concreti. Girano tutti sulla CPU del tuo dispositivo.

1. L’assistente del mio sito personale ([yuntiandeng.com/#ask](https://yuntiandeng.com/#ask))

2. Un avatar 3D che puoi controllare con istruzioni in linguaggio naturale ([programasweights.com/avatar](https://programasweights.com/avatar))

3. Un gioco in cui un alieno deve indovinare la tua parola segreta a partire dagli indizi che gli dai ([programasweights.com/alien](https://programasweights.com/alien))

## Da consumatori a creatori di software

Il web ci ha trasformati da consumatori di contenuti in creatori di contenuti.

L’IA sta per fare lo stesso con il software.

In futuro le persone comuni non si limiteranno a comprare software sviluppato dalle aziende.

Compileremo il nostro software in linguaggio naturale per le attività che si ripetono nella vita di tutti i giorni.

Il web ha fatto di ciascuno di noi un creatore di contenuti.

L’IA farà di ciascuno di noi un creatore di software.

---

## La ricerca su Program-as-Weights

[Program-as-Weights: A Programming Paradigm for Fuzzy Functions](https://arxiv.org/abs/2607.02512), di Wentao Zhang, Liliana Hotsko, Woojeong Kim, Pengyu Nie, Stuart Shieber e Yuntian Deng. NeurIPS 2026. Pubblicato per la prima volta il 2 luglio 2026.

PAW introduce la programmazione con funzioni fuzzy e l’interfaccia tra compilatore e interprete per creare programmi neurali riutilizzabili da eseguire in locale. Scopri [come PAW costruisce ed esegue strumenti neurali](https://programasweights.com/research/ai-as-tool-builder/), leggi la [panoramica della ricerca](https://programasweights.com/research/) o [scarica la citazione dell’articolo in formato BibTeX](https://programasweights.com/reading-list/papers/2607.02512/citation.bib).
