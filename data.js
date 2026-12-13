/* =====================================================================
   PORTFOLIO CONTENT: edit this file only.
   Everything on the website comes from here. Replace every value in
   [square brackets]. To remove a section, empty its list: []
   Tip: keep the quotes "..." and the commas at the end of lines.
   ===================================================================== */

window.PORTFOLIO = {
  // ---------------------------------------------------------------- basics
  name: "Gowthami Katta",
  title: "[AI / Data Engineer]",                       // your role or target role
  tagline: "I build LLM agents, RAG systems and data applications that turn questions into answers.",
  location: "Chennai, India",
  photo: "assets/avatar.svg",                          // replace with assets/photo.jpg (square works best)
  resume: "assets/resume.pdf",                         // put your resume PDF here, or set to "" to hide the button
  openToWork: true,                                    // shows an "Open to opportunities" badge

  links: {
    email: "[you@example.com]",
    github: "https://github.com/kattaGowthami",
    linkedin: "https://www.linkedin.com/in/[your-linkedin-id]",
    // optional extras: delete any you don't use
    leetcode: "",
    kaggle: "",
    medium: "",
  },

  // ---------------------------------------------------------------- about
  about: [
    "[Write 2–4 short sentences about yourself. Example below.]",
    "I'm a [student / engineer] who enjoys building AI systems that are useful, measurable and safe. " +
      "Recently I've been working on agentic workflows with LangGraph, retrieval-augmented generation (RAG) " +
      "and natural-language interfaces to databases.",
    "I like taking a project from idea to something people can actually use: data, backend, frontend and deployment.",
  ],

  highlights: [                                        // small stat cards under "About" (optional)
    { value: "[5+]", label: "Projects built" },
    { value: "[3]", label: "Internships" },
    { value: "[8.5]", label: "CGPA" },
  ],

  // ---------------------------------------------------------------- skills
  skills: [
    { group: "Languages", items: ["Python", "SQL", "TypeScript", "JavaScript"] },
    { group: "AI / LLM", items: ["LangGraph", "LangChain", "RAG", "Graph RAG", "Prompt engineering", "Ollama", "OpenAI / Gemini / Claude APIs"] },
    { group: "Backend & data", items: ["FastAPI", "Pydantic", "SQLAlchemy", "PostgreSQL", "pandas"] },
    { group: "Frontend", items: ["React", "Vite", "Recharts", "HTML / CSS"] },
    { group: "Tools", items: ["Git", "GitHub Actions", "Linux / WSL", "Jupyter", "VS Code"] },
  ],

  // ---------------------------------------------------------------- projects
  // image: a screenshot in assets/ (16:9 works best), or "" for a text-only card
  projects: [
    {
      name: "Graph RAG–Driven NL to SQL Analytics Platform",
      featured: true,
      description:
        "Ask business questions in plain English and get SQL, a chart and insights, streamed live. " +
        "LangGraph agents write SQL, validate it, run it read-only, fix their own errors, then chart and " +
        "explain the result. Works with any LLM and any SQL database; logs every step for analytics.",
      tech: ["LangGraph", "FastAPI", "PostgreSQL", "React", "TypeScript", "Ollama / Gemini / OpenAI"],
      image: "",
      links: {
        code: "https://github.com/kattaGowthami/Graph-RAG-Driven-Natural-Language-to-SQL-Analytics-Platform",
        docs: "https://kattagowthami.github.io/Graph-RAG-Driven-Natural-Language-to-SQL-Analytics-Platform/",
        demo: "",                                      // add the live demo link after deployment
      },
    },
    {
      name: "[Project 2 name]",
      featured: false,
      description: "[One or two sentences: what problem it solves, what you built, and a result if you have one.]",
      tech: ["[Tech 1]", "[Tech 2]", "[Tech 3]"],
      image: "",
      links: { code: "", docs: "", demo: "" },
    },
    {
      name: "[Project 3 name]",
      featured: false,
      description: "[One or two sentences about the project.]",
      tech: ["[Tech 1]", "[Tech 2]"],
      image: "",
      links: { code: "", docs: "", demo: "" },
    },
  ],

  // ---------------------------------------------------------------- experience
  experience: [
    {
      role: "[Role, e.g. Data Science Intern]",
      company: "[Company]",
      period: "[Jun 2025 – Aug 2025]",
      points: [
        "[What you did, with a number if possible: e.g. built a dashboard used by 20 analysts]",
        "[Another achievement]",
      ],
    },
  ],

  // ---------------------------------------------------------------- education
  education: [
    {
      degree: "[B.Tech in Computer Science]",
      school: "[University / College]",
      period: "[2022 – 2026]",
      detail: "[CGPA 8.5 / 10 · relevant coursework: ML, DBMS, Data Structures]",
    },
  ],

  // ---------------------------------------------------------------- certifications (optional)
  certifications: [
    { name: "[Certificate name]", issuer: "[Issuer, e.g. Coursera / Google]", year: "[2025]", link: "" },
  ],

  // ---------------------------------------------------------------- footer
  footerNote: "Built with plain HTML, CSS and JavaScript · hosted on GitHub Pages",
};
