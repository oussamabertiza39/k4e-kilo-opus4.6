export default function AdminLogin() {
  return (
    <div className="container mx-auto px-4 py-8 flex items-center justify-center min-h-[60vh]">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Admin Login</h1>
          <p className="text-muted-foreground mt-2">
            Sign in to access the admin dashboard.
          </p>
        </div>
        <p className="text-sm text-muted-foreground text-center">
          Login form coming soon. Connect Supabase Auth to enable authentication.
        </p>
      </div>
    </div>
  );
}
