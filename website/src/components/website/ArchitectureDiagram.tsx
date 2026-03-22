"use client"

import { motion } from "framer-motion"
import { Layers, ArrowRightLeft, Terminal, Cpu } from "lucide-react"
import { Container } from "@/components/basiraui/Container"
import { Heading } from "@/components/basiraui/Heading"
import { Text } from "@/components/basiraui/Text"

export function ArchitectureDiagram() {
  return (
    <section className="py-24">
      <Container>
        <div className="flex flex-col items-center mb-16">
          <Heading level={2} className="text-center">How it works</Heading>
          <Text size="lg" color="muted" className="mt-4 max-w-2xl text-center">
            A radical new hybrid architecture. Beautifully decoupled. No Chromium bloat.
          </Text>
        </div>

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-blue-500/20 to-purple-500/20 blur-3xl opacity-50 pointer-events-none" />
          
          <div className="relative border rounded-2xl bg-card/80 backdrop-blur shadow-2xl overflow-hidden p-8 md:p-12">
            <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
              
              {/* Frontend */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="flex-1 w-full border rounded-xl bg-background p-6 shadow-sm flex flex-col items-center text-center relative z-10"
              >
                <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-full flex items-center justify-center mb-4">
                  <Layers className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-lg mb-1">React Frontend</h3>
                <p className="text-sm text-muted-foreground">App Router & TailwindCSS</p>
              </motion.div>

              {/* IPC Bridge */}
              <div className="hidden md:flex flex-col items-center text-primary relative z-0">
                <ArrowRightLeft className="h-8 w-8 mb-2" />
                <span className="text-xs font-bold uppercase tracking-wider">IPC Bridge</span>
                <span className="text-[10px] text-muted-foreground mt-1">Shared Memory</span>
              </div>

              {/* Backend */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="flex-1 w-full border rounded-xl bg-background p-6 shadow-sm flex flex-col items-center text-center relative z-10"
              >
                <div className="w-12 h-12 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mb-4">
                  <Terminal className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-lg mb-1">Native Backend</h3>
                <p className="text-sm text-muted-foreground">Node.js, Python, or Rust</p>
              </motion.div>
            </div>

            <div className="mt-12 pt-8 border-t flex flex-col items-center relative">
              <div className="absolute top-0 -translate-y-1/2 bg-card px-4 text-xs font-bold tracking-widest text-muted-foreground uppercase">
                Under the hood
              </div>
              
              <div className="flex items-center gap-4 text-center mt-4">
                <div className="w-16 h-16 bg-purple-500/10 text-purple-500 rounded-2xl flex items-center justify-center">
                  <Cpu className="h-8 w-8" />
                </div>
                <div className="text-left">
                  <h4 className="font-bold">BasiraUI Core Engine</h4>
                  <p className="text-sm text-muted-foreground">Skia + WebGPU Custom Renderer at 120FPS</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
