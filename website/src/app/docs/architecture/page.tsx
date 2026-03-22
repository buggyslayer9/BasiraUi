import { Heading } from "@/components/basiraui/Heading"
import { Text } from "@/components/basiraui/Text"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/basiraui/Card"

export default function ArchitecturePage() {
  return (
    <div className="space-y-8">
      <div>
        <Heading level={1} className="mb-2">Architecture</Heading>
        <Text size="lg" color="muted">
          How BasiraUI works under the hood without Chromium.
        </Text>
      </div>

      <section className="space-y-4">
        <Heading level={2}>The Renderer</Heading>
        <Text>
          Electron and Tauri rely on browser engines (Chromium or WebKit). BasiraUI takes a different approach. We&apos;ve built a custom GPU-accelerated renderer powered by Skia and WebGPU. 
        </Text>
        <Text>
          When you write React, it directly compiles into Skia drawing instructions. This means your app isn&apos;t a browser traversing the DOM; it&apos;s a native game-like graphics loop rendering text and UI vectors at 120 FPS.
        </Text>
      </section>

      <section className="space-y-4">
        <Heading level={2}>The IPC Bridge</Heading>
        <Text>
          Communication between your UI thread (React) and your backend logic (Python/JS/C/Rust) happens over our highly optimized IPC Bridge built on Shared Memory.
        </Text>
        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Frontend Payload</CardTitle>
              <CardDescription>Async/await calls serialized into compact binary schemas.</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Backend Handler</CardTitle>
              <CardDescription>Listens to the bridge and executes logic natively.</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>
    </div>
  )
}
