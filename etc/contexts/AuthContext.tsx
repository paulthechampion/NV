import React from "react";

interface AuthContextProps {
  isLoading: boolean;
  session: null;
}

const AuthContext = React.createContext<AuthContextProps>({
  isLoading: false,
  session: null,
});

interface Props {
  children: React.ReactNode;
}

export const AuthProvider = ({ children }: Props) => {
  const [isLoading, setIsLoading] = React.useState(true);

  const value = {
    isLoading,
    session: null,
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = React.useContext(AuthContext);
  return ctx;
};
