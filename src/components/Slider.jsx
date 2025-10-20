 import React from 'react';

  import CocaColaLogo from '../assets/CocaCola.png';
  import ArabianOudLogo from '../assets/ArabianOud.png'; 
  import OudEliteLogo from '../assets/OudElite.png';


 const logos = [
     { src: CocaColaLogo },
     { src: ArabianOudLogo },
     { src: OudEliteLogo },
   ];

     export default function Slider () {
    // Determine the number of sets needed for seamless loop (at least 2)
    const totalSets = 2; 

    // Create an array that holds the logo data duplicated 'totalSets' times
    const duplicatedLogos = [];
    for (let i = 0; i < totalSets; i++) {
        // We use the index in the key since 'name' is no longer available
        duplicatedLogos.push(...logos.map((logo, index) => ({ 
            ...logo, 
            key: `${index}-${i}-${Math.random()}` 
        })));
    }
    
    // Custom styles containing keyframes and variables are injected here
    // using template literals as a standard single-file pattern.
    const customStyles = `
        /* Custom CSS Variables */
        :root {
            --marquee-duration: 12.5s; /* Speed of the scroll (25s / 2 = 12.5s) */
            --logo-width: 15rem;     /* w-40 in Tailwind is 10rem (160px) */
            --logo-count: ${logos.length};
            --gap-size: 335px;      /* New Gap: 335px */
            
            /* Total width of the original set of items including gaps */
            --total-set-width: calc((var(--logo-width) + var(--gap-size)) * var(--logo-count)); 
        }

        /* 1. Define the scrolling animation */
        @keyframes scroll {
            to {
                /* Scroll left by exactly the width of the initial set of logos */
                transform: translateX(calc(-1 * var(--total-set-width)));
            }
        }

        /* 2. Apply the mask for the fade effect on the edges */
        .marquee-mask {
            mask-image: linear-gradient(to right, 
                rgba(0, 0, 0, 0) 0%,   /* Start fully transparent */
                rgb(0, 0, 0) 10%,      /* Fade in quickly */
                rgb(0, 0, 0) 90%,      /* Stay opaque in the middle */
                rgba(0, 0, 0, 0) 100%  /* Fade out at the end */
            );
        }

        /* 3. Apply the animation to the list content */
        .marquee-content {
            /* Width calculation: (Logo Width + Gap) * Total Logos in duplicated set */
            width: calc(var(--total-set-width) * ${totalSets}); 
            animation: scroll var(--marquee-duration) linear infinite;
            gap: var(--gap-size); /* Set the new 335px gap */
        }

        /* Styling for the logo image wrapper to ensure proper scaling */
        .logo-wrapper {
            width: var(--logo-width);
            height: 60px; /* New Height: 60px */
            position: relative;
            flex-shrink: 0;
            display: flex;
            align-items: center;
            justify-content: center;
        }
    `;

    // Component to render a single logo item
    const MarqueeItem = ({ logo, isDuplicated }) => (
        <li 
            className="flex items-center"
            // Hide duplicated elements from accessibility tools if desired
            aria-hidden={isDuplicated}
        >
            <div className="logo-wrapper">
                <img 
                    decoding="auto" 
                    src={logo.src} 
                    alt="Partner Logo" // Generic alt text for accessibility
                    className="block w-full h-full object-contain" // Removed grayscale filter
                />
            </div>
        </li>
    );

    return (
        <div className="w-[90%] mx-auto flex items-center justify-center">
            {/* Inject custom CSS into the DOM */}
            <style>{customStyles}</style>

            {/* Marquee Container */}
            <div className="w-full max-w-6xl overflow-hidden marquee-mask rounded-xl bg-white shadow-xl">
                
                {/* The scrolling content list */}
                {/* Note: 'gap-14' was removed as the gap is now set via the custom CSS class .marquee-content */}
                <ul className="flex marquee-content p-0 m-0 list-none" style={{ willChange: 'transform' }}>
                    {/* Render the full set of logos (original + duplicates) */}
                    {duplicatedLogos.map((logo, index) => {
                        // Check if this logo is part of the original set (index < logos.length)
                        const isOriginalSet = index < logos.length; 
                        
                        return (
                            <MarqueeItem 
                                key={logo.key} 
                                logo={logo} 
                                isDuplicated={!isOriginalSet} 
                            />
                        );
                    })}
                </ul>
            </div>
        </div>
    );
};