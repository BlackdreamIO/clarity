import type { Metadata } from "next";
import { RootConfig } from "@/config/RootConfig";
import "@/styles/globals.css";

export const metadata: Metadata = RootConfig.metadata;

export default function AuthenticatedLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <main lang="en">
            {children}
        </main>
    )
}
