import { Heading } from "@/components/basiraui/Heading"
import { Text } from "@/components/basiraui/Text"
import { Code } from "@/components/basiraui/Code"

export default function PackagingPage() {
  return (
    <div className="space-y-8">
      <div>
        <Heading level={1} className="mb-2">Packaging & Distribution</Heading>
        <Text size="lg" color="muted">
          Compile your app into a single native binary for Windows, macOS, and Linux.
        </Text>
      </div>

      <section className="space-y-4">
        <Heading level={2}>Building for Production</Heading>
        <Text>
          When you are ready to distribute your app, the BasiraUI CLI compiles your frontend, bundles your backend, and packages everything with the core runtime into a single executable.
        </Text>
        <div className="rounded-md bg-muted/50 p-4 font-mono text-sm overflow-x-auto">
          <pre>
{`# Build for current OS
basiraui build

# Package for specific platforms
basiraui package --target windows
basiraui package --target macos
basiraui package --target linux --format deb`}
          </pre>
        </div>
      </section>

      <section className="space-y-4">
        <Heading level={2}>Supported Formats</Heading>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
          <li><strong>Windows:</strong> .exe, .msi</li>
          <li><strong>macOS:</strong> .app, .dmg</li>
          <li><strong>Linux:</strong> .deb, .rpm, .flatpak, .AppImage</li>
        </ul>
      </section>

      <section className="space-y-4">
        <Heading level={2}>Code Signing</Heading>
        <Text>
          BasiraUI supports native code signing. You can specify your Apple Developer ID or Windows Authenticode certificates in <Code>basiraui.config.ts</Code>.
        </Text>
      </section>
    </div>
  )
}
