const chatEl = document.getElementById("chat");
const questionInputEl = document.getElementById("questionInput");
const sendBtnEl = document.getElementById("sendBtn");

function appendMessage(role, text) {
    const msg = document.createElement("div");
    msg.classList.add("message", role === "user" ? "user" : "bot");

    const meta = document.createElement("div");
    meta.classList.add("message-meta");
    meta.textContent = role === "user" ? "You" : "Energy Expert";

    const body = document.createElement("div");
    body.textContent = text;

    msg.appendChild(meta);
    msg.appendChild(body);

    chatEl.appendChild(msg);
    chatEl.scrollTop = chatEl.scrollHeight;
}

sendBtnEl.addEventListener("click", () => {
    const question = questionInputEl.value.trim();
    if (!question) return;

    appendMessage("user", question);
    questionInputEl.value = "";
});

questionInputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendBtnEl.click();
    }
});
