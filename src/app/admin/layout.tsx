import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Panel — Alway Movie Hub",
  description: "Alway Movie Hub administration panel",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
