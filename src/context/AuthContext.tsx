"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
    onAuthStateChanged,
    User,
    GoogleAuthProvider,
    signInWithPopup,
    signInWithEmailAndPassword,
    signOut as firebaseSignOut
} from "firebase/auth";
import { auth, isConfigured } from "@/lib/firebase";
import { useRouter } from "next/navigation";

interface AuthContextType {
    user: User | null;
    role: "admin" | "operator" | null;
    loading: boolean;
    signInWithGoogle: () => Promise<void>;
    signInWithEmail: (email: string, pass: string) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

const CORPORATE_DOMAIN = "@bfbsoluciones.com";

// Temporary Role Mapping until DB is ready
const getRoleFromEmail = (email: string | null): "admin" | "operator" | null => {
    if (!email) return null;
    if (email.startsWith("admin")) return "admin";
    if (email.startsWith("operario")) return "operator";
    if (email.endsWith(CORPORATE_DOMAIN)) return "operator"; // Default corporate
    return null;
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [role, setRole] = useState<"admin" | "operator" | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        if (!isConfigured || !auth) {
            setLoading(false);
            return;
        }

        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                // Domain Guard (bypass for specifically named test accounts if needed, strict for others)
                const isTestAccount = currentUser.email?.startsWith("admin") || currentUser.email?.startsWith("operario");

                if (!currentUser.email?.endsWith(CORPORATE_DOMAIN) && !isTestAccount) {
                    alert(`Acceso Restringido. Solo correos ${CORPORATE_DOMAIN}`);
                    firebaseSignOut(auth!);
                    setUser(null);
                    setRole(null);
                } else {
                    setUser(currentUser);
                    const assignedRole = getRoleFromEmail(currentUser.email);
                    setRole(assignedRole);

                    // Redirect to workspace if on login page
                    if (window.location.pathname === "/") {
                        if (assignedRole === "admin") router.push("/dashboard/admin");
                        else if (assignedRole === "operator") router.push("/dashboard/operator");
                    }
                }
            } else {
                setUser(null);
                setRole(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, [router]);

    const signInWithGoogle = async () => {
        if (!auth) return;
        const provider = new GoogleAuthProvider();
        try {
            await signInWithPopup(auth, provider);
        } catch (error) {
            console.error("Login failed", error);
        }
    };

    const signInWithEmail = async (email: string, pass: string) => {
        if (!auth) return;
        try {
            await signInWithEmailAndPassword(auth, email, pass);
        } catch (error) {
            console.error("Email login error", error);
            alert("Credenciales incorrectas");
        }
    };

    const logout = async () => {
        if (auth) await firebaseSignOut(auth);
        setUser(null);
        setRole(null);
        router.push("/");
    };

    return (
        <AuthContext.Provider value={{ user, role, loading, signInWithGoogle, signInWithEmail, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
