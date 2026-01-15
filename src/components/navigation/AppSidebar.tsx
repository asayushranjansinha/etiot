import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  Calendar,
  AlertTriangle,
  List,
  Plus,
  ClipboardCheck,
  Map,
  CheckSquare,
  Clock,
  CheckCircle,
  LogOut,
  ChevronRight,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useAppDispatch, useAppSelector } from "@/hooks";
import { logoutUser } from "@/store/slices/auth.slice";
import {
  getFilteredNavigation,
  type NavItem,
} from "@/config/navigation.config";
import { ROLE_DISPLAY_NAMES } from "@/config/constants";

/**
 * Icon mapping for navigation items
 */
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  Users,
  UserPlus,
  Calendar,
  AlertTriangle,
  List,
  Plus,
  ClipboardCheck,
  Map,
  CheckSquare,
  Clock,
  CheckCircle,
};

/**
 * Render a single navigation item (may have children)
 */
function NavItemComponent({ item }: { item: NavItem }) {
  const location = useLocation();
  const Icon = item.icon ? iconMap[item.icon] : LayoutDashboard;
  const isActive = location.pathname === item.path;
  const hasChildren = item.children && item.children.length > 0;

  // Check if any child is active
  const isChildActive =
    hasChildren &&
    item.children?.some((child) => location.pathname === child.path);

  if (hasChildren) {
    return (
      <Collapsible
        asChild
        defaultOpen={isChildActive}
        className="group/collapsible"
      >
        <SidebarMenuItem>
          <CollapsibleTrigger asChild>
            <SidebarMenuButton tooltip={item.label}>
              <Icon className="size-4" />
              <span>{item.label}</span>
              <ChevronRight className="ml-auto size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
            </SidebarMenuButton>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <SidebarMenuSub>
              {item.children?.map((child) => (
                <SidebarMenuSubItem key={child.path}>
                  <SidebarMenuSubButton
                    asChild
                    isActive={location.pathname === child.path}
                  >
                    <Link to={child.path}>
                      {child.icon &&
                        iconMap[child.icon] &&
                        (() => {
                          const ChildIcon = iconMap[child.icon];
                          return <ChildIcon className="size-4" />;
                        })()}
                      <span>{child.label}</span>
                    </Link>
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              ))}
            </SidebarMenuSub>
          </CollapsibleContent>
        </SidebarMenuItem>
      </Collapsible>
    );
  }

  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild isActive={isActive} tooltip={item.label}>
        <Link to={item.path}>
          <Icon className="size-4" />
          <span>{item.label}</span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

/**
 * Application sidebar with role-based nested navigation
 */
export function AppSidebar() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);

  const navigationItems = getFilteredNavigation(user?.role);

  const handleLogout = () => {
    dispatch(logoutUser());
  };

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2 px-2 py-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
            B
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-sm">BPCL</span>
            <span className="text-xs text-muted-foreground">
              Pipeline Management
            </span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <NavItemComponent key={item.path} item={item} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        {user && (
          <div className="flex flex-col gap-2 p-2">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground text-sm font-medium">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-medium truncate">
                  {user.name}
                </span>
                <span className="text-xs text-muted-foreground truncate">
                  {ROLE_DISPLAY_NAMES[user.role] ?? user.role}
                </span>
              </div>
            </div>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={handleLogout} tooltip="Logout">
                  <LogOut className="size-4" />
                  <span>Logout</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
