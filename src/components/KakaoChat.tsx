"use client";

import { useEffect } from "react";

export default function KakaoChat() {
  const channelId = process.env.NEXT_PUBLIC_KAKAO_CHANNEL_ID;

  useEffect(() => {
    if (!channelId) return;

    const script = document.createElement("script");
    script.src = "https://developers.kakao.com/sdk/js/kakao.min.js";
    script.async = true;
    script.onload = () => {
      const w = window as unknown as Record<string, unknown>;
      const Kakao = w.Kakao as { init: (key: string) => void; isInitialized: () => boolean; Channel: { createChatButton: (opts: Record<string, string>) => void } } | undefined;
      if (Kakao && !Kakao.isInitialized()) {
        Kakao.init(process.env.NEXT_PUBLIC_KAKAO_JS_KEY || "");
      }
      if (Kakao) {
        Kakao.Channel.createChatButton({
          container: "#kakao-talk-channel-chat-button",
          channelPublicId: channelId,
        });
      }
    };
    document.head.appendChild(script);
  }, [channelId]);

  if (!channelId) return null;

  return (
    <div id="kakao-talk-channel-chat-button" className="fixed bottom-6 right-6 z-50" />
  );
}
