import { useState, type FormEvent } from "react";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { GatorMark } from "@/components/brand";
import { useApp } from "@/lib/app-state";
import { toast } from "sonner";

export function LoginScreen() {
  const { login } = useApp();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError("Please enter both your username and password.");
      return;
    }
    if (!login(username, password)) {
      setError("That username and password did not match. Try admin / admin.");
      return;
    }
    setError("");
    toast.success("Welcome back to Swamp Purchasing");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-primary px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-6 flex flex-col items-center text-center text-primary-foreground">
          <span className="text-gold">
            <GatorMark className="h-16 w-16" />
          </span>
          <h1 className="mt-3 text-3xl font-semibold">Swamp Purchasing</h1>
          <p className="mt-1 text-sm opacity-80">
            Purchase requests and approvals for the tour crew
          </p>
        </div>

        <form onSubmit={submit} className="card-surface space-y-5 p-6 sm:p-8">
          <div className="space-y-2">
            <Label htmlFor="username" className="text-base">
              Username
            </Label>
            <Input
              id="username"
              value={username}
              autoComplete="username"
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              className="h-12 text-base"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-base">
              Password
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={show ? "text" : "password"}
                value={password}
                autoComplete="current-password"
                onChange={(e) => setPassword(e.target.value)}
                placeholder="admin"
                className="h-12 pr-12 text-base"
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                aria-label={show ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded-md p-2 text-muted-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Checkbox
              id="remember"
              checked={remember}
              onCheckedChange={(v) => setRemember(Boolean(v))}
            />
            <Label htmlFor="remember" className="text-sm font-normal">
              Remember me on this device
            </Label>
          </div>

          {error ? (
            <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </p>
          ) : null}

          <Button type="submit" size="lg" className="h-12 w-full text-base">
            <LogIn className="mr-2 h-5 w-5" /> Sign in
          </Button>

          <p className="text-center text-xs text-muted-foreground">
            Demo sign in — username <span className="font-semibold">admin</span>, password{" "}
            <span className="font-semibold">admin</span>
          </p>
        </form>
      </div>
    </main>
  );
}
