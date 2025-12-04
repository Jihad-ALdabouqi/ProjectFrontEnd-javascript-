const API_KEY = "AIzaSyAgR42gZDSUo0cbsU7NeDNoIUkllFUVzMk";

async function sendToGemini(message) {
  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" + API_KEY,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: message }] }]
      })
    }
  );

  const data = await response.json();

  console.log(data);

  if (!data.candidates) {
    return " API Error: تأكد أن المفتاح صحيح وأن الموديل متاح.";
  }

  let reply = data.candidates[0].content.parts[0].text;

  return reply;
}

function addMessage(sender, text, cls) {
  const chat = document.getElementById("chat");
  
  chat.innerHTML += `
    <div class="msg ${cls}">
      <div class="sender">${sender}</div>
      <div class="text">${text}</div>
    </div>
  `;

  chat.scrollTop = chat.scrollHeight;
}

document.getElementById("sendBtn").onclick = async () => {
  const input = document.getElementById("inputBox");
  const text = input.value.trim();
  if (!text) return;

  addMessage("You", text, "user");
  input.value = "";

  const reply = await sendToGemini(text);
  addMessage("Bot", reply, "bot");
};
