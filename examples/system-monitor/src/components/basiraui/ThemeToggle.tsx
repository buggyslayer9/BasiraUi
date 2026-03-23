import { Moon, Sun } from "lucide-react"
import { useTheme } from "./ThemeProvider"
import { IconButton } from "./IconButton"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <IconButton
      variant="ghost"
      size="sm"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      aria-label="Toggle theme"
    >
      {theme === "light" ? (
        <Sun className="h-4 w-4" />
      ) : (
        <Moon className="h-4 w-4" />
      )}
    </IconButton>
  )
}
