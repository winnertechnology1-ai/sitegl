tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                heading: ['Montserrat', 'sans-serif'],
                sans: ['Inter', 'sans-serif'],
            },
            colors: {
                base: '#050505',
                surface: '#121212',
                card: '#1A1A1A',
                accent: {
                    DEFAULT: '#2563EB',
                    light: '#3B82F6',
                    glow: 'rgba(59, 130, 246, 0.5)'
                }
            },
            backgroundImage: {
                'grid-pattern': 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M0 0h40v40H0V0zm1 1h38v38H1V1z\' fill=\'%23ffffff\' fill-opacity=\'0.03\' fill-rule=\'evenodd\'/%3E%3C/svg%3E")',
            }
        }
    }
}
