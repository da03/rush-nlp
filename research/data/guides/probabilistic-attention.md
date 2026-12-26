# Attention as a Latent Variable: Modeling a Distribution over Attention

[Latent Alignment and Variational Attention](https://arxiv.org/abs/1807.03756), by Yuntian Deng, Yoon Kim, Justin Chiu, Demi Guo, and Alexander M. Rush, develops attention as an explicit latent variable with variational inference. First released on July 10, 2018 and published at NeurIPS 2018, it models a distribution over where a network attends and integrates predictions over that distribution. Categorical and Dirichlet alignments make this a general approach to modeling attention uncertainty.

## Original research

- Yuntian Deng, Yoon Kim, Justin Chiu, Demi Guo, Alexander M. Rush. [Latent Alignment and Variational Attention](https://arxiv.org/abs/1807.03756). NeurIPS 2018. [Record and citation](https://yuntiandeng.com/research/papers/latentattention2018/#citation).

## Normalized attention weights and a probabilistic model

An attention vector contains nonnegative weights that sum to one. That numerical property does not specify how uncertainty enters the prediction. A deterministic mechanism constructs one context vector from those weights and applies the downstream network once. A latent-variable mechanism defines alternative attention states, predicts under them, and integrates their contributions.

Write the attention state as z and the downstream computation as f. In general, f(E[z]) ≠ E[f(z)]. For a simple illustration, let z be 0 or 2 with equal probability and let f(z) = z². Applying f to the mean gives 1; averaging the two outputs gives 2. Neural prediction contains nonlinear operations, so moving the expectation across the network changes the model. This is the distinction between an average representation and an average over predictions.

- [Latent Alignment and Variational Attention](https://arxiv.org/abs/1807.03756)
- [Structured Attention Networks](https://arxiv.org/abs/1702.00887)

## Marginalizing attention at the output

Let x include the observed input and the query, y be the output, and z be a categorical attention state. The latent model predicts p(y | x) = Σ_z p(z | x) p(y | x, z). Each attention state supplies an output distribution; its attention probability weights that distribution. A continuous attention state uses an integral in place of the sum.

During training, the observed answer y lets an inference network learn q(z | x, y), a posterior approximation used by the variational objective. At prediction time, the model combines outputs using p(z | x). For translation, the training inference network sees the source and target sentence; generation uses the source and the target prefix already produced.

- [Latent Alignment and Variational Attention](https://arxiv.org/abs/1807.03756)

## Latent alignment and variational attention

The 2018 paper makes alignment an explicit variable in the generative model. It studies categorical alignments, which select one source element, and Dirichlet alignments, which distribute attention across a mixture of elements. Amortized variational inference learns a posterior conditioned on observed inputs and outputs. Variance-reduction methods make latent inference practical, with experiments in machine translation and visual question answering.

Prior attention asks where to attend before the answer is known. Posterior attention asks which alignment explains an observed answer. These are different conditional distributions.

- [Latent Alignment and Variational Attention](https://arxiv.org/abs/1807.03756)

## What a posterior over attention tells you

Imagine an image containing two people and a question asking who is holding a cup. Before seeing the answer, the model assigns attention probability to both people. Once the answer is observed, posterior inference redistributes probability toward alignments that explain it.

The distinction also matters when attention is composed with another probabilistic component. Explicit variables expose which quantities are conditioned on, which alternatives are integrated out, and what an approximation replaces. A sampled attention vector, its expectation, and its most probable value answer different questions; naming the distribution makes those choices inspectable.

- [Latent Alignment and Variational Attention](https://arxiv.org/abs/1807.03756)

## How related attention methods differ

Show, Attend and Tell (ICML 2015) studies deterministic soft attention and sampled hard attention for image captioning. Its stochastic formulation uses a variational lower bound and a sampling-based learning rule. It provides an early reference for probabilistic selection; Latent Alignment and Variational Attention develops learned posterior inference for alignment and tighter variational training.

Structured Attention Networks (ICLR 2017) defines distributions over structured selections, including subsequences and syntactic trees. Differentiable graphical-model inference supplies expected annotations to the surrounding network. This enriches the structure of attention. Computing an expected annotation remains a separate operation from marginalizing the final nonlinear prediction over every attention structure.

Variational Attention for Sequence-to-Sequence Models (COLING 2018) models the context vector with Gaussian random variables in a variational encoder-decoder. Its purpose is to prevent deterministic attention from bypassing the model’s latent space. The latent object is the context vector, distinct from the categorical or simplex-valued alignment variable in Latent Alignment and Variational Attention.

Bayesian Attention Modules (NeurIPS 2020) constructs stochastic attention weights by normalizing Weibull or lognormal variables. Reparameterized training and data-dependent priors make the modules usable across attention architectures. This develops the broad distribution-over-attention perspective with a different distribution family and training construction.

- [Show, Attend and Tell: Neural Image Caption Generation with Visual Attention](https://proceedings.mlr.press/v37/xuc15.html)
- [Structured Attention Networks](https://arxiv.org/abs/1702.00887)
- [Variational Attention for Sequence-to-Sequence Models](https://aclanthology.org/C18-1142/)
- [Bayesian Attention Modules](https://arxiv.org/abs/2010.10604)
- [Latent Alignment and Variational Attention](https://arxiv.org/abs/1807.03756)

## Four questions for a probabilistic attention model

Start with the random object: a selected position, a distribution over positions, a context vector, or an entire structured selection. Next specify the prior and the information available to the posterior. Then identify what the prediction integrates: an intermediate representation or the output likelihood. Finally state whether training and prediction enumerate states, sample them, use an expectation, or optimize a variational approximation.

Latent Alignment and Variational Attention uses categorical and simplex-valued alignments; Variational Attention for Sequence-to-Sequence Models uses Gaussian context vectors. The latent quantity and inference problem distinguish these two models.

| Method | Random or structured object | Role of inference |
| --- | --- | --- |
| Latent Alignment and Variational Attention | Categorical or Dirichlet alignment | Learn posterior alignment and approximate marginal likelihood |
| Structured Attention Networks | Subsequence or tree selection | Compute expected annotations |
| Variational Attention for Seq2Seq | Gaussian context vector | Preserve a stochastic path through the encoder-decoder |
| Bayesian Attention Modules | Distribution over normalized attention weights | Reparameterized variational training |

- [Latent Alignment and Variational Attention](https://arxiv.org/abs/1807.03756)
- [Structured Attention Networks](https://arxiv.org/abs/1702.00887)
- [Variational Attention for Sequence-to-Sequence Models](https://aclanthology.org/C18-1142/)
- [Bayesian Attention Modules](https://arxiv.org/abs/2010.10604)

## Run exact and variational attention

Download the self-contained [attention notebook](https://yuntiandeng.com/research/examples/latent_attention.ipynb) or [Python script](https://yuntiandeng.com/research/examples/latent_attention.py). It compares averaging source features before a nonlinear predictor with averaging output probabilities over categorical attention states.

The example computes the posterior for an observed label and optimizes a categorical variational distribution. The difference between exact log likelihood and the ELBO equals KL divergence to the exact posterior. It uses fixed generative parameters for one observation; the paper learns an amortized inference network across examples and also studies Dirichlet attention.

The code runs with Python 3.9+ and its standard library, without model weights, API keys or GPU resources. [Download all three examples and numerical checks](https://yuntiandeng.com/research/examples/research-examples.zip).

- [Latent Alignment and Variational Attention](https://arxiv.org/abs/1807.03756)

## Coverage and discussion



- Chinese media coverage · 机器之心 · 2018-07-26. [Variational attention and latent alignment](https://cloud.tencent.com/developer/article/1170898) (republished by the outlet on Tencent Cloud on 2018-07-30). Explains attention as a latent variable, the source-and-target-conditioned posterior, and a German–English alignment example.


## References

- Yuntian Deng, Yoon Kim, Justin Chiu, Demi Guo, Alexander M. Rush. Latent Alignment and Variational Attention. NeurIPS 2018. [arXiv](https://arxiv.org/abs/1807.03756) · [PDF](https://proceedings.neurips.cc/paper/2018/file/b691334ccf10d4ab144d672f7783c8a3-Paper.pdf) · [Code](https://github.com/harvardnlp/var-attn/)
- Kelvin Xu, Jimmy Lei Ba, Ryan Kiros, Kyunghyun Cho, Aaron Courville, Ruslan Salakhutdinov, Richard S. Zemel, Yoshua Bengio. Show, Attend and Tell: Neural Image Caption Generation with Visual Attention. ICML 2015. [PMLR](https://proceedings.mlr.press/v37/xuc15.html) · [PDF](https://proceedings.mlr.press/v37/xuc15.pdf)
- Yoon Kim, Carl Denton, Luong Hoang, Alexander M. Rush. Structured Attention Networks. ICLR 2017. [arXiv](https://arxiv.org/abs/1702.00887) · [PDF](https://arxiv.org/pdf/1702.00887)
- Hareesh Bahuleyan, Lili Mou, Olga Vechtomova, Pascal Poupart. Variational Attention for Sequence-to-Sequence Models. COLING 2018. [ACL Anthology](https://aclanthology.org/C18-1142/) · [PDF](https://aclanthology.org/C18-1142.pdf)
- Xinjie Fan, Shujian Zhang, Bo Chen, Mingyuan Zhou. Bayesian Attention Modules. NeurIPS 2020. [arXiv](https://arxiv.org/abs/2010.10604) · [PDF](https://proceedings.neurips.cc/paper_files/paper/2020/file/bcff3f632fd16ff099a49c2f0932b47a-Paper.pdf)
