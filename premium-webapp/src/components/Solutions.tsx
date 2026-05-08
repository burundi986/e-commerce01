"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Card } from "./ui/Card";

const solutions = [
  {
    title: "E-Commerce Platform",
    description: "Build stunning online stores with built-in payment processing, inventory management, and analytics.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    metrics: ["99.9% Uptime", "2M+ Orders/month", "$500M+ Processed"],
  },
  {
    title: "SaaS Dashboard",
    description: "Create powerful admin panels and dashboards with real-time data visualization and team collaboration.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    metrics: ["Real-time Sync", "Custom Widgets", "API Integration"],
  },
  {
    title: "Content Platform",
    description: "Manage and deliver content at scale with our headless CMS and global CDN distribution.",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80",
    metrics: ["Visual Editor", "Multi-language", "Auto SEO"],
  },
];

export function Solutions() {
  return (
    <section id="solutions" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[#050507]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-purple-400 text-sm font-medium uppercase tracking-widest">
              Solutions
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
              Tailored for <span className="text-gradient">Your Industry</span>
            </h2>
            <p className="text-white/60 text-lg mb-8">
              Whether you&apos;re building an e-commerce empire, a SaaS platform, 
              or a content powerhouse, we have the perfect solution for your needs.
            </p>
            <button className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors">
              Explore all solutions
              <ArrowUpRight size={20} />
            </button>
          </motion.div>

          <div className="space-y-6">
            {solutions.map((solution, index) => (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <Card className="overflow-hidden p-0 group cursor-pointer">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={solution.image}
                      alt={solution.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-purple-400 transition-colors">
                      {solution.title}
                    </h3>
                    <p className="text-white/60 text-sm mb-4">
                      {solution.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {solution.metrics.map((metric) => (
                        <span
                          key={metric}
                          className="px-3 py-1 text-xs rounded-full bg-purple-500/10 text-purple-400"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}