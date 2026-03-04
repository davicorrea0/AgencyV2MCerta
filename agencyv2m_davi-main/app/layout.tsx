'use client';

import React, { useState } from 'react';
import Layout from '../components/Layout';
import Preloader from '../components/Preloader';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
    const [loading, setLoading] = useState(true);

    return (
        <html lang="pt-BR" className="dark scroll-smooth">
            <head>
                {/* Fonts */}
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
                    rel="stylesheet"
                />
                {/* Favicon (inline SVG) */}
                <link
                    rel="icon"
                    href="data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3e%3crect width='32' height='32' rx='6' fill='%23020202'/%3e%3ctext x='16' y='23' font-family='sans-serif' font-size='18' font-weight='bold' fill='%2300F0FF' text-anchor='middle'%3eV²%3c/text%3e%3c/svg%3e"
                />
            </head>
            <body>
                {/* Noise Overlay */}
                <div className="bg-noise"></div>

                {loading && <Preloader onComplete={() => setLoading(false)} />}
                <div className={loading ? 'opacity-0' : 'opacity-100 transition-opacity duration-1000'}>
                    <div className="relative z-10 w-full h-full min-h-screen">
                        <Layout>
                            {children}
                        </Layout>
                    </div>
                </div>
            </body>
        </html>
    );
}
