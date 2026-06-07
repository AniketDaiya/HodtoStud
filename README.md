# 🚀 Learning Paths — Cyber · AI · Data

## A Curated Learning Hub for Students Starting from Zero

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Deployment](https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://leaningpath2026.netlify.app/)

Welcome to the official repository for **Learning Paths** — a structured, beginner-friendly web application that curates free learning paths in Cybersecurity, AI/ML, and Data Science. This project is designed to help 1st and 2nd year college students start their tech journey with zero cost and maximum impact.

> [!NOTE]
> 💡 **A Note from the Author:**
> I built this project as a **Google Student Ambassador** to give back to my college community. This was made entirely using **Generative AI** — I used it as a way to learn how modern AI tools can accelerate development while creating something genuinely useful for freshers. It is designed to help 1st and 2nd year students of my college kickstart their tech journey with curated, free, high-quality resources.

---

## 🛠️ Technology Stack

This application is built entirely on a vanilla front-end stack for maximum speed, simplicity, and zero cost:

*   **HTML5** ([index.html](learning-paths/index.html)): Semantic layout with hero sections, course cards, and a responsive strategy grid.
*   **Vanilla CSS3** ([style.css](learning-paths/css/style.css)): Fully custom styling with glassmorphism, animated background shapes, HSL-tailored color themes per path (cyber, AI, data), responsive flex/grid layouts, and smooth scroll navigation.
*   **Vanilla JavaScript** ([main.js](learning-paths/js/main.js)): Client-side interactivity including mobile hamburger menu, sticky navbar with color transitions, intersection observer animations, and smooth scroll behavior.
*   **Google Fonts**: Playfair Display, DM Sans, and DM Mono for a modern, elegant typography system.

---

## 🌟 Key Features

1.  **Three Curated Learning Paths**:
    *   **Cybersecurity Foundations**: Cisco Networking Basics → IBM Cybersecurity → Microsoft Security → Cisco Junior Analyst → TryHackMe Pre-Security.
    *   **AI/ML Foundations**: Google GenAI → Microsoft AI for Beginners → Kaggle Python → ML → Deep Learning → Google ML Crash Course.
    *   **Data Science Foundations**: IBM Data Science → Kaggle Python → Pandas → Visualization → Azure Data → SQL.
2.  **Interactive UI & Navigation**:
    *   **Sticky Navbar**: Changes color based on the section in view (cyber red, AI purple, data teal).
    *   **Mobile Hamburger Menu**: Fully responsive navigation for all screen sizes.
    *   **Smooth Scroll & Active Section Tracking**: Scroll-linked active states for section navigation pills.
3.  **Per-Path Details**:
    *   Each path includes numbered course cards with links, estimated duration, tags, and difficulty level.
    *   **Projects & Outcomes**: Every path lists real projects students can build and career outcomes they can target.
4.  **Strategy Section**:
    *   A 5-step formula for actually finishing courses and getting hired — because certificates alone don't work.
5.  **Animated Visual Design**:
    *   Moving mesh background blobs (floating gradient shapes) for a premium, modern feel.
    *   Glassmorphism cards with hover animations and scroll-triggered fade-in effects.

---

## 📸 Screen Gallery

Check out the responsive design of the learning hub in action:

| 🌟 Hero Section | 📚 Learning Paths Overview |
| :---: | :---: |
| ![Hero Section](assets/hero-section.png) | ![Learning Paths Overview](assets/learning-paths-overview.png) |

| ✅ Strategy Formula Section |
| :---: |
| ![Strategy Section](assets/strategy-section.png) |

---

## 🚀 Live Deployment

The application is deployed and publicly accessible online:
🔗 **[Visit Learning Paths — Cyber · AI · Data](https://leaningpath2026.netlify.app/)**

---

## ⚙️ How to Run Locally

If you want to spin up a local instance of the learning hub, follow these instructions:

1.  **Clone the Repository**:
    ```bash
    git clone https://github.com/AniketDaiya/HodtoStud.git
    ```
2.  **Navigate to the Project Directory**:
    ```bash
    cd HodtoStud/learning-paths
    ```
3.  **Open the Application**:
    *   *Direct Access*: Double-click the [index.html](learning-paths/index.html) file to open it in your browser.
    *   *Local Server (Recommended)*: For the best experience, run a local server:
        ```bash
        # Python 3
        python -m http.server 8000

        # Node.js
        npx serve
        ```
        Then, open `http://localhost:8000` or `http://localhost:3000` in your web browser.

---

## 🐛 Bugs & Troubleshooting (For Developers)

*   **Navbar Color Transition on Mobile**: The sticky navbar changes color based on scroll position. On very narrow screens, the intersection observer thresholds may need adjustment for smoother transitions.
*   **Scroll-Linked Pills**: The hero section pills and nav links use `IntersectionObserver`. If you add new sections, make sure to add corresponding data attributes and observer entries in [main.js](learning-paths/js/main.js).
*   **Font Loading**: The site uses Google Fonts (Playfair Display, DM Sans, DM Mono). If fonts don't load (e.g., offline), the fallback system fonts will be used.

---

## ⚠️ Known Limitations & Architecture

Please note the following technical constraints for this version of the project:

*   **No Backend or Database**: The site is fully static HTML/CSS/JS. No user accounts, no form submissions, no persistent data.
*   **No Authentication**: There is no login or user tracking functionality.
*   **External Links**: All course links open in new tabs and point to third-party platforms (Cisco, IBM, Microsoft, Kaggle, TryHackMe, Google). The site is a curator, not a content host.

> [!IMPORTANT]
> **Looking for More?**
> This project was built using **Generative AI tools** as a learning experiment. If you are interested in how AI-assisted development works or want to contribute more learning paths, feel free to open an issue or pull request!

---

## 🤝 Let's Connect & Be Friends!

I built this as a **Google Student Ambassador** to help freshers in my college start their tech journey. I would love to connect, get your feedback, and collaborate!

*   **GitHub**: [@AniketDaiya](https://github.com/AniketDaiya) 🚀
*   **LinkedIn**: [in/aniket-daiya-1473b93a3](https://www.linkedin.com/in/aniket-daiya-1473b93a3/) 💼

*Thank you for visiting my project! If you found this helpful, feel free to give the repository a ⭐️!*
