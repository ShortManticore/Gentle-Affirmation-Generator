import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { cn, randomBetween } from '@/lib/utils'

// Floating orb component for background animation
const FloatingOrb = ({ size, color, initialX, initialY, delay = 0 }) => {
  return (
    <motion.div
      className={cn("floating-orb absolute opacity-20", color)}
      style={{
        width: size,
        height: size,
        left: `${initialX}%`,
        top: `${initialY}%`,
      }}
      animate={{
        y: [0, -30, 0],
        x: [0, 15, -15, 0],
        scale: [1, 1.1, 0.9, 1],
      }}
      transition={{
        duration: 8,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  )
}

// Sample button component with different styles
const SampleButton = ({ children, variant = "primary", className, ...props }) => {
  const variants = {
    primary: "glass-button text-white font-medium shimmer-button hover:text-blue-100",
    secondary: "glass-button text-white/80 font-medium border-white/30 hover:text-white hover:border-white/50",
    gradient: "px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-medium transition-all duration-300 hover:shadow-lg hover:scale-105 active:scale-95 shimmer-button",
    outline: "px-6 py-3 rounded-xl border-2 border-white/30 text-white font-medium transition-all duration-300 hover:bg-white/10 hover:border-white/50 hover:scale-105 active:scale-95"
  }

  return (
    <motion.button
      className={cn(variants[variant], className)}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      {children}
    </motion.button>
  )
}

// Main App component
function App() {
  const [orbs, setOrbs] = useState([])

  // Generate random floating orbs on mount
  useEffect(() => {
    const generateOrbs = () => {
      const orbsData = []
      const colors = [
        'bg-blue-400',
        'bg-purple-400',
        'bg-pink-400',
        'bg-indigo-400',
        'bg-violet-400',
        'bg-cyan-400'
      ]

      for (let i = 0; i < 8; i++) {
        orbsData.push({
          id: i,
          size: randomBetween(60, 120),
          color: colors[Math.floor(randomBetween(0, colors.length))],
          initialX: randomBetween(0, 100),
          initialY: randomBetween(0, 100),
          delay: randomBetween(0, 4)
        })
      }
      setOrbs(orbsData)
    }

    generateOrbs()
  }, [])

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="fixed inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 animate-gradient-xy" />
      
      {/* Secondary gradient overlay */}
      <div className="fixed inset-0 bg-gradient-to-tr from-blue-500/30 via-transparent to-pink-500/30" />

      {/* Floating orbs background */}
      {orbs.map((orb) => (
        <FloatingOrb
          key={orb.id}
          size={orb.size}
          color={orb.color}
          initialX={orb.initialX}
          initialY={orb.initialY}
          delay={orb.delay}
        />
      ))}

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-4xl"
        >
          {/* Main glass card */}
          <div className="glass-card text-center space-y-8">
            {/* Header section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="space-y-4"
            >
              <h1 className="text-5xl md:text-7xl font-bold gradient-text">
                React Modern
              </h1>
              <h2 className="text-3xl md:text-4xl font-light text-white/90">
                Template
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-pink-400 mx-auto rounded-full" />
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed"
            >
              A beautiful, modern React template built with{' '}
              <span className="gradient-text font-semibold">Vite</span>,{' '}
              <span className="gradient-text font-semibold">Tailwind CSS</span>, and{' '}
              <span className="gradient-text font-semibold">Framer Motion</span>.
              Ready to be customized for your next amazing project.
            </motion.p>

            {/* Features grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4 my-8"
            >
              {[
                { icon: "⚡", title: "Lightning Fast", desc: "Vite-powered development" },
                { icon: "🎨", title: "Beautiful UI", desc: "Glass morphism & animations" },
                { icon: "📱", title: "Responsive", desc: "Mobile-first design" }
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1, duration: 0.6 }}
                  className="glass p-6 rounded-xl text-center hover:bg-white/20 transition-all duration-300"
                >
                  <div className="text-3xl mb-3">{feature.icon}</div>
                  <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
                  <p className="text-white/70 text-sm">{feature.desc}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Button showcase */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.6 }}
              className="flex flex-wrap justify-center gap-4 pt-4"
            >
              <SampleButton variant="gradient">
                Get Started
              </SampleButton>
              <SampleButton variant="primary">
                Learn More
              </SampleButton>
              <SampleButton variant="outline">
                View Docs
              </SampleButton>
            </motion.div>

            {/* Tech stack badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="flex flex-wrap justify-center gap-3 pt-6"
            >
              {['React 19', 'Vite', 'Tailwind CSS', 'Framer Motion'].map((tech, index) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.4 + index * 0.1, duration: 0.4 }}
                  className="px-4 py-2 rounded-full bg-white/10 text-white/80 text-sm font-medium border border-white/20 hover:bg-white/20 hover:scale-105 transition-all duration-300 cursor-default"
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.6 }}
            className="text-center mt-8"
          >
            <p className="text-white/60 text-sm">
              Built with ❤️ for modern web development
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Subtle animated elements */}
      <div className="fixed bottom-4 left-4 w-2 h-2 bg-white/20 rounded-full animate-pulse" />
      <div className="fixed top-4 right-4 w-3 h-3 bg-white/10 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="fixed bottom-4 right-4 w-1 h-1 bg-white/30 rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
    </div>
  )
}

export default App