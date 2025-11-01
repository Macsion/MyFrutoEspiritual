
import React from 'react';

interface HeaderProps {
    onReset: () => void;
}

// A more faithful SVG representation of the provided logo, encoded as a data URI.
const Logo: React.FC = () => {
    const svgString = `
    <svg width="250" height="220" viewBox="0 0 250 220" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <style>
            .ministerio { font: 600 22px 'Montserrat', sans-serif; fill: #2F4F4F; }
            .betel { font: 90px 'Playfair Display', serif; fill: black; font-weight: 700; }
            .slogan { font: 600 20px 'Montserrat', sans-serif; fill: #2F4F4F; }
            </style>
        </defs>
        <g transform="translate(0, 5)">
            <circle cx="125" cy="105" r="95" fill="#a0d8e1" stroke="#f6c85f" stroke-width="4"/>
            <path d="M60,120 Q90,90 140,100 T190,110 L180,150 Q120,170 70,140 Z" fill="#f0e6d2" opacity="0.8" />
            <path d="M100,50 Q120,70 150,60 L160,80 L130,90 Z" fill="#f0e6d2" opacity="0.8" />
            <text x="170" y="65" text-anchor="middle" class="ministerio">Ministerio</text>
            <text x="125" y="130" text-anchor="middle" class="betel" fill-opacity="0.9">Bet-el</text>
            <g transform="translate(0, 15)">
                <path d="M20,160 L230,160 L245,177.5 L230,195 L20,195 L5,177.5 Z" fill="#f6c85f" stroke="#e0b454" stroke-width="1"/>
                <text x="125" y="183" text-anchor="middle" class="slogan">UN LUGAR PARA TODOS</text>
            </g>
            <g transform="translate(55, 38)">
                <circle cx="0" cy="0" r="22" fill="white" stroke="black" stroke-width="1.5" />
                <path d="M-10,0 H10 M0,-10 V10" stroke="black" stroke-width="3" stroke-linecap="round" />
                <path d="M5,2 a 3 3 0 0 1 0 6 a 3 3 0 0 1 -3 -3 q 3 -3 3 -3" fill="black" />
            </g>
        </g>
    </svg>
    `;
    const logoDataUri = 'data:image/svg+xml;base64,' + (typeof window !== 'undefined' ? window.btoa(svgString.replace(/[\n\r\t]+/g, ' ').trim()) : '');

    return <img src={logoDataUri} alt="Ministerio Bet-el Logo" className="h-24 w-auto" />;
};


export const Header: React.FC<HeaderProps> = ({ onReset }) => {
    return (
        <header className="bg-white/80 backdrop-blur-lg shadow-md sticky top-0 z-10">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <div className="flex items-center space-x-4">
                    <Logo />
                    <div className="hidden sm:block border-l-2 border-gray-300 pl-4 ml-4">
                        <h3 className="text-xl font-bold text-[#8A2BE2]">Jóvenes Sentite Parte</h3>
                    </div>
                </div>

                <button
                    onClick={onReset}
                    className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors shadow-sm flex items-center space-x-2"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5M20 20v-5h-5M20 4h-5v5M4 20h5v-5" /></svg>
                    <span className="hidden md:inline">Reiniciar</span>
                </button>
            </div>
        </header>
    );
};
