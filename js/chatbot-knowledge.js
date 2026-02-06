// js/chatbot-knowledge.js

const CHATBOT_KNOWLEDGE = {
    "core": {
        keywords: ["core skills", "html", "css", "javascript", "js", "coding", "programming"],
        title: "Core Skills",
        description: "My core technical skills include HTML, CSS, and JavaScript. These are the non-negotiable foundations of my web development expertise.",
        details: [
            "**HTML (The Skeleton):** Semantic HTML, Page Structure, Forms & Inputs, Accessibility (ARIA, alt text).",
            "**CSS (The Style Master):** Flexbox & Grid, Responsive Design, Animations & Transitions, Light/Dark Mode, Mobile-First Design, Glassmorphism.",
            "**JavaScript (Making Things Think):** DOM Manipulation, Event Handling, Functions & Logic, Conditionals & Loops, LocalStorage, Frontend Authentication Logic."
        ]
    },
    "projects": {
        keywords: ["projects", "portfolio", "dashboard", "chatbot", "theme", "form", "ui interactions", "components"],
        title: "Project-Based Skills",
        description: "I have practical experience building real-world applications.",
        details: [
            "**Portfolio Development:** Professional, responsive websites with modern design.",
            "**Admin Dashboards:** Protected areas with auth, data management, and UI.",
            "**Chatbot Implementation:** Interactive widgets with state management and logic.",
            "**Theme Switching:** Light/Dark mode with persistence.",
            "**Form Handling:** Validation, error messages, and success feedback.",
            "**Component Architecture:** Reusable code structure."
        ]
    },
    "uiux": {
        keywords: ["ui", "ux", "design", "user experience", "interface", "layout", "accessibility", "mobile", "responsive"],
        title: "UI/UX Skills",
        description: "I focus on creating intuitive and beautiful user experiences.",
        details: [
            "**Design Principles:** Color theory, typography, visual hierarchy.",
            "**Navigation:** Intuitive menus and logical flow.",
            "**Clean Layouts:** Whitespace, balance, and grid systems.",
            "**Accessibility:** WCAG compliance and inclusive design.",
            "**Modern Effects:** Glassmorphism, gradients, and shadows."
        ]
    },
    "tools": {
        keywords: ["tools", "git", "github", "version control", "deploy", "hosting", "ci/cd", "performance"],
        title: "Tools & Workflow",
        description: "I use professional tools to ensure code quality and efficient delivery.",
        details: [
            "**Version Control:** Git commits, branches, merges, and GitHub collaboration.",
            "**Deployment:** Static hosting (Netlify, Vercel), Domain setup, SSL.",
            "**Performance:** Optimization, caching, and fast load times."
        ]
    },
    "security": {
        keywords: ["security", "auth", "authentication", "password", "validation", "https", "hacking", "protection"],
        title: "Security Awareness",
        description: "I understand frontend security limitations and best practices.",
        details: [
            "**Concepts:** Tokens, sessions, JWTs.",
            "**Best Practices:** Input validation (sanitization), not storing plain-text passwords, HTTPS enforcement.",
            "**Vulnerabilities:** Awareness of XSS, CSRF, Clickjacking."
        ]
    },
    "creator": {
        keywords: ["creator", "master", "author", "maker", "built by", "made by", "who made you", "who created you", "boniface", "mwenda", "bonnie", "developer", "owner"],
        title: "My Creator",
        description: "I was created by **Boniface Mwenda**, a talented web developer.",
        details: [
            "**Name:** Boniface Mwenda",
            "**Role:** Full Stack Web Developer",
            "**Passion:** Building interactive, beautiful, and functional web experiences.",
            "**Mission:** To solve problems through code and design.",
            "**Contact:** You can reach him via the contact form on this page!"
        ]
    }
};

// Helper function to query knowledge base
function queryKnowledgeBase(text) {
    text = text.toLowerCase();
    let matches = [];

    for (const key in CHATBOT_KNOWLEDGE) {
        const category = CHATBOT_KNOWLEDGE[key];
        if (category.keywords.some(keyword => text.includes(keyword))) {
            matches.push(category);
        }
    }

    return matches;
}
