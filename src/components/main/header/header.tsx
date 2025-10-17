import AppLogo from "@/components/ui/app-logo/app-logo";
import { Suspense } from "react";
import AuthStatus from "./auth-status";
import CurrencyModal from "./modals/currency-modal";
import DistanceModal from "./modals/distance-modal";
import LanguageModal from "./modals/language-modal";
import MenuDrawer from "./menu-drawer";

export default function Header() {
  return (
    <header className="bg-Secondary-900 sticky top-0 z-40 w-full text-white transition-all duration-300">
      <div className="container">
        <div className="flex-between w-full gap-4 py-2">
          <div>
            <AppLogo />
          </div>
          <div className="flex items-center justify-end gap-5">
            <CurrencyModal />
            <DistanceModal />
            <LanguageModal />
            <Suspense
              fallback={
                <div className="bg-Grey-100 size-12 animate-pulse rounded-full" />
              }
            >
              <AuthStatus />
            </Suspense>

            <MenuDrawer />
          </div>
        </div>
      </div>
    </header>
  );
}
