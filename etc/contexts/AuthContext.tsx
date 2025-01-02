import React from "react";

interface AuthContextProps {
  isLoading: boolean;
  session: StringOrNull;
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
  const [session, setSession] = React.useState("3!23$!241");

  React.useEffect(() => {
    setTimeout(() => {
      // setIsLoading(false);
    }, 3000);
  }, []);

  const value = {
    isLoading,
    session,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = React.useContext(AuthContext);
  return ctx;
};
