---
layout: tool-builder
essay_locale: fr
lang: fr
text_direction: ltr
permalink: /fr/ai-as-tool-builder/
title: De l’IA qui résout des problèmes à l’IA qui crée des outils – Comment les grands modèles génèrent de petits modèles spécialisés
description: Yuntian Deng explique comment préentraîner des modèles pour en produire d’autres et comment Program-as-Weights permet de créer en langage naturel des programmes neuronaux réutilisables.
read_more: Lire l’article intégral
date_label: 5 juin 2026
original_en: Original en anglais
original_x: Article original sur X
date: 2026-12-20
last_modified_at: 2026-12-20
author: Yuntian Deng
og_type: article
helper: false
---

Imaginez un futur « SoftwareGPT ».

Vous achetez un nouveau robot ménager. Vous prenez quelques photos des pièces de la maison. Vous lui donnez quelques consignes, par exemple d’éviter les câbles dans ce coin-là.

SoftwareGPT génère alors un programme neuronal de 20 Mo.

Vous l’installez sur votre robot.

Et voilà. Votre robot nettoie désormais votre maison à la perfection sans jamais plus faire appel à un grand modèle dans le cloud.

Ce futur commence aujourd’hui.

## Et si l’IA créait des outils pour résoudre nos problèmes ?

Aujourd’hui, nous nous servons surtout de l’IA pour résoudre des problèmes.

Vous posez une question, elle vous donne une réponse.

Mais bien des tâches ne se résument pas à une question ponctuelle.

Ce sont des tâches que nous **répétons** au quotidien.

Un robot ménager ne nettoie pas votre maison une seule fois. Il le fait tous les jours.

C’est précisément pour cela qu’on a inventé les logiciels classiques.

Quand une tâche se répète, nous n’avons aucune envie de repartir de zéro à chaque fois. Nous voulons un outil réutilisable.

Je pense que l’IA devrait faire pareil, en produisant des **modèles** à la place du code.

## Compiler des tâches en programmes neuronaux réutilisables grâce à l’IA

Au lieu de demander à un modèle géant de s’acquitter sans cesse de la même tâche, nous lui demandons **une seule fois** de compiler un petit modèle neuronal spécialisé qui s’en chargera pour toujours.

Le modèle ainsi généré, c’est le programme neuronal, une nouvelle forme de logiciel.

Et par logiciel, je n’entends pas du code. J’entends des modèles.

## Ne nous servons-nous pas déjà de l’IA pour créer des logiciels ?

Nous utilisons déjà l’IA pour générer du code. Mais le résultat reste du code classique qui s’exécute dans l’environnement logiciel habituel.

Dans l’avenir que je décris, ce qu’on obtient, ce n’est plus du code.

C’est un modèle, un programme neuronal.

## À quoi ressemble cet avenir ?

Chaque appareil intègre l’IA dès sa conception.

Votre ordinateur portable, votre téléphone, votre voiture, votre réfrigérateur et votre robot ménager peuvent tous exécuter des programmes neuronaux comme les machines d’aujourd’hui exécutent des programmes binaires.

Les programmes neuronaux pourraient même devenir plus universels que les logiciels classiques. Les calculs reposent pour l’essentiel sur des multiplications de matrices et des fonctions non linéaires. On n’entendra plus dire « Cette application ne marche plus parce que le nouveau Mac ne prend plus en charge les programmes 32 bits. »

Vous n’avez plus à interroger le grand modèle dans le cloud à chaque fois.

Vous n’avez plus besoin de laisser une entreprise accéder indéfiniment à vos données privées.

Vous n’avez pas besoin que votre réfrigérateur décroche une médaille d’or en maths ou récite du Shakespeare.

Vous compilez un programme neuronal une fois, puis vous l’exécutez autant de fois que vous le voulez.

Reprenons le robot ménager. Le grand modèle SoftwareGPT peut tourner dans le cloud et connaître toutes sortes de logements et de contraintes de nettoyage. Mais le modèle qu’il génère pour votre robot n’a besoin de connaître que votre maison.

Si vous changez les meubles du salon, une phrase à SoftwareGPT suffit.

« Voilà ce qui a changé, mets à jour le logiciel de mon robot, s’il te plaît. »

Le logiciel neuronal reçoit une mise à jour, comme n’importe quel logiciel.

## Pourquoi ne pas simplement exécuter un petit modèle préentraîné en local ?

Un petit modèle généraliste doit condenser le monde entier. Il ne peut pas connaître **votre** maison sur le bout des doigts.

Un programme neuronal spécialisé consacre **toute** sa capacité à ce qui compte précisément pour vous.

Les prompts seuls ne suffisent pas à spécialiser un modèle. Ils ne font que révéler ce qu’il possède déjà à l’état latent.

L’ajustement fin exige des données que la plupart des utilisateurs ne veulent pas recueillir eux-mêmes.

## Pourquoi ne pas générer du code à la place ?

En pratique, le code ne permet pas de résoudre tous les problèmes. Reconnaître le câble dans le coin, comprendre si un message est urgent… Ces tâches sont par nature floues. Les exprimer en code est pénible, voire impossible.

Sur le plan technique, il est difficile d’entraîner un modèle de bout en bout à générer des suites de symboles discrets représentant du code. La génération de poids à valeurs continues est différentiable. Nous pouvons donc vraiment entraîner un compilateur à créer des outils, tout comme nous entraînons des modèles à résoudre des problèmes.

Sur le plan philosophique, les langages de programmation ont été inventés pour les humains. Quand c’est une machine qui crée le programme et une autre qui l’exécute, pourquoi tout faire passer par un langage humain ? Autant produire directement les poids.

## Que faut-il pour y parvenir ?

Avec nos méthodes d’entraînement actuelles, nous formons surtout des modèles à résoudre des problèmes.

On entraîne ChatGPT à donner la bonne réponse à la question qu’on lui pose.

Pour que l’IA se mette à créer des outils, il nous faut changer de paradigme d’entraînement.

Nous devrions préentraîner des modèles à produire d’autres modèles qui répondent aux questions.

Aujourd’hui, l’objectif est de répondre à la question « Pour cette entrée, quelle est la bonne sortie ? »

Demain, la question sera « Pour cette tâche, quel modèle dois-je générer pour qu’il produise la bonne sortie quelle que soit l’entrée ? »

## C’est ce que nous construisons avec ProgramAsWeights

Nous avons entraîné un compilateur à transformer des descriptions en langage naturel en programmes neuronaux.

Vous pouvez par exemple lui demander « Écris-moi une fonction qui détermine si un message est urgent. »

Le compilateur génère alors un programme neuronal qui s’exécute en local et obtient de bien meilleurs résultats qu’un modèle de même taille à qui on donne un prompt.

Nous avons déjà mis en ligne des exemples concrets. Tous tournent sur le processeur (CPU) de votre appareil.

1. L’assistant de mon site personnel ([yuntiandeng.com/#ask](https://yuntiandeng.com/#ask))

2. Un avatar 3D que vous pouvez piloter en lui donnant des consignes en langage naturel ([programasweights.com/avatar](https://programasweights.com/avatar))

3. Un jeu où un extraterrestre doit deviner votre mot secret à partir des indices que vous lui donnez ([programasweights.com/alien](https://programasweights.com/alien))

## De consommateurs à créateurs de logiciels

Avec le Web, nous sommes passés du rôle de consommateurs de contenus à celui de créateurs.

L’IA s’apprête à faire de même pour les logiciels.

Demain, le grand public ne se contentera plus d’acheter des logiciels conçus par des entreprises.

Nous compilerons nos propres logiciels, en langage naturel, pour les tâches répétitives du quotidien.

Le Web a fait de chacun un créateur de contenus.

L’IA fera de chacun un créateur de logiciels.

---

## Nos travaux sur Program-as-Weights

[Program-as-Weights: A Programming Paradigm for Fuzzy Functions](https://arxiv.org/abs/2607.02512), par Wentao Zhang, Liliana Hotsko, Woojeong Kim, Pengyu Nie, Stuart Shieber et Yuntian Deng. NeurIPS 2026. Première mise en ligne le 2 juillet 2026.

PAW introduit la programmation par fonctions floues et l’interface entre compilateur et interpréteur pour créer des programmes neuronaux réutilisables qui s’exécutent en local. Découvrez [comment PAW crée et exécute des outils neuronaux](https://programasweights.com/research/ai-as-tool-builder/), consultez la [présentation des travaux de recherche](https://programasweights.com/research/) ou [téléchargez la référence BibTeX de l’article](https://programasweights.com/reading-list/papers/2607.02512/citation.bib).
