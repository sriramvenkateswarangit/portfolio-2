// Enhanced AI Chatbot with Improved Functions
const chatbotResponses = {
    'hello': 'Hello! 👋 I\'m glad to meet you. Feel free to ask me about my projects, experience, or skills!',
    'hi': 'Hey there! 😊 What would you like to know about me?',
    'projects': 'I have worked on several exciting projects! Check out my ML projects (Spam Classifier, House Price Prediction, Face Detection) and IoT projects (Smart Home, Temperature Monitor, Energy Meter). Want to know more about any specific project?',
    'skills': 'My main skills include:\n• AI & Machine Learning (TensorFlow, PyTorch)\n• IoT & Embedded Systems (Arduino, Raspberry Pi)\n• Web Development (HTML, CSS, JavaScript, React)\n• Data Science & Visualization\n• Signal Processing\n• Control Systems\n\nAsk me about any of these!',
    'experience': 'I have completed 3 internships working on AI and IoT projects. I also have experience with various technologies and frameworks. Feel free to ask me about specific projects or roles!',
    'machine learning': 'I\'m passionate about ML! I\'ve built models for spam detection, price prediction, and face recognition. These use different algorithms like logistic regression, ensemble methods, and deep learning.',
    'iot': 'IoT is my favorite! I\'ve built smart home automation systems, IoT-based monitoring systems, and energy meters using Arduino, Raspberry Pi, and ESP32.',
    'contact': 'You can reach me via:\n📧 Email: sriram@example.com\n📱 Phone: +91 XXXX XXX XXX\n💼 LinkedIn: linkedin.com/in/sriram\n🐙 GitHub: github.com/sriram\n\nLooking forward to connecting!',
    'education': 'I\'m an ECE (Electronics and Communication Engineering) student. My unique advantage is combining hardware expertise with modern software and AI skills!',
    'help': 'I can help you learn about:\n• My Projects 🚀\n• My Skills 💻\n• My Experience 📚\n• How to Contact Me 📧\n• Technologies I Use 🔧\n• My Background 👤\n\nWhat interests you?',
    'spammer': 'I think you meant my spam classifier? It\'s an ML model that detects spam emails with 96% accuracy!',
    'face': 'My face detection project uses OpenCV and deep learning for real-time face detection and recognition from webcam feeds!',
    'energy': 'The Smart Energy Meter is an IoT project that monitors real-time power consumption and provides analytics!',
    'temperature': 'My IoT Temperature Monitor tracks temperature and humidity in real-time with cloud data logging and alerts!',
    'home': 'My Smart Home Automation system controls lights, fans, and AC remotely using Arduino and MQTT protocol!',
    'python': 'Yes, Python is my primary language for AI/ML projects. I use libraries like TensorFlow, PyTorch, and Scikit-learn.',
    'javascript': 'I use JavaScript for web development and interactive projects. I also know React for building modern UIs!',
    'arduino': 'Arduino is essential for my IoT projects! I use it for microcontroller programming and hardware integration.',
    'thanks': 'You\'re welcome! Feel free to ask more questions! 😊',
    'thank you': 'Happy to help! Feel free to reach out if you have more questions!',
    'bye': 'Goodbye! Feel free to reach out if you have any other questions! 👋',
    'goodbye': 'It was nice talking to you! Have a great day!',
    'what can you do': 'I can discuss:\n✅ My Projects and Achievements\n✅ Technical Skills\n✅ Work Experience & Internships\n✅ Technologies & Tools\n✅ How to contact me\n✅ Career interests\n\nJust ask away!',
    'career': 'I\'m looking for opportunities in AI/ML, IoT, and embedded systems. I\'m passionate about creating intelligent systems that solve real-world problems!',
    'tensorflow': 'TensorFlow is my go-to framework for deep learning projects. I use it extensively in my ML models!',
    'react': 'React is perfect for building interactive web UIs! I use it for modern, responsive web applications.',
    'price prediction': 'My House Price Prediction project uses regression models to predict real estate prices based on various features with high accuracy!',
    'default': 'That\'s an interesting question! Try asking me about my projects, skills, experience, or how to contact me!'
};

// Conversation history and context
let conversationHistory = [];
let userPreferences = {
    language: 'en',
    lastAskedAbout: null
};

function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Display user message
    displayMessage(message, 'user');
    input.value = '';
    
    // Add to conversation history
    conversationHistory.push({
        type: 'user',
        message: message,
        timestamp: new Date()
    });
    
    // Get bot response with context awareness
    setTimeout(() => {
        const response = getBotResponse(message);
        displayMessage(response, 'bot');
        
        // Add bot response to history
        conversationHistory.push({
            type: 'bot',
            message: response,
            timestamp: new Date()
        });
        
        // Show quick replies after certain responses
        showQuickReplies(message);
    }, 500);
}

function displayMessage(text, sender) {
    const messagesContainer = document.getElementById('chatbot-messages');
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = formatMessage(text);
    
    messageDiv.appendChild(contentDiv);
    messagesContainer.appendChild(messageDiv);
    
    // Auto scroll to latest message
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function formatMessage(text) {
    // Convert newlines to <br> tags
    return text.replace(/\n/g, '<br>');
}

function getBotResponse(userMessage) {
    const message = userMessage.toLowerCase().trim();
    
    // Check for exact matches
    if (chatbotResponses[message]) {
        userPreferences.lastAskedAbout = message;
        return chatbotResponses[message];
    }
    
    // Check for partial matches (more intelligent matching)
    const keywords = Object.keys(chatbotResponses);
    for (let keyword of keywords) {
        if (message.includes(keyword) && keyword !== 'default') {
            userPreferences.lastAskedAbout = keyword;
            return chatbotResponses[keyword];
        }
    }
    
    // Generate contextual response based on message patterns
    return generateContextualResponse(message);
}

function generateContextualResponse(message) {
    // Advanced response generation based on message patterns
    
    if (message.includes('?')) {
        // Question detection
        if (message.includes('how')) {
            return generateHowResponse(message);
        } else if (message.includes('what')) {
            return generateWhatResponse(message);
        } else if (message.includes('why')) {
            return generateWhyResponse(message);
        } else if (message.includes('when')) {
            return generateWhenResponse(message);
        }
    }
    
    // Fallback responses
    const responses = [
        'That\'s a great question! I\'d love to discuss that more. Can you be more specific about what you\'d like to know?',
        'Interesting! I don\'t have a direct answer, but feel free to check my projects section or reach out to me directly.',
        'You know, I haven\'t covered that topic yet, but I\'m always learning! What else would you like to know?',
        'That\'s outside my expertise, but feel free to ask about my projects or skills!',
        'Hmm, haven\'t thought about that! But I\'m always open to new ideas. Anything else you\'d like to ask?',
        'Great question! Feel free to ask more about my work and experience.'
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
}

function generateHowResponse(message) {
    if (message.includes('contact')) {
        return 'You can contact me via email, LinkedIn, or GitHub. Would you like the details?';
    } else if (message.includes('reach')) {
        return 'I\'d love to hear from you! Check the contact section or ask me directly.';
    }
    return 'That\'s a good question! Can you provide more details about what you\'d like to know?';
}

function generateWhatResponse(message) {
    if (message.includes('technology') || message.includes('tech')) {
        return 'I work with Python, JavaScript, Arduino, TensorFlow, and many more technologies! What interests you most?';
    } else if (message.includes('work') || message.includes('project')) {
        return 'I\'ve worked on AI/ML projects and IoT systems. Would you like details about any specific project?';
    }
    return 'That\'s an interesting question! Tell me more about what you\'d like to know.';
}

function generateWhyResponse(message) {
    if (message.includes('engineer')) {
        return 'I\'m an ECE student because I\'m passionate about combining hardware and software to create intelligent systems!';
    }
    return 'Great motivation question! I love what I do because it creates real-world impact.';
}

function generateWhenResponse(message) {
    return 'Great timing! Feel free to reach out whenever you have questions. I\'m always available!';
}

function showQuickReplies(lastMessage) {
    const container = document.getElementById('chatbot-messages');
    
    // Determine quick replies based on context
    let quickReplies = [];
    
    if (lastMessage.toLowerCase().includes('projects')) {
        quickReplies = ['Tell me about ML projects', 'Tell me about IoT projects', 'Show all projects'];
    } else if (lastMessage.toLowerCase().includes('skills')) {
        quickReplies = ['How good are you?', 'What technologies?', 'Any certifications?'];
    } else if (lastMessage.toLowerCase().includes('contact')) {
        quickReplies = ['LinkedIn profile', 'GitHub profile', 'Back to home'];
    } else if (conversationHistory.length % 3 === 0) {
        quickReplies = ['Tell me more', 'What else?', 'Ask anything'];
    }
    
    if (quickReplies.length > 0) {
        displayQuickReplies(quickReplies);
    }
}

function displayQuickReplies(replies) {
    const container = document.getElementById('chatbot-messages');
    
    const quickReplyDiv = document.createElement('div');
    quickReplyDiv.className = 'quick-replies';
    
    replies.forEach(reply => {
        const button = document.createElement('button');
        button.className = 'quick-reply-btn';
        button.textContent = reply;
        button.onclick = () => {
            // Remove quick replies
            const container = document.getElementById('chatbot-messages');
            const lastChild = container.lastChild;
            if (lastChild && lastChild.className === 'quick-replies') {
                lastChild.remove();
            }
            
            // Send the reply
            const input = document.getElementById('chat-input');
            input.value = reply;
            sendMessage();
        };
        quickReplyDiv.appendChild(button);
    });
    
    container.appendChild(quickReplyDiv);
    container.scrollTop = container.scrollHeight;
}

function clearConversationHistory() {
    conversationHistory = [];
}

// Allow sending message with Enter key
document.addEventListener('DOMContentLoaded', () => {
    const chatInput = document.getElementById('chat-input');
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    // Display welcome message
    setTimeout(() => {
        displayMessage('Hi! 👋 I\'m your AI assistant. Ask me anything about Sriram\'s projects, skills, or experience!', 'bot');
    }, 100);
});
