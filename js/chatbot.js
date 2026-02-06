// js/chatbot.js - Enhanced with comprehensive question word handling

// Direct initialization since elements are now in HTML
const widget = document.getElementById('chatbot-widget');
const toggleBtn = document.getElementById('chatbot-toggle');
const closeBtn = document.getElementById('chatbot-close');

if (widget && toggleBtn) {
    const body = widget.querySelector('.chatbot-body');
    const input = widget.querySelector('input');

    // Toggle Logic
    toggleBtn.addEventListener('click', () => {
        if (widget.classList.contains('hidden')) {
            widget.classList.remove('hidden');
            if (input) input.focus();
        } else {
            widget.classList.add('hidden');
        }
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            widget.classList.add('hidden');
        });
    }

    // State
    const STATE = {
        IDLE: 'IDLE',
        AWAITING_PASSWORD: 'AWAITING_PASSWORD'
    };

    let currentState = STATE.IDLE;
    const SECRET_PASSWORD = '2005'; // Admin password

    function addMessage(text, sender = 'bot') {
        const msg = document.createElement('div');
        msg.className = sender === 'bot' ? 'bot-msg' : 'user-msg';
        body.appendChild(msg);

        // Basic Markdown Support
        let formattedText = text
            // Replace **bold** with <strong>bold</strong>
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            // Replace newlines with <br>
            .replace(/\n/g, '<br>');

        if (sender === 'user') {
            msg.innerHTML = formattedText;
            body.scrollTop = body.scrollHeight;
            return;
        }

        // Typing Effect logic
        let i = 0;
        let speed = 20; // Typing speed in ms

        function typeWriter() {
            if (i < formattedText.length) {
                let char = formattedText.charAt(i);

                // If tag starts, append the whole tag immediately to avoid broken HTML
                if (char === '<') {
                    let tag = '';
                    while (formattedText.charAt(i) !== '>' && i < formattedText.length) {
                        tag += formattedText.charAt(i);
                        i++;
                    }
                    tag += '>';
                    i++;
                    msg.innerHTML += tag;
                } else {
                    msg.innerHTML += char;
                    i++;
                }

                body.scrollTop = body.scrollHeight;
                setTimeout(typeWriter, speed);
            }
        }

        typeWriter();
    }

    // Welcome message
    addMessage("Hello! How can I help you today?");

    // Send message function
    function sendMessage() {
        const text = input.value.trim();
        if (!text) return;

        addMessage(text, 'user');
        input.value = '';
        processInput(text.toLowerCase());
    }

    // Send button click
    const sendBtn = document.getElementById('chatbot-send');
    if (sendBtn) {
        sendBtn.addEventListener('click', sendMessage);
    }

    // Enter key press
    if (input) {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }

    // Enhanced keyword matching functions
    function matchesPattern(text, patterns) {
        return patterns.some(pattern => {
            if (typeof pattern === 'string') {
                return text.includes(pattern);
            } else if (pattern instanceof RegExp) {
                return pattern.test(text);
            }
            return false;
        });
    }

    // Greeting patterns
    const greetingPatterns = [
        'hello', 'hi', 'hey', 'greetings', 'good morning', 'good afternoon',
        'good evening', 'howdy', 'sup', 'yo', 'hiya', 'hola', 'bonjour',
        /^h[ei]+$/,  // matches "hiii", "heyyy", etc.
        /^he+y+$/    // matches "heyy", "heyyy", etc.
    ];

    // Contact patterns
    const contactPatterns = [
        'contact', 'email', 'phone', 'reach', 'get in touch', 'message',
        'call', 'write', 'communicate', 'reach out'
    ];

    // About/Skills patterns
    const aboutPatterns = [
        'about', 'who are you', 'tell me about', 'your skills', 'what can you do',
        'experience', 'expertise', 'portfolio', 'projects', 'work'
    ];

    // Admin patterns
    const adminPatterns = [
        'open admin', 'admin dashboard', 'dashboard', 'admin panel',
        'open the admin', 'go to admin', 'admin access'
    ];

    // Help patterns
    const helpPatterns = [
        'help', 'what can you do', 'commands', 'how to', 'assist', 'support'
    ];

    // Thanks patterns
    const thanksPatterns = [
        'thank', 'thanks', 'appreciate', 'thx', 'ty', 'cheers'
    ];

    // Goodbye patterns
    const goodbyePatterns = [
        'bye', 'goodbye', 'see you', 'later', 'farewell', 'cya', 'peace'
    ];

    function processInput(text) {
        if (currentState === STATE.AWAITING_PASSWORD) {
            if (text === SECRET_PASSWORD) {
                addMessage("Password accepted. Redirecting to admin dashboard...", 'bot');
                setTimeout(() => {
                    window.location.href = 'admin/dashboard.html';
                }, 1500);
                currentState = STATE.IDLE;
            } else {
                addMessage("Incorrect password. Returning to chat mode.", 'bot');
                currentState = STATE.IDLE;
            }
            return;
        }

        // Check Knowledge Base first
        if (typeof queryKnowledgeBase === 'function') {
            const knowledgeMatches = queryKnowledgeBase(text);
            if (knowledgeMatches.length > 0) {
                knowledgeMatches.forEach(match => {
                    let response = `**${match.title}**\n${match.description}\n\n`;
                    match.details.forEach(detail => response += `• ${detail}\n`);
                    setTimeout(() => addMessage(response), 500);
                });
                return;
            }
        }

        // Question word detection
        const questionWords = ['how', 'when', 'where', 'who', 'whose', 'what', 'why', 'which', 'whom'];
        const actionWords = ['explain', 'discuss', 'outline', 'state', 'summarize', 'show', 'describe', 'tell', 'list', 'define'];

        const firstWord = text.split(' ')[0];
        const isQuestion = questionWords.includes(firstWord) || actionWords.includes(firstWord) || text.includes('?');

        // Handle greetings
        if (matchesPattern(text, greetingPatterns)) {
            const greetings = [
                "Hi there! Welcome to Boniface Mwenda's portfolio! 👋",
                "Hello! Great to see you here! How can I assist you?",
                "Hey! Welcome! Feel free to ask me anything about this portfolio.",
                "Greetings! I'm here to help you navigate the site."
            ];
            setTimeout(() => addMessage(greetings[Math.floor(Math.random() * greetings.length)]), 500);
        }

        // Admin access
        else if (matchesPattern(text, adminPatterns)) {
            addMessage("Please enter the admin password:", 'bot');
            currentState = STATE.AWAITING_PASSWORD;
        }

        // WHO questions
        else if ((firstWord === 'who' || text.includes('who is') || text.includes('who are')) &&
            (text.includes('you') || text.includes('boniface') || text.includes('developer'))) {
            setTimeout(() => addMessage("I'm a chatbot for Boniface Mwenda's portfolio. Boniface is a passionate web developer skilled in HTML, CSS, JavaScript, and modern web technologies. He creates beautiful, functional websites!"), 500);
        }

        // Theme commands
        else if (text.includes('activate darkmode') || text.includes('enable dark mode') || text.includes('switch to dark mode')) {
            applyTheme('dark');
            setTimeout(() => addMessage("Dark mode activated! 🌙 Welcome to the dark side."), 500);
        } else if (text.includes('activate lightmode') || text.includes('enable light mode') || text.includes('switch to light mode')) {
            applyTheme('light');
            setTimeout(() => addMessage("Light mode activated! ☀️ Let there be light."), 500);
        }

        // WHAT questions
        else if (firstWord === 'what' || text.includes('what is') || text.includes('what are')) {
            if (text.includes('skill') || text.includes('technology') || text.includes('know')) {
                setTimeout(() => addMessage("Boniface's skills:\n• HTML, CSS, JavaScript\n• Responsive Design\n• UI/UX Design\n• Git & GitHub\n• Modern Web Development\n\nCheck 'About Me' for details!"), 500);
            } else if (text.includes('project') || text.includes('work')) {
                setTimeout(() => addMessage("Boniface has completed 10+ projects including portfolios, dashboards, chatbots, and web apps. Each showcases clean code and great UX!"), 500);
            } else if (text.includes('time')) {
                setTimeout(() => addMessage(`Current time: ${new Date().toLocaleTimeString()}. How else can I help?`), 500);
            } else {
                setTimeout(() => addMessage("I can tell you about skills, projects, experience, and contact info. What would you like to know?"), 500);
            }
        }

        // HOW questions
        else if (firstWord === 'how') {
            if (text.includes('contact') || text.includes('reach')) {
                setTimeout(() => addMessage("Contact Boniface:\n• Contact form below\n• 'Reach Out' button\n• WhatsApp integration\n• Scroll to Contact section"), 500);
            } else if (text.includes('work') || text.includes('develop')) {
                setTimeout(() => addMessage("Boniface uses:\n• Clean HTML/CSS/JS\n• Responsive design\n• User-centered approach\n• Modern best practices"), 500);
            } else {
                setTimeout(() => addMessage("I can explain navigation, contact methods, or development process. What specifically?"), 500);
            }
        }

        // WHEN questions
        else if (firstWord === 'when') {
            setTimeout(() => addMessage("For availability and timelines, please use the contact form. Boniface will respond promptly!"), 500);
        }

        // WHERE questions
        else if (firstWord === 'where') {
            if (text.includes('contact') || text.includes('form')) {
                setTimeout(() => addMessage("Contact form is at the bottom. Click 'Contact' in nav or 'Reach Out' button!"), 500);
            } else {
                setTimeout(() => addMessage("You're viewing the portfolio! Use navigation to jump to sections."), 500);
            }
        }

        // WHY questions
        else if (firstWord === 'why') {
            setTimeout(() => addMessage("Boniface loves web development - it combines creativity with problem-solving to create amazing user experiences!"), 500);
        }

        // Action words (explain, discuss, etc.)
        else if (actionWords.includes(firstWord) || text.includes('tell me') || text.includes('show me')) {
            if (text.includes('skill') || text.includes('expertise')) {
                setTimeout(() => addMessage("Boniface specializes in:\n• Frontend Development\n• Responsive Design\n• UI/UX Principles\n• Modern Web Tech\n\nVisit 'About Me' for details!"), 500);
            } else if (text.includes('project')) {
                setTimeout(() => addMessage("Projects include portfolios, admin dashboards, chatbots, and responsive sites. Each shows attention to detail!"), 500);
            } else {
                setTimeout(() => addMessage("I can explain skills, projects, or contact methods. What interests you?"), 500);
            }
        }

        // Contact patterns
        else if (matchesPattern(text, contactPatterns)) {
            setTimeout(() => addMessage("Reach out via Contact section! Scroll down, click 'Contact' in nav, or use 'Reach Out' button!"), 500);
        }

        // About patterns
        else if (matchesPattern(text, aboutPatterns)) {
            setTimeout(() => addMessage("Boniface Mwenda is a passionate web developer skilled in HTML, CSS, JavaScript, and modern web tech. Check 'About Me' section!"), 500);
        }

        // Help patterns
        else if (matchesPattern(text, helpPatterns)) {
            setTimeout(() => addMessage("Here are some things you can ask me:\n" +
                "- 'Tell me about Boniface' (Experience, Skills)\n" +
                "- 'Contact info' (Email, Phone)\n" +
                "- 'Activate darkmode/lightmode' (Change theme)\n" +
                "- 'Download CV' (Get my resume)\n" +
                "- 'Admin login' (For site owner)"), 500);
        }

        // Thanks patterns
        else if (matchesPattern(text, thanksPatterns)) {
            setTimeout(() => addMessage("You're welcome! Happy to help! 😊"), 500);
        }

        // Goodbye patterns
        else if (matchesPattern(text, goodbyePatterns)) {
            setTimeout(() => addMessage("Goodbye! Thanks for visiting. Come back soon! 👋"), 500);
        }

        // Default for questions
        else if (isQuestion) {
            setTimeout(() => addMessage("Great question! I can help with:\n• Skills & experience\n• Contact info\n• Site navigation\n• Admin access\n\nWhat would you like to know?"), 500);
        }

        // Default fallback
        else {
            setTimeout(() => addMessage("I'm here to help! Ask about:\n• Skills & experience\n• How to contact\n• Navigation\n• 'open admin dashboard' (owner only)"), 500);
        }
    }
}
