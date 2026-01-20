import AppLogo from "@/components/ui/app-logo/app-logo";
import AuthStatus from "./auth-status";
// import CurrencyModal from "./modals/currency-modal";
import LanguageModal from "./modals/language-modal";
import MenuDrawer from "./menu-drawer";

export default async function Header() {
  return (
    <header className="bg-Secondary-900 sticky top-0 z-40 w-full text-white transition-all duration-300">
      <div className="container">
        <div className="flex-between w-full gap-4 py-2">
          <div>
            <AppLogo />
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-5">
            {/* <CurrencyModal /> */}
            <LanguageModal />

            <AuthStatus />

            <MenuDrawer />
          </div>
        </div>
      </div>
    </header>
  );
}
