import React from "react";
import Header from "./Header";

type LayoutProps = {
  children: React.ReactNode;
};

const Layout = ({ children }: LayoutProps) => {
  return (
    <>
      <Header />

      <main className="bg-background-secondary text-foreground flex justify-center w-full min-h-[calc(100dvh-72px)] pb-10">
        {children}
      </main>
    </>
  );
};

export default Layout;
