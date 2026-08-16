import React, { useState, useMemo } from 'react';
import { 
  Search, Calendar, Briefcase, GraduationCap, CheckCircle2, 
  Clock, User, ExternalLink, MessageSquare, Award, Send, Star, 
  Building2, X, ChevronRight, Sparkles, BookOpen, ShieldCheck, UserCheck, 
  PlusCircle, RefreshCw, ThumbsUp, FileText, MessageCircle, Flame, Check
} from 'lucide-react';

// --- SAMPLE INITIAL DATA ---
const INITIAL_ALUMNI = [
  {
    id: 'alum-1',
    name: 'Aarav Sharma',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    role: 'Senior Software Engineer',
    company: 'Google',
    gradYear: 2021,
    department: 'Computer Science',
    location: 'Bengaluru, India',
    rating: 4.9,
    reviewsCount: 38,
    hoursMentored: 46,
    badge: '🏆 Top Mentor of the Month',
    skills: ['System Design', 'React', 'Node.js', 'Distributed Systems'],
    openForMentorship: true,
    openForReferral: true,
    mockInterviewAvailable: true,
    bio: 'Passionate about distributed backend systems and helping juniors crack tier-1 tech interviews.',
    availableSlots: [
      { id: 's1', day: 'Saturday', time: '5:00 PM - 6:00 PM', date: '2026-08-22' },
      { id: 's2', day: 'Sunday', time: '11:00 AM - 12:00 PM', date: '2026-08-23' }
    ]
  },
  {
    id: 'alum-2',
    name: 'Priya Sundaram',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    role: 'Product Manager',
    company: 'Microsoft',
    gradYear: 2020,
    department: 'Information Technology',
    location: 'Hyderabad, India',
    rating: 4.8,
    reviewsCount: 29,
    hoursMentored: 34,
    badge: '⚡ Fast Referral Provider',
    skills: ['Product Strategy', 'UI/UX Design', 'Agile Management', 'Resume Prep'],
    openForMentorship: true,
    openForReferral: true,
    mockInterviewAvailable: false,
    bio: 'Bridging technical engineering with business strategy. Always open to help students transition into PM roles.',
    availableSlots: [
      { id: 's3', day: 'Friday', time: '7:00 PM - 8:00 PM', date: '2026-08-21' }
    ]
  },
  {
    id: 'alum-3',
    name: 'Rohan Mehta',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    role: 'Data Scientist',
    company: 'Amazon',
    gradYear: 2022,
    department: 'Artificial Intelligence',
    location: 'Seattle, USA',
    rating: 5.0,
    reviewsCount: 42,
    hoursMentored: 52,
    badge: '🎯 100% Mock Success Rate',
    skills: ['Machine Learning', 'Python', 'PyTorch', 'SQL', 'LLMs'],
    openForMentorship: true,
    openForReferral: false,
    mockInterviewAvailable: true,
    bio: 'Working on GenAI solutions at Amazon AWS. Happy to conduct mock interviews for AI/ML roles.',
    availableSlots: [
      { id: 's4', day: 'Sunday', time: '8:00 PM - 9:00 PM', date: '2026-08-23' }
    ]
  },
  {
    id: 'alum-4',
    name: 'Sneha Patel',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    role: 'DevOps & Cloud Engineer',
    company: 'Uber',
    gradYear: 2019,
    department: 'Computer Science',
    location: 'Bengaluru, India',
    rating: 4.7,
    reviewsCount: 19,
    hoursMentored: 22,
    badge: '☁️ Cloud Master',
    skills: ['Kubernetes', 'AWS', 'Docker', 'CI/CD Pipelines'],
    openForMentorship: false,
    openForReferral: true,
    mockInterviewAvailable: true,
    bio: 'Cloud architecture enthusiast. Can refer strong candidates with solid OS and DevOps background.',
    availableSlots: [
      { id: 's5', day: 'Saturday', time: '10:00 AM - 11:00 AM', date: '2026-08-22' }
    ]
  }
];

const INITIAL_WEBINARS = [
  {
    id: 'web-1',
    title: 'How to Crack Google L3/L4 Software Engineer Interviews in 30 Days',
    hostName: 'Aarav Sharma',
    hostRole: 'Senior SWE @ Google',
    date: 'Saturday, Aug 29, 2026',
    time: '6:00 PM - 7:30 PM IST',
    maxCapacity: 100,
    rsvpedCount: 74,
    isRsvped: false,
    questions: [
      { id: 'q1', text: 'How heavily is System Design weighted for fresh grads?', upvotes: 18, userUpvoted: false },
      { id: 'q2', text: 'Which LeetCode patterns should we prioritize first?', upvotes: 12, userUpvoted: false }
    ]
  },
  {
    id: 'web-2',
    title: 'Breaking into Product Management from an Engineering Background',
    hostName: 'Priya Sundaram',
    hostRole: 'Product Manager @ Microsoft',
    date: 'Sunday, Sep 6, 2026',
    time: '4:00 PM - 5:15 PM IST',
    maxCapacity: 60,
    rsvpedCount: 41,
    isRsvped: true,
    questions: [
      { id: 'q3', text: 'Is an MBA mandatory for PM roles in Big Tech?', upvotes: 24, userUpvoted: true }
    ]
  }
];

const INITIAL_REFERRALS = [
  {
    id: 'ref-1',
    company: 'Google',
    role: 'Software Engineer - Campus Graduate 2026',
    jobCode: 'G-REQ-88421',
    alumName: 'Aarav Sharma',
    stage: 3, // 1: Requested, 2: Reviewed, 3: Submitted to HR, 4: Shortlisted, 5: Offer Extended
    stageName: 'Submitted to HR Portal (Referral Code Generated)',
    updatedDate: 'Aug 14, 2026'
  },
  {
    id: 'ref-2',
    company: 'Microsoft',
    role: 'Associate Product Manager',
    jobCode: 'MS-89210',
    alumName: 'Priya Sundaram',
    stage: 2,
    stageName: 'Reviewed by Alumnus',
    updatedDate: 'Aug 15, 2026'
  }
];

const INITIAL_CONVERSATIONS = [
  {
    id: 'c1',
    alumName: 'Aarav Sharma',
    alumRole: 'Senior Engineer @ Google',
    alumAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    messages: [
      { sender: 'alum', text: 'Hi Rahul! I reviewed your resume. Make sure to quantify the impact in your microservices project.', time: '10:14 AM' },
      { sender: 'student', text: 'Thank you Aarav sir! Should I mention latency reduction percentages?', time: '10:18 AM' },
      { sender: 'alum', text: 'Exactly. E.g., "Reduced P99 API latency by 35% using Redis caching".', time: '10:22 AM' }
    ]
  }
];

export default function AlumniMentorshipHub() {
  const [activeTab, setActiveTab] = useState('directory'); // 'directory' | 'webinars' | 'referrals' | 'chat'
  const [userRole, setUserRole] = useState('student'); // 'student' | 'alumni'

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCompany, setSelectedCompany] = useState('All');
  const [selectedRole, setSelectedRole] = useState('All');

  // Dynamic state
  const [alumniList] = useState(INITIAL_ALUMNI);
  const [webinars, setWebinars] = useState(INITIAL_WEBINARS);
  const [referrals] = useState(INITIAL_REFERRALS);
  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  const [activeChatId, setActiveChatId] = useState('c1');
  const [chatInput, setChatInput] = useState('');
  const [newQuestionInput, setNewQuestionInput] = useState({});

  // Modal State
  const [selectedAlum, setSelectedAlum] = useState(null);
  const [modalType, setModalType] = useState(null); // 'mentor' | 'referral'
  const [bookingSlot, setBookingSlot] = useState('');
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Filtered Alumni
  const filteredAlumni = useMemo(() => {
    return alumniList.filter((alum) => {
      const matchesSearch = 
        alum.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        alum.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
        alum.company.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCompany = selectedCompany === 'All' || alum.company === selectedCompany;
      const matchesRole = selectedRole === 'All' || alum.role === selectedRole;

      return matchesSearch && matchesCompany && matchesRole;
    });
  }, [alumniList, searchQuery, selectedCompany, selectedRole]);

  // Handle Webinar Upvote
  const handleUpvoteQuestion = (webinarId, qId) => {
    setWebinars(webinars.map((web) => {
      if (web.id !== webinarId) return web;
      return {
        ...web,
        questions: web.questions.map((q) => {
          if (q.id !== qId) return q;
          return {
            ...q,
            upvotes: q.userUpvoted ? q.upvotes - 1 : q.upvotes + 1,
            userUpvoted: !q.userUpvoted
          };
        })
      };
    }));
  };

  // Handle Submit Question to Webinar
  const handleAddQuestion = (webinarId) => {
    const qText = newQuestionInput[webinarId];
    if (!qText || !qText.trim()) return;

    setWebinars(webinars.map((web) => {
      if (web.id !== webinarId) return web;
      return {
        ...web,
        questions: [
          ...web.questions,
          { id: `q-${Date.now()}`, text: qText.trim(), upvotes: 1, userUpvoted: true }
        ]
      };
    }));

    setNewQuestionInput({ ...newQuestionInput, [webinarId]: '' });
    showToast('Question submitted to live session!');
  };

  // Handle RSVP
  const handleToggleRSVP = (webinarId) => {
    setWebinars(webinars.map((web) => {
      if (web.id !== webinarId) return web;
      const willRsvp = !web.isRsvped;
      return {
        ...web,
        isRsvped: willRsvp,
        rsvpedCount: willRsvp ? web.rsvpedCount + 1 : web.rsvpedCount - 1
      };
    }));
    showToast('RSVP status updated!');
  };

  // Send Chat Message
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    setConversations(conversations.map((c) => {
      if (c.id !== activeChatId) return c;
      return {
        ...c,
        messages: [
          ...c.messages,
          { sender: 'student', text: chatInput.trim(), time: 'Just now' }
        ]
      };
    }));

    setChatInput('');
  };

  const activeChat = conversations.find((c) => c.id === activeChatId);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-indigo-600 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center space-x-3 border border-indigo-400 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-300" />
          <span className="text-xs font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Header & Demo Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center space-x-2 bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full text-xs font-semibold border border-indigo-500/30">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>BridgeCampus Alumni Hub</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-2 tracking-tight text-white">
            Alumni Mentorship, AMAs & Referral Pipeline
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Connect with alumni at Google, Microsoft, Amazon & Uber for 1-on-1 guidance, live masterclasses, and internal referrals.
          </p>
        </div>

        {/* Persona Switcher */}
        <div className="flex items-center space-x-3 bg-slate-800 px-4 py-2 rounded-2xl border border-slate-700">
          <span className="text-xs font-semibold text-slate-400">Demo Persona:</span>
          <button
            onClick={() => setUserRole('student')}
            className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
              userRole === 'student' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Student View
          </button>
          <button
            onClick={() => setUserRole('alumni')}
            className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
              userRole === 'alumni' ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Alumni Portal
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('directory')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 ${
            activeTab === 'directory' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
          }`}
        >
          <User className="w-4 h-4" />
          <span>Alumni Directory & Leaderboard</span>
        </button>

        <button
          onClick={() => setActiveTab('webinars')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 ${
            activeTab === 'webinars' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
          }`}
        >
          <Flame className="w-4 h-4 text-amber-400" />
          <span>Live AMAs & Webinars</span>
          <span className="bg-amber-500/20 text-amber-300 text-[10px] px-2 py-0.5 rounded-full border border-amber-500/30">
            {webinars.length} Live
          </span>
        </button>

        <button
          onClick={() => setActiveTab('referrals')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 ${
            activeTab === 'referrals' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Referral Stage Tracker</span>
        </button>

        <button
          onClick={() => setActiveTab('chat')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 ${
            activeTab === 'chat' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
          }`}
        >
          <MessageCircle className="w-4 h-4" />
          <span>Direct Messages</span>
        </button>
      </div>

      {/* TAB 1: ALUMNI DIRECTORY & LEADERBOARD */}
      {activeTab === 'directory' && (
        <div className="space-y-6">
          {/* Filters Bar */}
          <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search by name, skill (e.g., System Design, React), or company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none text-white"
              />
            </div>

            <select
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
              className="px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-slate-300 font-semibold focus:outline-none"
            >
              <option value="All">All Companies</option>
              <option value="Google">Google</option>
              <option value="Microsoft">Microsoft</option>
              <option value="Amazon">Amazon</option>
              <option value="Uber">Uber</option>
            </select>

            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-slate-300 font-semibold focus:outline-none"
            >
              <option value="All">All Roles</option>
              <option value="Senior Software Engineer">Software Engineer</option>
              <option value="Product Manager">Product Manager</option>
              <option value="Data Scientist">Data Scientist</option>
            </select>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredAlumni.map((alum) => (
              <div
                key={alum.id}
                className="bg-slate-800/90 rounded-2xl border border-slate-700 p-6 flex flex-col justify-between space-y-4 hover:border-indigo-500/60 transition-all shadow-lg"
              >
                <div className="space-y-3">
                  {/* Header & Badges */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center space-x-3">
                      <img
                        src={alum.avatar}
                        alt={alum.name}
                        className="w-12 h-12 rounded-xl object-cover border-2 border-indigo-500/40"
                      />
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="font-bold text-white text-base">{alum.name}</h3>
                          <UserCheck className="w-4 h-4 text-emerald-400" />
                        </div>
                        <p className="text-xs text-indigo-300 font-semibold">
                          {alum.role} @ <span className="text-white">{alum.company}</span>
                        </p>
                        <p className="text-[11px] text-slate-400">Batch {alum.gradYear} • {alum.location}</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="flex items-center space-x-1 bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 rounded-full text-xs font-bold text-amber-300">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{alum.rating}</span>
                        <span className="text-slate-400 font-normal">({alum.reviewsCount})</span>
                      </div>
                    </div>
                  </div>

                  {/* Leaderboard Badge Tag */}
                  <div className="inline-flex items-center space-x-1.5 bg-purple-500/10 border border-purple-500/30 px-3 py-1 rounded-xl text-xs font-bold text-purple-300">
                    <Award className="w-3.5 h-3.5 text-purple-400" />
                    <span>{alum.badge}</span>
                    <span className="text-slate-400 font-normal">({alum.hoursMentored} hrs)</span>
                  </div>

                  <p className="text-xs text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                    "{alum.bio}"
                  </p>

                  {/* Skill Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {alum.skills.map((s, i) => (
                      <span key={i} className="bg-slate-700/60 text-slate-300 px-2.5 py-0.5 rounded-md text-[11px]">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions Footer */}
                <div className="pt-3 border-t border-slate-700/80 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">
                    {alum.availableSlots.length} slot(s) open
                  </span>

                  <div className="flex space-x-2">
                    {alum.openForReferral && (
                      <button
                        onClick={() => {
                          setSelectedAlum(alum);
                          setModalType('referral');
                        }}
                        className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold rounded-xl transition-all flex items-center space-x-1"
                      >
                        <Send className="w-3 h-3 text-indigo-400" />
                        <span>Request Referral</span>
                      </button>
                    )}
                    {alum.openForMentorship && (
                      <button
                        onClick={() => {
                          setSelectedAlum(alum);
                          setModalType('mentor');
                          if (alum.availableSlots.length > 0) setBookingSlot(alum.availableSlots[0].id);
                        }}
                        className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center space-x-1"
                      >
                        <Calendar className="w-3 h-3" />
                        <span>Book 1-on-1</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: LIVE AMAS & WEBINARS */}
      {activeTab === 'webinars' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-amber-950/40 via-slate-800 to-slate-900 p-5 rounded-2xl border border-amber-500/30 flex items-center justify-between">
            <div>
              <span className="text-xs text-amber-400 font-bold uppercase tracking-wider">Group Masterclasses</span>
              <h2 className="text-xl font-extrabold text-white mt-0.5">Live Alumni AMA Webinars</h2>
              <p className="text-xs text-slate-300 mt-1">RSVP to join live Q&As or submit questions for alumni to answer during the session.</p>
            </div>
          </div>

          <div className="space-y-6">
            {webinars.map((web) => (
              <div key={web.id} className="bg-slate-800/90 rounded-2xl border border-slate-700 p-6 space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700/80 pb-4">
                  <div>
                    <span className="text-xs text-indigo-400 font-bold">{web.hostName} ({web.hostRole})</span>
                    <h3 className="text-lg font-bold text-white mt-0.5">{web.title}</h3>
                    <div className="flex items-center space-x-4 text-xs text-slate-400 mt-1">
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                        <span>{web.date}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5 text-indigo-400" />
                        <span>{web.time}</span>
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleToggleRSVP(web.id)}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                      web.isRsvped 
                        ? 'bg-emerald-600 text-white border border-emerald-400' 
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg'
                    }`}
                  >
                    {web.isRsvped ? '✓ RSVPed (Seat Reserved)' : `RSVP Seat (${web.rsvpedCount}/${web.maxCapacity})`}
                  </button>
                </div>

                {/* Submitted & Upvoted Questions Section */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Student Upvoted Questions ({web.questions.length})
                  </h4>

                  <div className="space-y-2">
                    {web.questions.map((q) => (
                      <div key={q.id} className="p-3 bg-slate-900/80 rounded-xl border border-slate-700 flex items-center justify-between">
                        <span className="text-xs text-slate-200 font-medium">{q.text}</span>
                        <button
                          onClick={() => handleUpvoteQuestion(web.id, q.id)}
                          className={`flex items-center space-x-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                            q.userUpvoted 
                              ? 'bg-indigo-600 text-white' 
                              : 'bg-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          <ThumbsUp className="w-3 h-3" />
                          <span>{q.upvotes}</span>
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Ask Question Input */}
                  <div className="flex gap-2 pt-2">
                    <input
                      type="text"
                      placeholder="Submit a question for this live session..."
                      value={newQuestionInput[web.id] || ''}
                      onChange={(e) => setNewQuestionInput({ ...newQuestionInput, [web.id]: e.target.value })}
                      className="flex-1 px-3.5 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none text-white"
                    />
                    <button
                      onClick={() => handleAddQuestion(web.id)}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition-all"
                    >
                      Ask Question
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: REFERRAL STAGE TRACKER */}
      {activeTab === 'referrals' && (
        <div className="space-y-6">
          <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700">
            <h2 className="text-xl font-bold text-white">Verified Referral Applications Tracker</h2>
            <p className="text-xs text-slate-400 mt-1">Multi-stage pipeline tracking student referral submissions to partner HR portals.</p>
          </div>

          <div className="space-y-4">
            {referrals.map((ref) => (
              <div key={ref.id} className="bg-slate-800/90 rounded-2xl border border-slate-700 p-6 space-y-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <div>
                    <span className="text-xs text-indigo-400 font-bold">{ref.company} • Req Code: {ref.jobCode}</span>
                    <h3 className="text-base font-bold text-white">{ref.role}</h3>
                    <p className="text-xs text-slate-400">Referred by: {ref.alumName} • Last updated: {ref.updatedDate}</p>
                  </div>

                  <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-3 py-1 rounded-full text-xs font-bold">
                    Stage {ref.stage} of 5
                  </span>
                </div>

                {/* Multi-Stage Visual Stepper */}
                <div className="grid grid-cols-5 gap-2 pt-2">
                  {['Requested', 'Reviewed', 'HR Portal', 'Shortlisted', 'Offer'].map((stageName, idx) => {
                    const stepNum = idx + 1;
                    const isPassed = stepNum <= ref.stage;
                    return (
                      <div key={idx} className="space-y-1.5 text-center">
                        <div
                          className={`h-2 rounded-full transition-all ${
                            isPassed ? 'bg-indigo-500' : 'bg-slate-700'
                          }`}
                        />
                        <span className={`text-[10px] font-bold block ${isPassed ? 'text-indigo-300' : 'text-slate-500'}`}>
                          {stageName}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: DIRECT MESSAGES / ASYNC CHAT */}
      {activeTab === 'chat' && (
        <div className="bg-slate-800/90 rounded-2xl border border-slate-700 grid grid-cols-1 md:grid-cols-12 overflow-hidden h-[500px]">
          {/* Chat List */}
          <div className="md:col-span-4 border-r border-slate-700 bg-slate-900/60 p-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Active Conversations</h3>
            {conversations.map((c) => (
              <div
                key={c.id}
                onClick={() => setActiveChatId(c.id)}
                className={`p-3 rounded-xl border cursor-pointer transition-all ${
                  activeChatId === c.id ? 'bg-indigo-600/20 border-indigo-500/50' : 'bg-slate-800 border-slate-700 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <img src={c.alumAvatar} alt={c.alumName} className="w-9 h-9 rounded-lg object-cover" />
                  <div>
                    <h4 className="text-xs font-bold text-white">{c.alumName}</h4>
                    <p className="text-[10px] text-slate-400">{c.alumRole}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Chat Messages Panel */}
          <div className="md:col-span-8 flex flex-col justify-between p-4 bg-slate-900/90">
            {activeChat ? (
              <>
                <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                  <h4 className="text-xs font-bold text-white">{activeChat.alumName} ({activeChat.alumRole})</h4>
                  <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    Session Active
                  </span>
                </div>

                <div className="space-y-3 overflow-y-auto py-4 my-auto">
                  {activeChat.messages.map((m, idx) => (
                    <div
                      key={idx}
                      className={`flex flex-col ${m.sender === 'student' ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-md p-3 rounded-2xl text-xs ${
                          m.sender === 'student' 
                            ? 'bg-indigo-600 text-white rounded-br-xs' 
                            : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-bl-xs'
                        }`}
                      >
                        {m.text}
                      </div>
                      <span className="text-[9px] text-slate-500 mt-1">{m.time}</span>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSendMessage} className="flex gap-2 border-t border-slate-800 pt-3">
                  <input
                    type="text"
                    placeholder="Type direct message..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    className="flex-1 px-3.5 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none text-white"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition-all flex items-center space-x-1"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </>
            ) : null}
          </div>
        </div>
      )}

      {/* MODAL WINDOW FOR BOOKING / REFERRAL */}
      {selectedAlum && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white text-sm">
                {modalType === 'mentor' ? 'Book 1-on-1 Mentorship' : 'Request Job Referral'}
              </h3>
              <button onClick={() => setSelectedAlum(null)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-300">
              Connecting with <span className="font-bold text-indigo-400">{selectedAlum.name}</span> ({selectedAlum.role} @ {selectedAlum.company})
            </p>

            {modalType === 'mentor' ? (
              <div className="space-y-3">
                <label className="text-xs font-semibold text-slate-400 block">Select Available Time Slot:</label>
                <select
                  value={bookingSlot}
                  onChange={(e) => setBookingSlot(e.target.value)}
                  className="w-full p-2.5 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white"
                >
                  {selectedAlum.availableSlots.map((s) => (
                    <option key={s.id} value={s.id}>{s.day}, {s.date} ({s.time})</option>
                  ))}
                </select>

                <button
                  onClick={() => {
                    showToast(`Mentorship request confirmed with ${selectedAlum.name}!`);
                    setSelectedAlum(null);
                  }}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl transition-all mt-2"
                >
                  Confirm Slot Booking
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Enter Job Requisition ID (e.g. G-88421)"
                  className="w-full p-2.5 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white"
                />
                <input
                  type="url"
                  placeholder="Paste Resume Drive / PDF Link"
                  className="w-full p-2.5 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white"
                />
                <button
                  onClick={() => {
                    showToast(`Referral application submitted to ${selectedAlum.name}!`);
                    setSelectedAlum(null);
                  }}
                  className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-xl transition-all mt-2"
                >
                  Submit Referral Request
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}