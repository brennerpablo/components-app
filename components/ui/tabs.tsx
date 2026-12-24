"use client";

import { Tabs } from "radix-ui";
import * as React from "react";

import { CountBadge } from "@/components/ui/data-table-v2/count-badge";
import { cn } from "@/lib/utils";

type TabsVariant = "line" | "solid";
type TabsColor =
  | "default"
  | "blue"
  | "red"
  | "green"
  | "orange"
  | "purple"
  | "indigo"
  | "pink"
  | "yellow"
  | "emerald";

type TabsListContext = { variant: TabsVariant; color: TabsColor };

const TabsListContext = React.createContext<TabsListContext>({
  variant: "line",
  color: "default",
});

// Static class maps so Tailwind doesn't purge them
const lineActiveClasses: Record<TabsColor, string> = {
  default: "data-[state=active]:border-foreground data-[state=active]:text-foreground",
  blue:    "data-[state=active]:border-blue-500 data-[state=active]:text-blue-600",
  red:     "data-[state=active]:border-red-500 data-[state=active]:text-red-600",
  green:   "data-[state=active]:border-green-500 data-[state=active]:text-green-600",
  orange:  "data-[state=active]:border-orange-500 data-[state=active]:text-orange-600",
  purple:  "data-[state=active]:border-purple-500 data-[state=active]:text-purple-600",
  indigo:  "data-[state=active]:border-indigo-500 data-[state=active]:text-indigo-600",
  pink:    "data-[state=active]:border-pink-500 data-[state=active]:text-pink-600",
  yellow:  "data-[state=active]:border-yellow-500 data-[state=active]:text-yellow-600",
  emerald: "data-[state=active]:border-emerald-500 data-[state=active]:text-emerald-600",
};

const solidActiveClasses: Record<TabsColor, string> = {
  default: "data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm",
  blue:    "data-[state=active]:bg-blue-500 data-[state=active]:text-white data-[state=active]:shadow-sm",
  red:     "data-[state=active]:bg-red-500 data-[state=active]:text-white data-[state=active]:shadow-sm",
  green:   "data-[state=active]:bg-green-500 data-[state=active]:text-white data-[state=active]:shadow-sm",
  orange:  "data-[state=active]:bg-orange-500 data-[state=active]:text-white data-[state=active]:shadow-sm",
  purple:  "data-[state=active]:bg-purple-500 data-[state=active]:text-white data-[state=active]:shadow-sm",
  indigo:  "data-[state=active]:bg-indigo-500 data-[state=active]:text-white data-[state=active]:shadow-sm",
  pink:    "data-[state=active]:bg-pink-500 data-[state=active]:text-white data-[state=active]:shadow-sm",
  yellow:  "data-[state=active]:bg-yellow-400 data-[state=active]:text-white data-[state=active]:shadow-sm",
  emerald: "data-[state=active]:bg-emerald-500 data-[state=active]:text-white data-[state=active]:shadow-sm",
};

function TabsRoot({
  className,
  ...props
}: React.ComponentProps<typeof Tabs.Root>) {
  return (
    <Tabs.Root
      className={cn("w-full", className)}
      {...props}
    />
  );
}

function TabsList({
  variant = "line",
  color = "default",
  className,
  children,
  ...props
}: React.ComponentProps<typeof Tabs.List> & {
  variant?: TabsVariant;
  color?: TabsColor;
}) {
  return (
    <TabsListContext.Provider value={{ variant, color }}>
      <Tabs.List
        className={cn(
          "max-w-full overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]",
          variant === "line" &&
            "flex items-end gap-1 border-b border-border",
          variant === "solid" &&
            "inline-flex items-center rounded-lg bg-muted p-1 gap-1",
          className,
        )}
        {...props}
      >
        {children}
      </Tabs.List>
    </TabsListContext.Provider>
  );
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof Tabs.Trigger>) {
  const { variant, color } = React.useContext(TabsListContext);
  return (
    <Tabs.Trigger
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm transition-all outline-hidden focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
        variant === "line" &&
          cn(
            "px-3 pb-2 font-normal text-muted-foreground hover:text-foreground hover:border-foreground/50 border-b-2 border-transparent -mb-px",
            lineActiveClasses[color],
          ),
        variant === "solid" &&
          cn(
            "px-3 py-1.5 rounded-md font-normal text-muted-foreground hover:text-foreground",
            solidActiveClasses[color],
          ),
        className,
      )}
      {...props}
    />
  );
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof Tabs.Content>) {
  return (
    <Tabs.Content
      className={cn("mt-4 outline-hidden", className)}
      {...props}
    />
  );
}

function TabsCount({ children }: { children: React.ReactNode }) {
  return <CountBadge>{children}</CountBadge>;
}

export { TabsRoot as Tabs, TabsContent, TabsCount, TabsList, TabsTrigger };
export type { TabsColor, TabsVariant };
