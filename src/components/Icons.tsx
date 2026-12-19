import type { SVGProps } from "react";

const base = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
type P = SVGProps<SVGSVGElement>;

export const ArrowRight = (p: P) => <svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
export const ArrowUpRight = (p: P) => <svg {...base} {...p}><path d="M7 17 17 7M8 7h9v9" /></svg>;
export const Menu = (p: P) => <svg {...base} {...p}><path d="M4 8h16M4 16h16" /></svg>;
export const Close = (p: P) => <svg {...base} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>;
export const Download = (p: P) => <svg {...base} {...p}><path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" /></svg>;
export const Check = (p: P) => <svg {...base} {...p}><path d="m5 12 5 5 9-10" /></svg>;
export const Chevron = (p: P) => <svg {...base} {...p}><path d="m6 9 6 6 6-6" /></svg>;
export const Wheat = (p: P) => <svg {...base} {...p}><path d="M12 21V8m0 0c0-2 1-3.5 2.5-4.5C14.5 5.500 13.800 7.200 12 8Zm0 0c0-2-1-3.500-2.500-4.500C9.500 5.500 10.200 7.200 12 8Zm0 5c0-2 1-3.500 2.500-4.500 0 2-.7 3.700-2.500 4.500Zm0 0c0-2-1-3.500-2.500-4.500 0 2 .7 3.700 2.500 4.500Z" /></svg>;
export const Mountain = (p: P) => <svg {...base} {...p}><path d="m3 19 6-11 4 7 2-3 6 7H3Z" /></svg>;
export const Drop = (p: P) => <svg {...base} {...p}><path d="M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11Z" /></svg>;
export const Coins = (p: P) => <svg {...base} {...p}><circle cx="9" cy="9" r="5" /><path d="M14.500 10.500A5 5 0 1 1 10 18M7.500 9h3" /></svg>;
export const Layers = (p: P) => <svg {...base} {...p}><path d="m12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5" /></svg>;
export const Shield = (p: P) => <svg {...base} {...p}><path d="M12 3 5 6v5c0 4.500 3 8 7 10 4-2 7-5.500 7-10V6l-7-3Z" /></svg>;

export const SECTOR_ICON = { Agriculture: Wheat, "Solid Minerals": Mountain, "Oil & Gas": Drop, Currency: Coins } as const;
