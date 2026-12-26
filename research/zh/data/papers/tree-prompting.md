# Tree Prompting: Efficient Task Adaptation without Fine-Tuning

John X. Morris, Chandan Singh, Alexander M. Rush, Jianfeng Gao, Yuntian Deng. EMNLP 2023 (2023).

Tree Prompting（EMNLP 2023）学习由提示词组成的决策树，在不微调语言模型的情况下完成文本分类。训练选择提示词和分支结构；推理沿根节点到叶节点的路径调用语言模型。

基于提示的决策树原始工作：通过修改树结构和提示词适配任务，同时保持语言模型参数不变。

## 原文摘要（英文）

Prompting language models (LMs) is the main interface for applying them to new tasks. However, for smaller LMs, prompting provides low accuracy compared to gradient-based fine-tuning. Tree Prompting is an approach to prompting which builds a decision tree of prompts, linking multiple LM calls together to solve a task. At inference time, each call to the LM is determined by efficiently routing the outcome of the previous call using the tree. Experiments on classification datasets show that Tree Prompting improves accuracy over competing methods and is competitive with fine-tuning. We also show that variants of Tree Prompting allow inspection of a model’s decision-making process.

[HTML](https://arxiv.org/html/2310.14034v1) · [PDF](https://aclanthology.org/2023.emnlp-main.384.pdf) · [代码](https://github.com/csinva/tree-prompt)

## 引用

```bibtex
@inproceedings{treeprompting,
  title = {{Tree Prompting: Efficient Task Adaptation without Fine-Tuning}},
  author = {Morris, John X. and Singh, Chandan and Rush, Alexander M. and Gao, Jianfeng and Deng, Yuntian},
  year = {2023},
  booktitle = {EMNLP 2023},
  url = {https://arxiv.org/html/2310.14034v1},
  eprint = {2310.14034},
  archivePrefix = {arXiv},
  doi = {10.18653/v1/2023.emnlp-main.384}
}
```
