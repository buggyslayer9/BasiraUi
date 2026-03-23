const fs = require('fs');
const path = require('path');

const componentsDir = path.join(__dirname, 'src', 'components', 'basiraui');

// Mappings for Duolingo Hex to Tailwind Theme Tokens
const replacements = [
  { regex: /bg-\[\#e5e5e5\]/g, replacement: 'bg-secondary' },
  { regex: /border-\[\#e5e5e5\]/g, replacement: 'border-border' },
  { regex: /text-\[\#3c3c3c\]/g, replacement: 'text-foreground' },
  { regex: /text-\[\#afafaf\]/g, replacement: 'text-muted-foreground' },
  { regex: /text-\[\#4b4b4b\]/g, replacement: 'text-secondary-foreground' },
  { regex: /bg-\[\#f7f7f7\]/g, replacement: 'bg-muted' },
  { regex: /bg-\[\#3c3c3c\]/g, replacement: 'bg-foreground' },
  { regex: /border-\[\#c5c5c5\]/g, replacement: 'border-muted-foreground' },
  { regex: /bg-white/g, replacement: 'bg-background' },
  { regex: /text-white/g, replacement: 'text-background' },
  { regex: /border-\[\#d0d0d0\]/g, replacement: 'border-muted-foreground' },
  { regex: /border-\[\#2a2a2a\]/g, replacement: 'border-transparent' }
];

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let modified = false;

      for (const { regex, replacement } of replacements) {
        if (regex.test(content)) {
          content = content.replace(regex, replacement);
          modified = true;
        }
      }

      if (modified) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Updated: ${file}`);
      }
    }
  }
}

processDirectory(componentsDir);

// Fix Tabs.tsx specifically for the children typing issue in Next.js
const tabsPath = path.join(componentsDir, 'Tabs.tsx');
let tabsContent = fs.readFileSync(tabsPath, 'utf8');
tabsContent = tabsContent.replace(
  `const Tabs = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Root
    ref={ref}
    className={cn(className)}
    {...props}
  />
))
Tabs.displayName = TabsPrimitive.Root.displayName`,
`const Tabs = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root> & { children?: React.ReactNode, className?: string }
>(({ className, ...props }, ref) => (
  // @ts-ignore
  <TabsPrimitive.Root
    ref={ref}
    // @ts-ignore
    className={cn(className)}
    {...props}
  />
))
Tabs.displayName = TabsPrimitive.Root.displayName`
);
fs.writeFileSync(tabsPath, tabsContent, 'utf8');
console.log('Fixed Tabs.tsx typings');
