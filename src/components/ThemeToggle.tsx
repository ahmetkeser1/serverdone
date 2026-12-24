import * as Menu from "@radix-ui/react-dropdown-menu";
import { Check, Monitor, Moon, Sun } from "lucide-react";
import { useTheme, type ThemeChoice } from "../state/theme";
import { Button } from "./ui";

export const menuContent = "z-50 min-w-44 rounded-2xl border border-line bg-surface p-2 shadow-sd-md";
export const menuItem = "flex h-10 cursor-pointer items-center gap-2 rounded-xl px-2 text-sm text-fg outline-none data-[highlighted]:bg-surface-hover [&_svg]:size-4 [&_svg]:text-subtle";

const OPTIONS = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
] as const;

export function ThemeToggle() {
  const { choice, setChoice } = useTheme();
  const { Icon, label } = OPTIONS.find((o) => o.value === choice)!;
  return (
    <Menu.Root modal={false}>
      <Menu.Trigger asChild><Button variant="ghost" size="icon" aria-label={`Theme: ${label}`}><Icon /></Button></Menu.Trigger>
      <Menu.Portal>
        <Menu.Content align="end" sideOffset={8} className={menuContent}>
          <Menu.RadioGroup value={choice} onValueChange={(v) => setChoice(v as ThemeChoice)}>
            {OPTIONS.map((o) => (
              <Menu.RadioItem key={o.value} value={o.value} className={menuItem}>
                <o.Icon /><span className="flex-1">{o.label}</span>
                <Menu.ItemIndicator><Check className="!text-primary" /></Menu.ItemIndicator>
              </Menu.RadioItem>
            ))}
          </Menu.RadioGroup>
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  );
}
