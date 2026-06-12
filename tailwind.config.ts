import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: { ink: "#12304a", ocean: { 50:"#f1faff",100:"#dff4ff",200:"#b8e7fb",300:"#7ed6f5",400:"#3ebde9",500:"#159ed1",600:"#087eae",700:"#09658d",800:"#0d5575",900:"#104761" }, mint: { 50:"#f0fdf8",100:"#d6f8ea",500:"#2eb886",600:"#22966d" } },
    boxShadow: { card:"0 18px 55px rgba(18,48,74,.08)", lift:"0 24px 70px rgba(18,48,74,.14)" },
    borderRadius: { "4xl":"2rem" }
  } }, plugins: []
};
export default config;
