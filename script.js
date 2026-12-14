const API_URL = "YOUR_CLOUDFLARE_WORKER_URL";

const input = document.getElementById("message");
const chat = document.getElementById("chat");
const send = document.getElementById("send");
const statusText = document.getElementById("status");

async function sendMessage() {
  const message = input.value.trim();

  if (!message || send.disabled) return;

  const user = document.createElement("div");
  user.className = "user";
  user.textContent = message;
  chat.appendChild(user);

  input.value = "";
  send.disabled = true;
  statusText.textContent = "SAFA AI is thinking...";

  const bot = document.createElement("div");
  bot.className = "bot";
  bot.textContent = "অপেক্ষা করুন...";
  chat.appendChild(bot);

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: message
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "API Error");
    }

    bot.textContent = data.reply;
    statusText.textContent = "";

  } catch (error) {
    bot.textContent =
      "দুঃখিত! SAFA AI সংযোগে সমস্যা হয়েছে।";
    statusText.textContent = error.message;

  } finally {
    send.disabled = false;
    input.focus();
  }
}

send.addEventListener("click", sendMessage);

input.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    sendMessage();
  }
});
