import React, { createContext, useContext, useState, useEffect } from 'react';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import { AuthUser, UserRole } from '../types';

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<UserRole>;
  logout: () => Promise<void>;
  hasPermission: (requiredRoles: UserRole[]) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userData = await getUserData(firebaseUser);
        setUser(userData);
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const getUserData = async (firebaseUser: FirebaseUser): Promise<AuthUser> => {
    try {
      const userDoc = await getDoc(doc(db, 'Users', firebaseUser.uid));
      console.log('Firestore read success:', userDoc.exists(), userDoc.data());
      console.log('Firestore read success:', userDoc.exists(), userDoc.data());
    
      if (userDoc.exists()) {
        const data = userDoc.data();
        const normalizeRole = (role: string): UserRole => {
          const roleLower = role.toLowerCase();
          if (roleLower === 'admin') return 'Admin';
          if (roleLower === 'driver') return 'Driver';
          if (roleLower === 'parent') return 'Parent';
          return 'Parent';
        };
        const userData = {
          uid: firebaseUser.uid,
          email: firebaseUser.email!,
          name: data.name || firebaseUser.email!.split('@')[0],
          role: normalizeRole(data.role || 'Parent'),
          lastLogin: new Date(),
        };
        console.log('User data:', userData);
        return userData;
      }

      console.log('User document does not exist');
      return {
        uid: firebaseUser.uid,
        email: firebaseUser.email!,
        name: firebaseUser.email!.split('@')[0],
        role: 'Parent',
        lastLogin: new Date(),
      };
    } catch (error) {
      console.error('Firestore read error:', error);
      return {
        uid: firebaseUser.uid,
        email: firebaseUser.email!,
        name: firebaseUser.email!.split('@')[0],
        role: 'Parent',
        lastLogin: new Date(),
      };
    }
  };

  const login = async (email: string, password: string): Promise<UserRole> => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const userData = await getUserData(userCredential.user);
      return userData.role;
    } catch (error: any) {
      if (error.code === 'auth/network-request-failed') {
        throw new Error('Network error. Check your internet connection.');
      }
      throw error;
    }
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };

  const hasPermission = (requiredRoles: UserRole[]): boolean => {
    if (!user) return false;
    return requiredRoles.includes(user.role);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, hasPermission }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
