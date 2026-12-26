import { Link, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { NavRoute, SubRoute } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface MegaMenuProps {
  route: NavRoute;
}

export function MegaMenu({ route }: MegaMenuProps) {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const timeoutRef = useRef<NodeJS.Timeout>();
  const menuRef = useRef<HTMLDivElement>(null);

  // Check if current route or any subroute is active
  const isRouteActive = () => {
    if (route.href && location.pathname === route.href) return true;
    if (route.subRoutes) {
      return route.subRoutes.some(subRoute => location.pathname === subRoute.href);
    }
    return false;
  };

  const isActive = isRouteActive();

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 150);
  };

  useEffect(() => {
    if (isOpen && menuRef.current) {
      const rect = menuRef.current.getBoundingClientRect();
      setPosition({
        top: rect.bottom + 8,
        left: rect.left + rect.width / 2,
      });
    }
  }, [isOpen]);

  useEffect(() => {
    const handleScroll = () => {
      if (isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [isOpen]);

  if (!route.subRoutes || route.subRoutes.length === 0) {
    return (
      <Link
        to={route.href || "#"}
        className={cn(
          "flex items-center gap-1 px-4 py-2 text-sm font-medium transition-all relative",
          "hover:text-primary",
          isActive && "text-primary font-semibold",
          isActive && "after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-8 after:h-0.5 after:bg-primary after:rounded-full"
        )}
      >
        {route.icon && <route.icon className="h-4 w-4" />}
        {route.label}
      </Link>
    );
  }

  const columns = route.columns || 1;
  const itemsPerColumn = Math.ceil(route.subRoutes.length / columns);

  const MenuTrigger = route.href ? Link : "button";
  const triggerProps = route.href
    ? { to: route.href }
    : {};

  return (
    <>
      <div
        className="relative"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        ref={menuRef}
      >
        <MenuTrigger
          {...triggerProps}
          className={cn(
            "flex items-center gap-1 px-4 py-2 text-sm font-medium transition-all relative",
            "hover:text-primary",
            (isOpen || isActive) && "text-primary",
            isActive && "font-semibold",
            isActive && "after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-8 after:h-0.5 after:bg-primary after:rounded-full"
          )}
        >
          {route.icon && <route.icon className="h-4 w-4" />}
          {route.label}
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform duration-200",
              isOpen && "rotate-180"
            )}
          />
        </MenuTrigger>
      </div>

      {isOpen && (
        <div
          className="fixed z-[100] -translate-x-1/2"
          style={{
            top: `${position.top}px`,
            left: `${position.left}px`,
          }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="animate-in fade-in slide-in-from-top-2 duration-200">
            <div
              className={cn(
                "rounded-lg border border-border bg-background shadow-2xl",
                "min-w-[500px] max-h-[calc(100vh-100px)] overflow-y-auto",
                columns === 2 && "min-w-[700px]",
                columns === 3 && "min-w-[900px]"
              )}
            >
              <div
                className={cn(
                  "grid gap-6 p-6",
                  `grid-cols-${columns}`
                )}
                style={{
                  gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
                }}
              >
                {Array.from({ length: columns }).map((_, colIndex) => (
                  <div key={colIndex} className="flex flex-col gap-3">
                    {route.subRoutes
                      ?.slice(
                        colIndex * itemsPerColumn,
                        (colIndex + 1) * itemsPerColumn
                      )
                      .map((subRoute) => (
                        <SubRouteItem
                          key={subRoute.href}
                          subRoute={subRoute}
                          onNavigate={() => setIsOpen(false)}
                        />
                      ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

interface SubRouteItemProps {
  subRoute: SubRoute;
  onNavigate: () => void;
}

function SubRouteItem({ subRoute, onNavigate }: SubRouteItemProps) {
  const location = useLocation();
  const Icon = subRoute.icon;
  const isActive = location.pathname === subRoute.href;

  return (
    <Link
      to={subRoute.href}
      onClick={onNavigate}
      className={cn(
        "group relative flex items-start gap-3 rounded-lg p-3 transition-all",
        isActive ? "bg-primary/10 border-l-2 border-primary" : "hover:bg-accent/50"
      )}
    >
      {Icon && (
        <div className={cn(
          "mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md transition-colors",
          isActive ? "bg-primary/20 text-primary" : "bg-primary/10 text-primary group-hover:bg-primary/20"
        )}>
          <Icon className="h-5 w-5" />
        </div>
      )}
      <div className="flex-1 space-y-1">
        <div className="flex items-center gap-2">
          <h4 className={cn(
            "text-sm font-semibold leading-none transition-colors",
            isActive ? "text-primary" : "group-hover:text-primary"
          )}>
            {subRoute.label}
          </h4>
          {subRoute.badge && (
            <Badge
              variant="secondary"
              className="h-5 px-1.5 text-[10px] font-medium"
            >
              {subRoute.badge}
            </Badge>
          )}
          {subRoute.isNew && (
            <Badge
              variant="default"
              className="h-5 px-1.5 text-[10px] font-medium bg-gradient-to-r from-purple-500 to-pink-500"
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
}
