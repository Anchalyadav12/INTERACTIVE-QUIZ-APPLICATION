function sendMessage() {
    const input = document.getElementById("message-input");
    const message = input.value.trim();
    const chatBox = document.getElementById("chat-box");

    if (message !== "") {
        const messageElement = document.createElement("div");
        messageElement.classList.add("message");
        messageElement.textContent = message;
        chatBox.appendChild(messageElement);

        input.value = "";
        chatBox.scrollTop = chatBox.scrollHeight;
    }
}