/** Website colour themes. The PHP admin (Admin > Appearance) picks one; CSS lives in globals.css under html[data-theme]. */
export const THEMES = [
  { key: "red", name: "White and Red", color: "#d7151f" },
  { key: "green", name: "White and Green", color: "#12925a" },
  { key: "pink", name: "White and Pink", color: "#d61f72" },
  { key: "orange", name: "White and Orange", color: "#e8650c" },
  { key: "newyear", name: "New Year", color: "#c99a2e" },
  { key: "holi", name: "Holi", color: "#c8197f" },
  { key: "blackfriday", name: "Black Friday", color: "#0f1012" },
] as const;
export type ThemeKey = (typeof THEMES)[number]["key"];

export const DEMO_BANNERS: Partial<Record<ThemeKey, string>> = {
  newyear: "Happy New Year from UJJAINDIA. Plan your 2027 software roadmap with a free consultation.",
  holi: "Happy Holi from team UJJAINDIA. May your business grow in every colour.",
  blackfriday: "Black Friday offer: get a free project estimate and priority start for new projects booked this week.",
};

/** Runs in <head> before paint. Reads the admin's choice (window.__UJJ_THEME from /api/theme.php) or a ?theme= preview. */
export const themeBootScript = `(function(){try{var d=document.documentElement,c=window.__UJJ_THEME||{},t=c.theme||"red",ok=${JSON.stringify(THEMES.map((t) => t.key))},q=new URLSearchParams(location.search).get("theme");if(q&&ok.indexOf(q)>-1){sessionStorage.setItem("ujj-theme",q)}q=sessionStorage.getItem("ujj-theme");if(q&&ok.indexOf(q)>-1)t=q;if(ok.indexOf(t)<0)t="red";d.setAttribute("data-theme",t)}catch(e){}})();`;
