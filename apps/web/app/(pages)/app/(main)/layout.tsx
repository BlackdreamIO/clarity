import type { Metadata } from "next";
import "@/styles/globals.css";
import { RootConfig } from "@/config/RootConfig";

export const metadata: Metadata = RootConfig.metadata;

export default function AppLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <main lang="en">
            {children}
        </main>
    )
}
