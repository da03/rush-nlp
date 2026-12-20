---
layout: tool-builder
essay_locale: pt-BR
lang: pt-BR
text_direction: ltr
permalink: /pt-br/ai-as-tool-builder/
title: Da IA que resolve problemas à IA que constrói ferramentas – Como grandes modelos geram pequenos modelos especializados
description: Yuntian Deng explica como pré-treinar modelos para gerar outros modelos e como criar programas neurais reutilizáveis em linguagem natural com o Program-as-Weights.
read_more: Ler o artigo completo
date_label: 5 de junho de 2026
original_en: Original em inglês
original_x: Artigo original no X
date: 2026-12-20
last_modified_at: 2026-12-20
author: Yuntian Deng
og_type: article
helper: false
---

Imagine um futuro em que existe o “SoftwareGPT”.

Você compra um robô novo para limpar a casa. Tira algumas fotos dos cômodos. Dá algumas instruções, como evitar os cabos naquele canto.

Aí o SoftwareGPT gera um programa neural de 20 MB.

Você carrega o programa no robô.

E pronto. Agora o robô deixa sua casa impecável sem nunca mais precisar recorrer a um grande modelo na nuvem.

É nesse futuro que estamos entrando.

## Da IA que resolve problemas à IA que constrói ferramentas

Hoje usamos a IA principalmente para resolver problemas.

Você faz uma pergunta e ela dá uma resposta.

Mas muitas tarefas não se resumem a uma pergunta isolada.

São rotinas que **se repetem**.

Um robô de limpeza não limpa sua casa uma única vez. Ele limpa a casa todos os dias.

Foi exatamente para isso que o software tradicional foi inventado.

Quando uma tarefa se repete, não queremos resolver o problema do zero toda vez. Queremos uma ferramenta que possamos reutilizar.

Acredito que a IA deva fazer o mesmo, mas com **modelos** em vez de código.

## Usar a IA para compilar tarefas em programas neurais reutilizáveis

Em vez de pedir a um modelo gigantesco que execute a mesma tarefa repetidamente, pedimos a ele **uma única vez** que compile um pequeno modelo neural especializado que dê conta dessa tarefa para sempre.

O modelo gerado é o programa neural, uma nova forma de software.

E quando falo em software, não estou falando de código. Estou falando de modelos.

## Mas a gente já não usa a IA para criar software?

Já usamos a IA para gerar código. Só que o resultado ainda é código tradicional que roda na mesma pilha de software de sempre.

No futuro que estou descrevendo, o resultado já não é código.

É um modelo, um programa neural.

## Como é esse futuro?

A IA passa a fazer parte de cada dispositivo desde a sua concepção.

Seu notebook, seu celular, seu carro, sua geladeira e seu robô de limpeza podem rodar programas neurais da mesma forma que o hardware de hoje roda arquivos binários.

Na verdade, os programas neurais podem se tornar ainda mais universais que o software tradicional. Por baixo de tudo, a maior parte dos cálculos se resume a multiplicações de matrizes e funções não lineares. Acabou aquela história de “este aplicativo não funciona mais porque o novo Mac deixou de aceitar programas de 32 bits”.

Você não precisa consultar o grande modelo na nuvem toda vez.

Não precisa dar a uma empresa acesso permanente aos seus dados privados.

Nem precisa que sua geladeira ganhe uma medalha de ouro em matemática ou recite Shakespeare.

Você compila um programa neural uma vez e pode executá-lo quantas vezes quiser.

Voltando ao robô de limpeza, o grande modelo SoftwareGPT pode rodar na nuvem e entender como são vários tipos de casa e quais cuidados cada um exige na hora da limpeza. Mas o modelo que ele gera para o seu robô só precisa conhecer a sua casa.

Se depois você trocar os móveis da sala, basta fazer um pedido ao SoftwareGPT.

“Olha o que mudou aqui em casa. Por favor, atualize o software do meu robô.”

O software neural recebe uma atualização, como qualquer outro software.

## Por que não rodar um modelo pequeno já pré-treinado no próprio dispositivo?

Um modelo pequeno de uso geral precisa comprimir o mundo inteiro. Não dá para ele ser especialista na **sua** casa.

Um programa neural especializado dedica **toda** a sua capacidade exatamente ao que importa para você.

Só usar prompts não basta para especializar um modelo. Um prompt só consegue trazer à tona o que já está latente no modelo.

O ajuste fino exige dados que a maioria dos usuários não quer coletar por conta própria.

## Por que não gerar código?

Na prática, nem tudo se resolve com código. Reconhecer o cabo no canto da sala ou entender se uma mensagem é urgente são tarefas que, por natureza, não têm limites bem definidos. É um sufoco tentar expressá-las em código. Às vezes é impossível.

Do ponto de vista técnico, é difícil treinar um modelo de ponta a ponta para gerar tokens discretos de código. Já a geração de pesos contínuos é diferenciável. Isso nos permite de fato treinar um compilador para construir ferramentas, assim como treinamos modelos para resolver problemas.

Do ponto de vista filosófico, as linguagens de programação foram inventadas para os seres humanos. Se quem cria o programa é uma máquina e quem o executa também, por que obrigar tudo a passar por uma linguagem humana? Basta gerar os pesos diretamente.

## Do que precisamos para chegar lá?

Com o paradigma de treinamento atual, ensinamos os modelos principalmente a resolver problemas.

O ChatGPT é treinado para dar a resposta certa à pergunta que recebe.

Mas, se queremos que a IA construa ferramentas, precisamos de um novo paradigma de treinamento.

Devemos pré-treinar modelos para produzir outros modelos que respondam a perguntas.

Hoje, o objetivo é responder à pergunta “Dada esta entrada, qual é a saída correta?”.

A pergunta passa a ser “Dada esta tarefa, que modelo devo gerar para que ele produza a saída correta para qualquer entrada?”.

## É isso que estamos construindo com o ProgramAsWeights

Treinamos um compilador que transforma descrições em linguagem natural em programas neurais.

Por exemplo, você pede “Escreva uma função que classifique uma mensagem como urgente ou não urgente”.

O compilador gera um programa neural que roda localmente e supera por uma margem enorme os resultados que se obtêm ao dar um prompt a um modelo do mesmo tamanho.

Já colocamos no ar exemplos reais. Todos rodam na CPU do seu dispositivo.

1. O assistente do meu site pessoal ([yuntiandeng.com/#ask](https://yuntiandeng.com/#ask))

2. Um avatar 3D que você controla com instruções em linguagem natural ([programasweights.com/avatar](https://programasweights.com/avatar))

3. Um jogo em que um alienígena tenta adivinhar sua palavra secreta a partir das dicas que você dá ([programasweights.com/alien](https://programasweights.com/alien))

## De consumidores a criadores de software

Com a web, passamos de consumidores a criadores de conteúdo.

A IA está prestes a fazer o mesmo com o software.

No futuro, as pessoas comuns vão fazer muito mais do que comprar software desenvolvido por empresas.

Vamos compilar nosso próprio software, em linguagem natural, para as tarefas que se repetem no dia a dia.

A web fez de cada um de nós um criador de conteúdo.

A IA vai fazer de cada um de nós um criador de software.

---

## Pesquisa sobre o Program-as-Weights

[Program-as-Weights: A Programming Paradigm for Fuzzy Functions](https://arxiv.org/abs/2607.02512), de Wentao Zhang, Liliana Hotsko, Woojeong Kim, Pengyu Nie, Stuart Shieber e Yuntian Deng. NeurIPS 2026. Publicado pela primeira vez em 2 de julho de 2026.

O PAW introduz a programação com funções fuzzy e a interface entre compilador e interpretador para criar programas neurais reutilizáveis que rodam localmente. Veja [como o PAW cria e executa ferramentas neurais](https://programasweights.com/research/ai-as-tool-builder/), leia a [visão geral da pesquisa](https://programasweights.com/research/) ou [baixe a referência do artigo em formato BibTeX](https://programasweights.com/reading-list/papers/2607.02512/citation.bib).
