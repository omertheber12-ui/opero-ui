"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AuthProviderWrapper } from "@/components/providers/auth-provider";
import { SidebarProvider, Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { ErrorBoundary } from "@/components/shared/error-boundary";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (!token) {
      router.replace("/login");
    } else {
      setIsChecking(false);
    }
  }, [router]);

  if (isChecking) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand border-t-transparent" />
      </div>
    );
  }

  return (
    <AuthProviderWrapper>
      <SidebarProvider>
        <div className="flex h-screen bg-background">
          <div className="flex flex-1 flex-col min-w-0">
            <Header />
            <main className="flex-1 overflow-y-auto p-6">
              <ErrorBoundary>{children}</ErrorBoundary>
            </main>
          </div>
          <Sidebar />
        </div>
      </SidebarProvider>
    </AuthProviderWrapper>
  );
}
