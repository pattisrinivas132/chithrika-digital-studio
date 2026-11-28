"use client";

import { useEffect, useRef } from "react";
import { siteConfig } from "@/data/site";
import { createWhatsAppUrl, isSafeWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppButton() {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const destination = siteConfig.contact.whatsappUrl;
  const hasSafeDestination = isSafeWhatsAppUrl(destination);
  const href = hasSafeDestination
    ? createWhatsAppUrl(
        "Hi, I'm interested in Chithrika Digital Studio's photography and studio services.",
        destination,
      )
    : "";

  useEffect(() => {
    const footer = document.querySelector("footer");
    const button = buttonRef.current;
    if (!footer || !button) return;

    let frame = 0;
    const updatePosition = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const footerRect = footer.getBoundingClientRect();
        const footerVisible = footerRect.top < window.innerHeight && footerRect.bottom > 0;

        if (!footerVisible) {
          button.style.bottom = "";
          button.style.visibility = "";
          button.tabIndex = 0;
          button.removeAttribute("aria-hidden");
          return;
        }

        const gap = window.matchMedia("(min-width: 640px)").matches ? 24 : 20;
        button.style.bottom = `calc(${window.innerHeight - footerRect.bottom + gap}px + env(safe-area-inset-bottom))`;
        const buttonRect = button.getBoundingClientRect();
        const buttonVisible = buttonRect.top < window.innerHeight && buttonRect.bottom > 0;
        button.style.visibility = buttonVisible ? "visible" : "hidden";
        button.tabIndex = buttonVisible ? 0 : -1;
        button.setAttribute("aria-hidden", String(!buttonVisible));
        if (!buttonVisible && document.activeElement === button) button.blur();
      });
    };

    updatePosition();
    window.addEventListener("scroll", updatePosition, { passive: true });
    window.addEventListener("resize", updatePosition);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
    };
  }, []);

  if (!hasSafeDestination) return null;

  return (
    <a
      ref={buttonRef}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact Chithrika Digital Studio on WhatsApp"
      className="group fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-[calc(1.25rem+env(safe-area-inset-right))] z-[80] flex size-14 items-center justify-center rounded-full border-2 border-white bg-[#25D366] text-white shadow-xl ring-1 ring-charcoal/15 transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom))] sm:right-[calc(1.5rem+env(safe-area-inset-right))]"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7 fill-current">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.371s-1.04 1.016-1.04 2.479 1.065 2.875 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.626.711.226 1.358.194 1.87.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.437-9.884 9.888-9.884 2.64.001 5.12 1.03 6.984 2.896a9.82 9.82 0 0 1 2.89 6.99c-.003 5.45-4.438 9.884-9.889 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.334.157 11.89c0 2.096.547 4.142 1.588 5.946L.053 24l6.304-1.655a11.87 11.87 0 0 0 5.684 1.447h.005c6.554 0 11.89-5.333 11.893-11.888a11.82 11.82 0 0 0-3.475-8.416Z" />
      </svg>
      <span className="sr-only">WhatsApp</span>
      <span className="pointer-events-none absolute right-16 whitespace-nowrap bg-charcoal px-3 py-2 text-xs font-semibold text-ivory opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        Chat on WhatsApp
      </span>
    </a>
  );
}
