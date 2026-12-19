
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Dashboard from "@/components/dashboard";

export default function Home() {
  const router = useRouter();
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/login");
    } else {
      setCheckingAuth(false);
    }
  }, []);

  return checkingAuth ? (
    <div className="flex min-h-screen items-center justify-center">
      <p>Checking authentication...</p>
    </div>
  ) : (
    <Dashboard />
  );
}
