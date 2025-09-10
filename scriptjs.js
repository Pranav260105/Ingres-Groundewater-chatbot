// Sample data for demonstration
const sampleData = {
    pune: {
        level: 8.5,
        quality: 'Good',
        trend: 'Declining',
        blocks: 14,
        criticalBlocks: 3,
        lastUpdated: '2024-01-15',
        historicalData: [10.2, 9.8, 9.3, 8.9, 8.5]
    },
    maharashtra: {
        averageLevel: 11.2,
        totalWells: 5432,
        criticalBlocks: 42,
        safeBlocks: 156,
        overExploited: 28
    }
};

let currentLanguage = 'en';

const translations = {
    en: { welcome: "How can I help you with groundwater data today?", processing: "Fetching groundwater data..." },
    hi: { welcome: "मैं आज भूजल डेटा में आपकी कैसे मदद कर सकता हूं?", processing: "भूजल डेटा प्राप्त कर रहे हैं..." },
    mr: { welcome: "मी आज भूजल डेटामध्ये तुमची कशी मदत करू शकतो?", processing: "भूजल डेटा मिळवत आहे..." },
    ta: { welcome: "நிலத்தடி நீர் தரவுகளில் இன்று நான் உங்களுக்கு எவ்வாறு உதவ முடியும்?", processing: "நிலத்தடி நீர் தரவு பெறுகிறது..." }
};

// Functions
function setLanguage(lang) {
    currentLanguage = lang;
    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    addBotMessage(translations[lang].welcome);
}

function handleKeyPress(event) {
    if (event.key === 'Enter') sendMessage();
}

function sendMessage() {
    const input = document.getElementById('userInput');
    const message = input.value.trim();
    if (message === '') return;
    addUserMessage(message);
    input.value = '';
    showTypingIndicator();
    setTimeout(() => {
        removeTypingIndicator();
        generateBotResponse(message);
    }, 1500);
}

function sendSuggestedQuery(query) {
    document.getElementById('userInput').value = query;
    sendMessage();
}

function addUserMessage(message) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user';
    messageDiv.innerHTML = `<div class="message-content"><p>${message}</p></div>`;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addBotMessage(content) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot';
    messageDiv.innerHTML = `<div class="message-content">${content}</div>`;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
    const chatMessages = document.getElementById('chatMessages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = `<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>`;
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) indicator.remove();
}

function generateBotResponse(message) {
    const lowerMessage = message.toLowerCase();
    if (lowerMessage.includes('pune')) {
        const data = sampleData.pune;
        const response = `
            <p>📍 <strong>Groundwater Status for Pune District</strong></p>
            <div class="data-card">
                <h3>Current Assessment (${data.lastUpdated})</h3>
                <div class="data-grid">
                    <div class="data-item"><label>Average Water Level</label><div class="value">${data.level} m</div></div>
                    <div class="data-item"><label>Water Quality</label><div class="value">${data.quality}</div></div>
                    <div class="data-item"><label>Total Blocks</label><div class="value">${data.blocks}</div></div>
                    <div class="data-item"><label>Critical Blocks</label><div class="value">${data.criticalBlocks}</div></div>
                </div>
            </div>
            <div class="chart-container">
                <h4 style="margin-bottom: 10px;">5-Year Trend (Water Level in meters)</h4>
                <div class="chart">
                    ${data.historicalData.map((val, i) => `<div class="bar" style="height: ${val * 10}px"><span class="bar-label">${2020 + i}</span></div>`).join('')}
                </div>
            </div>
            <p style="margin-top: 15px;">⚠️ <strong>Alert:</strong> Water levels show a declining trend. Consider water conservation measures in critical blocks.</p>
        `;
        addBotMessage(response);
    } else if (lowerMessage.includes('maharashtra')) {
        const data = sampleData.maharashtra;
        const response = `
            <p>📊 <strong>Maharashtra State Groundwater Overview</strong></p>
            <div class="data-card">
                <h3>Statewide Statistics</h3>
                <div class="data-grid">
                    <div class="data-item"><label>Average Level</label><div class="value">${data.averageLevel} m</div></div>
                    <div class="data-item"><label>Monitoring Wells</label><div class="value">${data.totalWells}</div></div>
                    <div class="data-item"><label>Safe Blocks</label><div class="value">${data.safeBlocks}</div></div>
                    <div class="data-item"><label>Critical Blocks</label><div class="value">${data.criticalBlocks}</div></div>
                </div>
            </div>
            <p style="margin-top: 15px;">📈 The state has ${data.overExploited} over-exploited blocks requiring immediate attention.</p>
        `;
        addBotMessage(response);
    } else {
        addBotMessage(`<p>I can help you with groundwater data for any location in India. Try asking about:</p>
        <ul><li>District or state groundwater levels</li><li>Historical trends</li><li>Water quality parameters</li></ul>`);
    }
}

// Suggestions shuffle
const suggestions = [
    { text: "📊 Groundwater trend in UP", query: "Show groundwater trend in Uttar Pradesh since 2010" },
    { text: "📍 Pune groundwater status", query: "Show groundwater status of Pune" },
    { text: "📊 Maharashtra trends", query: "Water level trends in Maharashtra" },
    { text: "⚠️ Critical blocks", query: "Critical groundwater blocks near me" },
    { text: "🧪 Nitrate contamination (Rajasthan)", query: "Show nitrate contamination areas in Rajasthan" },
    { text: "🌧️ Seasonal variation in Gujarat", query: "Compare pre-monsoon and post-monsoon water levels in Gujarat" },
    { text: "⚠️ Critical groundwater blocks", query: "List all critical groundwater blocks in India" }
    
];

function displayRandomSuggestions() {
    const shuffled = suggestions.sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, Math.floor(Math.random() * 2) + 3);
    const container = document.getElementById('suggestedQueries');
    container.innerHTML = "";
    selected.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("suggestion");
        div.innerText = item.text;
        div.onclick = () => sendSuggestedQuery(item.query);
        container.appendChild(div);
    });
}

// Call on page load
document.addEventListener('DOMContentLoaded', displayRandomSuggestions);





