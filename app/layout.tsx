import type { Metadata } from "next";
import "./globals.css";
import CustomCursor from "@/components/custom-cursor";
import ChatBot from "@/components/chatbot";
import AudioWidget from "@/components/audio-widget";
import CommandPalette from "@/components/command-palette";
import KeyboardShortcuts from "@/components/keyboard-shortcuts";

export const metadata: Metadata = {
  title: "The Rise of AI",
  description: "Editorial Tech AI Portal",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CustomCursor />
        <ChatBot />
        <AudioWidget />
        <CommandPalette />
        <KeyboardShortcuts />
        {children}
      </body>
    </html>
  );
}
