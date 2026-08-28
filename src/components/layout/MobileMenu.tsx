"use client";

import { motion } from "framer-motion";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { staggerContainerVariants, staggerItemVariants } from "@/components/ui/RevealOnScroll";

interface MobileMenuProps {
  activeId: string;
  onNavigate: (id: string) => void;
}

export default function MobileMenu({ activeId, onNavigate }: MobileMenuProps) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="md:hidden glass-nav border-t-0 overflow-hidden"
    >
      <motion.ul
        variants={staggerContainerVariants(0.06)}
        initial="hidden"
        animate="visible"
        className="px-6 py-4 flex flex-col gap-1"
      >
        {NAV_LINKS.map((link) => (
          <motion.li key={link.id} variants={staggerItemVariants}>
            <button
              onClick={() => onNavigate(link.id)}
              className={cn(
                "w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors cursor-pointer",
                activeId === link.id ? "text-foreground bg-white/[0.06]" : "text-muted"
              )}
            >
              {link.label}
            </button>
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  );
}
