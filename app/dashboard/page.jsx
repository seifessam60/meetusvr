"use client";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Dashboard() {
  const { user, clearUser, setUser } = useAuthStore();
  const router = useRouter();
  useEffect(() => {
    const fetchUser = async () => {
      const res = await fetch("/api/user-info");
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      } else {
        clearUser();
        router.push("/");
      }
    };
    fetchUser();
  }, []);
  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" });

    clearUser();

    router.push("/");
  };

  if (!user) {
    return (
      <div className="w-screen h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500 text-lg">Loading...</p>
      </div>
    );
  }

  return (
    <div className="w-screen h-screen bg-white flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background blobs for consistency with Login */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 right-40 w-[500px] h-[500px] rounded-full bg-[#E477F6] blur-[200px] opacity-60" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-[#B0D2E5] blur-[200px] opacity-60" />
      </div>

      {/* Content */}
      <div className="z-10 bg-white/80 backdrop-blur-md rounded-xl shadow-lg p-10 w-[400px] text-center">
        <h1 className="text-4xl font-bold text-[#1A1A1E] mb-4">Dashboard</h1>
        <p className="text-gray-700 mb-2">
          <span className="font-semibold">ID: {user.id}</span>
        </p>
        <p className="text-gray-700 mb-6">
          <span className="font-semibold">Name: {user.name}</span>
        </p>
        <button
          onClick={handleLogout}
          className="w-full h-[43px] px-5 py-3 rounded-lg text-white bg-[#9414FF] hover:bg-[#7a0fd1] transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
