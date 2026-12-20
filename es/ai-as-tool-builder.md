---
layout: tool-builder
essay_locale: es
lang: es
text_direction: ltr
permalink: /es/ai-as-tool-builder/
title: De la IA que resuelve problemas a la IA que crea herramientas – Cómo los grandes modelos generan pequeños modelos especializados
description: Yuntian Deng explica cómo preentrenar modelos para que generen otros modelos y cómo crear programas neuronales reutilizables en lenguaje natural con Program-as-Weights.
read_more: Leer el artículo completo
date_label: 5 de junio de 2026
original_en: Original en inglés
original_x: Artículo original en X
date: 2026-12-20
last_modified_at: 2026-12-20
author: Yuntian Deng
og_type: article
helper: false
---

Imagina que en el futuro existe «SoftwareGPT».

Compras un robot nuevo para limpiar la casa. Haces unas fotos de las habitaciones. Le das unas cuantas instrucciones, como que evite los cables de aquel rincón.

Entonces SoftwareGPT genera un programa neuronal de 20 MB.

Lo cargas en el robot.

Y listo. Ahora el robot te deja la casa impecable sin volver a consultar jamás a un gran modelo en la nube.

Estamos entrando en ese futuro.

## De la IA que resuelve problemas a la IA que crea herramientas

Hoy usamos la IA sobre todo para resolver problemas.

Le haces una pregunta y te da una respuesta.

Pero muchas tareas no se reducen a una pregunta puntual.

Son rutinas que **se repiten**.

Un robot de limpieza no limpia tu casa una sola vez. La limpia todos los días.

Precisamente para eso se inventó el software tradicional.

Cuando una tarea se repite, no queremos resolverla desde cero cada vez. Queremos una herramienta que podamos reutilizar.

Creo que la IA debería hacer lo mismo, pero con **modelos** en lugar de código.

## Usar la IA para compilar tareas en programas neuronales reutilizables

En vez de pedirle a un modelo gigantesco que resuelva la misma tarea una y otra vez, le pedimos **una sola vez** que compile un pequeño modelo neuronal especializado que se encargue de esa tarea para siempre.

El modelo que genera es el programa neuronal, una nueva forma de software.

Y cuando hablo de software, no me refiero a código. Me refiero a modelos.

## ¿Acaso no usamos ya la IA para crear software?

Ya usamos la IA para generar código. Pero el resultado sigue siendo código tradicional que se ejecuta dentro de la misma arquitectura de software de siempre.

En el futuro que describo, lo que obtenemos ya no es código.

Es un modelo, un programa neuronal.

## ¿Cómo es ese futuro?

Todos los dispositivos incorporan la IA desde su diseño.

Tu portátil, tu teléfono, tu coche, tu nevera y tu robot de limpieza pueden ejecutar programas neuronales igual que el hardware actual ejecuta programas binarios.

De hecho, los programas neuronales podrían llegar a ser aún más universales que el software tradicional. Las operaciones de fondo son, en su mayoría, multiplicaciones de matrices y funciones no lineales. Se acabó aquello de «esta aplicación ya no funciona porque el nuevo Mac dejó de admitir programas de 32 bits».

No tienes que consultar al gran modelo en la nube cada vez.

No hace falta que una empresa tenga acceso a tus datos privados para siempre.

Tampoco necesitas que tu nevera gane una medalla de oro en matemáticas o recite a Shakespeare.

Compilas el programa neuronal una vez y lo ejecutas tantas veces como quieras.

Volvamos al robot de limpieza. El gran modelo SoftwareGPT puede estar en la nube y entender cómo son muchos tipos de viviendas y qué requisitos de limpieza tiene cada una. Pero el modelo que genera para tu robot solo necesita conocer tu casa.

Si más adelante cambias los muebles del salón, basta con pedírselo a SoftwareGPT.

«Estos son los cambios. Por favor, actualiza el software de mi robot».

El software neuronal recibe un parche, igual que el software de siempre.

## ¿Por qué no ejecutar un pequeño modelo preentrenado en tu propio dispositivo?

Un modelo pequeño de propósito general tiene que comprimir el mundo entero. No puede ser un experto en **tu** casa.

Un programa neuronal especializado dedica **toda** su capacidad justo a lo que te importa.

Los prompts por sí solos no bastan para especializar un modelo. Solo pueden sacar a la luz lo que ya está latente en él.

El ajuste fino requiere datos que la mayoría de los usuarios no quieren recopilar por su cuenta.

## ¿Por qué no generar código?

En la práctica, hay tareas que no se pueden resolver con código. Reconocer el cable del rincón o entender si un mensaje es urgente son tareas de límites difusos por naturaleza. Expresarlas en código resulta difícil y a veces imposible.

Desde el punto de vista técnico, es difícil entrenar un modelo de extremo a extremo para que genere tokens discretos de código. La generación de pesos continuos es diferenciable. Eso nos permite entrenar de verdad un compilador para que cree herramientas, igual que entrenamos modelos para que resuelvan problemas.

Desde el punto de vista filosófico, los lenguajes de programación se inventaron para los humanos. Si una máquina crea el programa y otra lo ejecuta, ¿por qué obligarlas a pasar por un lenguaje humano? Basta con generar los pesos directamente.

## ¿Qué necesitamos para llegar ahí?

Con el paradigma de entrenamiento actual, enseñamos a los modelos sobre todo a resolver problemas.

Entrenamos a ChatGPT para que dé la respuesta correcta a la pregunta que recibe.

Pero si queremos que la IA cree herramientas, necesitamos un nuevo paradigma de entrenamiento.

Deberíamos preentrenar modelos para que produzcan otros modelos que respondan a las preguntas.

Hoy el objetivo es responder a la pregunta «Dada esta entrada, ¿cuál es la salida correcta?».

La pregunta pasa a ser «Dada esta tarea, ¿qué modelo debo generar para que produzca la salida correcta para cualquier entrada?».

## Esto es lo que estamos construyendo con ProgramAsWeights

Entrenamos un compilador que convierte descripciones en lenguaje natural en programas neuronales.

Por ejemplo, le pides «Escríbeme una función que determine si un mensaje es urgente».

El compilador genera un programa neuronal que se ejecuta en tu dispositivo y que supera por un amplísimo margen los resultados que se obtienen al darle un prompt a un modelo del mismo tamaño.

Ya hemos publicado ejemplos que puedes probar. Todos se ejecutan en la CPU de tu dispositivo.

1. El asistente de mi página personal ([yuntiandeng.com/#ask](https://yuntiandeng.com/#ask))

2. Un avatar en 3D que puedes controlar con instrucciones en lenguaje natural ([programasweights.com/avatar](https://programasweights.com/avatar))

3. Un juego en el que un extraterrestre tiene que adivinar tu palabra secreta a partir de las pistas que le das ([programasweights.com/alien](https://programasweights.com/alien))

## De consumidores a creadores de software

Con la web pasamos de consumir contenido a crearlo.

La IA está a punto de hacer lo mismo con el software.

En el futuro, la gente común y corriente ya no se limitará a comprar software creado por empresas.

Compilaremos nuestro propio software, en lenguaje natural, para las tareas que se repiten en nuestro día a día.

La web hizo de cada uno de nosotros un creador de contenido.

La IA hará de cada uno de nosotros un creador de software.

---

## Investigación sobre Program-as-Weights

[Program-as-Weights: A Programming Paradigm for Fuzzy Functions](https://arxiv.org/abs/2607.02512), de Wentao Zhang, Liliana Hotsko, Woojeong Kim, Pengyu Nie, Stuart Shieber y Yuntian Deng. NeurIPS 2026. Primera publicación el 2 de julio de 2026.

PAW introduce la programación con funciones difusas y la interfaz entre el compilador y el intérprete para crear programas neuronales reutilizables que se ejecutan en el propio dispositivo. Descubre [cómo PAW crea y ejecuta herramientas neuronales](https://programasweights.com/research/ai-as-tool-builder/), consulta el [resumen de la investigación](https://programasweights.com/research/) o [descarga la referencia del artículo en formato BibTeX](https://programasweights.com/reading-list/papers/2607.02512/citation.bib).
