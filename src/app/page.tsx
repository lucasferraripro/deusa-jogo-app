"use client";

import { useState } from "react";
import { Home } from "@/components/deusa/Home";
import { Enfeiticar } from "@/components/deusa/Enfeiticar";
import { Desvendar } from "@/components/deusa/Desvendar";
import { Termometro } from "@/components/deusa/Termometro";
import { Checkmate } from "@/components/deusa/Checkmate";
import { ModoDeusa } from "@/components/deusa/ModoDeusa";
import { TragoAmorDeVolta } from "@/components/deusa/TragoAmorDeVolta";
import { Eye, Sparkles, Crown, Zap, Heart, BookOpen } from "lucide-react";

export default function DeusaDoJogo() {
  const [currentScreen, setCurrentScreen] = useState<string>("home");

  const renderScreen = () => {
    switch (currentScreen) {
      case "home":
        return <Home onNavigate={setCurrentScreen} />;
      case "enfeiticar":
        return <Enfeiticar onBack={() => setCurrentScreen("home")} />;
      case "desvendar":
        return <Desvendar onBack={() => setCurrentScreen("home")} />;
      case "termometro":
        return <Termometro onBack={() => setCurrentScreen("home")} />;
      case "checkmate":
        return <Checkmate onBack={() => setCurrentScreen("home")} />;
      case "modo-deusa":
        return <ModoDeusa onBack={() => setCurrentScreen("home")} />;
      case "trago-amor":
        return <TragoAmorDeVolta onBack={() => setCurrentScreen("home")} />;
      default:
        return <Home onNavigate={setCurrentScreen} />;
    }
  };

  const navItems = [
    { id: "home", label: "Home", icon: BookOpen },
    { id: "desvendar", label: "Desvendar", icon: Eye },
    { id: "enfeiticar", label: "Enfeitiçar", icon: Sparkles },
    { id: "modo-deusa", label: "Modo Deusa", icon: Crown },
    { id: "checkmate", label: "Checkmate", icon: Zap },
    { id: "termometro", label: "Termômetro", icon: Heart },
  ];

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <div className="flex-1">
        {renderScreen()}
      </div>

      {/* Bottom Navigation */}
      <nav className="bg-card border-t border-border backdrop-blur-sm">
        <div className="flex justify-around py-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentScreen(item.id)}
              className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
                currentScreen === item.id
                  ? "text-deusa-red"
                  : "text-muted-foreground hover:text-white"
              }`}
            >
              <item.icon className="w-6 h-6 mb-1" />
              <span className="text-xs">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}