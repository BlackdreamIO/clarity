/** @type {import('tailwindcss').Config} */
export default {
    content: ["./src/**/*.{js,ts,jsx,tsx}"],
    //darkMode : ['class'],
    theme: {
    	extend: {
    		borderRadius: {
    			lg: '8px',
    			md: '6px',
    			sm: 'calc(var(--radius) - 4px)'
    		},
    		
            fontFamily : {
                inter : ["Plus Jakarta Sans"]
            },
    	}
    },
    plugins: [
        require("tailwindcss-animate")
    ]
}

