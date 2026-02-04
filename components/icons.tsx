
import React from 'react';

export const ArrowRightIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className || 'w-6 h-6'}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
    />
  </svg>
);

export const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        fill="none" 
        viewBox="0 0 24 24" 
        strokeWidth={3} 
        stroke="currentColor" 
        className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
);

export const XIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        fill="none" 
        viewBox="0 0 24 24" 
        strokeWidth={3} 
        stroke="currentColor" 
        className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
);

// Icons for Solutions
export const ChartBarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-8 h-8'}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
  </svg>
);

export const UserGroupIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-8 h-8'}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m-7.5-2.962c.57-1.023-.194-1.377-2.39-2.962m11.25-3.336c-5.271 2.083-9.742 2.083-15 0m14.002-7.026a14.283 14.283 0 0 0-13.002 0M12 21a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72M12 21a9.094 9.094 0 0 1-3.741-.479 3 3 0 0 1-4.682-2.72M12 3c-1.657 0-3 4.03-3 9s1.343 9 3 9 3-4.03 3-9-1.343-9-3-9Z" />
    </svg>
);

export const FunnelIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-8 h-8'}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.572a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z" />
    </svg>
);

export const CursorArrowRaysIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-8 h-8'}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672 13.684 16.6m0 0-2.51 2.225.569-9.47 5.227 7.917-3.286-.672ZM12 2.25V4.5m5.834.166-1.591 1.591M21.75 12h-2.25m-1.666 5.834L16.5 16.5M4.5 12H2.25m1.666 5.834 1.591-1.591M5.834 5.834 4.243 4.243" />
    </svg>
);

export const PuzzlePieceIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-8 h-8'}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 7.756a4.5 4.5 0 1 0 0 8.488M7.5 10.5h5.25m-5.25 3h5.25M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);

export const RocketLaunchIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-8 h-8'}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
    </svg>
);

export const BoltIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-8 h-8'}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
    </svg>
);

export const ArrowPathIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-8 h-8'}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 11.667 0l3.181-3.183m-11.667 0-3.181 3.183m0 0-3.181-3.183" />
    </svg>
);

export const Squares2X2Icon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-8 h-8'}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6.75h-3v3h3v-3ZM13.5 14.25h-3v3h3v-3ZM6.75 6.75h3v3h-3v-3Zm0 7.5h3v3h-3v-3Z" />
    </svg>
);

// Partner Logos
export const MetaLogo: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 350 110" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="350" height="110" rx="8" fill="white"/>
        <g transform="translate(15, 27) scale(0.9)">
            <path d="M50,15.15C38.6,15.15,29.3,24.45,29.3,35.85s9.3,20.7,20.7,20.7c11.4,0,20.7-9.3,20.7-20.7S61.4,15.15,50,15.15z M50,47.85c-3.15,0-5.85-1.2-8.1-3.15c-2.25-2.1-3.6-4.95-3.6-8.1s1.35-6,3.6-8.1c2.25-1.95,5.1-3.15,8.1-3.15c1.65,0,3.3,0.3,4.65,0.9 c-1.2,1.95-1.95,4.2-1.95,6.6c0,2.7,0.9,5.25,2.4,7.2C53.6,47.55,51.8,47.85,50,47.85z" fill="url(#meta-grad-2)"/>
            <path d="M50,15.15C38.6,15.15,29.3,24.45,29.3,35.85c1.5-10.2,10.5-17.7,20.7-17.7c3.9,0,7.5,0.9,10.65,2.55 c-2.85-2.55-6.6-4.2-10.65-4.2c-7.35,0-13.35,5.25-14.85,12.15C26.55,30.3,29.3,24.45,29.3,35.85c0,11.4,9.3,20.7,20.7,20.7 c11.4,0,20.7-9.3,20.7-20.7S61.4,15.15,50,15.15z" fill="url(#meta-grad-2)"/>
            <defs>
                <linearGradient id="meta-grad-2" x1="25" y1="35.85" x2="75" y2="35.85" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#00A4F6"/>
                    <stop offset="1" stopColor="#0062E0"/>
                </linearGradient>
            </defs>
        </g>
        <text x="105" y="52" fontFamily="Arial, sans-serif" fontSize="30" fontWeight="bold" fill="#202225">Meta</text>
        <text x="105" y="82" fontFamily="Arial, sans-serif" fontSize="20" fill="#202225">Business Partner</text>
    </svg>
);

export const GooglePartnerPremierLogo: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 350 110" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="350" height="110" rx="8" fill="white"/>
        <rect x="25" y="20" width="40" height="70" fill="#1A73E8"/>
        <text x="85" y="55" fontFamily="Arial, sans-serif" fontSize="32" fontWeight="bold">
            <tspan fill="#4285F4">G</tspan>
            <tspan fill="#EA4335">o</tspan>
            <tspan fill="#FBBC05">o</tspan>
            <tspan fill="#4285F4">g</tspan>
            <tspan fill="#34A853">l</tspan>
            <tspan fill="#EA4335">e</tspan>
        </text>
        <text x="85" y="90" fontFamily="Arial, sans-serif" fontSize="32" fill="#757575">
            Partner
        </text>
    </svg>
);


export const KommoLogo: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 304 84" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g style={{clipPath: 'url(#kommo_clip_path)'}}>
            <rect width="304" height="84" fill="#2d2c5a"/>
            <rect x="2" y="2" width="300" height="80" rx="10" fill="#f3f2ff"/>
            <rect x="96" y="2" width="206" height="80" fill="white"/>
            <path d="M43.0493 29.8314L54.7493 42.8314L49.3493 47.3314L38.1493 34.6314C37.3493 33.7314 37.2493 32.3314 38.0493 31.4314L39.8493 29.8314C40.7493 29.0314 42.1493 28.9314 43.0493 29.8314Z" fill="#2d2c5a"/>
            <path d="M54.7493 51.8314L49.3493 47.3314L68.7493 25.3314C69.6493 24.3314 71.1493 24.2314 72.1493 25.1314L73.9493 26.7314C74.8493 27.5314 74.9493 28.9314 74.1493 29.8314L54.7493 51.8314Z" fill="#2d2c5a"/>
            <text x="118" y="44" fontFamily="sans-serif" fontSize="28" fontWeight="bold" fill="#2d2c5a">Kommo</text>
            <text x="118" y="70" fontFamily="sans-serif" fontSize="28" fill="#2d2c5a">partner</text>
        </g>
        <defs>
            <clipPath id="kommo_clip_path">
                <rect width="304" height="84" rx="12" fill="white"/>
            </clipPath>
        </defs>
    </svg>
);
