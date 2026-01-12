"use client"

import { motion } from "framer-motion"
import { experiences } from "@/data/experience"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar } from "lucide-react"
import { AnimatedSection } from "@/components/animated-section"

export default function ExperiencePage() {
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
            Work Experience
          </h1>
          <p className="text-lg text-muted-foreground">
            My professional journey and contributions
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-primary/20 hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <AnimatedSection
                key={exp.id}
                delay={index * 0.2}
              >
                <div className="relative pl-0 md:pl-20">
                {/* Timeline Dot */}
                <div className="hidden md:block absolute left-6 top-6 w-4 h-4 rounded-full bg-primary border-4 border-background shadow-lg" />

                <Card className="glass hover:border-primary/50 transition-all">
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                      <div>
                        <CardTitle className="text-2xl mb-1">{exp.title}</CardTitle>
                        <p className="text-lg font-semibold text-primary">{exp.company}</p>
                      </div>
                      {exp.current && (
                        <Badge className="w-fit bg-green-500/20 text-green-600 dark:text-green-400">
                          Current
                        </Badge>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mt-2">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {exp.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {exp.period}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <h4 className="font-semibold mb-3">Responsibilities:</h4>
                    <ul className="space-y-2">
                      {exp.responsibilities.map((responsibility, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-primary mt-1.5">•</span>
                          <span className="text-muted-foreground">{responsibility}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

