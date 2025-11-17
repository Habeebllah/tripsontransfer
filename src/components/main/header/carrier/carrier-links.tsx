"use client";

import { DrawerClose } from "@/components/ui/drawer";
import { useSiderbar } from "@/context/sidebar-context";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function CarrierLinks() {
  const { navigation } = useSiderbar();
  const pathname = usePathname();
  const isCarrierPage = pathname.includes("/carrier");

  if (!isCarrierPage) return null;

  return (
    <nav className="flex flex-col items-start justify-start gap-2 lg:hidden">
      <h4 className="text-Grey-900 text-base font-semibold">Carrier</h4>
      <nav className="col-start gap-3 px-4 md:px-6">
        {navigation.map((link) => (
          <DrawerClose key={link.name} asChild>
            <Link
              href={link.href}
              className="hover:text-Aqua-300 text-base font-medium text-gray-700"
            >
              {link.name}
            </Link>
          </DrawerClose>
        ))}
      </nav>
    </nav>
  );
}
