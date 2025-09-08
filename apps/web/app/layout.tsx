import type { Metadata } from "next";
import "@/styles/globals.css";
import { RootConfig } from "@/config/RootConfig";
import ReduxProviders from "@/providers/ReduxProviders";
import { ClerkProvider } from '@clerk/nextjs'
import { Plus_Jakarta_Sans } from 'next/font/google'

const PlusJakartaSans = Plus_Jakarta_Sans({
  variable: '--font-plus-jakarta-sans',
  subsets: ['latin'],
})


export const metadata: Metadata = RootConfig.metadata;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
                <html lang="en" className={PlusJakartaSans.variable}>
                    <body>
                        
        <ClerkProvider>
            <ReduxProviders>
        {children}
            </ReduxProviders>
                    </ClerkProvider> 
                    </body>
                </html>
    )
}
