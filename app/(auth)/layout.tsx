"use client";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="h-full flex items-center justify-center bg-gradient-to-t from-[#3b451d] to-[#d29d15]">
      {children}
    </div>
  );
};

export default AuthLayout;
