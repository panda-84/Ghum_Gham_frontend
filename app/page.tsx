
"use client";

import Image from "next/image";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/login");
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-white">

      <div className="flex flex-col items-center justify-center gap-8">

        {/* GhumGham Logo */}
        <div className="animate-pulse">
          <Image
            src="/images/logo.png"
            alt="GhumGham Logo"
            width={220}
            height={220}
            priority
            className="object-contain"
          />
        </div>

        {/* Loading Text */}
        <p className="text-lg font-medium tracking-widest text-green-700">
          EXPLORE. EXPERIENCE. ENJOY.
        </p>

        {/* Loading Bar */}
        <div className="h-1.5 w-48 overflow-hidden rounded-full bg-gray-200">
          <div className="h-full animate-[loading_3s_ease-in-out_forwards] rounded-full bg-green-700" />
        </div>

        <p className="text-sm text-gray-400">
          Discover Nepal with GhumGham...
        </p>

      </div>

      <style jsx global>{`
        @keyframes loading {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
      `}</style>

    </main>
  );
}
