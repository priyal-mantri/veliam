import type { Course, CourseVisualization, DisciplineMotif } from '../types';

interface CourseBlueprint {
  slug: string;
  programmeSlug: string;
  index: string;
  title: string;
  subtitle: string;
  level: Course['level'];
  durationLabel: string;
  motif: DisciplineMotif;
  whatItTeaches: string;
  whyItMatters: string;
  objectives: string[];
  prerequisites: string[];
  expectedOutcomes: string[];
  keyEquation?: string;
  vizNodes: [string, string, string, string];
}

function buildCourse(b: CourseBlueprint): Course {
  const visualization: CourseVisualization = {
    title: `${b.title} — Conceptual Architecture`,
    subtitle: 'Select any stage below to inspect its underlying principle, role, and formal structure.',
    kind: 'pipeline',
    nodes: [
      {
        id: 'n1',
        label: b.vizNodes[0],
        shortCode: '01',
        layer: 0,
        summary: `Establishes the foundational representation and problem statement for ${b.title}.`,
        details: [
          'Defines valid inputs, state spaces, and core assumptions.',
          'Frames domain constraints before introducing algorithmic machinery.',
        ],
        equationOrRule: b.keyEquation,
      },
      {
        id: 'n2',
        label: b.vizNodes[1],
        shortCode: '02',
        layer: 1,
        summary: `Transforms raw structure into informative features, abstractions, or intermediate representations.`,
        details: [
          'Reduces noise while preserving invariant signal relevant to the objective.',
          'Connects geometric intuition directly to computational efficiency.',
        ],
      },
      {
        id: 'n3',
        label: b.vizNodes[2],
        shortCode: '03',
        layer: 2,
        summary: `Applies the central inference, optimization, or reasoning mechanism of ${b.title}.`,
        details: [
          'Balances expressiveness against tractability, stability, and generalization.',
          'Reveals where failure modes emerge when assumptions are violated.',
        ],
      },
      {
        id: 'n4',
        label: b.vizNodes[3],
        shortCode: '04',
        layer: 3,
        summary: `Evaluates outputs rigorously and feeds empirical evidence back into the system.`,
        details: [
          'Measures correctness, uncertainty, robustness, and real-world impact.',
          'Closes the loop between theoretical formulation and verified practice.',
        ],
      },
    ],
  };

  return {
    slug: b.slug,
    programmeSlug: b.programmeSlug,
    index: b.index,
    title: b.title,
    subtitle: b.subtitle,
    level: b.level,
    durationLabel: b.durationLabel,
    motif: b.motif,
    overview: {
      whatItTeaches: b.whatItTeaches,
      whyItMatters: b.whyItMatters,
      objectives: b.objectives,
      prerequisites: b.prerequisites,
      expectedOutcomes: b.expectedOutcomes,
    },
    watchLessons: [
      {
        id: `${b.slug}-w1`,
        title: `First Principles of ${b.title}`,
        duration: '18:40',
        chapterTag: 'Lecture 01',
        description: `An architectural orientation to ${b.title}: the questions it solves, the mental models required, and how its core concepts fit together.`,
      },
      {
        id: `${b.slug}-w2`,
        title: `Core Mechanism: ${b.vizNodes[1]} to ${b.vizNodes[2]}`,
        duration: '24:15',
        chapterTag: 'Lecture 02',
        description: `A step-by-step walkthrough connecting representation choices with the central mathematical and algorithmic machinery of the course.`,
      },
      {
        id: `${b.slug}-w3`,
        title: `Diagnostics, Failure Modes & Case Study`,
        duration: '21:05',
        chapterTag: 'Lecture 03',
        description: `Inspects realistic edge cases, evaluation protocols, and practical design tradeoffs encountered in research and engineering.`,
      },
    ],
    readContent: {
      title: `Monograph: Understanding ${b.title}`,
      readTime: '14 min read',
      sections: [
        {
          id: `${b.slug}-r1`,
          heading: '1. Framing the Discipline',
          body: [
            b.whatItTeaches,
            `To study ${b.title} with clarity, we resist jumping straight to tools or memorized formulas. Instead, we begin by asking what structure exists in the problem and what guarantees we actually need from a solution.`,
          ],
          keyTakeaway: b.whyItMatters,
        },
        {
          id: `${b.slug}-r2`,
          heading: '2. Structural Intuition',
          body: [
            `A productive way to internalize ${b.title} is to trace how information flows from ${b.vizNodes[0].toLowerCase()} through ${b.vizNodes[1].toLowerCase()} toward ${b.vizNodes[2].toLowerCase()}. Each boundary marks an explicit modeling commitment.`,
            `When a system underperforms, the cause is rarely mysterious: it almost always lives at one of these boundaries—an unverified assumption, an ill-conditioned objective, or an evaluation metric misaligned with reality.`,
          ],
          notation: b.keyEquation,
        },
        {
          id: `${b.slug}-r3`,
          heading: '3. Synthesis and Next Steps',
          body: [
            `Mastery arrives when formal notation and visual intuition reinforce one another. After reading these notes, explore the interactive architecture inside the Visualize tab and verify each stage against the module outline above.`,
          ],
        },
      ],
      transcriptExcerpt: `“Notice how ${b.title} stops feeling like a catalog of disconnected tricks the moment you inspect the underlying geometry. Once the objective and constraints are written cleanly, the algorithms almost suggest themselves.”`,
      materials: [
        {
          id: `${b.slug}-m1`,
          title: `${b.title} Lecture Notes (PDF)`,
          format: 'PDF Monograph',
          status: 'planned',
          summary: 'Annotated derivations, diagrams, and margin commentary prepared for offline reading.',
        },
        {
          id: `${b.slug}-m2`,
          title: 'Problem Set & Self-Check Guide',
          format: 'Workbook',
          status: 'planned',
          summary: 'Conceptual prompts and worked derivations designed to reinforce core intuition.',
        },
      ],
    },
    visualization,
  };
}

const machineLearningCourse: Course = {
  slug: 'machine-learning',
  programmeSlug: 'artificial-intelligence',
  index: '02',
  title: 'Machine Learning',
  subtitle: 'Statistical foundations of learning from data—loss landscapes, generalization, and principled inference.',
  level: 'Core',
  durationLabel: '12 Weeks',
  motif: 'neural-lattice',
  overview: {
    whatItTeaches:
      'Machine Learning explores how algorithms extract generalizable structure from finite observations. You will study empirical risk minimization, bias–variance tradeoffs, linear and kernel methods, tree ensembles, probabilistic modeling, and unsupervised representation discovery.',
    whyItMatters:
      'Nearly every modern intelligent system—from diagnostic imaging to scientific discovery—rests on statistical learning. Understanding its assumptions separates thoughtful engineering from brittle curve-fitting.',
    objectives: [
      'Derive and interpret loss functions, regularization terms, and optimization updates.',
      'Diagnose underfitting, overfitting, distribution shift, and calibration failure.',
      'Compare parametric, non-parametric, and ensemble approaches for structured tasks.',
      'Design rigorous validation strategies that respect temporal and group boundaries.',
    ],
    prerequisites: [
      'Linear algebra: vectors, matrices, eigenvalues, and projections.',
      'Single-variable and multivariable calculus (partial derivatives, chain rule).',
      'Elementary probability: conditional distributions, expectation, and variance.',
    ],
    expectedOutcomes: [
      'Frame ambiguous real-world problems as clean supervised, unsupervised, or ranking tasks.',
      'Implement core learning algorithms from scratch to build deep diagnostic intuition.',
      'Reason rigorously about uncertainty, error metrics, and model selection.',
    ],
  },
  watchLessons: [
    {
      id: 'ml-w1',
      title: 'The Geometry of Learning & Empirical Risk',
      duration: '22:18',
      chapterTag: 'Lecture 01',
      description:
        'Frames supervised learning as optimization over a hypothesis class, visualizing why minimizing training error alone is never sufficient.',
    },
    {
      id: 'ml-w2',
      title: 'Bias, Variance & Regularization',
      duration: '27:42',
      chapterTag: 'Lecture 02',
      description:
        'Decomposes generalization error mathematically and demonstrates how L1, L2, and structural priors reshape the loss landscape.',
    },
    {
      id: 'ml-w3',
      title: 'Support Vectors, Kernels & Margins',
      duration: '25:10',
      chapterTag: 'Lecture 03',
      description:
        'Explores how inner products lift nonlinear boundaries into higher-dimensional spaces where linear separation becomes effortless.',
    },
    {
      id: 'ml-w4',
      title: 'Evaluation Beyond Accuracy',
      duration: '19:55',
      chapterTag: 'Lecture 04',
      description:
        'Examines precision–recall geometry, ROC curves, calibration diagrams, and leak-free cross-validation on real datasets.',
    },
  ],
  readContent: {
    title: 'Monograph: Empirical Risk & the Art of Generalization',
    readTime: '16 min read',
    sections: [
      {
        id: 'ml-r1',
        heading: '1. From Observation to Hypothesis',
        body: [
          'At its heart, statistical learning asks a deceptively simple question: given a finite sample drawn from an unknown distribution, how can we select a function that performs well on examples we have never seen?',
          'We answer by pairing a hypothesis space with a loss function that encodes what it means to be wrong. The crucial leap is recognizing that the true risk over the population is unobservable; we see only its empirical shadow on the training sample.',
        ],
        notation: 'R_emp(f) = (1 / n) ∑ L(f(x_i), y_i) + λ Ω(f)',
        keyTakeaway:
          'Generalization is not achieved by memorizing the past, but by constraining complexity so that only durable structure survives optimization.',
      },
      {
        id: 'ml-r2',
        heading: '2. Regularization as Prior Belief',
        body: [
          'Adding a penalty term Ω(f) is not an arbitrary heuristic. Geometrically, L2 regularization shrinks parameters smoothly toward the origin, favoring functions that vary gently across input space. L1 regularization introduces corners along coordinate axes, inducing sparsity and feature selection.',
          'Viewed through a Bayesian lens, regularization is simply the negative logarithm of a prior distribution over hypotheses—making our assumptions explicit and inspectable.',
        ],
      },
      {
        id: 'ml-r3',
        heading: '3. Validation & Distribution Shift',
        body: [
          'Cross-validation simulates the future only when the split mirrors deployment reality. Random splits silently leak temporal trend, patient identity, or spatial proximity, yielding metrics that look impressive in notebooks yet collapse in practice.',
        ],
      },
    ],
    transcriptExcerpt:
      '“Every time you choose a model family, a loss function, or a train–test split, you are making a statement about the structure of the world. Good machine learning makes those statements visible.”',
    materials: [
      {
        id: 'ml-m1',
        title: 'Chapter Notes: Generalization Bounds (PDF)',
        format: 'PDF Monograph',
        status: 'planned',
        summary: 'Concise derivations of bias–variance decomposition, Hoeffding intuition, and regularization duality.',
      },
      {
        id: 'ml-m2',
        title: 'Annotated Visual Sheet: Loss Surfaces',
        format: 'Reference Sheet',
        status: 'planned',
        summary: 'Side-by-side comparison of MSE, cross-entropy, hinge, and Huber loss geometries.',
      },
      {
        id: 'ml-m3',
        title: 'Diagnostic Checklist: Leak-Free Validation',
        format: 'Study Guide',
        status: 'planned',
        summary: 'Structured audit prompts for temporal, grouped, and imbalanced learning problems.',
      },
    ],
  },
  visualization: {
    title: 'Interactive Learning Pipeline',
    subtitle: 'Trace how data moves through a principled machine learning workflow. Click any node to examine its mathematical role.',
    kind: 'pipeline',
    nodes: [
      {
        id: 'ml-n1',
        label: 'Data Distribution & Sampling',
        shortCode: '01',
        layer: 0,
        summary: 'Observations (x, y) arrive from an unknown joint distribution P(X, Y), carrying measurement noise and sampling bias.',
        details: [
          'Verify representativeness and identify potential covariate or label shift.',
          'Partition train, validation, and test splits strictly along deployment boundaries.',
        ],
        equationOrRule: '(x_i, y_i) ~ P(X, Y),  i = 1 … n',
      },
      {
        id: 'ml-n2',
        label: 'Representation & Features',
        shortCode: '02',
        layer: 1,
        summary: 'Transforms raw measurements into structured coordinates where relevant patterns become linearly or smoothly separable.',
        details: [
          'Scale normalization, nonlinear basis maps, and domain-informed encodings.',
          'All learned transformers must be fit exclusively on training folds.',
        ],
        equationOrRule: 'z = φ(x) ∈ ℝ^d',
      },
      {
        id: 'ml-n3',
        label: 'Objective & Optimization',
        shortCode: '03',
        layer: 2,
        summary: 'Searches the hypothesis class to balance data fidelity against complexity penalty.',
        details: [
          'Convex objectives yield unique global optima; non-convex require careful initialization.',
          'Hyperparameter λ governs the tradeoff between bias and variance.',
        ],
        equationOrRule: 'θ* = argmin_θ [ L(θ) + λ Ω(θ) ]',
      },
      {
        id: 'ml-n4',
        label: 'Evaluation & Calibration',
        shortCode: '04',
        layer: 3,
        summary: 'Tests generalization on unseen data and verifies that predicted probabilities match observed frequencies.',
        details: [
          'Inspect residual structure across subgroups to uncover hidden failure modes.',
          'Separate threshold selection from probabilistic scoring.',
        ],
        equationOrRule: 'E[ L(f(x_new), y_new) ]',
      },
    ],
  },
};

export const courses: Course[] = [
  // Artificial Intelligence (9 requested courses)
  buildCourse({
    slug: 'ai-foundations',
    programmeSlug: 'artificial-intelligence',
    index: '01',
    title: 'AI Foundations',
    subtitle: 'Search, logic, probabilistic reasoning, and the intellectual arc of intelligent agents.',
    level: 'Foundational',
    durationLabel: '08 Weeks',
    motif: 'neural-lattice',
    whatItTeaches:
      'Surveys the foundational paradigms of artificial intelligence: state-space search, constraint satisfaction, formal logic, Bayesian inference, and decision theory under uncertainty.',
    whyItMatters:
      'Modern deep learning stands on decades of conceptual work about representation, search, and rationality. Knowing the foundations clarifies what statistical models excel at—and where symbolic reasoning remains essential.',
    objectives: [
      'Formulate problems as graphs, constraints, and Markov decision spaces.',
      'Compare informed search heuristics and exact logical inference.',
      'Apply Bayes’ rule and utility theory to uncertain environments.',
    ],
    prerequisites: ['Basic discrete mathematics and algorithmic thinking.'],
    expectedOutcomes: ['A unified map of AI paradigms from classical reasoning to modern learning.'],
    keyEquation: 'P(H | E) = P(E | H) · P(H) / P(E)',
    vizNodes: ['Environment State', 'World Model & Search', 'Utility Evaluation', 'Rational Action'],
  }),
  machineLearningCourse,
  buildCourse({
    slug: 'deep-learning',
    programmeSlug: 'artificial-intelligence',
    index: '03',
    title: 'Deep Learning',
    subtitle: 'Hierarchical representation learning, backpropagation, transformers, and optimization at scale.',
    level: 'Core',
    durationLabel: '12 Weeks',
    motif: 'neural-lattice',
    whatItTeaches:
      'Develops a deep understanding of neural network architectures: automatic differentiation, convolutional inductive biases, residual connections, attention mechanisms, and training stability.',
    whyItMatters:
      'Deep networks transformed perception, language, and scientific prediction by learning rich representations directly from raw signals.',
    objectives: [
      'Trace forward and backward gradient flow through complex computational graphs.',
      'Explain why residual connections, normalization, and attention unlock scale.',
      'Diagnose vanishing gradients, mode collapse, and optimization instability.',
    ],
    prerequisites: ['Machine Learning', 'Linear algebra and multivariable calculus.'],
    expectedOutcomes: ['Ability to design, inspect, and train modern neural architectures deliberately.'],
    keyEquation: 'Attention(Q, K, V) = softmax(QKᵀ / √d_k) V',
    vizNodes: ['Input Tensor', 'Layered Projections', 'Attention & Residuals', 'Output Distribution'],
  }),
  buildCourse({
    slug: 'natural-language-processing',
    programmeSlug: 'artificial-intelligence',
    index: '04',
    title: 'Natural Language Processing',
    subtitle: 'From distributional semantics and syntax to autoregressive language models and grounding.',
    level: 'Advanced',
    durationLabel: '10 Weeks',
    motif: 'neural-lattice',
    whatItTeaches:
      'Examines how computational systems model human language: tokenization, contextual embeddings, sequence-to-sequence modeling, large language model pretraining, alignment, and retrieval.',
    whyItMatters:
      'Language is the primary medium of human knowledge and reasoning. Understanding its statistical geometry illuminates both the power and limits of conversational AI.',
    objectives: [
      'Analyze tokenization effects and contextual vector geometry.',
      'Understand autoregressive pretraining, instruction tuning, and preference optimization.',
      'Evaluate factuality, hallucination, and retrieval-augmented grounding.',
    ],
    prerequisites: ['Deep Learning', 'Probability and linear algebra.'],
    expectedOutcomes: ['Clear mental model for designing and evaluating language systems critically.'],
    keyEquation: 'P(w_1, …, w_T) = ∏ P(w_t | w_<t)',
    vizNodes: ['Token Stream', 'Contextual Embeddings', 'Transformer Blocks', 'Grounded Generation'],
  }),
  buildCourse({
    slug: 'computer-vision',
    programmeSlug: 'artificial-intelligence',
    index: '05',
    title: 'Computer Vision',
    subtitle: 'Visual geometry, spatial feature hierarchies, segmentation, and 3D scene understanding.',
    level: 'Advanced',
    durationLabel: '10 Weeks',
    motif: 'neural-lattice',
    whatItTeaches:
      'Covers image formation, projective geometry, convolutional networks, vision transformers, object detection, dense segmentation, and multimodal visual representation.',
    whyItMatters:
      'Perception grounds intelligence in the physical world, powering medicine, autonomous navigation, scientific imaging, and creative tools.',
    objectives: [
      'Relate camera geometry and signal filtering to learned visual features.',
      'Compare convolutional inductive biases with patch-based attention.',
      'Formulate detection, segmentation, and depth estimation objectives.',
    ],
    prerequisites: ['Deep Learning', 'Linear algebra.'],
    expectedOutcomes: ['Fluency across both geometric and learning-based visual perception.'],
    keyEquation: 'x_proj = K [R | t] X_world',
    vizNodes: ['Image Field', 'Multi-Scale Features', 'Spatial Decoding', 'Scene Semantics'],
  }),
  buildCourse({
    slug: 'reinforcement-learning',
    programmeSlug: 'artificial-intelligence',
    index: '06',
    title: 'Reinforcement Learning',
    subtitle: 'Sequential decision-making, credit assignment, exploration, and policy optimization.',
    level: 'Advanced',
    durationLabel: '10 Weeks',
    motif: 'neural-lattice',
    whatItTeaches:
      'Formalizes goal-directed behavior through Markov decision processes, Bellman equations, value iteration, Q-learning, policy gradients, and actor–critic architectures.',
    whyItMatters:
      'Unlike static prediction, real decisions shape future observations. RL provides the mathematical foundation for adaptive control and long-horizon planning.',
    objectives: [
      'Derive optimal value functions via the Bellman optimality principle.',
      'Analyze exploration–exploitation tradeoffs rigorously.',
      'Contrast value-based, policy-gradient, and model-based methods.',
    ],
    prerequisites: ['Machine Learning', 'Probability theory.'],
    expectedOutcomes: ['Ability to model sequential tasks and diagnose reward misspecification.'],
    keyEquation: 'V*(s) = max_a [ R(s,a) + γ ∑ P(s\'|s,a) V*(s\') ]',
    vizNodes: ['State Observation', 'Policy Network', 'Environment Transition', 'Reward & Value Update'],
  }),
  buildCourse({
    slug: 'generative-ai',
    programmeSlug: 'artificial-intelligence',
    index: '07',
    title: 'Generative AI',
    subtitle: 'Modeling complex data distributions with VAEs, flows, diffusion models, and multimodal priors.',
    level: 'Advanced',
    durationLabel: '10 Weeks',
    motif: 'neural-lattice',
    whatItTeaches:
      'Studies latent variable models, variational inference, normalizing flows, score matching, denoising diffusion, and controlled multimodal synthesis.',
    whyItMatters:
      'Generative models move beyond classifying the world to synthesizing coherent hypotheses—from molecular conformers and audio to imagery and code.',
    objectives: [
      'Understand the evidence lower bound (ELBO) and latent space continuity.',
      'Derive forward noising and reverse score-based denoising trajectories.',
      'Assess sample diversity, fidelity, memorization, and controllability.',
    ],
    prerequisites: ['Deep Learning', 'Multivariable calculus and probability.'],
    expectedOutcomes: ['Deep conceptual mastery of likelihood-based and diffusion synthesis.'],
    keyEquation: 'log p(x) ≥ E_q[log p(x|z)] − KL(q(z|x) ‖ p(z))',
    vizNodes: ['Prior / Noise', 'Latent Manifold', 'Iterative Denoising', 'Synthesized Sample'],
  }),
  buildCourse({
    slug: 'robotics',
    programmeSlug: 'artificial-intelligence',
    index: '08',
    title: 'Robotics',
    subtitle: 'Kinematics, state estimation, motion planning, and embodied intelligent control.',
    level: 'Advanced',
    durationLabel: '12 Weeks',
    motif: 'neural-lattice',
    whatItTeaches:
      'Connects perception and computation to physical actuation: rigid-body transformations, forward/inverse kinematics, Kalman filtering, SLAM, and feedback control.',
    whyItMatters:
      'Embodied systems must obey physics, survive sensor noise, and operate reliably in real time—revealing challenges invisible inside purely digital benchmarks.',
    objectives: [
      'Represent 3D poses and joint chains using transformation matrices.',
      'Estimate uncertain physical state via Bayesian filtering.',
      'Plan collision-free trajectories under dynamic constraints.',
    ],
    prerequisites: ['Linear algebra', 'Calculus', 'AI Foundations.'],
    expectedOutcomes: ['Integrated understanding of sense–plan–act loops in physical systems.'],
    keyEquation: 'x̂_{t|t} = x̂_{t|t-1} + K_t (z_t − H x̂_{t|t-1})',
    vizNodes: ['Sensor Streams', 'State Estimation', 'Trajectory Planning', 'Actuation & Feedback'],
  }),
  buildCourse({
    slug: 'ai-ethics-and-governance',
    programmeSlug: 'artificial-intelligence',
    index: '09',
    title: 'AI Ethics and Governance',
    subtitle: 'Fairness, interpretability, safety evaluation, accountability, and institutional policy.',
    level: 'Seminar',
    durationLabel: '08 Weeks',
    motif: 'neural-lattice',
    whatItTeaches:
      'Examines technical and societal dimensions of deployed AI: algorithmic bias, impossibility results in fairness, mechanistic interpretability, privacy, auditing, and regulatory frameworks.',
    whyItMatters:
      'Capability without accountability creates systemic risk. Responsible scholars and builders must reason fluently about both mathematical properties and human institutions.',
    objectives: [
      'Analyze competing mathematical definitions of fairness and their tradeoffs.',
      'Design evaluation protocols for safety, robustness, and misuse.',
      'Map technical transparency practices onto governance requirements.',
    ],
    prerequisites: ['AI Foundations or equivalent exposure to machine learning systems.'],
    expectedOutcomes: ['A principled framework for auditing and governing high-stakes AI systems.'],
    vizNodes: ['System Capability', 'Risk & Bias Audit', 'Interpretability Review', 'Governance Policy'],
  }),

  // Mathematics
  buildCourse({
    slug: 'linear-algebra',
    programmeSlug: 'mathematics',
    index: '01',
    title: 'Linear Algebra',
    subtitle: 'Vector spaces, linear transformations, spectra, and geometric decompositions.',
    level: 'Foundational',
    durationLabel: '10 Weeks',
    motif: 'harmonic-geometry',
    whatItTeaches:
      'Develops linear algebra as the geometry of space: basis changes, rank, orthogonality, eigenvalues, singular value decomposition, and positive definite forms.',
    whyItMatters:
      'From quantum mechanics to neural embeddings, linear algebra is the universal coordinate system of modern quantitative science.',
    objectives: [
      'Visualize matrices as geometric actions rather than static grids of numbers.',
      'Compute and interpret SVD and eigendecompositions.',
      'Solve least-squares projections rigorously.',
    ],
    prerequisites: ['High-school algebra and geometric intuition.'],
    expectedOutcomes: ['Effortless fluency with vector spaces and matrix factorizations.'],
    keyEquation: 'A = U Σ Vᵀ',
    vizNodes: ['Basis Vectors', 'Linear Map', 'Eigen-Directions', 'Canonical Decomposition'],
  }),
  buildCourse({
    slug: 'probability-and-measure',
    programmeSlug: 'mathematics',
    index: '02',
    title: 'Probability & Measure',
    subtitle: 'Distributions, conditioning, concentration inequalities, and convergence of random variables.',
    level: 'Core',
    durationLabel: '10 Weeks',
    motif: 'harmonic-geometry',
    whatItTeaches:
      'Builds rigorous intuition for uncertainty: probability spaces, expectation, joint and conditional distributions, Markov chains, and limit theorems.',
    whyItMatters:
      'Uncertainty is inescapable in empirical science; probability turns intuition about randomness into exact, testable statements.',
    objectives: [
      'Model complex stochastic phenomena using conditional structures.',
      'Prove and apply central limit and law of large numbers intuitions.',
      'Bound tail probabilities using Markov, Chebyshev, and Chernoff tools.',
    ],
    prerequisites: ['Multivariable calculus.'],
    expectedOutcomes: ['Rigorous foundations for statistics, ML, and stochastic modeling.'],
    keyEquation: 'P(|X − μ| ≥ t) ≤ σ² / t²',
    vizNodes: ['Sample Space', 'Probability Measure', 'Conditioning', 'Asymptotic Behavior'],
  }),
  buildCourse({
    slug: 'multivariable-calculus',
    programmeSlug: 'mathematics',
    index: '03',
    title: 'Multivariable Calculus',
    subtitle: 'Gradients, Jacobians, Hessians, curvature, and integration across higher dimensions.',
    level: 'Foundational',
    durationLabel: '10 Weeks',
    motif: 'harmonic-geometry',
    whatItTeaches:
      'Extends differential and integral calculus into ℝ^n, focusing on directional derivatives, total differentials, chain rule composition, and local quadratic approximation.',
    whyItMatters:
      'Every smooth optimization algorithm and physical field equation speaks the language of multivariable change.',
    objectives: [
      'Interpret gradients geometrically as directions of steepest ascent.',
      'Classify critical points using the Hessian spectrum.',
      'Apply the multivariable chain rule cleanly to nested maps.',
    ],
    prerequisites: ['Single-variable calculus.'],
    expectedOutcomes: ['Confident differential intuition across high-dimensional surfaces.'],
    keyEquation: '∇f(x) = [∂f/∂x₁, …, ∂f/∂xₙ]ᵀ',
    vizNodes: ['Scalar Field', 'Tangent Approximation', 'Curvature Matrix', 'Multiple Integral'],
  }),
  buildCourse({
    slug: 'optimization-theory',
    programmeSlug: 'mathematics',
    index: '04',
    title: 'Optimization Theory',
    subtitle: 'Convexity, duality, KKT conditions, and convergence rates of iterative methods.',
    level: 'Advanced',
    durationLabel: '10 Weeks',
    motif: 'harmonic-geometry',
    whatItTeaches:
      'Unifies continuous optimization from classical Lagrange multipliers to convex duality, gradient descent, momentum, and proximal methods.',
    whyItMatters:
      'Choosing an objective is only half the problem; knowing whether and how fast an optimizer converges determines what is tractable.',
    objectives: [
      'Identify convex sets and functions and derive dual formulations.',
      'Analyze step-size stability and conditioning.',
      'Compare first-order, stochastic, and second-order methods.',
    ],
    prerequisites: ['Linear Algebra', 'Multivariable Calculus.'],
    expectedOutcomes: ['Structured mastery over constrained and large-scale optimization.'],
    keyEquation: 'x_{k+1} = x_k − η ∇f(x_k)',
    vizNodes: ['Feasible Set', 'Objective Surface', 'Descent Direction', 'Dual Certificate'],
  }),

  // Computer Science
  buildCourse({
    slug: 'algorithms-and-complexity',
    programmeSlug: 'computer-science',
    index: '01',
    title: 'Algorithms & Complexity',
    subtitle: 'Asymptotic reasoning, graph algorithms, dynamic programming, and computational intractability.',
    level: 'Core',
    durationLabel: '12 Weeks',
    motif: 'computational-grid',
    whatItTeaches:
      'Develops disciplined problem-solving across divide-and-conquer, greedy invariants, dynamic programming, shortest paths, network flows, and NP-completeness.',
    whyItMatters:
      'Hardware improves gradually; algorithmic insight collapses exponential waits into milliseconds.',
    objectives: [
      'Prove loop invariants and correctness rigorously.',
      'Model domain tasks as graphs and state transitions.',
      'Recognize computational hardness through polynomial reductions.',
    ],
    prerequisites: ['Basic programming and discrete math.'],
    expectedOutcomes: ['Sharpened analytical judgment for designing fast, provably correct algorithms.'],
    keyEquation: 'T(n) = a T(n / b) + f(n)',
    vizNodes: ['Problem Instance', 'Invariant Design', 'Asymptotic Analysis', 'Complexity Class'],
  }),
  buildCourse({
    slug: 'systems-and-architecture',
    programmeSlug: 'computer-science',
    index: '02',
    title: 'Systems & Architecture',
    subtitle: 'Execution pipelines, memory hierarchies, virtual memory, and operating system abstractions.',
    level: 'Core',
    durationLabel: '10 Weeks',
    motif: 'computational-grid',
    whatItTeaches:
      'Peels back the abstraction layers between source code and silicon: instruction execution, caches, paging, processes, threads, and I/O concurrency.',
    whyItMatters:
      'Real-world performance and reliability bugs live in the seam between software logic and hardware reality.',
    objectives: [
      'Reason about cache locality and memory bandwidth.',
      'Explain virtual address translation and process isolation.',
      'Identify race conditions and synchronization hazards.',
    ],
    prerequisites: ['Basic programming experience.'],
    expectedOutcomes: ['Grounded mental model of how machines actually execute software.'],
    vizNodes: ['Source Code', 'ISA & Pipeline', 'Cache & Memory', 'OS Scheduler'],
  }),
  buildCourse({
    slug: 'programming-languages',
    programmeSlug: 'computer-science',
    index: '03',
    title: 'Programming Languages',
    subtitle: 'Syntax, operational semantics, type systems, and the architecture of compilers.',
    level: 'Advanced',
    durationLabel: '10 Weeks',
    motif: 'computational-grid',
    whatItTeaches:
      'Studies how human intent is expressed formally and transformed safely into executable form through parsing, type inference, and intermediate representations.',
    whyItMatters:
      'Languages shape what thoughts feel effortless and which classes of errors become impossible to write.',
    objectives: [
      'Interpret abstract syntax trees and formal evaluation rules.',
      'Understand soundness and polymorphism in static type systems.',
      'Trace compilation passes from source to target code.',
    ],
    prerequisites: ['Algorithms & Complexity.'],
    expectedOutcomes: ['Deeper fluency across paradigms and language design tradeoffs.'],
    vizNodes: ['Tokenization & AST', 'Type Checking', 'IR Optimization', 'Code Generation'],
  }),
  buildCourse({
    slug: 'distributed-systems',
    programmeSlug: 'computer-science',
    index: '04',
    title: 'Distributed Systems',
    subtitle: 'Logical clocks, replication, consensus protocols, and resilience under partial failure.',
    level: 'Advanced',
    durationLabel: '10 Weeks',
    motif: 'computational-grid',
    whatItTeaches:
      'Explores how independent machines coordinate reliably across unreliable networks: ordering events, consistency models, Raft/Paxos consensus, and sharded storage.',
    whyItMatters:
      'Modern infrastructure—databases, search, and cloud compute—must stay coherent even while machines fail continuously.',
    objectives: [
      'Reason about happens-before ordering without global clocks.',
      'Evaluate tradeoffs between consistency, availability, and latency.',
      'Trace leader election and log replication protocols.',
    ],
    prerequisites: ['Systems & Architecture.'],
    expectedOutcomes: ['Ability to design and critique fault-tolerant distributed architectures.'],
    vizNodes: ['Partitioned State', 'Message Passing', 'Consensus Quorum', 'Fault Recovery'],
  }),

  // Bioinformatics
  buildCourse({
    slug: 'genomic-data-analysis',
    programmeSlug: 'bioinformatics',
    index: '01',
    title: 'Genomic Data Analysis',
    subtitle: 'High-throughput sequencing pipelines, variant calling, and quality-aware biological inference.',
    level: 'Core',
    durationLabel: '10 Weeks',
    motif: 'helix-matrix',
    whatItTeaches:
      'Covers the computational journey from raw FASTQ reads to aligned genomes, quality metrics, variant annotation, and population-scale association studies.',
    whyItMatters:
      'Careful computational hygiene distinguishes reproducible genomic discoveries from sequencing artifacts.',
    objectives: [
      'Audit base quality, adapter contamination, and coverage distributions.',
      'Interpret read alignment statistics and variant likelihoods.',
      'Contextualize genomic variants against reference annotations.',
    ],
    prerequisites: ['Elementary biology and basic statistics.'],
    expectedOutcomes: ['Practical fluency in end-to-end genomic analysis reasoning.'],
    vizNodes: ['Raw Reads', 'Quality & Alignment', 'Variant Calling', 'Functional Annotation'],
  }),
  buildCourse({
    slug: 'sequence-alignment-and-phylogenetics',
    programmeSlug: 'bioinformatics',
    index: '02',
    title: 'Sequence Alignment & Phylogenetics',
    subtitle: 'Dynamic programming, scoring matrices, multiple sequence alignment, and evolutionary trees.',
    level: 'Core',
    durationLabel: '08 Weeks',
    motif: 'helix-matrix',
    whatItTeaches:
      'Unpacks pairwise and multiple sequence alignment algorithms, substitution matrices, profile HMMs, and maximum-likelihood tree reconstruction.',
    whyItMatters:
      'Comparing biological sequences across species reveals conserved function and deep evolutionary history.',
    objectives: [
      'Trace Needleman–Wunsch and Smith–Waterman dynamic programming.',
      'Interpret BLOSUM/PAM substitution scores probabilistically.',
      'Evaluate bootstrap support on phylogenetic trees.',
    ],
    prerequisites: ['Algorithms intuition and basic biology.'],
    expectedOutcomes: ['Rigorous command of sequence comparison and evolutionary inference.'],
    vizNodes: ['Sequence Pair', 'DP Score Matrix', 'Multiple Alignment', 'Phylogenetic Tree'],
  }),
  buildCourse({
    slug: 'structural-bioinformatics',
    programmeSlug: 'bioinformatics',
    index: '03',
    title: 'Structural Bioinformatics',
    subtitle: 'Protein geometry, folding confidence, binding pockets, and macromolecular interactions.',
    level: 'Advanced',
    durationLabel: '10 Weeks',
    motif: 'helix-matrix',
    whatItTeaches:
      'Examines 3D atomic coordinates, Ramachandran torsion angles, domain architecture, structural alignment, and confidence interpretation of predicted folds.',
    whyItMatters:
      'Biological function emerges from shape and chemistry in three dimensions—not sequence letters alone.',
    objectives: [
      'Interpret dihedral angles, secondary structure, and tertiary packing.',
      'Evaluate pLDDT and predicted aligned error (PAE) critically.',
      'Compare binding-site geometries across homologous proteins.',
    ],
    prerequisites: ['Genomic Data Analysis or biochemistry basics.'],
    expectedOutcomes: ['Spatial literacy for analyzing experimental and predicted structures.'],
    vizNodes: ['Primary Sequence', 'Torsion & Fold', 'Domain Interfaces', 'Active Site Geometry'],
  }),
  buildCourse({
    slug: 'transcriptomics',
    programmeSlug: 'bioinformatics',
    index: '04',
    title: 'Transcriptomics',
    subtitle: 'Bulk and single-cell RNA expression analysis, normalization, and differential regulation.',
    level: 'Advanced',
    durationLabel: '08 Weeks',
    motif: 'helix-matrix',
    whatItTeaches:
      'Explores RNA-seq quantification, count-based dispersion modeling, batch effect correction, dimensionality reduction, and cell-state trajectory inference.',
    whyItMatters:
      'While the genome is mostly static, the transcriptome captures how cells respond dynamically to development, stress, and disease.',
    objectives: [
      'Model overdispersed gene counts carefully before testing hypotheses.',
      'Distinguish technical batch variation from true biological state.',
      'Interpret single-cell manifolds and marker enrichment responsibly.',
    ],
    prerequisites: ['Genomic Data Analysis', 'Statistical Inference.'],
    expectedOutcomes: ['Sound methodology for bulk and single-cell expression studies.'],
    vizNodes: ['Count Matrix', 'Normalization', 'Manifold Embedding', 'Differential Expression'],
  }),

  // Computational Biology
  buildCourse({
    slug: 'systems-biology',
    programmeSlug: 'computational-biology',
    index: '01',
    title: 'Systems Biology',
    subtitle: 'Dynamical modeling of gene circuits, feedback loops, bistability, and cellular homeostasis.',
    level: 'Core',
    durationLabel: '10 Weeks',
    motif: 'cellular-contours',
    whatItTeaches:
      'Uses ordinary differential equations, phase portraits, and sensitivity analysis to uncover how small biochemical motifs generate complex cellular behavior.',
    whyItMatters:
      'Living cells behave as integrated networks rather than isolated genes; dynamics reveal properties invisible from static parts lists.',
    objectives: [
      'Translate reaction diagrams into mass-action and Hill kinetics.',
      'Analyze steady states, oscillations, and bifurcation thresholds.',
      'Identify structural robustness in biological feedback loops.',
    ],
    prerequisites: ['Multivariable Calculus basics and cellular biology.'],
    expectedOutcomes: ['Intuitive mastery over nonlinear dynamics in living systems.'],
    keyEquation: 'dx/dt = α · (xⁿ / (Kⁿ + xⁿ)) − δx',
    vizNodes: ['Reaction Motif', 'Rate Equations', 'Phase Portrait', 'Emergent Phenotype'],
  }),
  buildCourse({
    slug: 'molecular-dynamics',
    programmeSlug: 'computational-biology',
    index: '02',
    title: 'Molecular Dynamics',
    subtitle: 'Force fields, statistical ensembles, numerical integration, and biomolecular motion.',
    level: 'Advanced',
    durationLabel: '10 Weeks',
    motif: 'cellular-contours',
    whatItTeaches:
      'Explores classical atomistic simulation: bonded and non-bonded potentials, thermostats, sampling limitations, free-energy landscapes, and trajectory diagnostics.',
    whyItMatters:
      'Static structures are single snapshots; dynamics govern ligand binding, allostery, and conformational transitions.',
    objectives: [
      'Interpret energy components within modern biomolecular force fields.',
      'Assess simulation convergence and sampling bottlenecks.',
      'Extract conformational ensembles from raw trajectories.',
    ],
    prerequisites: ['Structural Bioinformatics or introductory physical chemistry.'],
    expectedOutcomes: ['Critical literacy for designing and interpreting atomistic simulations.'],
    keyEquation: 'F_i = −∇_i U(r₁, …, r_N)',
    vizNodes: ['Initial Coordinates', 'Force Field Energy', 'Time Integration', 'Free-Energy Landscape'],
  }),
  buildCourse({
    slug: 'population-genetics',
    programmeSlug: 'computational-biology',
    index: '03',
    title: 'Population Genetics',
    subtitle: 'Genetic drift, selection, recombination, coalescent theory, and allele dynamics.',
    level: 'Core',
    durationLabel: '08 Weeks',
    motif: 'cellular-contours',
    whatItTeaches:
      'Quantifies how mutation, drift, migration, and natural selection shape genetic variation across generations and structured populations.',
    whyItMatters:
      'Evolutionary dynamics provide the mathematical backbone connecting molecular variation to species history and human genetics.',
    objectives: [
      'Model allele frequency trajectories under drift and selection.',
      'Interpret linkage disequilibrium and effective population size.',
      'Trace ancestry backwards using coalescent intuition.',
    ],
    prerequisites: ['Probability & Measure basics.'],
    expectedOutcomes: ['Fluent quantitative reasoning about evolutionary processes.'],
    vizNodes: ['Variation Pool', 'Evolutionary Forces', 'Coalescent History', 'Allele Spectrum'],
  }),
  buildCourse({
    slug: 'biological-network-modeling',
    programmeSlug: 'computational-biology',
    index: '04',
    title: 'Biological Network Modeling',
    subtitle: 'Graph topology, signaling pathways, metabolic flux balance, and perturbation analysis.',
    level: 'Seminar',
    durationLabel: '08 Weeks',
    motif: 'cellular-contours',
    whatItTeaches:
      'Investigates protein–protein interaction graphs, gene regulatory inference, constraint-based metabolic models, and network-level vulnerability.',
    whyItMatters:
      'Complex phenotypes often arise from subtle shifts across interacting pathways rather than single-gene failures.',
    objectives: [
      'Distinguish genuine structural hubs from ascertainment bias.',
      'Formulate flux balance constraints on metabolic networks.',
      'Simulate targeted perturbations across signaling graphs.',
    ],
    prerequisites: ['Systems Biology or Linear Algebra.'],
    expectedOutcomes: ['Structured framework for reasoning across interacting biological layers.'],
    vizNodes: ['Interaction Graph', 'Flux Constraints', 'Perturbation Test', 'Pathway Response'],
  }),

  // Data Science
  buildCourse({
    slug: 'statistical-inference',
    programmeSlug: 'data-science',
    index: '01',
    title: 'Statistical Inference',
    subtitle: 'Estimation, likelihood, confidence intervals, hypothesis testing, and Bayesian updating.',
    level: 'Foundational',
    durationLabel: '10 Weeks',
    motif: 'manifold-field',
    whatItTeaches:
      'Builds principled inferential reasoning covering point estimation, maximum likelihood, frequentist error control, bootstrap resampling, and Bayesian posteriors.',
    whyItMatters:
      'Misapplied statistics turn noise into confident error. Sound inference keeps empirical reasoning honest under uncertainty.',
    objectives: [
      'Derive maximum likelihood estimators and inspect sampling variance.',
      'Interpret p-values, confidence intervals, and Bayes factors accurately.',
      'Apply nonparametric bootstrap methods where formulas fail.',
    ],
    prerequisites: ['Elementary probability and calculus.'],
    expectedOutcomes: ['Disciplined command of uncertainty quantification across disciplines.'],
    keyEquation: 'ℓ(θ) = ∑ log f(x_i ; θ)',
    vizNodes: ['Data Sample', 'Statistical Model', 'Likelihood Surface', 'Interval & Decision'],
  }),
  buildCourse({
    slug: 'data-engineering-foundations',
    programmeSlug: 'data-science',
    index: '02',
    title: 'Data Engineering Foundations',
    subtitle: 'Schemas, lineage, reproducible pipelines, and analytical storage design.',
    level: 'Core',
    durationLabel: '08 Weeks',
    motif: 'manifold-field',
    whatItTeaches:
      'Focuses on reliable data architecture: relational modeling, idempotent ingestion, schema evolution, data quality contracts, and lineage tracking.',
    whyItMatters:
      'No model can outperform the integrity of the pipeline feeding it. Clean engineering turns fragile scripts into durable infrastructure.',
    objectives: [
      'Design normalized and columnar analytical schemas deliberately.',
      'Build idempotent transformation stages with clear validation gates.',
      'Track provenance from raw measurement to downstream analysis.',
    ],
    prerequisites: ['Basic programming and SQL familiarity.'],
    expectedOutcomes: ['Confidence structuring reproducible, auditable analytical workflows.'],
    vizNodes: ['Source Ingestion', 'Schema Contracts', 'Transformations', 'Analytical Store'],
  }),
  buildCourse({
    slug: 'causal-inference',
    programmeSlug: 'data-science',
    index: '03',
    title: 'Causal Inference',
    subtitle: 'Potential outcomes, directed acyclic graphs, confounding, and quasi-experimental design.',
    level: 'Advanced',
    durationLabel: '10 Weeks',
    motif: 'manifold-field',
    whatItTeaches:
      'Distinguishes seeing from doing using structural causal graphs, backdoor/frontdoor criteria, propensity weighting, difference-in-differences, and instrumental variables.',
    whyItMatters:
      'Predictive models excel at forecasting what happens next; policy and science require knowing what happens when we intervene.',
    objectives: [
      'Encode domain assumptions transparently in causal DAGs.',
      'Identify valid adjustment sets and avoid collider bias.',
      'Evaluate identification assumptions critically on observational data.',
    ],
    prerequisites: ['Statistical Inference.'],
    expectedOutcomes: ['Sharp separation between correlation, prediction, and causation.'],
    keyEquation: 'P(Y | do(X = x)) ≠ P(Y | X = x)',
    vizNodes: ['Causal Graph', 'Identification Check', 'Estimation Strategy', 'Sensitivity Analysis'],
  }),
  buildCourse({
    slug: 'experimental-design',
    programmeSlug: 'data-science',
    index: '04',
    title: 'Experimental Design',
    subtitle: 'Randomization, statistical power, variance reduction, and sequential testing.',
    level: 'Core',
    durationLabel: '08 Weeks',
    motif: 'manifold-field',
    whatItTeaches:
      'Covers randomized controlled trials, blocking, factorial designs, power calculations, multiple testing corrections, and early-stopping bias.',
    whyItMatters:
      'A well-designed experiment answers hard questions with simple math; a poorly designed one cannot be rescued by complex models.',
    objectives: [
      'Compute minimum detectable effects and sample sizes realistically.',
      'Reduce variance responsibly through pre-experiment covariates.',
      'Control false discovery rates across multiple comparisons.',
    ],
    prerequisites: ['Statistical Inference.'],
    expectedOutcomes: ['Ability to design, execute, and interpret rigorous controlled experiments.'],
    vizNodes: ['Hypothesis & Metric', 'Randomization Unit', 'Power & Exposure', 'Readout & Inference'],
  }),
];

export function getCoursesByProgramme(programmeSlug: string): Course[] {
  return courses.filter((c) => c.programmeSlug === programmeSlug);
}

export function getCourseBySlugs(programmeSlug: string, courseSlug: string): Course | undefined {
  return courses.find((c) => c.programmeSlug === programmeSlug && c.slug === courseSlug);
}

export function getCoursesBySlugs(slugs: string[]): Course[] {
  return slugs
    .map((slug) => courses.find((c) => c.slug === slug))
    .filter((c): c is Course => Boolean(c));
}

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}
