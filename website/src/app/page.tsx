// @ts-nocheck
"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Code2, Cpu, Globe, Rocket, Terminal } from "lucide-react"

import { ComparisonTable } from "@/components/website/ComparisonTable"
import { ArchitectureDiagram } from "@/components/website/ArchitectureDiagram"

import { Button } from "@/components/basiraui/Button"
import { Badge } from "@/components/basiraui/Badge"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/basiraui/Card"
import { Text } from "@/components/basiraui/Text"
import { Heading } from "@/components/basiraui/Heading"
import { Container } from "@/components/basiraui/Container"
import { Flex } from "@/components/basiraui/Flex"
import { Switch } from "@/components/basiraui/Switch"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-32 md:pt-32 md:pb-40">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:32px_32px] pointer-events-none" />
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Flex direction="column" align="center" className="text-center" gap={8}>
              <Badge variant="secondary" className="px-3 py-1 text-sm rounded-full mb-4">
                ✨ BasiraUI v1.0 is now in Beta
              </Badge>
              
              <Heading level={1} className="max-w-4xl tracking-tight lg:text-7xl font-extrabold pb-2 bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">
                Build fast native desktop apps with web technologies.
              </Heading>
              
              <Text size="xl" className="max-w-2xl text-muted-foreground mt-2">
                <span className="font-semibold text-foreground">بصيرة — Vision & Insight.</span> A cross-platform UI framework for Python, JavaScript, C, and Rust. No Chromium. Pure performance.
              </Text>
              
              <Flex gap={4} className="mt-8 justify-center flex-wrap pt-4">
                <Button size="lg" className="rounded-full shadow-lg" asChild>
                  <Link href="/docs/getting-started">
                    Get Started <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full bg-background" asChild>
                  <Link href="/docs/components">
                    Explore Components
                  </Link>
                </Button>
              </Flex>
            </Flex>
          </motion.div>
        </Container>
      </section>

      {/* Language Support Banner */}
      <section className="border-y bg-muted/30 py-12">
        <Container>
          <Flex direction="column" align="center" gap={6}>
            <Text weight="medium" color="muted" className="tracking-widest uppercase text-xs">
              FIRST-CLASS SUPPORT FOR YOUR FAVORITE LANGUAGES
            </Text>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-70">
              <div className="flex items-center gap-2 text-xl font-bold font-mono"><span className="text-blue-500">py</span> Python</div>
              <div className="flex items-center gap-2 text-xl font-bold font-mono"><span className="text-yellow-500">js</span> Node.js</div>
              <div className="flex items-center gap-2 text-xl font-bold font-mono"><span className="text-orange-500">rs</span> Rust</div>
              <div className="flex items-center gap-2 text-xl font-bold font-mono"><span className="text-blue-400">c</span> C99</div>
            </div>
          </Flex>
        </Container>
      </section>

      {/* Features Grid */}
      <section className="py-24">
        <Container>
          <Flex direction="column" align="center" className="mb-16">
            <Heading level={2}>Why choose BasiraUI?</Heading>
            <Text size="lg" color="muted" className="mt-4 max-w-2xl text-center text-balance">
              We took the best concepts from React and Flutter to build a desktop framework that doesn&apos;t compromise on size or speed.
            </Text>
          </Flex>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="bg-background/50 backdrop-blur">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <Rocket className="h-6 w-6" />
                </div>
                <CardTitle>Blazing Fast Startups</CardTitle>
                <CardDescription>Apps start in under 200ms. Ahead-of-time (AOT) React compilation destroys JS initialization lag.</CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-background/50 backdrop-blur">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-4">
                  <Cpu className="h-6 w-6" />
                </div>
                <CardTitle>Tiny Binaries</CardTitle>
                <CardDescription>Hello World compiles to {"<"}5MB. No bundled Chromium. We use a hybrid native + GPU renderer instead.</CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-background/50 backdrop-blur">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500 mb-4">
                  <Terminal className="h-6 w-6" />
                </div>
                <CardTitle>IPC Bridge</CardTitle>
                <CardDescription>Type-safe, instant communication between your React frontend and your Node.js, Python, or Rust backend.</CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-background/50 backdrop-blur">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500 mb-4">
                  <Code2 className="h-6 w-6" />
                </div>
                <CardTitle>80+ Components</CardTitle>
                <CardDescription>Why build from scratch? BasiraUI ships with a massive, beautiful, Tailwind-ready component library built in.</CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-background/50 backdrop-blur">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-500 mb-4">
                  <Globe className="h-6 w-6" />
                </div>
                <CardTitle>Truly Cross-Platform</CardTitle>
                <CardDescription>Write once, deploy to Windows (.exe), macOS (.dmg), and Linux (.deb/.rpm/.flatpak) natively.</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </Container>
      </section>

      <ComparisonTable />
      <ArchitectureDiagram />

      {/* Code Showcase Setup */}
      <section className="py-24 bg-muted/50 border-y">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Heading level={2} className="mb-6">Write UI in React. Write Logic in anything.</Heading>
              <Text size="lg" color="muted" className="mb-8">
                BasiraUI decoupling lets you use the best language for the job. Use Python for AI/ML desktop apps, Rust for systems tools, or stick to full-stack JS.
              </Text>
              
              <Flex gap={4} className="mb-8 items-center">
                <Switch id="ipc-toggle" defaultChecked />
                <label htmlFor="ipc-toggle" className="text-sm font-medium leading-none">
                  Enable strict IPC schema validation
                </label>
              </Flex>
            </div>
            
            <div className="rounded-xl border bg-background shadow-2xl overflow-hidden">
              <div className="border-b px-4 py-3 bg-muted/30 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <div className="ml-4 text-xs font-mono text-muted-foreground">app.py</div>
              </div>
              <div className="p-6 overflow-x-auto text-sm">
                <pre className="font-mono">
                  <code>
                    <span className="text-blue-500">import</span> basiraui<br/><br/>
                    <span className="text-blue-500">@basiraui.ipc.handle</span>(<span className="text-green-500">&apos;process-data&apos;</span>)<br/>
                    <span className="text-blue-500">def</span> <span className="text-purple-500">process_data</span>(payload):<br/>
                    {'    '}<span className="text-muted-foreground"># Your Python logic here</span><br/>
                    {'    '}df = pandas.DataFrame(payload)<br/>
                    {'    '}result = model.predict(df)<br/>
                    {'    '}<span className="text-blue-500">return</span> result.to_dict()<br/><br/>
                    <span className="text-blue-500">if</span> __name__ == <span className="text-green-500">&apos;__main__&apos;</span>:<br/>
                    {"    "}basiraui.run(entry=<span className="text-green-500">&apos;./dist/index.html&apos;</span>)
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Call to Action */}
      <section className="py-24">
        <Container>
          <Flex direction="column" align="center" className="text-center rounded-3xl bg-primary/5 border border-primary/20 p-12 md:p-24">
            <Heading level={2} className="mb-4">Ready to build your next desktop app?</Heading>
            <Text size="lg" color="muted" className="mb-8 max-w-2xl">
              Join the BasiraUI beta and start shipping blazing fast, lightweight React desktop applications in minutes.
            </Text>
            <Button size="lg" className="rounded-full h-12 px-8 text-base">
              npx basiraui create my-app
            </Button>
          </Flex>
        </Container>
      </section>
    </div>
  )
}
