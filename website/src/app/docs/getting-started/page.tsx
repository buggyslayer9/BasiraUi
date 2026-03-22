import { Heading } from "@/components/basiraui/Heading"
import { Text } from "@/components/basiraui/Text"
import { Code } from "@/components/basiraui/Code"
import { Card, CardContent } from "@/components/basiraui/Card"

export default function GettingStartedPage() {
  return (
    <div className="space-y-8">
      <div>
        <Heading level={1} className="mb-2">Getting Started</Heading>
        <Text size="lg" color="muted">
          Install BasiraUI and build your first multi-language desktop app.
        </Text>
      </div>

      <section className="space-y-4">
        <Heading level={2}>Installation</Heading>
        <Text>
          BasiraUI provides a CLI tool to bootstrap a new project rapidly across Python, Javascript, C, and Rust. Let&apos;s create a new full-stack JavaScript app.
        </Text>
        
        <Card className="bg-muted/30">
          <CardContent className="p-4 font-mono text-sm">
            npx basiraui create my-app --lang javascript
          </CardContent>
        </Card>
      </section>

      <section className="space-y-4">
        <Heading level={2}>Project Structure</Heading>
        <Text>
          A newly scaffolds BasiraUI project will have the following structure:
        </Text>
        
        <div className="rounded-md bg-muted/50 p-4 font-mono text-sm">
          my-app/<br/>
          ├── frontend/<br/>
          │   ├── src/<br/>
          │   │   ├── App.tsx<br/>
          │   │   └── main.tsx<br/>
          │   ├── package.json<br/>
          │   └── tailwind.config.js<br/>
          ├── backend/<br/>
          │   ├── src/<br/>
          │   │   └── index.ts<br/>
          │   └── package.json<br/>
          └── basiraui.config.ts<br/>
        </div>
      </section>

      <section className="space-y-4">
        <Heading level={2}>Running the Dev Server</Heading>
        <Text>
          Start the development server with Hot Module Replacement (HMR) for both the frontend React components and your backend logic.
        </Text>
        <Card className="bg-muted/30">
          <CardContent className="p-4 font-mono text-sm">
            cd my-app<br/>
            npm run dev
          </CardContent>
        </Card>
        <Text>
          This will open your desktop application window instantly. You can now edit <Code>frontend/src/App.tsx</Code> and see changes update in real time.
        </Text>
      </section>
    </div>
  )
}
