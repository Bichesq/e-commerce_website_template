"use client";

import { useState } from "react";
import { AdminSidebar, AdminHeader } from "@/components/admin/Sidebar";

interface AdminLayoutClientProps {
  children: React.ReactNode;
  user?: {
    name: string | null;
    email: string;
    image: string | null;
  };
}

export function AdminLayoutClient({ children, user }: AdminLayoutClientProps) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <AdminSidebar
        isMobileOpen={isMobileSidebarOpen}
        onMobileClose={() => setIsMobileSidebarOpen(false)}
      />
      
      <div className="lg:pl-64">
        <AdminHeader
          onMenuClick={() => setIsMobileSidebarOpen(true)}
          user={user}
        />
        
        <main className="p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
