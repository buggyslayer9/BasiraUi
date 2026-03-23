import { useState } from 'react'
import {
  Activity,
  Cpu,
  Database,
  HardDrive,
  LayoutDashboard,
  MemoryStick,
  Network,
  Settings,
  Terminal,
} from 'lucide-react'

import { ThemeProvider } from '@/components/basiraui/ThemeProvider'
import { ThemeToggle } from '@/components/basiraui/ThemeToggle'
import { Box } from '@/components/basiraui/Box'
import { Flex } from '@/components/basiraui/Flex'
import { Grid } from '@/components/basiraui/Grid'
import { Stack } from '@/components/basiraui/Stack'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/basiraui/Card'
import { Text } from '@/components/basiraui/Text'
import { Progress } from '@/components/basiraui/Progress'
import { LineChart } from '@/components/basiraui/LineChart'
import { AreaChart } from '@/components/basiraui/AreaChart'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/basiraui/Table'
import { WindowControls } from '@/components/basiraui/WindowControls'

type StatCardProps = {
  title: string
  value: string
  note?: string
  icon: React.ComponentType<{ className?: string }>
}

type NavItemProps = {
  icon: React.ComponentType<{ className?: string }>
  label: string
  active?: boolean
  onClick?: () => void
}

export default function App() {
  const [activeTab, setActiveTab] = useState('Overview')

  return (
    <ThemeProvider defaultTheme="dark">
      <div className="flex h-screen w-full bg-background text-foreground overflow-hidden font-sans antialiased">
        {/* Sidebar */}
        <aside className="w-64 border-r border-border bg-card flex flex-col">
          <div className="px-6 py-4 flex items-center justify-between border-b border-border">
            <span className="font-bold text-lg flex items-center gap-2 text-primary">
              <Activity className="size-5" />
              SysMon
            </span>
            <ThemeToggle />
          </div>
          <nav className="flex-1 p-4 space-y-1">
            <NavItem icon={LayoutDashboard} label="Overview" active={activeTab === 'Overview'} onClick={() => setActiveTab('Overview')} />
            <NavItem icon={Cpu} label="Processes" active={activeTab === 'Processes'} onClick={() => setActiveTab('Processes')} />
            <NavItem icon={Network} label="Network" active={activeTab === 'Network'} onClick={() => setActiveTab('Network')} />
            <NavItem icon={Database} label="Storage" active={activeTab === 'Storage'} onClick={() => setActiveTab('Storage')} />
          </nav>
          <div className="p-4 border-t border-border mt-auto">
            <NavItem icon={Settings} label="Settings" />
            <NavItem icon={Terminal} label="Terminal" />
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col h-full bg-muted/20 relative">
          {/* Fake Window Controls for the Example */}
          <div className="absolute top-0 right-0 h-10 w-full flex justify-end z-10 pointer-events-none">
            <div className="pointer-events-auto bg-background/50 backdrop-blur border-b border-l border-border rounded-bl-lg">
              <WindowControls />
            </div>
          </div>

          <main className="flex-1 overflow-auto p-8 pt-12">
            <div className="mb-8">
              <Text as="h1" size="xl" weight="bold">{activeTab}</Text>
              <Text color="muted">System performance and monitoring dashboard.</Text>
            </div>

            <OverviewDashboard />
          </main>
        </div>
      </div>
    </ThemeProvider>
  )
}

function OverviewDashboard() {
  return (
    <Stack gap="6">
      {/* Top Stats Strip */}
      <Grid cols={4} gap="4" className="grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="CPU Usage" value="42%" icon={Cpu} note="8 Cores active" />
        <StatCard title="Memory" value="12.4 GB" icon={MemoryStick} note="of 32.0 GB" />
        <StatCard title="Storage" value="840.1 GB" icon={HardDrive} note="Free space" />
        <StatCard title="Network" value="↑ 24 ↓ 102" icon={Network} note="Mbps current" />
      </Grid>

      {/* Charts Row */}
      <Grid cols={2} gap="6" className="grid-cols-1 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>CPU History</CardTitle>
          </CardHeader>
          <CardContent>
            <AreaChart
              data={cpuData}
              categories={['Core 1', 'Core 2', 'Core 3', 'Core 4']}
              index="time"
              colors={['primary', 'indigo', 'rose', 'amber']}
              valueFormatter={(v) => `${v}%`}
              className="h-64 mt-4"
            />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Network Traffic</CardTitle>
          </CardHeader>
          <CardContent>
            <LineChart
              data={networkData}
              categories={['Download', 'Upload']}
              index="time"
              colors={['emerald', 'blue']}
              valueFormatter={(v) => `${v} MB/s`}
              className="h-64 mt-4"
            />
          </CardContent>
        </Card>
      </Grid>

      {/* Tables Row */}
      <Grid cols={3} gap="6" className="grid-cols-1 xl:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Top Processes</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>PID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead className="text-right">CPU</TableHead>
                  <TableHead className="text-right">Memory</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {processes.map((p) => (
                  <TableRow key={p.pid}>
                    <TableCell className="font-mono text-muted-foreground">{p.pid}</TableCell>
                    <TableCell className="font-medium">{p.name}</TableCell>
                    <TableCell>{p.user}</TableCell>
                    <TableCell className="text-right font-mono">{p.cpu}</TableCell>
                    <TableCell className="text-right font-mono">{p.mem}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Disk Usage</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <Box>
              <Flex justify="between" className="mb-2">
                <Text size="sm" weight="medium">Local Disk (C:)</Text>
                <Text size="sm" color="muted">340 GB / 1 TB</Text>
              </Flex>
              <Progress value={34} color="primary" className="h-2" />
            </Box>
            <Box>
              <Flex justify="between" className="mb-2">
                <Text size="sm" weight="medium">Data (D:)</Text>
                <Text size="sm" color="muted">890 GB / 2 TB</Text>
              </Flex>
              <Progress value={44} color="blue" className="h-2" />
            </Box>
            <Box>
              <Flex justify="between" className="mb-2">
                <Text size="sm" weight="medium">Backup (E:)</Text>
                <Text size="sm" color="muted">3.8 TB / 4 TB</Text>
              </Flex>
              <Progress value={95} color="destructive" className="h-2" />
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Stack>
  )
}

// ── Components

function StatCard({ title, value, icon: Icon, note }: StatCardProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <Flex justify="between" align="start">
          <div>
            <Text size="sm" weight="medium" color="muted" className="mb-1 uppercase tracking-wider">{title}</Text>
            <Text size="xl" weight="bold">{value}</Text>
          </div>
          <div className="p-2 bg-primary/10 rounded-lg text-primary">
            <Icon className="size-5" />
          </div>
        </Flex>
        {note && <Text size="sm" color="muted" className="mt-4">{note}</Text>}
      </CardContent>
    </Card>
  )
}

function NavItem({ icon: Icon, label, active = false, onClick }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        active 
          ? 'bg-primary/10 text-primary' 
          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
      }`}
    >
      <Icon className="size-4" />
      {label}
    </button>
  )
}

// ── Mock Data

const cpuData = [
  { time: '10:00', 'Core 1': 45, 'Core 2': 30, 'Core 3': 20, 'Core 4': 50 },
  { time: '10:05', 'Core 1': 52, 'Core 2': 45, 'Core 3': 25, 'Core 4': 55 },
  { time: '10:10', 'Core 1': 38, 'Core 2': 50, 'Core 3': 30, 'Core 4': 60 },
  { time: '10:15', 'Core 1': 65, 'Core 2': 55, 'Core 3': 40, 'Core 4': 75 },
  { time: '10:20', 'Core 1': 48, 'Core 2': 40, 'Core 3': 35, 'Core 4': 80 },
  { time: '10:25', 'Core 1': 55, 'Core 2': 35, 'Core 3': 45, 'Core 4': 60 },
]

const networkData = [
  { time: '10:00', Download: 12, Upload: 4 },
  { time: '10:05', Download: 18, Upload: 6 },
  { time: '10:10', Download: 25, Upload: 8 },
  { time: '10:15', Download: 80, Upload: 12 },
  { time: '10:20', Download: 45, Upload: 15 },
  { time: '10:25', Download: 24, Upload: 10 },
]

const processes = [
  { pid: 1403, name: 'Google Chrome', user: 'root', cpu: '14.2%', mem: '1.2 GB' },
  { pid: 8492, name: 'docker-desktop', user: 'root', cpu: '6.8%', mem: '2.5 GB' },
  { pid: 3201, name: 'Code', user: 'buggy', cpu: '4.5%', mem: '840 MB' },
  { pid: 9102, name: 'node', user: 'buggy', cpu: '2.1%', mem: '320 MB' },
  { pid: 4901, name: 'SysMon', user: 'root', cpu: '0.8%', mem: '45 MB' },
]
