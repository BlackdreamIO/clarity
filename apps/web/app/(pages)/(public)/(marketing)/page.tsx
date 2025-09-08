import { Block, Heading, Root } from "@/components/ui/cc";
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";

export default function HomePage() {
    return (
        <Root className="min-h-screen bg-black flex flex-col items-center justify-center">
            <Heading className="text-white text-4xl text-center">WELCOME TO THE JOURNEY OF <span className="text-indigo-400"> CLARITY </span></Heading>

            {/* <Block>
                <SignedOut>
                <SignInButton />
                <SignUpButton>
                    <button className="bg-[#6c47ff] text-ceramic-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer">
                    Sign Up
                    </button>
                </SignUpButton>
                </SignedOut>
                <SignedIn>
                <UserButton />
                </SignedIn>
            </Block> */}
        </Root>
    )
}
