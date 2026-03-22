import { Heading } from "@/components/basiraui/Heading"
import { Text } from "@/components/basiraui/Text"
import { Card, CardContent } from "@/components/basiraui/Card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/basiraui/Tabs"

// Dynamic route parameters type in Next.js App Router
export default async function ComponentDocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  
  // Format slug to Component Name (e.g., "scroll-area" -> "Scroll Area")
  const name = slug
    .split("-")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")

  return (
    <div className="space-y-8">
      <div>
        <Heading level={1} className="mb-2">{name}</Heading>
        <Text size="lg" color="muted">
          Documentation and interactive examples for the {name} component.
        </Text>
      </div>

      <Tabs defaultValue="preview">
        <TabsList>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>
        
        <TabsContent value="preview" className="mt-4">
          <Card className="min-h-[300px] flex items-center justify-center p-6 bg-muted/20">
            <Text color="muted">Interactive preview for {name} will load here.</Text>
          </Card>
        </TabsContent>
        
        <TabsContent value="code" className="mt-4">
          <Card>
            <CardContent className="p-4 bg-muted/50 font-mono text-sm overflow-x-auto">
              {`import { ${name.replace(/\s/g, '')} } from "@/components/basiraui/${name.replace(/\s/g, '')}"\n\nexport function Demo() {\n  return <${name.replace(/\s/g, '')} />\n}`}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      <section className="space-y-4 pt-8">
        <Heading level={2}>API Reference</Heading>
        <Text>Props documentation for {name}.</Text>
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 border-b">
                <tr>
                  <th className="px-4 py-3 font-semibold text-foreground/80">Prop</th>
                  <th className="px-4 py-3 font-semibold text-foreground/80">Type</th>
                  <th className="px-4 py-3 font-semibold text-foreground/80">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="px-4 py-3 font-mono">className</td>
                  <td className="px-4 py-3 text-muted-foreground font-mono">string</td>
                  <td className="px-4 py-3">Additional tailwind classes</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </section>
    </div>
  )
}
