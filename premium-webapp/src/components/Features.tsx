"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Globe, Layers, Cpu, Lock } from "lucide-react";
import { Card } from "./ui/Card";

const features = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Lightning Fast",
    description: "Optimized for speed with sub-second load times and instant interactions.",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Enterprise Security",
    description: "Bank-grade encryption and compliance with SOC 2, GDPR, and HIPAA.",
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: "Global Scale",
    description: "Deploy across 200+ edge locations worldwide with automatic scaling.",
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "Modular Architecture",
    description: "Build and customize every aspect with our flexible API ecosystem.",
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "AI-Powered",
    description: "Intelligent insights and automation powered by advanced AI models.",
  },
  {
    icon: <Lock className="w-6 h-6" />,
    title: "Zero Trust Security",
    description: "Every request verified with multi-layer authentication and authorization.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050507] via-[#0a0a0f] to-[#050507]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-purple-400 text-sm font-medium uppercase tracking-widest">
            Features
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Built for the <span className="text-gradient">Next Generation</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Everything you need to build world-class digital experiences. 
            Powering thousands of businesses worldwide.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-violet-500/20 flex items-center justify-center text-purple-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-purple-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-white/60">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}