// @ts-nocheck
import { Heading } from "@/components/basiraui/Heading"
import { Text } from "@/components/basiraui/Text"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/basiraui/Card"
import { Button } from "@/components/basiraui/Button"
import { Input } from "@/components/basiraui/Input"
import { Badge } from "@/components/basiraui/Badge"
import { Flex } from "@/components/basiraui/Flex"
import { Switch } from "@/components/basiraui/Switch"
import { Progress } from "@/components/basiraui/Progress"

export default function ComponentsPage() {
  return (
    <div className="space-y-12 pb-24">
      <div>
        <Heading level={1} className="mb-2">Components</Heading>
        <Text size="lg" color="muted">
          Beautifully designed components built per the BasiraUI PRD specifications.
        </Text>
      </div>

      <section className="space-y-6">
        <Heading level={2}>Typography</Heading>
        <Card>
          <CardContent className="p-6 grid gap-6">
            <Heading level={1}>Heading 1</Heading>
            <Heading level={2}>Heading 2</Heading>
            <Heading level={3}>Heading 3</Heading>
            <Text>This is standard paragraph text. It looks great out of the box.</Text>
            <Text color="muted">This is muted text for secondary information.</Text>
          </CardContent>
        </Card>
      </section>

      <section className="space-y-6">
        <Heading level={2}>Buttons & Forms</Heading>
        <Card>
          <CardContent className="p-6 grid lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <Heading level={4}>Button Variants</Heading>
              <Flex gap={4} wrap="wrap">
                <Button>Default</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="ghost">Ghost</Button>
              </Flex>
            </div>
            
            <div className="space-y-4">
              <Heading level={4}>Inputs & Controls</Heading>
              <div className="grid gap-4 max-w-sm">
                <Input placeholder="Enter your email..." />
                <Flex gap={4} align="center">
                  <Switch id="demo-switch" /> 
                  <label htmlFor="demo-switch" className="text-sm">Airplane Mode</label>
                </Flex>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
      
      <section className="space-y-6">
        <Heading level={2}>Data & Feedback</Heading>
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Badges</CardTitle>
              <CardDescription>Status indicators mapped to intent.</CardDescription>
            </CardHeader>
            <CardContent>
              <Flex gap={2} wrap="wrap">
                <Badge>Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="outline">Outline</Badge>
                <Badge variant="destructive">Destructive</Badge>
              </Flex>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Progress</CardTitle>
              <CardDescription>Determinate indicators.</CardDescription>
            </CardHeader>
            <CardContent>
              <Progress value={60} />
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
