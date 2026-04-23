import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sword, BookOpen, Trophy, Star, Map, Target, Zap, Users, Award } from 'lucide-react'

function App() {
  const [selectedQuest, setSelectedQuest] = useState(null)
  const [playerStats, setPlayerStats] = useState({
    level: 5,
    xp: 750,
    xpToNext: 1000,
    skillPoints: 3,
    completedQuests: 12,
    totalQuests: 50
  })

  const quests = [
    {
      id: 1,
      title: 'JavaScript Fundamentals',
      description: 'Master the basics of JavaScript programming',
      difficulty: 'Beginner',
      xpReward: 100,
      skillPoints: 1,
      status: 'completed',
      skills: ['Variables', 'Functions', 'Loops']
    },
    {
      id: 2,
      title: 'React Components',
      description: 'Build reusable UI components with React',
      difficulty: 'Intermediate',
      xpReward: 200,
      skillPoints: 2,
      status: 'in-progress',
      skills: ['JSX', 'Props', 'State']
    },
    {
      id: 3,
      title: 'API Integration',
      description: 'Connect your apps to external APIs',
      difficulty: 'Intermediate',
      xpReward: 250,
      skillPoints: 2,
      status: 'locked',
      skills: ['Fetch', 'Async/Await', 'REST']
    },
    {
      id: 4,
      title: 'Database Design',
      description: 'Design and implement database schemas',
      difficulty: 'Advanced',
      xpReward: 300,
      skillPoints: 3,
      status: 'locked',
      skills: ['SQL', 'Normalization', 'Indexing']
    },
    {
      id: 5,
      title: 'Authentication Systems',
      description: 'Implement secure user authentication',
      difficulty: 'Advanced',
      xpReward: 350,
      skillPoints: 3,
      status: 'locked',
      skills: ['JWT', 'OAuth', 'Sessions']
    },
  ]

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Beginner': return 'from-green-500 to-emerald-500'
      case 'Intermediate': return 'from-yellow-500 to-amber-500'
      case 'Advanced': return 'from-red-500 to-orange-500'
      default: return 'from-gray-500 to-slate-500'
    }
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'bg-green-500/20 text-green-400 border-green-500/30'
      case 'in-progress': return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-rose-400 bg-clip-text text-transparent mb-4"
          >
            EduQuest
          </motion.h1>
          <p className="text-gray-400 text-lg">RPG-Based Learning Path for Software Engineering</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Sword className="w-5 h-5 text-purple-400" />
                Hero Stats
              </h2>
              
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-4xl font-bold mb-1">Level {playerStats.level}</div>
                  <div className="text-gray-400 text-sm">Software Apprentice</div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">XP Progress</span>
                    <span className="text-purple-400">{playerStats.xp}/{playerStats.xpToNext}</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-3">
                    <motion.div
                      className="h-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${(playerStats.xp / playerStats.xpToNext) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 rounded-xl p-3 text-center">
                    <div className="text-2xl font-bold text-yellow-400">{playerStats.skillPoints}</div>
                    <div className="text-gray-400 text-xs">Skill Points</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3 text-center">
                    <div className="text-2xl font-bold text-pink-400">{playerStats.completedQuests}</div>
                    <div className="text-gray-400 text-xs">Quests Done</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-purple-400" />
                Quest Map
              </h2>
              
              <div className="space-y-3">
                {quests.map((quest) => (
                  <motion.button
                    key={quest.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedQuest(quest)}
                    className={`w-full p-3 rounded-xl border transition-all text-left ${
                      selectedQuest?.id === quest.id
                        ? 'bg-purple-500/20 border-purple-400'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-sm">{quest.title}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs ${getStatusColor(quest.status)}`}>
                        {quest.status}
                      </span>
                    </div>
                    <div className="text-xs text-gray-400">{quest.xpReward} XP</div>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-2"
          >
            <AnimatePresence mode="wait">
              {selectedQuest ? (
                <motion.div
                  key={selectedQuest.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-2xl font-bold">{selectedQuest.title}</h2>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r ${getDifficultyColor(selectedQuest.difficulty)}`}>
                        {selectedQuest.difficulty}
                      </span>
                    </div>

                    <p className="text-gray-400 mb-6">{selectedQuest.description}</p>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                      <div className="bg-white/5 rounded-xl p-4">
                        <div className="text-sm text-gray-400 mb-1">XP Reward</div>
                        <div className="font-semibold text-yellow-400">{selectedQuest.xpReward} XP</div>
                      </div>
                      <div className="bg-white/5 rounded-xl p-4">
                        <div className="text-sm text-gray-400 mb-1">Skill Points</div>
                        <div className="font-semibold text-purple-400">{selectedQuest.skillPoints}</div>
                      </div>
                      <div className="bg-white/5 rounded-xl p-4">
                        <div className="text-sm text-gray-400 mb-1">Status</div>
                        <div className="font-semibold capitalize">{selectedQuest.status}</div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3 flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-purple-400" />
                        Skills to Learn
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedQuest.skills.map((skill) => (
                          <span key={skill} className="px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-sm">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <Map className="w-5 h-5 text-purple-400" />
                      Quest Objectives
                    </h3>
                    
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                        <div className="w-6 h-6 rounded-full border-2 border-purple-400 flex items-center justify-center">
                          <div className="w-3 h-3 rounded-full bg-purple-400" />
                        </div>
                        <span>Complete interactive lessons</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                        <div className="w-6 h-6 rounded-full border-2 border-purple-400" />
                        <span>Build practice project</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                        <div className="w-6 h-6 rounded-full border-2 border-purple-400" />
                        <span>Pass knowledge quiz</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                        <div className="w-6 h-6 rounded-full border-2 border-purple-400" />
                        <span>Submit code review</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white/5 backdrop-blur-xl rounded-2xl p-12 border border-white/10 shadow-2xl text-center"
                >
                  <Sword className="w-24 h-24 mx-auto mb-6 text-gray-600 opacity-30" />
                  <h3 className="text-2xl font-semibold mb-2">Choose Your Quest</h3>
                  <p className="text-gray-400">Select a quest from the map to begin your learning journey</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-purple-400">{playerStats.level}</div>
            <div className="text-gray-400 text-sm">Current Level</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-pink-400">{playerStats.xp}</div>
            <div className="text-gray-400 text-sm">Total XP</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-rose-400">{quests.length}</div>
            <div className="text-gray-400 text-sm">Available Quests</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-fuchsia-400">RPG</div>
            <div className="text-gray-400 text-sm">Gamified Learning</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default App
