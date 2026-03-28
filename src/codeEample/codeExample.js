export const codeExamples = {
  "App.jsx": `import React from "react";

function App() {
  return (
    <div>
      <h1>Hello Ayush 👋</h1>
      <p>This is my first React app</p>
    </div>
  );
}

export default App;`,

  "Hero.jsx": `import React from "react";

function Hero() {
  return (
    <section>
      <h2>Welcome to Hero Section 🚀</h2>
      <p>This is the main banner area</p>
    </section>
  );
}

export default Hero;`,

  "Navbar.jsx": `import React from "react";

function Navbar() {
  return (
    <nav>
      <h3>My Navbar 🔥</h3>
      <ul>
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
}

export default Navbar;`
};

export const floatingCards={
  "App.jsx":{
    bgColor:"bg-blue-500/20",
    iconColor:"text-blue-400",
    textColor:"text-blue-200",
    contentColor:"text-blue-300",
    icon:'AI',
    title:"smart completion",
    content:"AI powered code suggestions in real-time "

  },
     "Hero.jsx": {
    bgColor:"bg-purple-500/20",
    iconColor: "text-purple-400",
    textColor: "text-purple-200",
    contentColor: "text-purple-300",
    icon: "⚡",
    title: "Auto Animation",
    content: "Dynamic typing effects generated automatically",
  },
  "Navbar.jsx": {
    bgColor: "bg-emerald-500/20",
    iconColor: "text-emerald-400",
    textColor: "text-emerald-200",
    contentColor: "text-emerald-300",
    icon: "🔍",
    title: "Smart Search",
    content: "Intelligent code search across your project",
  },
};