"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import { cn } from "@/lib/cn";

/**
 * @typedef {"primary" | "secondary" | "ghost"} ButtonVariant
 */

/**
 * @typedef {object} ButtonProps
 * @property {ButtonVariant} [variant]
 * @property {import('react').ReactNode} children
 */

/**
 * @typedef {object} ButtonLinkProps
 * @property {string} href
 * @property {ButtonVariant} [variant]
 * @property {string} [className]
 * @property {import('react').ReactNode} children
 */

/**
 * @typedef {object} SplitButtonItem
 * @property {string} label
 * @property {import('react').ReactNode} [icon]
 * @property {() => void} onClick
 */

/**
 * @typedef {object} SplitButtonProps
 * @property {string} label
 * @property {string} [href]
 * @property {() => void} [onPrimaryClick]
 * @property {SplitButtonItem[]} [items]
 * @property {string} [className]
 */

function buttonClassName(variant, className) {
    return cn(
        "inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-md px-3 py-2 sm:px-4 sm:py-3 text-body-2 sm:text-button-1 text-nowrap transition-colors cursor-pointer",
        variant === "primary" && "bg-gray-10 text-white hover:bg-gray-10/90",
        variant === "secondary" && "border border-border bg-surface text-gray-10 hover:bg-neutral-grey",
        variant === "ghost" && "border border-border bg-surface text-gray-10 hover:bg-neutral-grey",
        className
    );
}

export function Button({ variant = "primary", className, children, onClick, ...props }) {
    const handleDefaultClick = (e) => {
        if (typeof window !== "undefined") {
            const buttonText = e.currentTarget.textContent?.trim() || "Button";
            Swal.fire({ title: "Clicked!", text: `You clicked: ${buttonText}`, icon: "info", timer: 1500, showConfirmButton: false });
        }
    };

    return (
        <button type="button" className={buttonClassName(variant, className)} onClick={onClick || handleDefaultClick} {...props}>
            {children}
        </button>
    );
}

export function ButtonLink({ href, variant = "primary", className, children }) {
    return (
        <Link href={href} className={buttonClassName(variant, className)}>
            {children}
        </Link>
    );
}

export function SplitButton({ label, href, onPrimaryClick, items, className }) {
    const [isOpen, setIsOpen] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        if (!isOpen) return;
        const handler = (e) => {
            if (ref.current && !ref.current.contains(e.target)) setIsOpen(false);
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, [isOpen]);

    const handleDefaultPrimaryClick = () => {
        if (typeof window !== "undefined") {
            Swal.fire({ title: "Clicked!", text: `You clicked: ${label}`, icon: "info", timer: 1500, showConfirmButton: false });
        }
    };

    return (
        <div ref={ref} className={cn("relative inline-flex items-stretch overflow-visible rounded-md bg-gray-10 shrink-0 w-fit", className)}>
            {/* Primary label button */}
            {href ? (
                <Link href={href} className="px-3 py-2 sm:px-4 sm:py-3 text-body-2 sm:text-button-1 text-white hover:bg-gray-10/90 text-nowrap rounded-l-md">
                    {label}
                </Link>
            ) : (
                <button
                    type="button"
                    onClick={items && items.length > 0 ? () => setIsOpen((v) => !v) : (onPrimaryClick || handleDefaultPrimaryClick)}
                    className="px-3 py-2 sm:px-4 sm:py-3 text-body-2 sm:text-button-1 text-white hover:bg-gray-10/90 text-nowrap cursor-pointer rounded-l-md"
                >
                    {label}
                </button>
            )}

            {/* Divider */}
            <div className="w-px self-stretch bg-gray-5/60" aria-hidden />

            {/* Chevron toggle */}
            <button
                type="button"
                onClick={() => setIsOpen((v) => !v)}
                className="flex items-center justify-center px-2 py-2 sm:px-3 sm:py-3 text-white hover:bg-gray-10/90 cursor-pointer rounded-r-md"
                aria-label={`${label} options`}
                aria-expanded={isOpen}
            >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
                    <path d="M4.5 7.5L9 12L13.5 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>

            {/* Dropdown menu */}
            {isOpen && items && items.length > 0 && (
                <div className="absolute right-0 top-full z-30 mt-1.5 min-w-[180px] rounded-md border border-border bg-white p-1 shadow-menu">
                    {items.map((item, idx) => (
                        <button
                            key={idx}
                            type="button"
                            onClick={() => { setIsOpen(false); item.onClick?.(); }}
                            className="flex w-full items-center gap-2.5 rounded-sm px-3 py-2 text-left text-body-2 text-gray-10 hover:bg-surface cursor-pointer"
                        >
                            {item.icon && <span className="text-gray-5 shrink-0">{item.icon}</span>}
                            {item.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
