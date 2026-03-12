import { AuthProviderWrapper } from "@/components/providers/auth-provider";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProviderWrapper>
      <div className="flex min-h-screen items-center justify-center bg-background">
        {children}
      </div>
    </AuthProviderWrapper>
  );
}
