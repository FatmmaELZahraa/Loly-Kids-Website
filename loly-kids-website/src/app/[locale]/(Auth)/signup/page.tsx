"use client";
import SignupForm from "../../../../../features/Auth/components/SignupForm";

 


export default function SignupPage() {
  return (
    <div className="min-h-screen">
      <SignupForm isOpen={true} onClose={() => {}} isPage={true} />
    </div>
  );
}