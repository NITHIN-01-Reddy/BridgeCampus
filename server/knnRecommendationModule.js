import express from 'express';
const router = express.Router();

// Training Dataset: Historical Placed Alumni Profiles
const HISTORICAL_PLACED_ALUMNI = [
  { 
    id: 'alum-1', 
    name: 'Aarav Sharma', 
    company: 'Google', 
    role: 'Senior Software Engineer', 
    gradYear: 2021, 
    cgpa: 8.8, 
    dsa: 9, 
    webDev: 8, 
    cloud: 4, 
    ai: 3, 
    skills: ['System Design', 'React', 'Node.js', 'Distributed Systems'] 
  },
  { 
    id: 'alum-2', 
    name: 'Priya Sundaram', 
    company: 'Microsoft', 
    role: 'Product Manager', 
    gradYear: 2020, 
    cgpa: 8.2, 
    dsa: 6, 
    webDev: 9, 
    cloud: 5, 
    ai: 4, 
    skills: ['Product Strategy', 'UI/UX Design', 'Agile Management', 'Resume Prep'] 
  },
  { 
    id: 'alum-3', 
    name: 'Rohan Mehta', 
    company: 'Amazon', 
    role: 'Data Scientist', 
    gradYear: 2022, 
    cgpa: 9.1, 
    dsa: 8, 
    webDev: 4, 
    cloud: 6, 
    ai: 9, 
    skills: ['Machine Learning', 'Python', 'PyTorch', 'SQL', 'LLMs'] 
  },
  { 
    id: 'alum-4', 
    name: 'Sneha Patel', 
    company: 'Uber', 
    role: 'DevOps Engineer', 
    gradYear: 2019, 
    cgpa: 7.8, 
    dsa: 5, 
    webDev: 4, 
    cloud: 9, 
    ai: 3, 
    skills: ['Kubernetes', 'AWS', 'Docker', 'CI/CD Pipelines'] 
  },
  { 
    id: 'alum-5', 
    name: 'Vikram Rao', 
    company: 'Goldman Sachs', 
    role: 'Backend Engineer', 
    gradYear: 2021, 
    cgpa: 8.5, 
    dsa: 9, 
    webDev: 7, 
    cloud: 4, 
    ai: 2, 
    skills: ['System Design', 'Java', 'Microservices', 'Redis'] 
  },
  { 
    id: 'alum-6', 
    name: 'Neha Gupta', 
    company: 'Adobe', 
    role: 'Data Scientist', 
    gradYear: 2022, 
    cgpa: 8.9, 
    dsa: 7, 
    webDev: 3, 
    cloud: 5, 
    ai: 9, 
    skills: ['Python', 'TensorFlow', 'SQL', 'Data Pipelines'] 
  },
  { 
    id: 'alum-7', 
    name: 'Karan Verma', 
    company: 'Flipkart', 
    role: 'Full Stack Engineer', 
    gradYear: 2023, 
    cgpa: 8.1, 
    dsa: 7, 
    webDev: 9, 
    cloud: 6, 
    ai: 3, 
    skills: ['React', 'Node.js', 'GraphQL', 'Docker'] 
  }
];

/**
 * Min-Max Feature Scaling (Normalizes numerical parameters to [0, 1] scale)
 */
const normalize = (val, min, max) => {
  if (max === min) return 0;
  return (val - min) / (max - min);
};

/**
 * Calculates Euclidean Distance between target student vector and alum vector
 * Vector format: [cgpa, dsa, webDev, cloud, ai]
 */
function calculateEuclideanDistance(v1, v2) {
  let sum = 0;
  for (let i = 0; i < v1.length; i++) {
    sum += Math.pow(v1[i] - v2[i], 2);
  }
  return Math.sqrt(sum);
}

/**
 * Core KNN Algorithm & Skill Gap Analyzer
 */
function runKNNAnalysis(studentProfile, K = 3) {
  const { cgpa = 7.5, dsa = 5, webDev = 5, cloud = 5, ai = 5, studentSkills = [] } = studentProfile;

  // 1. Construct and normalize target student feature vector
  const studentVector = [
    normalize(Number(cgpa), 5.0, 10.0),
    normalize(Number(dsa), 1, 10),
    normalize(Number(webDev), 1, 10),
    normalize(Number(cloud), 1, 10),
    normalize(Number(ai), 1, 10)
  ];

  // 2. Compute Euclidean distance against all historical alumni in dataset
  const evaluatedNeighbors = HISTORICAL_PLACED_ALUMNI.map((alum) => {
    const alumVector = [
      normalize(alum.cgpa, 5.0, 10.0),
      normalize(alum.dsa, 1, 10),
      normalize(alum.webDev, 1, 10),
      normalize(alum.cloud, 1, 10),
      normalize(alum.ai, 1, 10)
    ];

    const distance = calculateEuclideanDistance(studentVector, alumVector);
    const similarityPercentage = Math.max(0, Math.min(100, Math.round((1 - distance / Math.sqrt(5)) * 100)));

    return {
      alum,
      distance,
      similarityPercentage
    };
  });

  // 3. Sort by distance ascending and pick top K nearest neighbors
  evaluatedNeighbors.sort((a, b) => a.distance - b.distance);
  const kNearest = evaluatedNeighbors.slice(0, K);

  // 4. Majority voting for predicted role classification
  const roleVotes = {};
  kNearest.forEach(({ alum }) => {
    roleVotes[alum.role] = (roleVotes[alum.role] || 0) + 1;
  });

  let predictedRole = 'Software Engineer';
  let maxVotes = -1;
  Object.keys(roleVotes).forEach((role) => {
    if (roleVotes[role] > maxVotes) {
      maxVotes = roleVotes[role];
      predictedRole = role;
    }
  });

  const confidenceScore = Math.round((maxVotes / K) * 100);

  // 5. Skill Gap Identification
  const neighborSkillFrequency = {};
  kNearest.forEach(({ alum }) => {
    alum.skills.forEach((skill) => {
      neighborSkillFrequency[skill] = (neighborSkillFrequency[skill] || 0) + 1;
    });
  });

  const studentSkillSet = new Set((studentSkills || []).map((s) => s.toLowerCase()));
  const skillGaps = Object.keys(neighborSkillFrequency)
    .filter((skill) => !studentSkillSet.has(skill.toLowerCase()))
    .map((skill) => ({
      skill,
      importanceCount: neighborSkillFrequency[skill]
    }))
    .sort((a, b) => b.importanceCount - a.importanceCount);

  return {
    success: true,
    predictedRole,
    confidenceScore,
    kValueUsed: K,
    matchedNeighbors: kNearest.map((n) => ({
      id: n.alum.id,
      name: n.alum.name,
      role: n.alum.role,
      company: n.alum.company,
      gradYear: n.alum.gradYear,
      similarityPercentage: n.similarityPercentage,
      skills: n.alum.skills
    })),
    skillGaps
  };
}

// POST Endpoint: Perform KNN Recommendation
router.post('/recommend', (req, res) => {
  try {
    const studentProfile = req.body;
    const K = req.body.k || 3;
    const result = runKNNAnalysis(studentProfile, K);
    res.json(result);
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET Endpoint: Fetch Dataset Overview (For Examiner Demonstration)
router.get('/dataset', (req, res) => {
  res.json({
    success: true,
    totalRecords: HISTORICAL_PLACED_ALUMNI.length,
    dataset: HISTORICAL_PLACED_ALUMNI
  });
});

export default router;