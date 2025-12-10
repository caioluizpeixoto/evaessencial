
"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function WelcomeModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Open the modal after a short delay to ensure the page is rendered
    // and to create a gentle welcome effect.
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px] rounded-lg">
        <DialogHeader>
          <DialogTitle className="text-center text-3xl font-headline text-foreground">
            Seja Bem-Vinda!
          </DialogTitle>
        </DialogHeader>
        <div className="pt-4">
          <Button
            onClick={() => setIsOpen(false)}
            className="w-full uppercase"
            size="lg"
          >
            Entrar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
