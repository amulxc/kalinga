"use client";

import Script from "next/script";

/*
 * Meritto (NPF) chatbot.
 *
 * Currently using the classic "Niaa" chatbot (bot 83d92d42...). The newer AI agent
 * (4763de4ad8644825a87bf95197289cd6, loader on 952l3jx2nj.in1.agent.mymio.ai) returns an
 * empty script from Meritto's side, so nothing renders. To switch back once Meritto
 * re-activates it, restore the AI-agent version of this file from git history
 * (commit before "switch to classic Meritto chatbot").
 */
const BOT_ID = "83d92d42d8cc4c839d761d929fc3211c";
const BOT_SRC = `https://chatbot.in1.nopaperforms.com/en-gb/backend/bots/niaachtbtscpt.js/6426019081578b6b/${BOT_ID}`;

export default function NPFChatbot() {
  return (
    <>
      <div className="npf_chatbots" data-w={BOT_ID} style={{ display: "none" }}></div>
      <Script id="npf-chatbot-script" strategy="afterInteractive" src={BOT_SRC} />
    </>
  );
}
