"use client"

import { motion } from "framer-motion"
import { FaGithub, FaLinkedin, FaInstagram, FaDownload, FaCode } from "react-icons/fa"
import { Button } from "@/components/ui/button"
import { bio } from "@/data/bio"
import Image from "next/image"
import Link from "next/link"
import React from "react"
import { ParticlesBackground } from "@/components/particles-background"

const roles = [
  "Full Stack Developer",
  "MERN Stack Developer",
  "Flutter Developer",
  "AI Enthusiast",
  "Problem Solver",
]

export default function HomePage() {
  return (
    <>
      <ParticlesBackground />
      <div className="min-h-screen flex items-center justify-center px-4 relative">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex-1 text-center md:text-left"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-6"
              >
                <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient">
                  {bio.name.split(" ")[0]}
                  <br />
                  {bio.name.split(" ")[1]}
                </h1>
                
                <AnimatedRoleText />
                
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
                  {bio.about}
                </p>

                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                  <Link href={bio.linkedin} target="_blank" rel="noopener noreferrer">
                    <Button size="lg" className="group">
                      <FaLinkedin className="mr-2 h-5 w-5" />
                      LinkedIn
                    </Button>
                  </Link>
                  <Link href={bio.github} target="_blank" rel="noopener noreferrer">
                    <Button size="lg" variant="outline" className="group">
                      <FaGithub className="mr-2 h-5 w-5" />
                      GitHub
                    </Button>
                  </Link>
                  <Link href={bio.instagram} target="_blank" rel="noopener noreferrer">
                    <Button size="lg" variant="outline" className="group">
                      <FaInstagram className="mr-2 h-5 w-5" />
                      Instagram
                    </Button>
                  </Link>
                  <Link href={bio.leetcode} target="_blank" rel="noopener noreferrer">
                    <Button size="lg" variant="outline" className="group">
                      <FaCode className="mr-2 h-5 w-5" />
                      LeetCode
                    </Button>
                  </Link>
                  <Link href="/api/resume">
                    <Button size="lg" variant="secondary" className="group">
                      <FaDownload className="mr-2 h-5 w-5" />
                      Resume
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex-1 flex justify-center"
            >
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                <motion.div
                  animate={{
                    rotate: [0, 5, -5, 5, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full blur-2xl opacity-30"
                />
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-primary/20 glass bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <Image
                    src={bio.profileImage}
                    alt={bio.name}
                    fill
                    className="object-cover"
                    priority
                    onError={(e) => {
                      // Fallback to avatar if image doesn't exist
                      const target = e.target as HTMLImageElement;
                      if (target.src !== `https://ui-avatars.com/api/?name=${encodeURIComponent(bio.name)}&size=400&background=6366f1&color=fff&bold=true`) {
                        target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(bio.name)}&size=400&background=6366f1&color=fff&bold=true`;
                      }
                    }}
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  )
}

function AnimatedRoleText() {
  const [currentRole, setCurrentRole] = React.useState(0)

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="h-12 md:h-16 mb-4">
      <motion.h2
        key={currentRole}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className="text-3xl md:text-5xl font-semibold text-foreground"
      >
        {roles[currentRole]}
      </motion.h2>
    </div>
  )
}
