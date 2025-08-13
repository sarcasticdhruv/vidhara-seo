import { NavLink, useLocation } from "react-router-dom";
import {
  BarChart3,
  Bot,
  Building2,
  Home,
  Search,
  Settings,
  Target,
  Users,
  Zap
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const mainNavItems = [
  { title: "Dashboard", url: "/dashboard", icon: Home },
  { title: "Campaigns", url: "/campaigns", icon: Target },
  { title: "Prospects", url: "/prospects", icon: Building2 },
  { title: "Analytics", url: "/analytics", icon: BarChart3 },
];

const toolsNavItems = [
  { title: "SEO Audit", url: "/audit", icon: Search },
  { title: "Competitors", url: "/competitors", icon: Users },
  { title: "AI Assistant", url: "/assistant", icon: Bot },
];

const settingsNavItems = [
  { title: "Settings", url: "/settings", icon: Settings },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;
  const collapsed = state === "collapsed";

  const isActive = (path: string) => {
    if (path === "/dashboard") {
      return currentPath === "/dashboard";
    }
    return currentPath.startsWith(path);
  };

  const getNavCls = (path: string) => {
    const baseClasses = "w-full justify-start transition-all duration-300 rounded-xl border group relative overflow-hidden";
    return isActive(path)
      ? `${baseClasses} bg-gradient-to-r from-primary to-primary/80 text-white border-primary/20 shadow-lg shadow-primary/25`
      : `${baseClasses} bg-white/5 hover:bg-white/10 border-border/40 hover:border-border/60 backdrop-blur-sm hover:shadow-md hover:shadow-black/5`;
  };

  return (
    <Sidebar
      className={`${collapsed ? "w-16" : "w-64"} border-r bg-gradient-to-b from-background/80 via-background/90 to-muted/30 backdrop-blur-xl border-border/40 transition-all duration-300`}
      collapsible="icon"
    >
      <SidebarContent className="p-4 space-y-4">
        {/* Logo Section */}
        <div className="flex items-center gap-3 pb-4 border-b border-border/30">
          <div className="relative">
            <div className="bg-gradient-to-br from-primary via-primary/90 to-purple-600 rounded-xl p-2.5 shadow-lg shadow-primary/20">
              <Zap className="h-5 w-5 text-white" />
            </div>
            {!collapsed && (
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-background animate-pulse" />
            )}
          </div>
          {!collapsed && (
            <div className="flex-1">
              <h1 className="text-lg font-bold bg-gradient-to-r from-primary via-purple-600 to-primary/80 bg-clip-text text-transparent">
                Vidhira
              </h1>
              <p className="text-xs text-muted-foreground font-medium tracking-wide">
                by AI LifeBot
              </p>
              <div className="mt-1 px-2 py-0.5 bg-green-500/10 rounded-md inline-block">
                <p className="text-xs text-green-700 font-medium">SEO Agent</p>
              </div>
            </div>
          )}
        </div>

        {/* Main Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-bold text-muted-foreground/80 uppercase tracking-wider mb-3 px-3 flex items-center gap-2">
            {!collapsed && (
              <>
                <div className="w-1.5 h-1.5 bg-primary/60 rounded-full" />
                Main
              </>
            )}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1.5">
              {mainNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} className={getNavCls(item.url)}>
                      <div className="flex items-center w-full">
                        <div className="relative">
                          <item.icon className={`h-5 w-5 ${!collapsed ? "mr-4" : ""} transition-all duration-300 z-10 relative`} />
                          {isActive(item.url) && (
                            <div className="absolute inset-0 bg-white/20 rounded-lg animate-pulse" />
                          )}
                        </div>
                        {!collapsed && (
                          <span className="font-semibold text-sm tracking-wide flex-1">
                            {item.title}
                          </span>
                        )}
                        {!collapsed && isActive(item.url) && (
                          <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                        )}
                      </div>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Tools Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-bold text-muted-foreground/80 uppercase tracking-wider mb-3 px-3 flex items-center gap-2">
            {!collapsed && (
              <>
                <div className="w-1.5 h-1.5 bg-purple-500/60 rounded-full" />
                Tools
              </>
            )}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1.5">
              {toolsNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} className={getNavCls(item.url)}>
                      <div className="flex items-center w-full">
                        <div className="relative">
                          <item.icon className={`h-5 w-5 ${!collapsed ? "mr-4" : ""} transition-all duration-300 z-10 relative`} />
                          {isActive(item.url) && (
                            <div className="absolute inset-0 bg-white/20 rounded-lg animate-pulse" />
                          )}
                        </div>
                        {!collapsed && (
                          <span className="font-semibold text-sm tracking-wide flex-1">
                            {item.title}
                          </span>
                        )}
                        {!collapsed && isActive(item.url) && (
                          <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                        )}
                      </div>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Settings Navigation */}
        <SidebarGroup className="mt-auto">
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1.5">
              {settingsNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} className={getNavCls(item.url)}>
                      <div className="flex items-center w-full">
                        <div className="relative">
                          <item.icon className={`h-4 w-4 ${!collapsed ? "mr-3" : ""} transition-all duration-300 z-10 relative`} />
                          {isActive(item.url) && (
                            <div className="absolute inset-0 bg-white/20 rounded-lg animate-pulse" />
                          )}
                        </div>
                        {!collapsed && (
                          <span className="font-semibold text-sm tracking-wide flex-1">
                            {item.title}
                          </span>
                        )}
                        {!collapsed && isActive(item.url) && (
                          <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                        )}
                      </div>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
          
          {/* User Profile Section */}
          {!collapsed && (
            <div className="mt-4 pt-3 border-t border-border/30">
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-white/5 border border-border/40">
                <div className="w-7 h-7 bg-gradient-to-br from-primary to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-bold">D</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">Dhruv</p>
                  <p className="text-xs text-muted-foreground truncate">Admin</p>
                </div>
              </div>
            </div>
          )}
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}