"use client"; // أضيفي هذا السطر أيضاً هنا!

import LoginForm from "../components/LoginForm";

export default function LoginPage() {
  return (
    <div className="min-h-screen">
      <LoginForm isOpen={true} onClose={() => {}} isPage={true} />
    </div>
  );
}