"use client";

import { createContext, useContext, useState, useCallback } from "react";

const ChatbotContext = createContext();

// Opens the Meritto MIO widget (NPFChatbot.jsx) by pressing its own launcher
// button. The launcher also closes an open chat, so it is left alone then. It
// is added a moment after the page loads; keep trying for 10 seconds.
function openMioWidget(triesLeft = 40) {
    if (document.querySelector(".mio_iframe_id.npf_chatbot_outer")) return;
    const launcher = document.getElementById("__eechatIcon");
    if (launcher) launcher.click();
    else if (triesLeft > 0) setTimeout(() => openMioWidget(triesLeft - 1), 250);
}

export function ChatbotProvider({ children }) {
    const [isOpen, setIsOpen] = useState(false);

    const toggleChat = useCallback(() => {
        setIsOpen((prev) => !prev);
    }, []);

    const openChat = useCallback(() => {
        setIsOpen(true);
        openMioWidget();
    }, []);

    const closeChat = useCallback(() => {
        setIsOpen(false);
    }, []);

    return (
        <ChatbotContext.Provider value={{ isOpen, toggleChat, openChat, closeChat }}>
            {children}
        </ChatbotContext.Provider>
    );
}

export function useChatbot() {
    const context = useContext(ChatbotContext);
    if (!context) {
        throw new Error("useChatbot must be used within a ChatbotProvider");
    }
    return context;
}
