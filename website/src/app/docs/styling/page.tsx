import { Heading } from "@/components/basiraui/Heading"
import { Text } from "@/components/basiraui/Text"
import { Code } from "@/components/basiraui/Code"

export default function StylingPage() {
  return (
    <div className="space-y-8">
      <div>
        <Heading level={1} className="mb-2">Styling & Theming</Heading>
        <Text size="lg" color="muted">
          BasiraUI uses TailwindCSS v4 and a powerful CSS variable token system.
        </Text>
      </div>

      <section className="space-y-4">
        <Heading level={2}>Design Tokens</Heading>
        <Text>
          Our design system is built on a set of core CSS variables defined in <Code>globals.css</Code>. You can easily override these to match your brand.
        </Text>
        <div className="rounded-md bg-muted/50 p-4 font-mono text-sm overflow-x-auto">
          <pre>
{`@theme {
  --color-basira-primary: #7c3aed;
  --color-basira-surface: #ffffff;
  --radius-basira-md: 0.5rem;
}`}
          </pre>
        </div>
      </section>

      <section className="space-y-4">
        <Heading level={2}>Dark Mode</Heading>
        <Text>
          Dark mode is fully supported via the standard <Code>.dark</Code> Tailwind class. BasiraUI components automatically adapt to the active theme using semantic color tokens.
        </Text>
      </section>

      <section className="space-y-4">
        <Heading level={2}>Animations</Heading>
        <Text>
          For complex animations, we recommend <Code>framer-motion</Code>, which works perfectly with BasiraUI's React frontend. For standard transitions, Tailwind's built-in transition utilities are fully hardware-accelerated.
        </Text>
      </section>
    </div>
  )
}
