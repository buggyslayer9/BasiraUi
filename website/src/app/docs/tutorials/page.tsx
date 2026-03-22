import { Heading } from "@/components/basiraui/Heading"
import { Text } from "@/components/basiraui/Text"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/basiraui/Card"

export default function TutorialsPage() {
  const tutorials = [
    { title: "Building a File Manager in Python", desc: "Learn how to use BasiraUI's FS APIs and Python backend to build a cross-platform file explorer." },
    { title: "Markdown Editor in JavaScript", desc: "Build a Notion-like text editor using React and the BasiraUI IPC bridge to save files to disk." },
    { title: "System Monitor in Rust", desc: "Use Rust to read low-level CPU and RAM metrics, streaming them to a BasiraUI dashboard." },
    { title: "Dashboard App with Charts", desc: "A guide to data visualization using BasiraUI components." }
  ]

  return (
    <div className="space-y-8">
      <div>
        <Heading level={1} className="mb-2">Tutorials</Heading>
        <Text size="lg" color="muted">
          Step-by-step guides to building real-world desktop apps with BasiraUI across different languages.
        </Text>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {tutorials.map((tut, i) => (
          <Card key={i} className="hover:border-primary transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle className="text-lg">{tut.title}</CardTitle>
              <CardDescription>{tut.desc}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  )
}
