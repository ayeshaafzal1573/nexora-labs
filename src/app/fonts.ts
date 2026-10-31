import { Inter, Manrope, Outfit, Plus_Jakarta_Sans, Poppins, Sora } from "next/font/google";

// next/font loaders must each be assigned to a module-level const with literal options.
// Pick a heading font with BRAND.headingFont; body text always uses Inter.
export const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-heading", preload: false });
const sora = Sora({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-heading", preload: false });
const manrope = Manrope({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-heading", preload: false });
const poppins = Poppins({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-heading", preload: false });
const outfit = Outfit({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-heading", preload: false });

export const HEADING_FONTS = { jakarta, sora, manrope, poppins, outfit };
