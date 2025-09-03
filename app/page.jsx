"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import FormController from "@/components/FormController";
import { useAuthStore } from "@/store/authStore";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ email: "", password: "" });
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);

  const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleLogin = async () => {
    const newErrors = { email: "", password: "" };
    let hasError = false;

    // Email validation
    if (!email) {
      newErrors.email = "Email is required";
      hasError = true;
    } else if (!isValidEmail(email)) {
      newErrors.email = "Please enter a valid email";
      hasError = true;
    }

    // Password validation
    if (!password) {
      newErrors.password = "Password is required";
      hasError = true;
    }

    setErrors(newErrors);

    if (hasError) return;

    // API call
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (res.ok) {
      const infoRes = await fetch("/api/user-info");
      if (infoRes.ok) {
        const { user } = await infoRes.json();
        setUser(user);
        router.push("/dashboard");
      } else {
        setErrors({ ...newErrors, password: "Failed to load user info" });
      }
    }
  };

  const isDisabled = !email || !password || !isValidEmail(email);

  return (
    <div className="w-screen h-screen bg-[#FFFFFF] flex justify-center items-center overflow-hidden relative">
      <div className="absolute inset-0">
        <div className="absolute -top-40 right-40 w-[667px] h-[667px] rounded-full bg-[#E477F6] blur-[200px] opacity-60" />
        <div className="absolute top-[667px] left-[1083px] w-[667px] h-[667px] rounded-full bg-[#9E77F6] blur-[200px]" />
        <div className="absolute top-[646px] -left-[117px] w-[813px] h-[813px] rounded-full bg-[#B0D2E5] blur-[200px] opacity-60" />
        <div className="absolute -top-[372px] left-[38px] w-[807px] h-[807px] rounded-full bg-[#9E77F6] blur-[200px] opacity-60" />
      </div>
      <div className="flex-1 z-10">
        <div className="flex flex-col justify-center items-center max-w-[381px] mx-auto">
          <div className="flex flex-col gap-4 mb-10">
            <h2 className="text-[56px] text-[#1A1A1E]">Welcome back</h2>
            <p className="text-[18px] text-[#62626B] text-center ">
              Step into our shopping metaverse for an unforgettable shopping
              experience
            </p>
          </div>
          <form
            method="POST"
            className="flex flex-col gap-[20px] w-full mb-6"
            onSubmit={(e) => {
              e.preventDefault();
              handleLogin();
            }}
          >
            <FormController
              icon="sms.png"
              alt="email logo"
              placeholder="Email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
              }}
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email}</p>
            )}
            <FormController
              icon="lock.png"
              alt="password logo"
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password)
                  setErrors((prev) => ({ ...prev, password: "" }));
              }}
            />
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password}</p>
            )}
            <button
              type="submit"
              className={`w-full h-[43px] px-5 py-3 rounded-lg text-white my-9 ${
                isDisabled ? "bg-gray-400 cursor-not-allowed" : "bg-[#9414FF]"
              }`}
              disabled={isDisabled}
            >
              Login
            </button>
          </form>
          <p className="text-[14px] text-[#62626B] text-center ">
            Don't have an account? Sign up
          </p>
        </div>
      </div>
      <div className="flex-1 flex flex-col justify-start items-center z-10 -mt-[180px]">
        <div className="h-[580px] w-[744px] overflow-hidden">
          <img src="logo.png" alt="Main logo" className="object-contain" />
        </div>
        <img src="logo-text.png" alt="Logo text" className="mt-6" />
      </div>
    </div>
  );
}
