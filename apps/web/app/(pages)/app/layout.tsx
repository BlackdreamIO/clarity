import type { Metadata } from "next";
import "./globals.css";
import { RootConfig } from "@/config/RootConfig";

export const metadata: Metadata = RootConfig.metadata;

export default function AuthenticatedLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <main lang="en">
            {children}
        </main>
    )
}
