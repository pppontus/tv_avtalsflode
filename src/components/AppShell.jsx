import React from "react";

export default function AppShell({
  header,
  footer,
  children,
  className = "",
  contentClassName = "",
  containerClassName = "",
}) {
  return (
    <div className={`min-h-screen bg-background-light ${className}`}>
      <div
        className={`mx-auto flex min-h-screen w-full max-w-md flex-col bg-background-light shadow-xl ${containerClassName}`}
      >
        {header}
        <main className={`flex-1 ${contentClassName}`}>{children}</main>
        {footer}
      </div>
    </div>
  );
}
