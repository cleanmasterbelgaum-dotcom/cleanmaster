"use client";

import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";

// Subtle fade-up on scroll. Used only below the fold so it never delays the hero (LCP).
export default function Reveal({ children, delay = 0, className, as = "div" }) {
  const reduce = useReducedMotion();
  const Tag = m[as] || m.div;
  return (
    <LazyMotion features={domAnimation} strict>
      <Tag
        className={className}
        initial={reduce ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -60px 0px" }}
        transition={{ duration: 0.45, ease: "easeOut", delay }}
      >
        {children}
      </Tag>
    </LazyMotion>
  );
}
