import React, { useState } from 'react';
import { 
  Sparkles, Target, BrainCircuit, UserCheck, 
  BarChart3, CheckCircle2, AlertCircle, RefreshCw 
} from 'lucide-react';

export default function KNNCareerRecommender() {
  // Feature Vector Input States
  const [cgpa, setCgpa] = useState(8.2);
  const [dsa, setDsa] = useState(7);
  const [webDev, setWebDev] = useState(8);
  const [cloud, setCloud] = useState(4);
  const [ai, setAi] = useState(3);
  const [selectedSkills, setSelectedSkills] = useState(['React', 'Node.js', 'SQL']);
  const [kValue, setKValue] = useState(3);

  // Analysis Result State
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  // Quick skill toggle list
  const popularSkills = ['React', 'Node.js', 'Python', 'SQL', 'Java', 'Docker', 'System Design', 'AWS'];

  const toggleSkill = (skill) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter((s) => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleRunKNN = () => {
    setLoading(true);

    setTimeout(() => {
      // Feature normalization helper: maps range [min, max] to [0, 1]
      const norm = (v, min, max) => (v - min) / (max - min);

      // Training dataset of placed alumni
      const HISTORICAL_PLACED_ALUMNI = [
        { id: 'alum-1', name: 'Aarav Sharma', company: 'Google', role: 'Senior Software Engineer', gradYear: 2021, cgpa: 8.8, dsa: 9, webDev: 8, cloud: 4, ai: 3, skills: ['System Design', 'React', 'Node.js', 'Distributed Systems'] },
        { id: 'alum-2', name: 'Priya Sundaram', company: 'Microsoft', role: 'Product Manager', gradYear: 2020, cgpa: 8.2, dsa: 6, webDev: 9, cloud: 5, ai: 4, skills: ['Product Strategy', 'UI/UX Design', 'Agile Management', 'Resume Prep'] },
        { id: 'alum-3', name: 'Rohan Mehta', company: 'Amazon', role: 'Data Scientist', gradYear: 2022, cgpa: 9.1, dsa: 8, webDev: 4, cloud: 6, ai: 9, skills: ['Machine Learning', 'Python', 'PyTorch', 'SQL', 'LLMs'] },
        { id: 'alum-4', name: 'Sneha Patel', company: 'Uber', role: 'DevOps Engineer', gradYear: 2019, cgpa: 7.8, dsa: 5, webDev: 4, cloud: 9, ai: 3, skills: ['Kubernetes', 'AWS', 'Docker', 'CI/CD Pipelines'] },
        { id: 'alum-5', name: 'Vikram Rao', company: 'Goldman Sachs', role: 'Backend Engineer', gradYear: 2021, cgpa: 8.5, dsa: 9, webDev: 7, cloud: 4, ai: 2, skills: ['System Design', 'Java', 'Microservices', 'Redis'] },
        { id: 'alum-6', name: 'Neha Gupta', company: 'Adobe', role: 'Data Scientist', gradYear: 2022, cgpa: 8.9, dsa: 7, webDev: 3, cloud: 5, ai: 9, skills: ['Python', 'TensorFlow', 'SQL', 'Data Pipelines'] }
      ];

      // Student vector
      const sVector = [
        norm(cgpa, 5.0, 10.0),
        norm(dsa, 1, 10),
        norm(webDev, 1, 10),
        norm(cloud, 1, 10),
        norm(ai, 1, 10)
      ];

      // Calculate distance to all alumni
      const evaluated = HISTORICAL_PLACED_ALUMNI.map((alum) => {
        const aVector = [
          norm(alum.cgpa, 5.0, 10.0),
          norm(alum.dsa, 1, 10),
          norm(alum.webDev, 1, 10),
          norm(alum.cloud, 1, 10),
          norm(alum.ai, 1, 10)
        ];

        let distSum = 0;
        for (let i = 0; i < sVector.length; i++) {
          distSum += Math.pow(sVector[i] - aVector[i], 2);
        }
        const dist = Math.sqrt(distSum);
        const similarity = Math.max(10, Math.min(99, Math.round((1 - dist / Math.sqrt(5)) * 100)));

        return { alum, distance: dist, similarity };
      });

      // Sort by Euclidean distance
      evaluated.sort((a, b) => a.distance - b.distance);
      const kNearest = evaluated.slice(0, kValue);

      // Majority voting for predicted role
      const votes = {};
      kNearest.forEach(({ alum }) => {
        votes[alum.role] = (votes[alum.role] || 0) + 1;
      });

      let topRole = '';
      let maxV = -1;
      Object.keys(votes).forEach((r) => {
        if (votes[r] > maxV) {
          maxV = votes[r];
          topRole = r;
        }
      });

      // Skill gap analysis
      const skillFreq = {};
      kNearest.forEach(({ alum }) => {
        alum.skills.forEach((sk) => {
          skillFreq[sk] = (skillFreq[sk] || 0) + 1;
        });
      });

      const userSkillSet = new Set(selectedSkills.map((s) => s.toLowerCase()));
      const gaps = Object.keys(skillFreq).filter((sk) => !userSkillSet.has(sk.toLowerCase()));

      setAnalysisResult({
        predictedRole: topRole,
        confidence: Math.round((maxV / kValue) * 100),
        nearestMatches: kNearest,
        skillGaps: gaps
      });

      setLoading(false);
    }, 500);
  };

  return (
    <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800 space-y-8 max-w-6xl mx-auto">
      {/* Widget Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center space-x-2 bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full text-xs font-semibold border border-indigo-500/30">
            <BrainCircuit className="w-4 h-4 text-indigo-400" />
            <span>Pattern Recognition Engine</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold mt-2 tracking-tight text-white">
             Career Path & Skill Gap Predictor
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Matches your profile parameters against $K$ nearest placed alumni using Euclidean Distance algorithms.
          </p>
        </div>

        {/* K Value Selector */}
        <div className="flex items-center space-x-3 bg-slate-800/90 px-4 py-2 rounded-2xl border border-slate-700">
          <span className="text-xs font-semibold text-slate-300">Set K-Neighbors:</span>
          {[3, 5].map((k) => (
            <button
              key={k}
              onClick={() => setKValue(k)}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                kValue === k ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              K = {k}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Input Sliders */}
        <div className="lg:col-span-5 bg-slate-800/50 p-6 rounded-2xl border border-slate-700/80 space-y-5">
          <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-400 flex items-center space-x-2">
            <BarChart3 className="w-4 h-4" />
            <span>Input Feature Vector</span>
          </h3>

          <div className="space-y-4 text-xs">
            <div>
              <div className="flex justify-between mb-1">
                <span className="font-semibold text-slate-300">Academic CGPA</span>
                <span className="font-bold text-indigo-400">{cgpa} / 10.0</span>
              </div>
              <input
                type="range"
                min="5.0"
                max="10.0"
                step="0.1"
                value={cgpa}
                onChange={(e) => setCgpa(parseFloat(e.target.value))}
                className="w-full accent-indigo-500 bg-slate-700 h-2 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="font-semibold text-slate-300">Data Structures & Algo (DSA)</span>
                <span className="font-bold text-emerald-400">{dsa} / 10</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={dsa}
                onChange={(e) => setDsa(parseInt(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-700 h-2 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="font-semibold text-slate-300">Web Development (Full Stack)</span>
                <span className="font-bold text-blue-400">{webDev} / 10</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={webDev}
                onChange={(e) => setWebDev(parseInt(e.target.value))}
                className="w-full accent-blue-500 bg-slate-700 h-2 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="font-semibold text-slate-300">Cloud & DevOps</span>
                <span className="font-bold text-purple-400">{cloud} / 10</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={cloud}
                onChange={(e) => setCloud(parseInt(e.target.value))}
                className="w-full accent-purple-500 bg-slate-700 h-2 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="font-semibold text-slate-300">AI / Machine Learning</span>
                <span className="font-bold text-amber-400">{ai} / 10</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={ai}
                onChange={(e) => setAi(parseInt(e.target.value))}
                className="w-full accent-amber-500 bg-slate-700 h-2 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Active Skill Selector */}
          <div className="pt-2 space-y-2">
            <span className="text-xs font-semibold text-slate-300 block">Active Tech Stack:</span>
            <div className="flex flex-wrap gap-1.5">
              {popularSkills.map((sk) => (
                <button
                  key={sk}
                  onClick={() => toggleSkill(sk)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                    selectedSkills.includes(sk)
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-slate-700/60 text-slate-400 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {selectedSkills.includes(sk) ? '✓ ' : '+ '}
                  {sk}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleRunKNN}
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600 hover:from-indigo-600 hover:to-purple-600 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg flex items-center justify-center space-x-2 mt-4"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Computing Euclidean Distances...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Run Placement Analysis</span>
              </>
            )}
          </button>
        </div>

        {/* Right Column: Prediction Results */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          {analysisResult ? (
            <div className="space-y-6 animate-in fade-in duration-300">
              {/* Prediction Banner */}
              <div className="bg-gradient-to-r from-indigo-900/80 to-slate-800 p-5 rounded-2xl border border-indigo-500/30 flex items-center justify-between">
                <div>
                  <span className="text-xs text-indigo-300 font-semibold uppercase tracking-wider">
                    Predicted Target Job Role
                  </span>
                  <h3 className="text-2xl font-extrabold text-white mt-0.5">
                    {analysisResult.predictedRole}
                  </h3>
                  <div className="text-xs text-slate-400 mt-1 flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Based on {analysisResult.confidence}% majority vote from top K={analysisResult.nearestMatches.length} neighbors</span>
                  </div>
                </div>

                <div className="text-center bg-indigo-500/20 px-4 py-3 rounded-xl border border-indigo-400/30">
                  <span className="text-2xl font-extrabold text-indigo-300">{analysisResult.confidence}%</span>
                  <span className="text-[10px] text-slate-300 block uppercase font-bold">Match Score</span>
                </div>
              </div>

              {/* Nearest Alumni Matches */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-2">
                  <UserCheck className="w-4 h-4 text-emerald-400" />
                  <span>Top K Nearest Placed Alumni Matches</span>
                </h4>

                <div className="space-y-2.5">
                  {analysisResult.nearestMatches.map(({ alum, similarity }) => (
                    <div
                      key={alum.id}
                      className="p-3.5 bg-slate-800/80 rounded-xl border border-slate-700 flex items-center justify-between hover:border-indigo-500/50 transition-all"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-white text-sm">{alum.name}</span>
                          <span className="text-xs text-indigo-300 bg-indigo-950/80 border border-indigo-800 px-2 py-0.5 rounded-md">
                            {alum.role} @ {alum.company}
                          </span>
                        </div>
                        <div className="text-xs text-slate-400">
                          Batch {alum.gradYear} • CGPA {alum.cgpa}
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-bold text-emerald-400 block">{similarity}% match</span>
                        <span className="text-[10px] text-slate-400">Euclidean dist</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skill Gap Card */}
              <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl space-y-2">
                <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 text-amber-400" />
                  <span>Recommended Skills to Master (Skill Gap Analysis)</span>
                </h4>
                <p className="text-xs text-slate-300">
                  Skills present in your matched placed alumni that are currently missing in your stack:
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {analysisResult.skillGaps.length > 0 ? (
                    analysisResult.skillGaps.map((gap, i) => (
                      <span
                        key={i}
                        className="bg-amber-400/20 text-amber-200 border border-amber-400/30 px-3 py-1 rounded-lg text-xs font-semibold"
                      >
                        + {gap}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-emerald-400 font-semibold">
                      ✓ Great job! Your skill stack covers all core requirements of your nearest alumni.
                    </span>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full bg-slate-800/40 rounded-2xl border border-slate-700/60 p-8 flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-400 border border-indigo-500/20">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-slate-200 text-base">Ready for Prediction</h3>
              <p className="text-xs text-slate-400 max-w-sm">
                Adjust your academic scores and skills on the left panel, then click **"Run Placement Analysis"** to find your nearest alumni vectors.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}