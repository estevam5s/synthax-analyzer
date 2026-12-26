import { Link, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { NavRoute } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface MobileNavProps {
  routes: NavRoute[];
  onNavigate?: () => void;
}

export function MobileNav({ routes, onNavigate }: MobileNavProps) {
  const location = useLocation();

  // Initialize expanded route based on current location so the menu
  // doesn't re-mount/flash when opening and the current path matches
  // a nested route.
  const [expandedRoute, setExpandedRoute] = useState<string | null>(() => {
    try {
      const match = routes.find((r) =>
        (r.href && r.href === location.pathname) ||
        (r.subRoutes && r.subRoutes.some((s) => s.href === location.pathname))
      );
      return match ? match.label : null;
    } catch (e) {
      return null;
    }
  });

  // Keep expandedRoute in sync when navigation changes (e.g., user clicks a link).
  useEffect(() => {
    const match = routes.find((r) =>
      (r.href && r.href === location.pathname) ||
      (r.subRoutes && r.subRoutes.some((s) => s.href === location.pathname))
    );
    if (match) {
      setExpandedRoute(match.label);
    } else {
      setExpandedRoute(null);
    }
  }, [location.pathname, routes]);

  const toggleRoute = (label: string) => {
    setExpandedRoute(expandedRoute === label ? null : label);
  };

  const isRouteActive = (route: NavRoute) => {
    if (route.href && location.pathname === route.href) return true;
    if (route.subRoutes) {
      return route.subRoutes.some(subRoute => location.pathname === subRoute.href);
    }
    return false;
  };

  return (
    <nav className="flex flex-col gap-1 py-4">
      {routes.map((route) => {
        const hasSubRoutes = route.subRoutes && route.subRoutes.length > 0;
        const isExpanded = expandedRoute === route.label;
        const Icon = route.icon;
        const isActive = isRouteActive(route);

        if (!hasSubRoutes) {
          return (
            <Link
              key={route.label}
              to={route.href || "#"}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary/10 text-primary border-l-4 border-primary font-semibold"
                  : "hover:bg-accent"
              )}
            >
              {Icon && <Icon className="h-5 w-5" />}
              {route.label}
            </Link>
          );
        }

        return (
          <div key={route.label} className="flex flex-col">
            <div className="flex items-center gap-0.5">
              {route.href ? (
                <Link
                  to={route.href}
                  onClick={onNavigate}
                  className={cn(
                    "flex-1 flex items-center gap-3 rounded-l-lg px-4 py-3 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary border-l-4 border-primary font-semibold"
                      : "hover:bg-accent"
                  )}
                >
                  {Icon && <Icon className="h-5 w-5" />}
                  {route.label}
                </Link>
              ) : (
                <div className={cn(
                  "flex-1 flex items-center gap-3 px-4 py-3 text-sm font-medium",
                  isActive && "text-primary font-semibold"
                )}>
                  {Icon && <Icon className="h-5 w-5" />}
                  {route.label}
                </div>
              )}
              <button
                onClick={() => toggleRoute(route.label)}
                className="px-3 py-3 rounded-r-lg transition-colors hover:bg-accent"
              >
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform duration-200",
                    isExpanded && "rotate-180"
                  )}
                />
              </button>
            </div>

            <div
              className={cn(
                "ml-4 mt-1 flex flex-col gap-1 border-l-2 border-border pl-4 overflow-hidden transition-all duration-200",
                isExpanded ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
              )}
            >
              {route.subRoutes?.map((subRoute) => {
                  const SubIcon = subRoute.icon;
                  const isSubActive = location.pathname === subRoute.href;
                  return (
                    <Link
                      key={subRoute.href}
                      to={subRoute.href}
                      onClick={onNavigate}
                      className={cn(
                        "group flex items-start gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                        isSubActive
                          ? "bg-primary/10 border-l-2 border-primary"
                          : "hover:bg-accent"
                      )}
                    >
                      {SubIcon && (
                        <SubIcon className={cn(
                          "mt-0.5 h-4 w-4 shrink-0 transition-colors",
                          isSubActive
                            ? "text-primary"
                            : "text-muted-foreground group-hover:text-primary"
                        )} />
                      )}
                      <div className="flex-1 space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className={cn(
                            "font-medium transition-colors",
                            isSubActive
                              ? "text-primary font-semibold"
                              : "group-hover:text-primary"
                          )}>
                            {subRoute.label}
                          </span>
                          {subRoute.badge && (
                            <Badge
                              variant="secondary"
                              className="h-4 px-1.5 text-[9px] font-medium"
                            >
                              {subRoute.badge}
                            </Badge>
                          )}
                          {subRoute.isNew && (
                            <Badge
                              variant="default"
                              className="h-4 px-1.5 text-[9px] font-medium bg-gradient-to-r from-purple-500 to-pink-500"
                            >
                              Novo
                            </Badge>
                          )}
                        </div>
                        {subRoute.description && (
                          <p className="text-xs text-muted-foreground line-clamp-2">
                            {subRoute.description}
                          </p>
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>
          </div>
        );
      })}
    </nav>
  );
}
