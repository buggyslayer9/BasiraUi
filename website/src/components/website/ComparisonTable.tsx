"use client"

import { Check, X, Minus } from "lucide-react"
import { motion } from "framer-motion"
import { Container } from "@/components/basiraui/Container"
import { Heading } from "@/components/basiraui/Heading"
import { Text } from "@/components/basiraui/Text"

const comparisonData = [
  { feature: "Binary Size", basira: "< 5MB", electron: "~150MB", tauri: "~5MB", flutter: "~15MB", qt: "~25MB" },
  { feature: "RAM Usage", basira: "Ultra Low", electron: "Very High", tauri: "Medium", flutter: "Medium", qt: "Low" },
  { feature: "Pure React UI", basira: true, electron: true, tauri: true, flutter: false, qt: false },
  { feature: "Language Freedom", basira: "Multi (JS, Py, Rust, C)", electron: "Node.js only", tauri: "Rust / Node.js", flutter: "Dart only", qt: "C++ / Python" },
  { feature: "Render Engine", basira: "Fast Custom GPU", electron: "Heavy Chromium", tauri: "Inconsistent OS Webview", flutter: "Fast Custom GPU", qt: "Fast Custom GPU" },
  { feature: "Desktop First", basira: true, electron: true, tauri: true, flutter: false, qt: true },
]

export function ComparisonTable() {
  return (
    <section className="py-24 bg-muted/20">
      <Container>
        <div className="flex flex-col items-center mb-12">
          <Heading level={2} className="text-center">How we compare</Heading>
          <Text size="lg" color="muted" className="mt-4 max-w-2xl text-center">
            The ecosystem needed a framework that combines the developer experience of React with the raw performance of native GPU rendering.
          </Text>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="overflow-x-auto rounded-xl border bg-card shadow-sm"
        >
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 border-b">
              <tr>
                <th className="px-6 py-4 font-semibold text-foreground/80">Feature</th>
                <th className="px-6 py-4 font-bold text-primary bg-primary/5">BasiraUI</th>
                <th className="px-6 py-4 font-semibold text-foreground/80">Electron</th>
                <th className="px-6 py-4 font-semibold text-foreground/80">Tauri</th>
                <th className="px-6 py-4 font-semibold text-foreground/80">Flutter</th>
                <th className="px-6 py-4 font-semibold text-foreground/80">Qt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {comparisonData.map((row, i) => (
                <tr key={i} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 font-medium">{row.feature}</td>
                  <td className="px-6 py-4 bg-primary/5 font-semibold text-primary">
                    {typeof row.basira === 'boolean' ? (row.basira ? <Check className="h-5 w-5" /> : <X className="h-5 w-5 text-destructive" />) : row.basira}
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {typeof row.electron === 'boolean' ? (row.electron ? <Check className="h-5 w-5" /> : <X className="h-5 w-5" />) : row.electron}
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {typeof row.tauri === 'boolean' ? (row.tauri ? <Check className="h-5 w-5" /> : <X className="h-5 w-5" />) : row.tauri}
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {typeof row.flutter === 'boolean' ? (row.flutter ? <Check className="h-5 w-5 text-emerald-500" /> : <X className="h-5 w-5" />) : row.flutter}
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {typeof row.qt === 'boolean' ? (row.qt ? <Check className="h-5 w-5" /> : <X className="h-5 w-5" />) : row.qt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </Container>
    </section>
  )
}
