import type { Programme } from '../types';

export const programmes: Programme[] = [
  {
    slug: 'artificial-intelligence',
    code: 'VL — 01',
    title: 'Artificial Intelligence',
    shortTitle: 'AI',
    category: 'Intelligent Systems',
    tagline: 'From mathematical reasoning and representation learning to autonomous, aligned intelligence.',
    description:
      'A rigorous programme examining how computational systems perceive, reason, learn, act, and remain accountable within complex environments.',
    disciplineIntro: [
      'Artificial intelligence sits at the intersection of mathematics, computation, cognitive science, and engineering. Rather than treating modern models as opaque black boxes, Veliam approaches the discipline from first principles: probability, optimization, representation geometry, and algorithmic design.',
      'Across nine structured courses, learners progress from classical foundations and statistical learning to deep architectures, language, perception, sequential decision-making, generative modeling, embodied robotics, and governance.',
    ],
    outcomes: [
      'Formulate real-world perception, reasoning, and decision problems mathematically.',
      'Implement, diagnose, and critically evaluate classical and deep learning architectures.',
      'Analyze tradeoffs between generalization, compute efficiency, interpretability, and safety.',
      'Design responsible AI systems informed by technical robustness and institutional governance.',
    ],
    featured: true,
    motif: 'neural-lattice',
    accentTone: 'from-[#2A1D3D] via-[#171124] to-[#0A090E]',
    courseCountLabel: '09 Courses',
    depthLabel: 'Foundational → Seminar',
    relatedSlugs: ['mathematics', 'computer-science', 'data-science'],
  },
  {
    slug: 'mathematics',
    code: 'VL — 02',
    title: 'Mathematics',
    shortTitle: 'MATH',
    category: 'Pure & Applied',
    tagline: 'The structural language underlying proof, uncertainty, symmetry, and continuous change.',
    description:
      'An editorial curriculum in vector spaces, calculus, probability, and optimization built to sharpen abstract intuition and quantitative precision.',
    disciplineIntro: [
      'Every durable breakthrough in computing, physics, and biology rests on clear mathematical structure. Veliam treats mathematics not as rote symbol manipulation, but as a visual and logical craft for recognizing invariance and expressing ideas without ambiguity.',
      'Each course pairs rigorous derivations with geometric intuition, allowing learners to move fluidly between formal proofs and computational experiments.',
    ],
    outcomes: [
      'Read and construct clean, logically sound mathematical arguments.',
      'Interpret linear transformations, gradients, and distributions geometrically.',
      'Solve convex and constrained optimization problems that anchor modern science.',
      'Translate between formal notation, algorithmic code, and visual diagrams.',
    ],
    featured: true,
    motif: 'harmonic-geometry',
    accentTone: 'from-[#251A2A] via-[#140F1B] to-[#09080C]',
    courseCountLabel: '04 Courses',
    depthLabel: 'Foundational → Core',
    relatedSlugs: ['artificial-intelligence', 'data-science', 'computer-science'],
  },
  {
    slug: 'computer-science',
    code: 'VL — 03',
    title: 'Computer Science',
    shortTitle: 'CS',
    category: 'Computation & Systems',
    tagline: 'Algorithms, formal languages, computer architecture, and fault-tolerant distributed scale.',
    description:
      'A disciplined study of how abstract instructions become reliable software systems spanning from silicon execution to global consensus.',
    disciplineIntro: [
      'Computer science is the study of what can be computed, how efficiently it can be done, and how layers of abstraction make extraordinary complexity intelligible. Our curriculum strips away transient frameworks to emphasize enduring computational principles.',
      'Learners trace computation across every stratum: asymptotic complexity, memory hierarchies, compiler design, concurrency, and distributed state.',
    ],
    outcomes: [
      'Analyze algorithmic correctness, time complexity, and memory locality rigorously.',
      'Understand how high-level programs map onto operating systems and hardware.',
      'Reason about abstraction, type safety, and language semantics.',
      'Architect resilient distributed services under network latency and partial failure.',
    ],
    featured: true,
    motif: 'computational-grid',
    accentTone: 'from-[#1C162B] via-[#110D19] to-[#08080A]',
    courseCountLabel: '04 Courses',
    depthLabel: 'Foundational → Advanced',
    relatedSlugs: ['artificial-intelligence', 'mathematics', 'data-science'],
  },
  {
    slug: 'bioinformatics',
    code: 'VL — 04',
    title: 'Bioinformatics',
    shortTitle: 'BIOINF',
    category: 'Computational Life Sciences',
    tagline: 'Decoding genomes, sequences, and macromolecular structures through algorithmic inquiry.',
    description:
      'Where molecular biology meets high-throughput computation: sequence analysis, evolutionary inference, structural prediction, and transcriptomics.',
    disciplineIntro: [
      'Modern biology is an information science of unprecedented scale. Sequencing instruments, cryo-EM, and single-cell assays generate datasets whose patterns can only be uncovered through thoughtful statistical and algorithmic frameworks.',
      'Bioinformatics at Veliam bridges bench-level biological intuition with rigorous computational methodology, equipping learners to question both the model and the assay.',
    ],
    outcomes: [
      'Process and interpret genomic and transcriptomic datasets with statistical care.',
      'Apply dynamic programming and probabilistic models to sequence alignment and phylogeny.',
      'Evaluate protein structure predictions and binding-site geometry.',
      'Communicate computational findings accurately alongside biological mechanisms.',
    ],
    featured: true,
    motif: 'helix-matrix',
    accentTone: 'from-[#231932] via-[#120F1C] to-[#08080B]',
    courseCountLabel: '04 Courses',
    depthLabel: 'Core → Advanced',
    relatedSlugs: ['computational-biology', 'data-science', 'artificial-intelligence'],
  },
  {
    slug: 'computational-biology',
    code: 'VL — 05',
    title: 'Computational Biology',
    shortTitle: 'COMPBIO',
    category: 'Quantitative Systems',
    tagline: 'Modeling living systems from molecular trajectories to evolving populations and cellular networks.',
    description:
      'Mechanistic and predictive modeling of biological dynamics using differential equations, physics-based simulation, and network inference.',
    disciplineIntro: [
      'While bioinformatics often centers on organizing and interpreting experimental data, computational biology asks how living systems behave across space and time. It builds mathematical representations of biochemical reactions, physical folding, genetic drift, and cellular regulation.',
      'Through interactive visual models, learners build intuition for feedback loops, equilibrium states, stochastic fluctuations, and emergent phenotypes.',
    ],
    outcomes: [
      'Model biochemical pathways and signaling cascades using dynamical systems.',
      'Interpret force fields, energy landscapes, and molecular simulation outputs.',
      'Quantify evolutionary forces acting across structured populations.',
      'Reconstruct and perturb biological regulatory networks computationally.',
    ],
    featured: true,
    motif: 'cellular-contours',
    accentTone: 'from-[#291E35] via-[#150F1E] to-[#08080A]',
    courseCountLabel: '04 Courses',
    depthLabel: 'Core → Seminar',
    relatedSlugs: ['bioinformatics', 'mathematics', 'data-science'],
  },
  {
    slug: 'data-science',
    code: 'VL — 06',
    title: 'Data Science',
    shortTitle: 'DATA',
    category: 'Inference & Evidence',
    tagline: 'Turning noisy observations into defensible scientific claims and principled decisions.',
    description:
      'A disciplined track spanning statistical inference, causal reasoning, experimental design, and reproducible data engineering.',
    disciplineIntro: [
      'Data alone never speaks clearly; it answers only the questions we know how to ask without deceiving ourselves. Veliam’s Data Science programme prioritizes statistical honesty, causal thinking, and experimental clarity over superficial dashboards.',
      'Learners practice moving from messy measurement processes to transparent inference pipelines and clear analytical writing.',
    ],
    outcomes: [
      'Quantify uncertainty, bias, and sampling error in empirical datasets.',
      'Distinguish predictive correlation from causal intervention using DAGs and identification.',
      'Design statistically powered experiments and diagnose confounding.',
      'Build reliable, reproducible analytical pipelines from raw ingestion to inference.',
    ],
    featured: true,
    motif: 'manifold-field',
    accentTone: 'from-[#221A2C] via-[#13101A] to-[#08080A]',
    courseCountLabel: '04 Courses',
    depthLabel: 'Foundational → Advanced',
    relatedSlugs: ['mathematics', 'artificial-intelligence', 'bioinformatics'],
  },
];

export function getProgrammeBySlug(slug: string): Programme | undefined {
  return programmes.find((p) => p.slug === slug);
}
