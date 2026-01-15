interface AuthLayoutProps {
  children: React.ReactNode;
}

/**
 * Layout for authentication pages (login, register, etc.)
 * Minimal design focused on the auth form
 */
export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-full max-w-md px-4">
        {/* Logo/Brand */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary">BPCL</h1>
          <p className="text-muted-foreground mt-2">
            Enterprise Pipeline Management
          </p>
        </div>

        {/* Auth content */}
        {children}
      </div>
    </div>
  );
}
