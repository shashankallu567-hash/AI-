import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Symptriage | AI Medical Navigator',
    description: 'AI Symptom-to-Care Navigator (Agentic Medical Triage System)',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className="min-h-screen bg-background text-foreground">
                <header className="px-6 py-4 flex items-center justify-between border-b bg-white/50 backdrop-blur-md sticky top-0 z-50">
                    <div className="flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                            <path d="M12 8v4" />
                            <path d="M12 16h.01" />
                        </svg>
                        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Symptriage</h1>
                    </div>
                    <nav className="flex gap-4">
                        <a href="/triage" className="text-sm font-medium hover:text-primary transition-colors">Triage</a>
                        <a href="/login" className="text-sm font-medium hover:text-primary transition-colors">Login</a>
                    </nav>
                </header>
                <main>{children}</main>
            </body>
        </html>
    );
}
