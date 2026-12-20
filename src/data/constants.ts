// The 3D model has four rows of six keys. Each row shares a color family.
const rows = [
  ["#3576e8", ["js","JavaScript"], ["ts","TypeScript"], ["react","React"], ["nextjs","Next.js"], ["tailwind","Tailwind CSS"], ["threedotjs","Three.js"]],
  ["#098777", ["nodejs","Node.js"], ["postgres","PostgreSQL"], ["sqlite","SQLite"], ["supabase","Supabase"], ["redis","Redis"], ["firebase","Firebase"]],
  ["#d96426", ["rust","Rust"], ["electron","Electron"], ["capacitor","Capacitor"], ["ffmpeg","FFmpeg"], ["python","Python"], ["vite","Vite"]],
  ["#7751cd", ["onnx","ONNX Runtime"], ["mcp","MCP"], ["vercel","Vercel"], ["cloudflare","Cloudflare"], ["git","Git"], ["docker","Docker"]],
] as const;

export const SKILLS = rows.flatMap(([color, ...keys], row) =>
  keys.map(([name, label], col) => ({
    name, label, color, icon: "/assets/keyboard/logos/" + name + ".svg",
    keyboardColor: col % 2 ? color : ["#2459bc", "#056b61", "#ad431d", "#553996"][row],
    shortDescription: ["Web interfaces", "Data and backend", "Applications and media", "AI and infrastructure"][row],
  })));

export const EXPERIENCE = [
  {
    title: "Robotics Engineering",
    company: "VNU University of Engineering and Technology",
    periods: [{ start: "2025", end: "Present" }],
    description: ["Undergraduate studies in robotics engineering at VNU-UET in Hanoi. Interests include applied AI and the software behind physical systems."],
  },
  {
    title: "Software engineering",
    company: "Teracom · Vietnam",
    periods: [],
    description: ["Contributed to feature development, testing and maintenance using TypeScript, Node.js and PostgreSQL."],
  },
];
