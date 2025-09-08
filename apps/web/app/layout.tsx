import type { Metadata } from "next";
import "./globals.css";
import { RootConfig } from "@/config/RootConfig";
import ReduxProviders from "@/providers/ReduxProviders";
import { ClerkProvider } from '@clerk/nextjs'

export const metadata: Metadata = RootConfig.metadata;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en">
            <body>
                <ReduxProviders>
                    <ClerkProvider >
                        {children}
                    </ClerkProvider>
                </ReduxProviders>
            </body>
        </html>
    )
}
