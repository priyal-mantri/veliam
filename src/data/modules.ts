import type { CourseModule } from '../types';
import { courses } from './courses';

const bespokeModules: CourseModule[] = [
  // Machine Learning (6 modules)
  {
    id: 'ml-01',
    courseSlug: 'machine-learning',
    number: '01',
    title: 'Foundations of Statistical Learning',
    description: 'Problem framing, empirical risk minimization, loss functions, and the anatomy of generalization.',
    lessonCount: 4,
    duration: '1h 25m',
    topics: ['Supervised vs. unsupervised paradigms', 'Empirical vs. true risk', 'Hypothesis classes', 'Inductive bias'],
  },
  {
    id: 'ml-02',
    courseSlug: 'machine-learning',
    number: '02',
    title: 'Linear Models & Regularization',
    description: 'Closed-form least squares, logistic regression, ridge/lasso penalties, and geometric sparsity.',
    lessonCount: 5,
    duration: '1h 50m',
    topics: ['Normal equations & projection', 'Cross-entropy & log-odds', 'L1 vs. L2 regularization', 'Bayesian MAP duality'],
  },
  {
    id: 'ml-03',
    courseSlug: 'machine-learning',
    number: '03',
    title: 'Model Selection & Generalization Theory',
    description: 'Bias–variance decomposition, learning curves, cross-validation protocols, and leakage prevention.',
    lessonCount: 4,
    duration: '1h 30m',
    topics: ['Bias–variance tradeoff', 'Grouped & temporal splits', 'Bootstrap uncertainty', 'Metric alignment'],
  },
  {
    id: 'ml-04',
    courseSlug: 'machine-learning',
    number: '04',
    title: 'Kernel Methods & Margin Classifiers',
    description: 'Maximum-margin geometry, dual optimization, support vectors, and reproducing kernel Hilbert spaces.',
    lessonCount: 4,
    duration: '1h 35m',
    topics: ['Separating hyperplanes', 'Soft margins & hinge loss', 'The kernel trick', 'RBF & polynomial kernels'],
  },
  {
    id: 'ml-05',
    courseSlug: 'machine-learning',
    number: '05',
    title: 'Decision Trees & Ensemble Learning',
    description: 'Information gain, bagging, random forests, and gradient boosting interpreted as functional descent.',
    lessonCount: 5,
    duration: '2h 05m',
    topics: ['Impurity & recursive partitioning', 'Variance reduction via bagging', 'Sequential residual boosting', 'Feature attribution'],
  },
  {
    id: 'ml-06',
    courseSlug: 'machine-learning',
    number: '06',
    title: 'Unsupervised Structure & Calibration',
    description: 'Principal components, clustering geometry, density estimation, and trustworthy probability outputs.',
    lessonCount: 4,
    duration: '1h 40m',
    topics: ['PCA & spectral projection', 'K-means & Gaussian mixtures', 'EM algorithm intuition', 'Temperature scaling & reliability diagrams'],
  },

  // Deep Learning (5 modules)
  {
    id: 'dl-01',
    courseSlug: 'deep-learning',
    number: '01',
    title: 'Computational Graphs & Backpropagation',
    description: 'Automatic differentiation, vector-Jacobian products, and gradient flow diagnostics.',
    lessonCount: 4,
    duration: '1h 35m',
    topics: ['Reverse-mode autodiff', 'Activation geometry', 'Initialization schemes', 'Vanishing & exploding gradients'],
  },
  {
    id: 'dl-02',
    courseSlug: 'deep-learning',
    number: '02',
    title: 'Optimization & Normalization',
    description: 'Adaptive gradient methods, learning-rate schedules, residual pathways, and layer normalization.',
    lessonCount: 4,
    duration: '1h 40m',
    topics: ['Momentum & AdamW', 'Warmup & cosine decay', 'Residual identity paths', 'Batch vs. Layer norm'],
  },
  {
    id: 'dl-03',
    courseSlug: 'deep-learning',
    number: '03',
    title: 'Convolutional Inductive Biases',
    description: 'Translation equivariance, receptive fields, and hierarchical spatial encoding.',
    lessonCount: 3,
    duration: '1h 15m',
    topics: ['Spatial convolutions', 'Pooling & stride', 'Modern residual backbones'],
  },
  {
    id: 'dl-04',
    courseSlug: 'deep-learning',
    number: '04',
    title: 'Attention & Transformer Architectures',
    description: 'Scaled dot-product attention, multi-head projections, positional encodings, and scaling behavior.',
    lessonCount: 5,
    duration: '2h 10m',
    topics: ['Self-attention geometry', 'Causal masking', 'Rotary & sinusoidal positions', 'KV-caching mechanics'],
  },
  {
    id: 'dl-05',
    courseSlug: 'deep-learning',
    number: '05',
    title: 'Training Stability & Interpretability',
    description: 'Mixed precision, regularization, representation probing, and mechanistic inspection.',
    lessonCount: 4,
    duration: '1h 30m',
    topics: ['Dropout & label smoothing', 'Precision tradeoffs', 'Linear probing', 'Attribution sanity checks'],
  },

  // AI Foundations (4 modules)
  {
    id: 'aif-01',
    courseSlug: 'ai-foundations',
    number: '01',
    title: 'Agents, Environments & Search',
    description: 'Formalizing tasks as state spaces and solving them with informed search heuristics.',
    lessonCount: 4,
    duration: '1h 20m',
    topics: ['State representations', 'BFS/DFS & uniform cost', 'A* admissibility', 'Heuristic design'],
  },
  {
    id: 'aif-02',
    courseSlug: 'ai-foundations',
    number: '02',
    title: 'Constraints & Symbolic Reasoning',
    description: 'Arc consistency, backtracking, propositional logic, and structured knowledge.',
    lessonCount: 3,
    duration: '1h 05m',
    topics: ['Constraint propagation', 'SAT intuition', 'Deductive inference rules'],
  },
  {
    id: 'aif-03',
    courseSlug: 'ai-foundations',
    number: '03',
    title: 'Reasoning Under Uncertainty',
    description: 'Bayesian networks, conditional independence, and exact probabilistic inference.',
    lessonCount: 4,
    duration: '1h 35m',
    topics: ['Graphical independence', 'D-separation', 'Bayes’ rule updating', 'Decision networks'],
  },
  {
    id: 'aif-04',
    courseSlug: 'ai-foundations',
    number: '04',
    title: 'From Classical AI to Modern Learning',
    description: 'Why representation learning reshaped AI and how hybrid systems remain complementary.',
    lessonCount: 3,
    duration: '1h 00m',
    topics: ['The bitter lesson', 'Symbolic–neural synthesis', 'Evaluation paradigms'],
  },
];

// Generate varied, realistic module outlines for courses without bespoke entries
const generatedModules: CourseModule[] = courses
  .filter((c) => !bespokeModules.some((m) => m.courseSlug === c.slug))
  .flatMap((course, courseIdx) => {
    const count = course.level === 'Seminar' ? 3 : 4;
    const nodes = course.visualization.nodes;
    const templates = [
      {
        title: `Conceptual Foundations & ${nodes[0]?.label ?? 'Core Principles'}`,
        description: `Introduces the vocabulary, motivating problems, and formal assumptions behind ${course.title}.`,
        lessons: 3,
        duration: '1h 10m',
        topics: ['Historical context', 'Core definitions', 'Problem formulation'],
      },
      {
        title: nodes[1]?.label ?? 'Representation & Structure',
        description: `Develops the mathematical and structural representations needed to reason clearly inside ${course.title}.`,
        lessons: 4,
        duration: '1h 35m',
        topics: ['Structural properties', 'Visual intuition', 'Worked derivations', 'Common pitfalls'],
      },
      {
        title: nodes[2]?.label ?? 'Central Methods & Dynamics',
        description: `Examines the core algorithms, theorems, and tradeoffs driving modern practice in ${course.title}.`,
        lessons: 4 + (courseIdx % 2),
        duration: '1h 50m',
        topics: ['Primary method family', 'Stability & tradeoffs', 'Comparative case study', 'Scale considerations'],
      },
      {
        title: nodes[3]?.label ?? 'Synthesis, Evaluation & Frontiers',
        description: `Connects theory back to empirical evidence, open questions, and real-world deployment criteria.`,
        lessons: 3,
        duration: '1h 15m',
        topics: ['Validation discipline', 'Failure mode audit', 'Current research directions'],
      },
    ];

    return templates.slice(0, count).map((t, i) => ({
      id: `${course.slug}-m0${i + 1}`,
      courseSlug: course.slug,
      number: String(i + 1).padStart(2, '0'),
      title: t.title,
      description: t.description,
      lessonCount: t.lessons,
      duration: t.duration,
      topics: t.topics,
    }));
  });

export const modules: CourseModule[] = [...bespokeModules, ...generatedModules];

export function getModulesByCourse(courseSlug: string): CourseModule[] {
  return modules.filter((m) => m.courseSlug === courseSlug);
}
