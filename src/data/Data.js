// layout: "wide" (image on top, full width), "side" (image beside the text) or "small" (half width)
export const projects = [
    {
        name: "edrys-Lite",
        layout: "wide",
        image: {
            src: "/assets/projects/edrys-lite.webp",
            alt: "edrys-Lite start page with three remote lab classes, each showing a photo of its hardware",
            width: 1440,
            height: 720
        },
        description: "A peer-to-peer platform for remote labs. Students program real lab hardware from their browser, and teachers need no server to run a class.",
        stack: "TypeScript, Vue, Yjs, WebRTC, WebSocket, Playwright",
        tasksTitle: "What I did as main contributor",
        tasks: [
            "Made classes tamper-resistant: every user has a key pair, and each peer verifies signed setup, rooms, chat and presence.",
            "Added WebSocket as an alternative to WebRTC, with live video over both.",
            "Redesigned the interface with themes, a phone layout, translations and right-to-left support.",
            "Set up unit tests, end-to-end tests with several peers, and automated releases."
        ],
        links: [
            { text: "Open the app", url: "https://edrys-labs.github.io" },
            { text: "View the code", url: "https://github.com/edrys-labs/edrys-Lite" }
        ]
    },
    {
        name: "LiaScript-Exporter",
        layout: "side",
        image: {
            src: "/assets/projects/liascript-exporter.webp",
            alt: "LiaScript Exporter web app with a file upload area",
            width: 1000,
            height: 700
        },
        description: "Turns interactive online courses into packages for learning platforms, and into PDF, ePub, DOCX and Android apps.",
        stack: "TypeScript, Electron, Node.js, GitHub Actions",
        tasksTitle: "What I did",
        tasks: [
            "Built the web app, which exports entirely in the browser.",
            "Built the desktop app, with automatic updates.",
            "Added DOCX export and reworked ePub export."
        ],
        links: [
            { text: "Open the app", url: "https://liascript.github.io/LiaScript-Exporter/" },
            { text: "View the code", url: "https://github.com/LiaScript/LiaScript-Exporter" }
        ]
    },
    {
        // No image: Projects.jsx shows a code sample instead
        name: "edrys-dev",
        layout: "small",
        description: "A local dev server for labs. Write a lab in one file and every open tab updates when you save. AI agents can connect to it over MCP to build and check labs.",
        stack: "TypeScript, Node.js, MCP",
        links: [
            { text: "View the code", url: "https://github.com/edrys-labs/edrys-devserver" }
        ]
    },
    {
        name: "Arduino from the browser",
        layout: "small",
        image: {
            src: "/assets/projects/station-flasher.webp",
            alt: "Station Flasher showing a compile error, then a successful upload to an Arduino Uno",
            width: 1030,
            height: 720
        },
        description: "Compiles Arduino code in the browser and flashes it to a real board over USB, with nothing to install. ESP32 code goes through a sandboxed compile server I wrote.",
        stack: "JavaScript, WebAssembly, Web Serial, Docker",
        links: [
            { text: "Flasher code", url: "https://github.com/edrys-labs/module-station-flasher" },
            { text: "Compiler code", url: "https://github.com/edrys-labs/avr-gcc-wasm" }
        ]
    }
];


export const alsoBuilt = [
    {
        name: "LiaGraph",
        url: "https://liascript.github.io/LiaGraph/",
        description: "Interactive network graph of the LiaScript open-source community"
    },
    {
        name: "Module test suite",
        url: "https://github.com/edrys-labs/edrys-module-tests",
        description: "Playwright tests that run lab modules in real classes with several peers"
    },
    {
        name: "MicroPython simulator",
        url: "https://github.com/edrys-labs/module-micropython-simulator",
        description: "Simulated Calliope mini and micro:bit boards for lab classes"
    },
    {
        name: "Skills for AI agents",
        url: "https://github.com/edrys-labs/skills",
        description: "Teach coding agents to create edrys labs and modules"
    }
];


export const experiences = [
    {
        role: "Software Developer",
        company: "TU Bergakademie Freiberg, Institute of Computer Science",
        duration: "October 2024 to present",
        tasks: [
            "Develop edrys-Lite and its modules, and contribute to LiaScript.",
            "Build and maintain remote labs used in computer science teaching, including Embedded Systems.",
            "Support project partners in developing and deploying their own lab modules.",
            "Run the build, test and release pipelines with GitHub Actions and Docker."
        ]
    }
];
