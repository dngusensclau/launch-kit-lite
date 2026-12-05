export const MODE_KEY = "lk-mode";

// Runs in <head> before first paint: applies the saved or system light/dark mode, so nothing flashes.
export const bootScript = `(function(){try{var d=document.documentElement,m=localStorage.getItem("${MODE_KEY}"),k=m?m==="dark":matchMedia("(prefers-color-scheme: dark)").matches;d.classList.toggle("dark",k);d.style.colorScheme=k?"dark":"light"}catch(e){}})()`;
