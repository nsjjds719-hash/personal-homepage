export const profile = {
  name: "张三",
  title: "全栈开发者 · Full-Stack Developer",
  subtitle: "热爱技术与设计，专注于构建优雅的数字体验。",
  bio: [
    "你好！我是一名全栈开发者，拥有 5 年 Web 开发经验。热衷于使用 React、Node.js 和 TypeScript 构建高性能应用。",
    "我相信优秀的软件不仅在于功能实现，更在于用户体验的每一个细节。从像素级的 UI 还原到后端架构设计，我享受将创意变为现实的整个过程。",
    "工作之余，我喜欢探索新技术、撰写技术博客，并在开源社区贡献代码。如果你有有趣的项目想和我合作，欢迎随时联系。",
  ],

  avatar: "/images/avatar-placeholder.png",
  heroBg: "/images/hero-bg.png",
  aboutImage: "/images/about-illustration.png",

  skills: {
    frontend: [
      { name: "React", level: 92 },
      { name: "TypeScript", level: 88 },
      { name: "Vue.js", level: 80 },
      { name: "Next.js", level: 85 },
      { name: "Tailwind CSS", level: 90 },
    ],
    backend: [
      { name: "Node.js", level: 88 },
      { name: "Python", level: 75 },
      { name: "PostgreSQL", level: 80 },
      { name: "Redis", level: 72 },
      { name: "Docker", level: 78 },
    ],
    tools: [
      { name: "Git", level: 92 },
      { name: "VS Code", level: 95 },
      { name: "Figma", level: 70 },
      { name: "Linux", level: 80 },
      { name: "CI/CD", level: 76 },
    ],
  },

  projects: [
    {
      name: "CloudBoard",
      desc: "实时协作白板应用，支持多人同时编辑、画笔工具、形状库和导出功能。",
      image: "/images/project-1.png",
      tags: ["React", "WebSocket", "Canvas"],
      link: "#",
    },
    {
      name: "DataViz Pro",
      desc: "数据可视化仪表盘，支持自定义图表、实时数据流和多维度筛选。",
      image: "/images/project-2.png",
      tags: ["D3.js", "Node.js", "MongoDB"],
      link: "#",
    },
    {
      name: "PaceMaker",
      desc: "智能项目管理工具，集成 AI 任务分解、甘特图自动生成和团队协作。",
      image: "/images/project-3.png",
      tags: ["Next.js", "OpenAI", "Prisma"],
      link: "#",
    },
    {
      name: "StyleSync",
      desc: "设计系统同步工具，Figma 到代码零误差转换，支持多框架输出。",
      image: "/images/project-4.png",
      tags: ["Electron", "Rust", "WASM"],
      link: "#",
    },
  ],

  social: {
    github: "https://github.com",
    email: "hello@example.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },

  copyright: "© 2026 All rights reserved.",
};
