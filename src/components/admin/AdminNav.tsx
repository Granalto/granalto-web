"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { EyeOff, LayoutDashboard, Package, Tags, ShoppingBag, FileText, Users, Layers, Newspaper } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/admin", label: "Inicio", icon: LayoutDashboard, exact: true },
  { href: "/admin/productos", label: "Productos", icon: Package },
  { href: "/admin/productos?ver=ocultos", label: "Ocultos", icon: EyeOff },
  { href: "/admin/categorias", label: "Marcas", icon: Tags },
  { href: "/admin/materiales", label: "Materiales cotizador", icon: Layers },
  { href: "/admin/pedidos", label: "Pedidos", icon: ShoppingBag },
  { href: "/admin/solicitudes", label: "Pedidos de sobres", icon: FileText },
  { href: "/admin/blog", label: "Blog", icon: Newspaper },
  { href: "/admin/clientes", label: "Clientes", icon: Users },
];

export function AdminNav() {
  const pathname = usePathname();
  const ver = useSearchParams().get("ver");
  return (
    <nav className="flex flex-wrap items-center gap-1">
      {items.map((it) => {
        const [ruta, query] = it.href.split("?");
        const enOcultos = pathname === "/admin/productos" && ver === "ocultos";
        const active = query
          ? enOcultos
          : it.exact
            ? pathname === ruta
            : pathname.startsWith(ruta) && !(ruta === "/admin/productos" && enOcultos);
        return (
          <Link
            key={it.href}
            href={it.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-sm transition-colors",
              active ? "bg-ink text-ivory" : "text-charcoal hover:bg-stone-beige/60",
            )}
          >
            <it.icon aria-hidden="true" className="h-4 w-4" />
            {it.label}
          </Link>
        );
      })}
    </nav>
  );
}
