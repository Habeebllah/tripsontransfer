"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import AuthModal from "@/components/auth/auth-modal";

interface AuthenticationContextType {
  isAuthModalOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  user: UserDataAndAccessToken | null;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthenticationContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
  initialUser: UserDataAndAccessToken | null;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children, initialUser }) => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [user, setUser] = useState<UserDataAndAccessToken | null>(initialUser);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(!!initialUser);

  useEffect(() => {
    setUser(initialUser);
    setIsAuthenticated(!!initialUser);
  }, [initialUser]);

  const openAuthModal = () => {
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthModalOpen,
        openAuthModal,
        closeAuthModal,
        user,
        isAuthenticated,
      }}
    >
      {children}
      {isAuthModalOpen && <AuthModal />}
    </AuthContext.Provider>
  );
};

export const useAuthentication = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
