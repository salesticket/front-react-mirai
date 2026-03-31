import { Moon, Sun, Bell, ChevronDown, Volume2, VolumeX } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useRole } from "@/contexts/RoleContext";
import { Button } from "@/components/ui/button";

interface AdminTopbarProps {
  title: string;
  muted?: boolean;
  onToggleMute?: () => void;
}

export function AdminTopbar({ title, muted, onToggleMute }: AdminTopbarProps) {
  const { theme, toggleTheme } = useTheme();
  const { role, setRole, restaurantName } = useRole();

  return (
    <header className="h-16 bg-card border-b border-border/60 flex items-center justify-between px-4 md:px-6 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold text-foreground">{title}</h1>
      </div>

      <div className="flex items-center gap-2">
        {/* Role switcher (demo) */}
        <button
          onClick={() => setRole(role === "ADMIN" ? "SELLER" : "ADMIN")}
          className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-secondary text-secondary-foreground hover:bg-accent transition-colors"
        >
          <span>{role === "ADMIN" ? "Super Admin" : restaurantName}</span>
          <ChevronDown className="w-3 h-3" />
        </button>

        {/* Sound mute toggle */}
        {onToggleMute && (
          <Button variant="ghost" size="icon" onClick={onToggleMute} title={muted ? "Ativar sons" : "Silenciar"}>
            {muted ? <VolumeX className="w-5 h-5 text-muted-foreground" /> : <Volume2 className="w-5 h-5 text-muted-foreground" />}
          </Button>
        )}

        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full" />
        </Button>

        {/* Theme toggle */}
        <Button variant="ghost" size="icon" onClick={toggleTheme}>
          {theme === "light" ? (
            <Moon className="w-5 h-5 text-muted-foreground" />
          ) : (
            <Sun className="w-5 h-5 text-muted-foreground" />
          )}
        </Button>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary">
          A
        </div>
      </div>
    </header>
  );
}
