let currentLanguage = "zh";

function toggleLanguage() {
    currentLanguage = currentLanguage === "zh" ? "en" : "zh";
    const en = currentLanguage === "en";

    const setText = (selector, zh, english) => {
        const element = document.querySelector(selector);
        if (element) element.textContent = en ? english : zh;
    };

    const setButtons = (selector, values) => {
        document.querySelectorAll(selector).forEach((element, index) => {
            if (values[index]) element.textContent = values[index][en ? 1 : 0];
        });
    };

    // Hero
    setText(".hero-card h1",
        "Welcome to Ping Hsu's Portfolio",
        "Welcome to Ping Hsu's Portfolio");
    setText(".hero-description",
        "嵌入式系統、AI 平台、韌體與軟硬體整合開發。",
        "Embedded Systems, AI Platforms, Firmware and System Integration.");

    setButtons(".hero-actions button", [
        ["打開履歷 (Resume)", "Resume"],
        ["學位論文 (Master's Thesis)", "Master's Thesis"],
        ["論文摘要 (Thesis Abstract)", "Thesis Abstract"],
        ["自我介紹 (Introduction)", "Introduction"]
    ]);

    // Profile
    setText("#section1 .portfolio-heading h2",
        "個人介紹 (Profile)", "Profile");

    setText("#section1 .profile-subtitle",
        "ARM / SoC / 嵌入式系統 / Edge AI",
        "ARM / SoC / Embedded Systems / Edge AI");

    setText("#section1 .profile-description",
        "具備嵌入式系統、韌體開發及軟硬體整合經驗，專注於 ARM / SoC 平台、Embedded Linux、Edge AI 與 AIoT 技術。熟悉系統架構規劃、技術整合、程式開發及系統驗證，具備跨平台研發與產品整合能力，應用涵蓋工業控制、系統 I/O、AIoT 及醫療電子等領域。",
        "Experienced in embedded systems, firmware development, and hardware-software integration, with a focus on ARM / SoC platforms, Embedded Linux, Edge AI, and AIoT technologies. Skilled in system architecture planning, technology integration, software development, and system validation, with cross-platform engineering experience across industrial control, system I/O, AIoT, and medical electronics.");

    setText("#section1 .profile-tech-title",
        "核心技術與開發經驗",
        "Core Technologies & Engineering Experience");
    

    // Projects
    setText("#projects .portfolio-heading h2",
        "專案作品 (Projects)", "Projects");

    setText("#projects .portfolio-heading > p",
        "依技術領域分類，點擊卡片可展開或收合專案內容。",
        "Projects are organized by technology. Click a card to expand or collapse.");

    setButtons(".project-title", [
        ["ROCK 5B+ AI / NPU / Firmware", "ROCK 5B+ AI / NPU / Firmware"],
        ["NVIDIA Jetson AI / GPU / Firmware", "NVIDIA Jetson AI / GPU / Firmware"],
        ["Python Projects", "Python Projects"],
        ["Medical / Database Projects", "Medical / Database Projects"],
        ["Node.js / NPM Projects", "Node.js / NPM Projects"],
        ["STM32 Firmware Projects", "STM32 Firmware Projects"],
        ["Dart / Flutter Projects", "Dart / Flutter Projects"],
        ["XAMPP / HTML / PHP / JavaScript", "XAMPP / HTML / PHP / JavaScript"],
        ["Certificates", "Certificates"]
    ]);

    setButtons(".project-title", [
        ["ROCK 5B+ AI / NPU / Firmware", "ROCK 5B+ AI / NPU / Firmware"],
        ["NVIDIA Jetson AI / GPU / Firmware", "NVIDIA Jetson AI / GPU / Firmware"],
        ["Python Projects", "Python Projects"],
        ["Medical / Database Projects", "Medical / Database Projects"],
        ["Node.js / NPM Projects", "Node.js / NPM Projects"],
        ["STM32 Firmware Projects", "STM32 Firmware Projects"],
        ["Dart / Flutter Projects", "Dart / Flutter Projects"],
        ["XAMPP / HTML / PHP / JavaScript", "XAMPP / HTML / PHP / JavaScript"],
        ["Certificates", "Certificates"]
    ]);

    // External links
    setText("#section2 .portfolio-heading h2",
        "外部連結 (External Links)", "External Links");
    setButtons("#section2 .buttons button", [
        ["前往 104 (104 Job Bank)", "104 Job Bank"],
        ["個人 104 履歷 (My 104 Profile)", "My 104 Profile"],
        ["LinkedIn", "LinkedIn"],
        ["個人 LinkedIn (My LinkedIn)", "My LinkedIn"],
        ["Notion", "Notion"],
        ["PingBot", "PingBot"],
        ["本地網頁遊戲 (Local Web Game)", "Local Web Game"],
        ["Git 網頁遊戲 (Git Web Game)", "Git Web Game"]
    ]);

    // Chatbot
    setText("#chatbot .portfolio-heading h2",
        "與 PingBot 聊聊 (Chat with PingBot)",
        "Chat with PingBot");

    const input = document.getElementById("userInput");
    if (input) {
        input.placeholder = en
            ? "Enter your question..."
            : "輸入你的問題... (Enter your question...)";
    }

    setButtons("#chatbot .chatControls button", [
        ["送出 (Send)", "Send"],
        ["清除 (Clear)", "Clear"]
    ]);

    // Navigation tooltips
    const navTitles = document.querySelectorAll(".leftCol button");
    const zhTitles = ["首頁", "個人介紹", "外部連結", "聊天機器人"];
    const enTitles = ["Home", "Profile", "External Links", "Chatbot"];

    navTitles.forEach((button, index) => {
        button.title = (en ? enTitles : zhTitles)[index];
    });

    // Language button and document title
    document.getElementById("languageToggle").textContent =
        en ? "繁中" : "EN";

    document.documentElement.lang = en ? "en" : "zh-TW";
    document.title = en
        ? "Ping Hsu | Interactive Portfolio"
        : "Ping Hsu | 個人作品集";
}
