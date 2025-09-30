import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'admin' | 'manager' | 'user';

export interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  fullName: string;
  department?: string;
  teamId?: string;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user database
export const mockUsers: User[] = [
  {
    id: '1',
    username: 'admin',
    email: 'admin@company.com',
    role: 'admin',
    fullName: 'John Admin',
    department: 'IT Department',
  },
  {
    id: '2',
    username: 'manager',
    email: 'manager@company.com',
    role: 'manager',
    fullName: 'Sarah Manager',
    department: 'Sales Department',
    teamId: 'team-1',
  },
  {
    id: '3',
    username: 'user',
    email: 'user@company.com',
    role: 'user',
    fullName: 'Mike Employee',
    department: 'Sales Department',
    teamId: 'team-1',
  },
  {
    id: '4',
    username: 'user2',
    email: 'user2@company.com',
    role: 'user',
    fullName: 'Emily Worker',
    department: 'Sales Department',
    teamId: 'team-1',
  },
];

// Mock credentials (password is same as username for simplicity)
const mockCredentials: Record<string, string> = {
  admin: 'admin',
  manager: 'manager',
  user: 'user',
  user2: 'user2',
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('currentUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (username: string, password: string): boolean => {
    if (mockCredentials[username] === password) {
      const foundUser = mockUsers.find((u) => u.username === username);
      if (foundUser) {
        setUser(foundUser);
        localStorage.setItem('currentUser', JSON.stringify(foundUser));
        return true;
      }
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
