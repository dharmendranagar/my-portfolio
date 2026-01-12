"use client"

import { motion } from "framer-motion"
import { education } from "@/data/education"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, MapPin, Calendar, Award } from "lucide-react"
import { AnimatedSection } from "@/components/animated-section"

export default function EducationPage() {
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
            Education
          </h1>
          <p className="text-lg text-muted-foreground">
            My academic background and achievements
          </p>
        </div>

        {/* Education Cards */}
        <AnimatedSection delay={0.2}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.02, y: -5 }}
              >
              <Card className="glass hover:border-primary/50 transition-all h-full">
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <GraduationCap className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <CardTitle className="text-xl mb-2">{edu.degree}</CardTitle>
                  <CardDescription className="text-base font-medium">
                    {edu.institution}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    {edu.location}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    {edu.period}
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                    <Award className="h-4 w-4" />
                    {edu.score}
                  </div>
                  {edu.description && (
                    <p className="text-sm text-muted-foreground pt-2 border-t">
                      {edu.description}
                    </p>
                  )}
                </CardContent>
              </Card>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </motion.div>
    </div>
  )
}

