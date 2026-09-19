"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { motion, reducedMotion } from "../../lib/motion";

export default function MagneticLink({ href, className, children }) {
  const wrapper = useRef(null);

  useEffect(() => {
    if (reducedMotion() || window.matchMedia("(pointer: coarse)").matches)
      return;
    const node = wrapper.current;
    const moveX = gsap.quickTo(node, "x", {
      duration: motion.micro * 1.8,
      ease: motion.ease,
    });
    const moveY = gsap.quickTo(node, "y", {
      duration: motion.micro * 1.8,
      ease: motion.ease,
    });
    const onMove = (event) => {
      const rect = node.getBoundingClientRect();
      moveX(((event.clientX - rect.left) / rect.width - 0.5) * 14);
      moveY(((event.clientY - rect.top) / rect.height - 0.5) * 10);
    };
    const onLeave = () => {
      moveX(0);
      moveY(0);
    };
    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", onLeave);
    return () => {
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(node);
    };
  }, []);

  return (
    <span className="magnetic-wrap" ref={wrapper}>
      <Link href={href} className={className}>
        {children}
      </Link>
    </span>
  );
}
