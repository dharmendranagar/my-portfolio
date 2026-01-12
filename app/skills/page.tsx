"use client"

import { motion } from "framer-motion"
import { skills, skillCategories } from "@/data/skills"
import { Card, CardContent } from "@/components/ui/card"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { AnimatedSection } from "@/components/animated-section"

export default function SkillsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | "all">("all")

  const filteredSkills =
    selectedCategory === "all"
      ? skills
      : skills.filter((skill) => skill.category === selectedCategory)

  const categories = ["all", ...Object.keys(skillCategories)]

  return (
    <div className="container mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto space-y-12"
      >
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
            Skills & Technologies
          </h1>
          <p className="text-lg text-muted-foreground">
            Technologies and tools I work with
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-medium transition-all",
                selectedCategory === category
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              )}
            >
              {category === "all" ? "All" : skillCategories[category as keyof typeof skillCategories]}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <AnimatedSection delay={0.2}>
          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          >
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <Card className="glass hover:border-primary/50 transition-all cursor-pointer h-full">
                <CardContent className="p-6 text-center">
                  <p className="font-semibold text-lg">{skill.name}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    {skillCategories[skill.category]}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
          </motion.div>
        </AnimatedSection>

        {/* Skills by Category Display */}
        {selectedCategory === "all" && (
          <AnimatedSection delay={0.3}>
            <div className="space-y-8 mt-12">
              {Object.entries(skillCategories).map(([key, label]) => {
                const categorySkills = skills.filter((s) => s.category === key)
                return (
                  <AnimatedSection key={key} delay={0.1}>
                  <h3 className="text-2xl font-bold mb-4">{label}</h3>
                  <div className="flex flex-wrap gap-3">
                    {categorySkills.map((skill) => (
                      <motion.span
                        key={skill.name}
                        whileHover={{ scale: 1.1 }}
                        className="px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors"
                      >
                        {skill.name}
                      </motion.span>
                    ))}
                  </div>
                  </AnimatedSection>
                )
              })}
            </div>
          </AnimatedSection>
        )}
      </motion.div>
    </div>
  )
}

