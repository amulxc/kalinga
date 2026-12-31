"use client";

import Script from "next/script";

/*
 * Meritto MIO AI chatbot ("Mio Guide - Kalinga University Raipur" embed).
 * The loader injects the chat widget into the .mio_iframe_id container.
 */
const MIO_SRC = "https://821.in1.teams.mymio.ai/api/teams/9ddc4191c3e348e2bf596e731be6cfce";

export default function NPFChatbot() {
  return (
    <>
      {/* Keep the injected widget above the sticky bottom bar / other fixed elements */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .mio_iframe_id,
            [class*="mio_iframe"],
            [id*="mio_iframe"],
            iframe[src*="mymio.ai"] {
              z-index: 2147483647 !important;
            }
          `,
        }}
      />
      <div className="mio_iframe_id" style={{ display: "none" }}></div>
      <Script id="mio-ai-chatbot-script" strategy="afterInteractive" src={MIO_SRC} />
    </>
  );
}
