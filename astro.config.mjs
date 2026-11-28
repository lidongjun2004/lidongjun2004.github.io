// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

const juniorFallBase = '/academics/curriculum/3-junior/1-fall';
const juniorSpringBase = '/academics/curriculum/3-junior/2-spring';

function numberedPostRedirects(
  base,
  course,
  folder,
  currentStart,
  slugs,
  oldStart = currentStart,
) {
  const entries = [];

  slugs.forEach((slug, index) => {
    const currentNumber = String(currentStart + index).padStart(2, '0');
    const currentName = `${currentNumber}-${slug}`;
    const destination = `${base}/${course}/${folder}/${currentName}`;

    entries.push([`${base}/${course}/${currentName}`, destination]);

    const oldNumber = String(oldStart + index).padStart(2, '0');
    if (oldNumber !== currentNumber) {
      entries.push([`${base}/${course}/${oldNumber}-${slug}`, destination]);
    }
  });

  return Object.fromEntries(entries);
}

function movedPostRedirects(base, course, folder, filenames) {
  return Object.fromEntries(
    filenames.map((filename) => [
      `${base}/${course}/${filename}`,
      `${base}/${course}/${folder}/${filename}`,
    ]),
  );
}

function categorizedCourseRedirects(base, course, categories) {
  return Object.assign(
    {},
    ...Object.entries(categories).map(([folder, filenames]) =>
      movedPostRedirects(base, course, folder, filenames),
    ),
  );
}

const machineLearningLessons = [
  'introduction-and-research-progress',
  'alpha-go',
  'statistical-learning-theory',
  'linear-regression',
  'bayesian-learning',
  'hidden-markov-model',
  'decision-tree',
  'reinforcement-learning',
  'linear-discriminant-functions',
  'neural-networks',
  'support-vector-machines',
  'adaboost-and-object-detection',
  'random-forest',
  'pca-and-subspace-learning',
  'sparse-representation',
  'deep-learning-and-mlp',
  'gradient-descent-and-backpropagation',
  'convolution-and-filters',
  'pooling-and-cnn-structure',
  'language-models-and-rnn',
  'lstm-and-sequence-generation',
  'automatic-differentiation',
  'loss-functions-and-basic-tasks',
  'visual-detection-segmentation-pose',
  'optimization-landscape-and-minibatches',
  'optimizers-and-learning-rate-schedules',
  'activation-and-initialization',
  'normalization',
  'cnn-architectures',
  'transformer',
];

const machineLearningHomework = [
  'presentation-pagerank',
  'presentation-ppo',
  'homework-subitizing',
  'homework-q-learning',
  'homework-gradient-descent-beale',
  'final-project-deep-learning',
];

const algorithmLessons = [
  'introduction-and-algorithm-analysis',
  'asymptotic-notations',
  'merge-sort',
  'solving-recurrences',
  'maximum-subarray-divide-conquer',
  'inversion-counting-and-quicksort',
  'selection-problem',
  'heapsort-and-comparison-lower-bound',
  'polynomial-multiplication-and-fft',
  'zero-one-knapsack',
  'maximum-subarray-dynamic-programming',
  'longest-common-subsequence',
  'minimum-edit-distance',
  'rod-cutting',
  'matrix-chain-multiplication',
  'optimal-binary-search-tree',
  'fractional-knapsack',
  'huffman-coding',
  'activity-selection',
  'graph-fundamentals',
  'breadth-first-search',
  'depth-first-search',
  'directed-graph-dfs',
  'cycle-detection-and-topological-sort',
  'strongly-connected-components',
  'minimum-spanning-trees',
  'shortest-paths',
  'bipartite-matching',
  'maximum-flow',
  'p-np-npc',
  'final-review',
];

const algorithmHomework = [
  'homework-1-recurrences-and-basic-algorithms',
  'homework-2-dynamic-programming',
  'homework-3-huffman-dp-and-greedy',
  'homework-4-graph-algorithms',
];

const controlLessons = [
  'control-systems-overview',
  'mathematical-models-and-block-diagrams',
  'time-domain-analysis',
  'root-locus',
  'frequency-response',
  'state-space-models-and-transition',
  'controllability',
  'observability-and-minimal-realization',
  'state-feedback-and-observers',
  'exercise-review',
];

const dynamicalSystemsLessons = [
  'dynamical-systems-overview',
  'one-dimensional-flows',
  'one-dimensional-bifurcations',
  'flows-on-the-circle',
  'two-dimensional-linear-systems',
  'nonlinear-phase-plane',
  'phase-plane-geometry',
  'limit-cycles',
  'planar-bifurcations',
  'lorenz-system-and-chaos',
  'one-dimensional-maps',
  'fractals-and-baker-map',
  'strange-attractors',
];

const dynamicalSystemsHomework = [
  'homework-week-01',
  'homework-week-02',
  'homework-week-03',
  'homework-week-04',
  'homework-week-06',
  'homework-week-07',
  'homework-week-08',
  'homework-week-09',
  'homework-week-10',
  'homework-week-11',
  'final-project-lorenz-parameter-space',
];

const optimizationLessons = [
  'introduction-and-modeling',
  'linear-programming-fundamentals',
  'simplex-tableau',
  'simplex-initialization-and-special-cases',
  'linear-programming-duality',
  'dual-simplex-method',
  'sensitivity-analysis',
  'linear-programming-complexity',
  'convex-separation-theorems',
  'convex-functions-and-programming',
  'unconstrained-optimality',
  'constrained-optimality',
  'lagrangian-duality',
  'algorithm-convergence',
  'line-search',
  'gradient-and-newton-methods',
  'conjugate-gradient',
  'quasi-newton-dfp',
  'powell-method',
  'zoutendijk-feasible-directions',
  'reduced-gradient-methods',
];

const optimizationHomework = [
  'homework-week-2',
  'homework-week-3',
  'homework-week-6',
  'homework-week-8',
  'homework-week-9',
  'homework-week-10',
  'homework-week-11',
  'homework-week-12',
];

const techStackRedirects = {
  '/tech-stack': '/tech-map',
  '/tech-stack/algorithm': '/tech-map/04-algorithm',
  '/tech-stack/artificial-intelligence': '/tech-map/06-artificial-intelligence',
  '/tech-stack/artificial-intelligence/ai-application': '/tech-map/06-artificial-intelligence',
  '/tech-stack/artificial-intelligence/ai-infra': '/tech-map/06-artificial-intelligence',
  '/tech-stack/artificial-intelligence/computer-vision': '/tech-map/06-artificial-intelligence',
  '/tech-stack/artificial-intelligence/generative-models': '/tech-map/06-artificial-intelligence',
  '/tech-stack/computer-science': '/tech-map/02-computer-science',
  '/tech-stack/computer-science/computer-architecture': '/tech-map/02-computer-science',
  '/tech-stack/computer-science/computer-networking': '/tech-map/02-computer-science',
  '/tech-stack/computer-science/database': '/tech-map/02-computer-science',
  '/tech-stack/computer-science/distributed-systems': '/tech-map/02-computer-science',
  '/tech-stack/computer-science/operating-systems': '/tech-map/02-computer-science',
  '/tech-stack/foreign-languages': '/tech-map/07-foreign-languages',
  '/tech-stack/foreign-languages/english': '/tech-map/07-foreign-languages/00-english',
  '/tech-stack/foreign-languages/english/ielts': '/tech-map/07-foreign-languages/00-english/00-ielts',
  '/tech-stack/foreign-languages/english/ielts/ielts-notes': '/tech-map/07-foreign-languages/00-english/00-ielts/01-ielts-notes',
  '/tech-stack/foreign-languages/english/ielts/ielts-speaking': '/tech-map/07-foreign-languages/00-english/00-ielts/00-ielts-speaking',
  '/tech-stack/high-school-knowledge': '/tech-map/08-high-school-knowledge',
  '/tech-stack/high-school-knowledge/biology': '/tech-map/08-high-school-knowledge/05-biology',
  '/tech-stack/high-school-knowledge/biology/00-knowledge-framework': '/tech-map/08-high-school-knowledge/05-biology/00-knowledge-framework',
  '/tech-stack/high-school-knowledge/biology/01-experimental-methods': '/tech-map/08-high-school-knowledge/05-biology/01-experimental-methods',
  '/tech-stack/high-school-knowledge/biology/02-task-list': '/tech-map/08-high-school-knowledge/05-biology/02-task-list',
  '/tech-stack/high-school-knowledge/biology/03-textbook-experiments': '/tech-map/08-high-school-knowledge/05-biology/03-textbook-experiments',
  '/tech-stack/high-school-knowledge/biology/04-answering-rules': '/tech-map/08-high-school-knowledge/05-biology/04-answering-rules',
  '/tech-stack/high-school-knowledge/biology/05-exam-cheat-sheet': '/tech-map/08-high-school-knowledge/05-biology/05-exam-cheat-sheet',
  '/tech-stack/high-school-knowledge/chemistry': '/tech-map/08-high-school-knowledge/04-chemistry',
  '/tech-stack/high-school-knowledge/chemistry/00-experimental-inquiry': '/tech-map/08-high-school-knowledge/04-chemistry/00-experimental-inquiry',
  '/tech-stack/high-school-knowledge/chemistry/01-experiments': '/tech-map/08-high-school-knowledge/04-chemistry/01-experiments',
  '/tech-stack/high-school-knowledge/chemistry/02-principles': '/tech-map/08-high-school-knowledge/04-chemistry/02-principles',
  '/tech-stack/high-school-knowledge/chemistry/03-elements-and-compounds': '/tech-map/08-high-school-knowledge/04-chemistry/03-elements-and-compounds',
  '/tech-stack/high-school-knowledge/chemistry/04-organic': '/tech-map/08-high-school-knowledge/04-chemistry/04-organic',
  '/tech-stack/high-school-knowledge/chemistry/05-structure': '/tech-map/08-high-school-knowledge/04-chemistry/05-structure',
  '/tech-stack/high-school-knowledge/chemistry/06-chemical-industry': '/tech-map/08-high-school-knowledge/04-chemistry/06-chemical-industry',
  '/tech-stack/high-school-knowledge/chemistry/07-equations': '/tech-map/08-high-school-knowledge/04-chemistry/07-equations',
  '/tech-stack/high-school-knowledge/chemistry/08-electrochemistry': '/tech-map/08-high-school-knowledge/04-chemistry/08-electrochemistry',
  '/tech-stack/high-school-knowledge/chemistry/09-exam-cheat-sheet': '/tech-map/08-high-school-knowledge/04-chemistry/09-exam-cheat-sheet',
  '/tech-stack/high-school-knowledge/chemistry/knowledge-map': '/tech-map/08-high-school-knowledge/04-chemistry/10-knowledge-map',
  '/tech-stack/high-school-knowledge/chemistry/knowledge-map/structure': '/tech-map/08-high-school-knowledge/04-chemistry/10-knowledge-map/00-structure',
  '/tech-stack/high-school-knowledge/chinese': '/tech-map/08-high-school-knowledge/00-chinese',
  '/tech-stack/high-school-knowledge/chinese/00-checklist': '/tech-map/08-high-school-knowledge/00-chinese/00-checklist',
  '/tech-stack/high-school-knowledge/chinese/01-exam-cheat-sheet': '/tech-map/08-high-school-knowledge/00-chinese/01-exam-cheat-sheet',
  '/tech-stack/high-school-knowledge/chinese/classics': '/tech-map/08-high-school-knowledge/00-chinese/04-classics',
  '/tech-stack/high-school-knowledge/chinese/classics/analects': '/tech-map/08-high-school-knowledge/00-chinese/04-classics/00-analects',
  '/tech-stack/high-school-knowledge/chinese/classics/analects/core-ideas': '/tech-map/08-high-school-knowledge/00-chinese/04-classics/00-analects/00-core-ideas',
  '/tech-stack/high-school-knowledge/chinese/classics/dream-of-the-red-chamber': '/tech-map/08-high-school-knowledge/00-chinese/04-classics/01-dream-of-the-red-chamber',
  '/tech-stack/high-school-knowledge/chinese/classics/dream-of-the-red-chamber/00-characters': '/tech-map/08-high-school-knowledge/00-chinese/04-classics/01-dream-of-the-red-chamber/00-characters',
  '/tech-stack/high-school-knowledge/chinese/classics/dream-of-the-red-chamber/01-key-plots': '/tech-map/08-high-school-knowledge/00-chinese/04-classics/01-dream-of-the-red-chamber/01-key-plots',
  '/tech-stack/high-school-knowledge/chinese/informational-texts': '/tech-map/08-high-school-knowledge/00-chinese/02-informational-texts',
  '/tech-stack/high-school-knowledge/chinese/informational-texts/classical-chinese': '/tech-map/08-high-school-knowledge/00-chinese/02-informational-texts/01-classical-chinese',
  '/tech-stack/high-school-knowledge/chinese/informational-texts/classical-chinese/00-classical-chinese-15min': '/tech-map/08-high-school-knowledge/00-chinese/02-informational-texts/01-classical-chinese/00-classical-chinese-15min',
  '/tech-stack/high-school-knowledge/chinese/informational-texts/classical-chinese/01-answering-rules': '/tech-map/08-high-school-knowledge/00-chinese/02-informational-texts/01-classical-chinese/01-answering-rules',
  '/tech-stack/high-school-knowledge/chinese/informational-texts/multi-text-16min': '/tech-map/08-high-school-knowledge/00-chinese/02-informational-texts/00-multi-text-16min',
  '/tech-stack/high-school-knowledge/chinese/literary-texts': '/tech-map/08-high-school-knowledge/00-chinese/03-literary-texts',
  '/tech-stack/high-school-knowledge/chinese/literary-texts/00-knowledge-summary': '/tech-map/08-high-school-knowledge/00-chinese/03-literary-texts/00-knowledge-summary',
  '/tech-stack/high-school-knowledge/chinese/literary-texts/01-prose-lecture': '/tech-map/08-high-school-knowledge/00-chinese/03-literary-texts/01-prose-lecture',
  '/tech-stack/high-school-knowledge/chinese/literary-texts/classical-poetry': '/tech-map/08-high-school-knowledge/00-chinese/03-literary-texts/03-classical-poetry',
  '/tech-stack/high-school-knowledge/chinese/literary-texts/classical-poetry/00-subjective-question-methods': '/tech-map/08-high-school-knowledge/00-chinese/03-literary-texts/03-classical-poetry/00-subjective-question-methods',
  '/tech-stack/high-school-knowledge/chinese/literary-texts/classical-poetry/01-nine-keys': '/tech-map/08-high-school-knowledge/00-chinese/03-literary-texts/03-classical-poetry/01-nine-keys',
  '/tech-stack/high-school-knowledge/chinese/literary-texts/prose': '/tech-map/08-high-school-knowledge/00-chinese/03-literary-texts/02-prose',
  '/tech-stack/high-school-knowledge/chinese/literary-texts/prose/answering-rules': '/tech-map/08-high-school-knowledge/00-chinese/03-literary-texts/02-prose/00-answering-rules',
  '/tech-stack/high-school-knowledge/chinese/writing': '/tech-map/08-high-school-knowledge/00-chinese/05-writing',
  '/tech-stack/high-school-knowledge/chinese/writing/00-materials': '/tech-map/08-high-school-knowledge/00-chinese/05-writing/00-materials',
  '/tech-stack/high-school-knowledge/chinese/writing/01-writing-philosophy': '/tech-map/08-high-school-knowledge/00-chinese/05-writing/01-writing-philosophy',
  '/tech-stack/high-school-knowledge/chinese/writing/02-essay-outline': '/tech-map/08-high-school-knowledge/00-chinese/05-writing/02-essay-outline',
  '/tech-stack/high-school-knowledge/chinese/writing/03-good-words': '/tech-map/08-high-school-knowledge/00-chinese/05-writing/03-good-words',
  '/tech-stack/high-school-knowledge/chinese/writing/04-good-sentences': '/tech-map/08-high-school-knowledge/00-chinese/05-writing/04-good-sentences',
  '/tech-stack/high-school-knowledge/chinese/writing/05-argumentative-essay-coaching': '/tech-map/08-high-school-knowledge/00-chinese/05-writing/05-argumentative-essay-coaching',
  '/tech-stack/high-school-knowledge/chinese/writing/06-metaphor-imagery': '/tech-map/08-high-school-knowledge/00-chinese/05-writing/06-metaphor-imagery',
  '/tech-stack/high-school-knowledge/english': '/tech-map/08-high-school-knowledge/02-english',
  '/tech-stack/high-school-knowledge/english/00-reading-comprehension': '/tech-map/08-high-school-knowledge/02-english/00-reading-comprehension',
  '/tech-stack/high-school-knowledge/english/01-cloze': '/tech-map/08-high-school-knowledge/02-english/01-cloze',
  '/tech-stack/high-school-knowledge/english/02-familiar-words-rare-meanings': '/tech-map/08-high-school-knowledge/02-english/02-familiar-words-rare-meanings',
  '/tech-stack/high-school-knowledge/english/03-grammar': '/tech-map/08-high-school-knowledge/02-english/03-grammar',
  '/tech-stack/high-school-knowledge/english/04-verb-preposition-phrases': '/tech-map/08-high-school-knowledge/02-english/04-verb-preposition-phrases',
  '/tech-stack/high-school-knowledge/english/writing': '/tech-map/08-high-school-knowledge/02-english/05-writing',
  '/tech-stack/high-school-knowledge/english/writing/00-essay-outline': '/tech-map/08-high-school-knowledge/02-english/05-writing/00-essay-outline',
  '/tech-stack/high-school-knowledge/english/writing/01-structure': '/tech-map/08-high-school-knowledge/02-english/05-writing/01-structure',
  '/tech-stack/high-school-knowledge/english/writing/02-essay-types': '/tech-map/08-high-school-knowledge/02-english/05-writing/02-essay-types',
  '/tech-stack/high-school-knowledge/english/writing/03-topics': '/tech-map/08-high-school-knowledge/02-english/05-writing/03-topics',
  '/tech-stack/high-school-knowledge/english/writing/04-advanced-sentence-patterns': '/tech-map/08-high-school-knowledge/02-english/05-writing/04-advanced-sentence-patterns',
  '/tech-stack/high-school-knowledge/english/writing/05-reading-express': '/tech-map/08-high-school-knowledge/02-english/05-writing/05-reading-express',
  '/tech-stack/high-school-knowledge/english/writing/06-full-essays': '/tech-map/08-high-school-knowledge/02-english/05-writing/06-full-essays',
  '/tech-stack/high-school-knowledge/gaokao': '/tech-map/08-high-school-knowledge/06-gaokao',
  '/tech-stack/high-school-knowledge/gaokao/pku-lecture': '/tech-map/08-high-school-knowledge/06-gaokao/00-pku-lecture',
  '/tech-stack/high-school-knowledge/gaokao/qiangji': '/tech-map/08-high-school-knowledge/06-gaokao/01-qiangji',
  '/tech-stack/high-school-knowledge/gaokao/qiangji/00-interview': '/tech-map/08-high-school-knowledge/06-gaokao/01-qiangji/00-interview',
  '/tech-stack/high-school-knowledge/gaokao/qiangji/01-interview-materials': '/tech-map/08-high-school-knowledge/06-gaokao/01-qiangji/01-interview-materials',
  '/tech-stack/high-school-knowledge/math': '/tech-map/08-high-school-knowledge/01-math',
  '/tech-stack/high-school-knowledge/math/00-common-mistakes': '/tech-map/08-high-school-knowledge/01-math/00-common-mistakes',
  '/tech-stack/high-school-knowledge/math/01-advanced-transformations': '/tech-map/08-high-school-knowledge/01-math/01-advanced-transformations',
  '/tech-stack/high-school-knowledge/math/02-thinking-methods': '/tech-map/08-high-school-knowledge/01-math/02-thinking-methods',
  '/tech-stack/high-school-knowledge/math/03-standard-steps': '/tech-map/08-high-school-knowledge/01-math/03-standard-steps',
  '/tech-stack/high-school-knowledge/math/05-sequences-overview': '/tech-map/08-high-school-knowledge/01-math/04-sequences-overview',
  '/tech-stack/high-school-knowledge/math/derivatives': '/tech-map/08-high-school-knowledge/01-math/05-derivatives',
  '/tech-stack/high-school-knowledge/math/derivatives/two-variables': '/tech-map/08-high-school-knowledge/01-math/05-derivatives/00-two-variables',
  '/tech-stack/high-school-knowledge/physics': '/tech-map/08-high-school-knowledge/03-physics',
  '/tech-stack/high-school-knowledge/physics/00-answering-rules': '/tech-map/08-high-school-knowledge/03-physics/00-answering-rules',
  '/tech-stack/high-school-knowledge/physics/01-classic-models': '/tech-map/08-high-school-knowledge/03-physics/01-classic-models',
  '/tech-stack/high-school-knowledge/physics/02-experiments': '/tech-map/08-high-school-knowledge/03-physics/02-experiments',
  '/tech-stack/high-school-knowledge/physics/03-calculations': '/tech-map/08-high-school-knowledge/03-physics/03-calculations',
  '/tech-stack/high-school-knowledge/physics/04-exam-cheat-sheet': '/tech-map/08-high-school-knowledge/03-physics/04-exam-cheat-sheet',
  '/tech-stack/math': '/tech-map/01-math',
  '/tech-stack/math/linear-algebra': '/tech-map/01-math',
  '/tech-stack/math/optimization': '/tech-map/01-math',
  '/tech-stack/math/probability-statistics': '/tech-map/01-math',
  '/tech-stack/programming-language': '/tech-map/03-programming-language',
  '/tech-stack/programming-language/c': '/tech-map/03-programming-language/00-c',
  '/tech-stack/programming-language/c/00-c-vs-cpp': '/tech-map/03-programming-language/00-c/00-pitfalls',
  '/tech-stack/programming-language/c/01-pointers': '/tech-map/03-programming-language/00-c/01-pointers',
  '/tech-stack/programming-language/c/headers': '/tech-map/03-programming-language/00-c/02-headers',
  '/tech-stack/programming-language/c/headers/00-ctype-h': '/tech-map/03-programming-language/00-c/02-headers/00-ctype-h',
  '/tech-stack/programming-language/c/headers/01-string-h': '/tech-map/03-programming-language/00-c/02-headers/01-string-h',
  '/tech-stack/programming-language/c/headers/02-stdio-h': '/tech-map/03-programming-language/00-c/02-headers/02-stdio-h',
  '/tech-stack/programming-language/go': '/tech-map/03-programming-language',
  '/tech-stack/programming-language/python': '/tech-map/03-programming-language',
  '/tech-stack/software-engineering': '/tech-map/05-software-engineering',
  '/tech-stack/software-engineering/backend': '/tech-map/05-software-engineering',
  '/tech-stack/software-engineering/cloud-native': '/tech-map/05-software-engineering',
  '/tech-stack/software-engineering/developer-tools': '/tech-map/05-software-engineering',
  '/tech-stack/software-engineering/observability': '/tech-map/05-software-engineering',
};

// https://astro.build/config
export default defineConfig({
  site: 'https://www.lidongjun.com',
  redirects: {
    ...numberedPostRedirects(
      juniorFallBase,
      '机器学习',
      '02-lessons',
      2,
      machineLearningLessons,
      0,
    ),
    ...numberedPostRedirects(
      juniorFallBase,
      '机器学习',
      '03-homework',
      32,
      machineLearningHomework,
      30,
    ),
    ...numberedPostRedirects(
      juniorFallBase,
      '算法设计与分析',
      '02-lessons',
      2,
      algorithmLessons,
      1,
    ),
    ...numberedPostRedirects(
      juniorFallBase,
      '算法设计与分析',
      '03-homework',
      33,
      algorithmHomework,
      32,
    ),
    ...numberedPostRedirects(
      juniorFallBase,
      '自动控制基础',
      '02-lessons',
      2,
      controlLessons,
      1,
    ),
    ...numberedPostRedirects(
      juniorFallBase,
      '动力系统',
      '02-lessons',
      2,
      dynamicalSystemsLessons,
    ),
    ...numberedPostRedirects(
      juniorFallBase,
      '动力系统',
      '03-homework',
      15,
      dynamicalSystemsHomework,
    ),
    ...numberedPostRedirects(
      juniorFallBase,
      '最优化方法',
      '02-lessons',
      2,
      optimizationLessons,
    ),
    ...numberedPostRedirects(
      juniorFallBase,
      '最优化方法',
      '03-homework',
      23,
      optimizationHomework,
    ),
    [`${juniorFallBase}/算法设计与分析/00-2025-fall-exam`]:
      `${juniorFallBase}/算法设计与分析/01-past-exams/00-2025-fall-exam`,
    [`${juniorFallBase}/自动控制基础/00-2025-fall-exam`]:
      `${juniorFallBase}/自动控制基础/01-past-exams/00-2025-fall-exam`,
    [`${juniorFallBase}/机器学习/02-lessons/16-gradient-descent-and-backpropagation`]:
      `${juniorFallBase}/机器学习/02-lessons/18-gradient-descent-and-backpropagation`,
    [`${juniorFallBase}/机器学习/02-lessons/18-pooling-and-cnn-structure`]:
      `${juniorFallBase}/机器学习/02-lessons/20-pooling-and-cnn-structure`,
    [`${juniorFallBase}/机器学习/02-lessons/20-lstm-and-sequence-generation`]:
      `${juniorFallBase}/机器学习/02-lessons/22-lstm-and-sequence-generation`,
    [`${juniorFallBase}/机器学习/02-lessons/19-language-models-and-rnn`]:
      `${juniorFallBase}/机器学习/02-lessons/21-language-models-and-rnn`,
    ...categorizedCourseRedirects(juniorSpringBase, '博弈论', {
      '02-lessons': [
        '02-lesson-01-overview-and-normal-form',
        '03-lesson-02-pure-strategy-nash',
        '04-lesson-03-mixed-strategy-nash',
        '05-lesson-04-nash-properties-and-static-applications',
        '06-lesson-05-extensive-form-and-spne',
        '07-lesson-06-repeated-games-and-bargaining',
        '08-lesson-07-dynamic-complete-applications',
        '09-lesson-08-bayesian-nash',
        '10-lesson-09-pbe-and-signaling',
        '11-lesson-10-signaling-applications-and-refinements',
      ],
    }),
    ...categorizedCourseRedirects(juniorSpringBase, '智能控制与机器人', {
      '02-lessons': [
        '01-lesson-01-introduction',
        '02-lesson-02-expert-system',
        '03-lesson-03-fuzzy-control',
        '04-lesson-04-tsk-mamba',
        '05-lesson-05-neural-network-control',
        '06-lesson-06-ilc-reinforcement-learning',
        '07-lesson-07-optical-flow',
        '08-lesson-08-embodied-vla',
        '09-lesson-09-safety-ethics',
        '10-lesson-10-navila-vla-deployment',
      ],
    }),
    ...categorizedCourseRedirects(juniorSpringBase, '模式识别与机器视觉', {
      '02-lessons': [
        '02-lesson-01-pattern-recognition-system',
        '03-lesson-02-bayesian-decision-theory',
        '04-lesson-03-maximum-likelihood-estimation',
        '05-lesson-04-support-vector-machine',
        '06-lesson-05-principal-component-analysis',
        '07-lesson-06-k-means-clustering',
        '08-lesson-07-deep-neural-networks',
        '09-lesson-08-image-classification-vit-swin',
        '10-lesson-09-image-segmentation-sam',
        '11-lesson-10-object-detection',
        '12-lesson-11-generative-adversarial-networks',
        '13-lesson-12-diffusion-models',
        '14-lesson-13-foundation-models-and-clip',
      ],
      '03-homework': ['16-vggnet-course-project'],
    }),
    ...categorizedCourseRedirects(juniorSpringBase, '知识图谱', {
      '02-lessons': [
        '01-lesson-01-overview',
        '02-lesson-02-knowledge-representation',
        '03-lesson-03-knowledge-extraction-overview',
        '04-lesson-04-semi-structured-extraction',
        '05-lesson-05-unstructured-extraction',
        '06-lesson-06-ner-frontier-and-llm-extraction',
        '07-lesson-07-knowledge-graph-fusion',
        '08-lesson-08-storage-and-retrieval',
        '09-lesson-09-reasoning',
        '10-lesson-10-kge-and-reasoning-foundations',
        '11-lesson-11-advanced-kge-and-reasoning',
        '12-lesson-12-applications',
      ],
    }),
    ...categorizedCourseRedirects(juniorSpringBase, '科学研讨与实践', {
      '03-homework': ['01-course-assignment'],
    }),
    [`${juniorSpringBase}/博弈论/00-202x-spring-exam`]:
      `${juniorSpringBase}/博弈论/01-past-exams/00-202x-spring-exam`,
    [`${juniorSpringBase}/博弈论/01-202x-spring-exam`]:
      `${juniorSpringBase}/博弈论/01-past-exams/00-202x-spring-exam`,
    [`${juniorSpringBase}/博弈论/12-homework-solutions`]:
      `${juniorSpringBase}/博弈论/03-homework`,
    [`${juniorSpringBase}/博弈论/03-homework/12-homework-solutions`]:
      `${juniorSpringBase}/博弈论/03-homework`,
    [`${juniorSpringBase}/智能控制与机器人/00-2026-spring-exam`]:
      `${juniorSpringBase}/智能控制与机器人/01-past-exams/00-2026-spring-exam`,
    [`${juniorSpringBase}/智能控制与机器人/01-2026-spring-exam`]:
      `${juniorSpringBase}/智能控制与机器人/01-past-exams/00-2026-spring-exam`,
    [`${juniorSpringBase}/智能控制与机器人/11-homework-and-projects`]:
      `${juniorSpringBase}/智能控制与机器人/03-homework`,
    [`${juniorSpringBase}/智能控制与机器人/03-homework/11-homework-and-projects`]:
      `${juniorSpringBase}/智能控制与机器人/03-homework`,
    [`${juniorSpringBase}/模式识别与机器视觉/00-2025-spring-exam-topics`]:
      `${juniorSpringBase}/模式识别与机器视觉/01-past-exams/01-2025-spring-exam-topics`,
    [`${juniorSpringBase}/模式识别与机器视觉/01-2025-spring-exam-topics`]:
      `${juniorSpringBase}/模式识别与机器视觉/01-past-exams/01-2025-spring-exam-topics`,
    [`${juniorSpringBase}/模式识别与机器视觉/00-2026-spring-exam`]:
      `${juniorSpringBase}/模式识别与机器视觉/01-past-exams/00-2026-spring-exam`,
    [`${juniorSpringBase}/模式识别与机器视觉/01-2026-spring-exam`]:
      `${juniorSpringBase}/模式识别与机器视觉/01-past-exams/00-2026-spring-exam`,
    [`${juniorSpringBase}/模式识别与机器视觉/15-exam-cram-checklist`]:
      `${juniorSpringBase}/模式识别与机器视觉/00-exam-cram`,
    [`${juniorSpringBase}/知识图谱/00-2026-spring-exam`]:
      `${juniorSpringBase}/知识图谱/01-past-exams/00-2026-spring-exam`,
    [`${juniorSpringBase}/知识图谱/01-2026-spring-exam`]:
      `${juniorSpringBase}/知识图谱/01-past-exams/00-2026-spring-exam`,
    [`${juniorSpringBase}/知识图谱/14-homework-and-projects`]:
      `${juniorSpringBase}/知识图谱/03-homework`,
    [`${juniorSpringBase}/知识图谱/03-homework/14-homework-and-projects`]:
      `${juniorSpringBase}/知识图谱/03-homework`,
    [`${juniorSpringBase}/知识图谱/13-final-exam-review`]:
      `${juniorSpringBase}/知识图谱/00-exam-cram`,
    '/academics/programming-ta-notes':
      '/academics/student-affair/ta/programming-ta-notes',
    '/academics/helpful-document': '/plan-think/helpful-document',
    ...techStackRedirects,
  },
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
});
