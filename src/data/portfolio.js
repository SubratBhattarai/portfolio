export const GITHUB_USER = 'SubratBhattarai';
export const EMAIL = 'subratbhattarai7@gmail.com';

export const PROFILE = {
  name: 'Subrat Bhattarai',
  handle: 'subrat',
  role: 'ML engineer in training',
  summary:
    'Math, computer science and data science student at Loras College. I build vision models, generative networks and quant tools from the math up, and I am looking for ML and data internships.',
  location: 'Dubuque, Iowa',
  status: 'Open to internships',
};

export const SOCIALS = [
  { id: 'github', label: 'GitHub', href: `https://github.com/${GITHUB_USER}` },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/subrat-bhattarai/' },
];

export const NEOFETCH = [
  { key: 'school', value: 'Loras College' },
  { key: 'majors', value: 'Mathematics, Computer Science, Data Science' },
  { key: 'gpa', value: '3.85 / 4.0' },
  { key: 'focus', value: 'Deep learning, computer vision, quant finance' },
  { key: 'stack', value: 'Python, PyTorch, React, TypeScript, SQL' },
  { key: 'location', value: 'Dubuque, IA' },
  { key: 'status', value: 'Open to internships', tone: 'up' },
];

export const TICKER = [
  { symbol: 'PYTHON', value: 94 },
  { symbol: 'PYTORCH', value: 93 },
  { symbol: 'GIT', value: 88 },
  { symbol: 'REACT', value: 88 },
  { symbol: 'TYPESCRIPT', value: 82 },
  { symbol: 'NUMPY', value: 90 },
  { symbol: 'OPENCV', value: 85 },
  { symbol: 'FASTAPI', value: 78 },
  { symbol: 'SQL', value: 75 },
  { symbol: 'DOCKER', value: 70 },
];

export const PROJECT_KINDS = {
  ml: 'Machine learning',
  quant: 'Quant',
  web: 'Web and apps',
  hw: 'Hardware',
  game: 'Game',
};

const repo = (name) => `https://github.com/${GITHUB_USER}/${name}`;

export const PROJECTS = [
  {
    id: 'quantfolio',
    title: 'Quantfolio',
    kind: 'quant',
    year: '2026',
    summary: 'Portfolio optimization web app built on Markowitz modern portfolio theory.',
    details: [
      'Computes efficient frontiers, optimal weights and risk and return trade-offs for a chosen set of tickers.',
      'React and TypeScript front end with interactive Plotly charts.',
      'FastAPI back end doing the optimization with NumPy and SciPy.',
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'NumPy', 'SciPy', 'Plotly'],
    github: repo('Quantfolio---MT-Final-Project'),
  },
  {
    id: 'ai-dashboard',
    title: 'AI-Dashboard',
    kind: 'web',
    year: '2026',
    private: true,
    summary: 'A personal operating system: tasks, calendar, notes, habits, goals, deadlines and projects in one dashboard.',
    details: [
      'Replaces separate apps for tasks, calendar, notes, habits, goals, school deadlines and projects.',
      'Everything lives in one dashboard, with AI connecting the information together.',
    ],
    stack: ['React', 'TypeScript', 'AI'],
  },
  {
    id: 'ai-os',
    title: 'Artificial Intelligence Operating System',
    kind: 'web',
    year: '2026',
    summary: 'Desktop shell with a JARVIS-style voice assistant and AI agents.',
    details: [
      'Electron desktop app with a React, Vite and TypeScript interface.',
      'Voice assistant and agents that act across the shell.',
    ],
    stack: ['Electron', 'React', 'TypeScript', 'Vite'],
    github: repo('Artificial-Intelligence-Operating-System'),
  },
  {
    id: 'deepfake',
    title: 'Deepfake Detection',
    kind: 'ml',
    year: '2026',
    summary: 'CNN that separates real faces from AI-generated ones.',
    details: [
      'Deepfake detection system built with PyTorch and OpenCV to identify manipulated facial images.',
      'Custom binary classification pipeline on the GRAVEX-200K dataset of real and AI-generated images.',
      'CNN-based model with high accuracy on unseen test data across diverse image conditions.',
    ],
    stack: ['Python', 'PyTorch', 'OpenCV'],
    private: true,
  },
  {
    id: 'mlp-vs-boosts',
    title: 'MLP vs Boosts Showdown',
    kind: 'ml',
    year: '2026',
    summary: 'Head-to-head comparison of multilayer perceptrons against XGBoost and LightGBM.',
    details: ['Benchmarks neural networks against gradient-boosted trees on the same tabular tasks.'],
    stack: ['Python', 'PyTorch', 'XGBoost', 'LightGBM'],
    github: repo('MLP-vs-Boosts-Showdown'),
  },
  {
    id: 'fashion-mnist',
    title: 'Fashion-MNIST Classifier',
    kind: 'ml',
    year: '2026',
    summary: 'PyTorch MLP tuned with a hyperparameter sweep.',
    details: ['Trains and compares MLP configurations on Fashion-MNIST with a systematic sweep.'],
    stack: ['Python', 'PyTorch', 'Jupyter'],
    github: repo('Fashion-MNIST-Classifier'),
  },
  {
    id: 'scratch-mlp',
    title: 'From-Scratch Multilayer Perceptron',
    kind: 'ml',
    year: '2026',
    summary: 'A neural network written in NumPy only: forward pass, backprop and training loop.',
    details: ['No deep learning framework. Every gradient is derived and implemented by hand.'],
    stack: ['Python', 'NumPy'],
    github: repo('From-Scratch-Multilayer-Perceptron-MLP-'),
  },
  {
    id: 'digit-perceptron',
    title: 'Multiclass Digit Perceptron',
    kind: 'ml',
    year: '2026',
    summary: 'MNIST perceptron compared against logistic regression.',
    details: ['Multiclass perceptron on handwritten digits, benchmarked against logistic regression.'],
    stack: ['Python', 'NumPy'],
    github: repo('Multiclass-Digit-Perceptron'),
  },
  {
    id: 'facial-recognition',
    title: 'Facial Recognition System',
    kind: 'ml',
    year: '2025',
    summary: 'Real-time face recognition with Haar cascades and a custom classifier.',
    details: [
      'Real-time facial recognition system using PyTorch and OpenCV with Haar Cascade-based face detection.',
      'Custom binary classification pipeline trained on personal datasets for identity recognition.',
      '90% accuracy on unseen test data with robust performance across varying lighting conditions.',
    ],
    stack: ['Python', 'PyTorch', 'Scikit-learn', 'OpenCV'],
    github: repo('Facial-Recognition'),
  },
  {
    id: 'ticker-dashboard',
    title: 'Ticker Financial Dashboard',
    kind: 'quant',
    year: '2026',
    summary: 'Technical indicator plots for any ticker: SMA, EMA, RSI and MACD.',
    details: ['Pulls price history and charts moving averages and momentum indicators.'],
    stack: ['Python', 'Pandas', 'Matplotlib'],
    github: repo('Ticker_Financial_Dashboard'),
  },
  {
    id: 'ai-song',
    title: 'Song Recommendation System',
    kind: 'ml',
    year: '2024',
    summary: 'Content-based recommender that returns a top-5 list per song.',
    details: [
      'Feature extraction pipeline that converts raw song data into structured embeddings.',
      'Top-5 personalized recommendations using optimized similarity ranking.',
      'Reduced mean squared error by 15% using Scikit-learn and PyTorch models.',
    ],
    stack: ['Python', 'PyTorch', 'Scikit-learn'],
    github: repo('AI-Song'),
  },
  {
    id: 'snap-camera',
    title: 'SnapCamera',
    kind: 'web',
    year: '2026',
    summary: 'Front-camera magic trick: snap your fingers and the card on screen changes.',
    details: ['Browser camera app that listens for a finger snap and swaps the card.'],
    stack: ['HTML', 'JavaScript'],
    github: repo('SnapCamera'),
  },
  {
    id: 'crime-analysis',
    title: 'Crime Analysis',
    kind: 'ml',
    year: '2025',
    summary: 'Exploratory analysis of a Kaggle crime dataset.',
    details: ['Cleans, aggregates and visualizes crime patterns with Pandas, Matplotlib and Seaborn.'],
    stack: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
    github: repo('Crime-Analysis'),
  },
  {
    id: 'barrier-pole',
    title: 'Electric Barrier Pole Mechanics',
    kind: 'hw',
    year: '2024',
    summary: 'Arduino-controlled automatic barrier gate.',
    details: ['Embedded C controlling the sensor and motor logic of a barrier pole.'],
    stack: ['C', 'Arduino'],
    github: repo('ElectricBarrierPoleMechanics'),
  },
  {
    id: 'roller-game',
    title: 'Roller Game',
    kind: 'game',
    year: '2022',
    summary: 'Physics-based rolling ball game built in Unity.',
    details: ['Unity game with C# scripts and Blender-made assets.'],
    stack: ['C#', 'Unity', 'Blender'],
    github: repo('Roller-game'),
  },
];

export const EXPERIENCES = [
  {
    role: 'Insurance and Operations Intern',
    company: 'Farm Bureau Financial Services',
    period: 'Jun 2026 – Aug 2026',
    location: 'Dubuque, IA',
    points: [
      'Maintained and validated customer datasets, ensuring data accuracy and consistency for business operations.',
      'Utilized digital CRM and office management tools to track customer interactions, update records, and support data-driven decision-making.',
      'Analyzed customer information and verified documentation to improve data quality and support efficient business workflows.',
    ],
    skills: ['CRM database management', 'Data validation', 'Reporting'],
  },
  {
    role: 'Information Technology Worker',
    company: 'Loras College',
    period: 'Aug 2025 – Present',
    location: 'Dubuque, IA',
    points: [
      'Resolved 40+ IT service requests weekly by troubleshooting hardware, software, and network issues.',
      'Managed 200+ monthly support tickets with a 95% same-day resolution rate.',
      'Maintained classroom technology across 12+ rooms ensuring zero lecture interruptions.',
    ],
    skills: ['Hardware and software', 'Ticketing systems', 'Report analysis'],
  },
  {
    role: 'Student Library Worker',
    company: 'Loras College',
    period: 'May 2025 – Present',
    location: 'Dubuque, IA',
    points: [
      'Managed library operations including book check-ins/outs, circulation tracking, and re-shelving.',
      'Coordinated interlibrary loan requests with partner colleges to ensure timely access to resources.',
    ],
    skills: ['Inventory management', 'Microsoft 365'],
  },
  {
    role: 'Robotics Instructor',
    company: 'Loras College',
    period: 'Dec 2024 – May 2025',
    location: 'Dubuque, IA',
    points: [
      'Delivered clear and engaging instructional sessions in robotics and programming to undergraduate students, strengthening both practical and theoretical understanding.',
      'Provided one-on-one mentoring for student projects, technical reports, and research work, helping 90% of students overcome challenges and improve academic performance by 40%.',
      'Maintained computers, classroom equipment, and 3D printers across campus to ensure smooth operation.',
    ],
    skills: ['Arduino', 'Raspberry Pi', 'Python', 'CAD'],
  },
  {
    role: 'Student Administrative Assistant',
    company: 'Loras College',
    period: 'Dec 2024 – May 2026',
    location: 'Dubuque, IA',
    points: [
      'Engaged directly with prospective students to provide personalized support and guidance throughout the admissions process.',
      'Responded to inquiries and delivered detailed information about academic programs, campus facilities, and student resources.',
      'Assisted with appointment scheduling and coordinated connections with relevant campus departments and staff.',
    ],
    skills: ['Slate', 'SQL', 'Microsoft 365'],
  },
  {
    role: 'Machine Learning Researcher',
    company: 'Loras College',
    period: 'Jan 2024 – Aug 2024',
    location: 'Dubuque, IA',
    points: [
      'Designed and implemented multiple deep learning architectures from scratch, including an automated telescope control system, LSTM models for sequence prediction, and GANs for synthetic image generation.',
      'Optimized tensor formats in custom data pipelines using NumPy and PyTorch to transform raw text and image data into matrices, eliminating reliance on pre-built preprocessing libraries.',
      'Integrated OpenCV for real-time model visualization, capturing live user feedback to drive iterative performance improvements.',
    ],
    skills: ['Python', 'PyTorch', 'Calculus', 'Raspberry Pi'],
  },
];

export const EDUCATION = {
  degree: 'B.Sc. Computer Science, Mathematics and Data Science',
  school: 'Loras College',
  period: '2024 – Present',
  gpa: '3.85 / 4.0',
};

export const PROFICIENCY = [
  { name: 'Python', pct: 94 },
  { name: 'PyTorch', pct: 93 },
  { name: 'Git', pct: 88 },
  { name: 'React / JavaScript', pct: 88 },
  { name: 'SQL', pct: 75 },
];
