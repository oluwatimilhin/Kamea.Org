import { AdminLogoutButton } from "@/components/admin/AdminLogoutButton";

export default function AdminLayout({ children }: { children: React.ReactNode }) { return <><div className="container-shell flex justify-end border-b border-[#e9e1d7] py-3"><AdminLogoutButton/></div>{children}</>; }
