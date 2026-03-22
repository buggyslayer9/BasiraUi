import { Heading } from "@/components/basiraui/Heading"
import { Text } from "@/components/basiraui/Text"
import { Code } from "@/components/basiraui/Code"

export default function IpcPage() {
  return (
    <div className="space-y-8">
      <div>
        <Heading level={1} className="mb-2">IPC Bridge</Heading>
        <Text size="lg" color="muted">
          Type-safe, instant communication between your React frontend and Native backend.
        </Text>
      </div>

      <section className="space-y-4">
        <Heading level={2}>Overview</Heading>
        <Text>
          The IPC (Inter-Process Communication) Bridge is how your frontend UI talks to your OS-level logic. Unlike Electron, BasiraUI's IPC bridge uses Shared Memory for large payloads, resulting in near-zero latency even for large datasets or images.
        </Text>
      </section>

      <section className="space-y-4">
        <Heading level={2}>Invoking Backend Handlers</Heading>
        <Text>
          From your React frontend, use the <Code>basiraui.invoke</Code> method:
        </Text>
        <div className="rounded-md bg-muted/50 p-4 font-mono text-sm overflow-x-auto">
          <pre>
{`import { invoke } from "basiraui/api"

async function readFile() {
  const content = await invoke("read-file", { path: "/etc/hosts" })
  console.log(content)
}`}
          </pre>
        </div>
      </section>

      <section className="space-y-4">
        <Heading level={2}>Registering Handlers</Heading>
        <Text>
          In your Node.js or Python backend, register handlers that listen for these invocations:
        </Text>
        <div className="rounded-md bg-muted/50 p-4 font-mono text-sm overflow-x-auto">
          <pre>
{`// Node.js Backend
import { ipc } from "basiraui/backend"
import fs from "node:fs/promises"

ipc.handle("read-file", async (payload) => {
  return await fs.readFile(payload.path, "utf-8")
})`}
          </pre>
        </div>
      </section>
    </div>
  )
}
