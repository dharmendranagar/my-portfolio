"use client"

import { motion } from "framer-motion"
import { bio } from "@/data/bio"
import { achievements } from "@/data/achievements"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Award, Code, Trophy, Users } from "lucide-react"
import { AnimatedSection } from "@/components/animated-section"
import { QuickActions } from "@/components/quick-actions"

const iconMap: Record<string, any> = {
  trophy: Trophy,
  code: Code,
  award: Award,
  users: Users,
}

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto space-y-12"
      >
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
            About Me
          </h1>
          <p className="text-lg text-muted-foreground">
            Get to know more about my journey and achievements
          </p>
        </div>

        {/* Quick Actions */}
        <AnimatedSection delay={0.1}>
          <QuickActions />
        </AnimatedSection>

        {/* Bio Section */}
        <AnimatedSection delay={0.2}>
          <Card className="glass">
            <CardHeader>
              <CardTitle>Who I Am</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                {bio.about}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                <div>
                  <p className="text-sm font-semibold">Location</p>
                  <p className="text-muted-foreground">{bio.location}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold">Email</p>
                  <a
                    href={`mailto:${bio.email}`}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {bio.email}
                  </a>
                </div>
                <div>
                  <p className="text-sm font-semibold">Phone</p>
                  <a
                    href={`tel:${bio.phone}`}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {bio.phone}
                  </a>
                </div>
                <div>
                  <p className="text-sm font-semibold mb-2">Connect With Me</p>
                  <div className="flex gap-3">
                    <a
                      href={bio.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      title="LinkedIn"
                    >
                      LinkedIn
                    </a>
                    <span className="text-muted-foreground">•</span>
                    <a
                      href={bio.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      title="GitHub"
                    >
                      GitHub
                    </a>
                    <span className="text-muted-foreground">•</span>
                    <a
                      href={bio.leetcode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      title="LeetCode"
                    >
                      LeetCode
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </AnimatedSection>

        {/* Achievements */}
        <AnimatedSection delay={0.4}>
          <h2 className="text-3xl font-bold mb-6">Key Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => {
              const Icon = iconMap[achievement.icon || "award"] || Award
              return (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 * index }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Card className={`glass hover:border-primary/50 transition-colors h-full ${achievement.link ? 'cursor-pointer' : ''}`}>
                    {achievement.link ? (
                      <a href={achievement.link} target="_blank" rel="noopener noreferrer" className="block">
                        <CardHeader>
                          <div className="flex items-center space-x-3">
                            <div className="p-2 rounded-lg bg-primary/10">
                              <Icon className="h-6 w-6 text-primary" />
                            </div>
                            <CardTitle className="text-xl">{achievement.title}</CardTitle>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <CardDescription className="text-base">
                            {achievement.description}
                          </CardDescription>
                          <p className="text-sm text-primary mt-2">View Profile →</p>
                        </CardContent>
                      </a>
                    ) : (
                      <>
                        <CardHeader>
                          <div className="flex items-center space-x-3">
                            <div className="p-2 rounded-lg bg-primary/10">
                              <Icon className="h-6 w-6 text-primary" />
                            </div>
                            <CardTitle className="text-xl">{achievement.title}</CardTitle>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <CardDescription className="text-base">
                            {achievement.description}
                          </CardDescription>
                        </CardContent>
                      </>
                    )}
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </AnimatedSection>
      </motion.div>
    </div>
  )
}

