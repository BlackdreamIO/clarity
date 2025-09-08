import { Metadata } from "next"

interface RootConfig {
    metadata : Metadata;
}

export const RootConfig = {
    metadata : {
        title: "Clarity",
        description: "Your Life Deserves It",
    }
}