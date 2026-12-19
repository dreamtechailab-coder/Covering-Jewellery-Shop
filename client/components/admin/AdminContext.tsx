"use client";

import { createContext, useContext } from "react";

export interface AdminInfo { id: number; username: string; role: string }
interface Ctx { admin: AdminInfo; onAuthLost: () => void }

export const AdminContext = createContext<Ctx | null>(null);

export function useAdmin() {
    const c = useContext(AdminContext);
    if (!c) throw new Error("useAdmin must be used inside the admin layout");
    return c;
}
