import { askGemini } from "./gemini.js";

const chatDiv = document.getElementById("chat");
const input = document.getElementById("userInput");

function addMessage(text, isUser) {
  const div = document.createElement("div");
  div.className = isUser ? "flex justify-end" : "flex justify-start";

  // Preserve line breaks for Shloks
  const formattedText = text.replace(/\n/g, '<br>');

  div.innerHTML = `
    <div class="inline-block px-4 py-2 rounded-xl max-w-[80%] my-1
      ${isUser ? 'bg-blue-600 text-white shadow-sm' : 'bg-gray-200 text-gray-800 shadow-sm'}">
      ${formattedText}
    </div>
  `;

  chatDiv.appendChild(div);
  chatDiv.scrollTop = chatDiv.scrollHeight;
  return div;
}

async function sendMessage() {
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, true);
  input.value = "";

  const loadingMsg = addMessage("श्री कृष्ण सदा सहायते...", false);

  try {
    const reply = await askGemini(text);
    loadingMsg.remove(); 
    addMessage(reply, false);
  } catch (err) {
    loadingMsg.remove();
    if (err.message === "QUOTA_EXCEEDED") {
      addMessage("क्षमा करें, वर्तमान में बहुत अधिक अनुरोध हो रहे हैं। कृपया 30 सेकंड बाद पुनः प्रयास करें।", false);
    } else {
      addMessage("तकनीकी समस्या! कृपया अपना इंटरनेट या API Key जांचें।", false);
    }
  }
}

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

window.sendMessage = sendMessage;