"use client";

import { useState } from "react";
import Link from "next/link";
import { Brain, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div className="md:hidden">
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleMenu}
        className="text-white hover:bg-white/10"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </Button>

      {isOpen && (
        <div className="fixed inset-0 top-[72px] z-50 bg-[#050505] animate-in fade-in slide-in-from-top-4 duration-300">
          <nav className="flex flex-col p-6 gap-6">
            <Link 
              href="#features" 
              className="text-2xl font-bold text-white/70 hover:text-white transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Features
            </Link>
            <Link 
              href="#how-it-works" 
              className="text-2xl font-bold text-white/70 hover:text-white transition-colors"
              onClick={() => setIsOpen(false)}
            >
              How it Works
            </Link>
            <Link 
              href="/resources" 
              className="text-2xl font-bold text-white/70 hover:text-white transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Resources
            </Link>
            <div className="h-px bg-white/10 my-4" />
            <Link 
              href="/login" 
              className="text-xl font-medium text-white/70 hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              Sign In
            </Link>
            <Button className="w-full rounded-2xl h-14 text-lg font-bold bg-primary text-white" asChild>
              <Link href="/register" onClick={() => setIsOpen(false)}>Get Started</Link>
            </Button>
          </nav>
        </div>
      )}
    </div>
  );
}
