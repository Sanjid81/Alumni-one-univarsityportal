/**
 * @typedef {object} StatusBannerProps
 * @property {StatusBannerItem[]} items
 */

import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Hourglass,
  Info,
} from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";

const iconMap = {
  approval: {
    // Figma SVG for "Your Pack: Premium" (e.g. Shield/Badge icon)
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clip-path="url(#clip0_550_7424)">
          <path
            d="M9 16.5C11.071 16.5 12.9461 15.6605 14.3033 14.3033C15.6605 12.9461 16.5 11.071 16.5 9C16.5 6.92895 15.6605 5.05395 14.3033 3.6967C12.9461 2.33947 11.071 1.5 9 1.5C6.92895 1.5 5.05395 2.33947 3.6967 3.6967C2.33947 5.05395 1.5 6.92895 1.5 9C1.5 11.071 2.33947 12.9461 3.6967 14.3033C5.05395 15.6605 6.92895 16.5 9 16.5Z"
            fill="#0C9240"
            stroke="#0C9240"
            stroke-width="1.125"
          />
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M9 4.125C9.51776 4.125 9.9375 4.54474 9.9375 5.0625C9.9375 5.58026 9.51776 6 9 6C8.48224 6 8.0625 5.58026 8.0625 5.0625C8.0625 4.54474 8.48224 4.125 9 4.125Z"
            fill="white"
          />
          <path
            d="M9.1875 12.75V7.5H8.8125H8.4375"
            stroke="white"
            stroke-width="1.125"
          />
          <path d="M7.875 12.75H10.5" stroke="white" stroke-width="1.125" />
        </g>
        <defs>
          <clipPath id="clip0_550_7424">
            <rect width="18" height="18" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
    color: "text-accent-green",
    bg: "bg-icon-bg-green",
  },
  import: {
    // Figma SVG for "Payment Due" (e.g. Credit Card/Hourglass/Receipt icon)
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M6.89355 4.78912L11.7245 2L13.3388 4.79612L6.89355 4.78912Z"
          stroke="#8A38F5"
          stroke-width="1.86667"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M2 5.50005C2 5.11344 2.3134 4.80005 2.7 4.80005H15.3C15.6866 4.80005 16 5.11344 16 5.50005V15.3C16 15.6867 15.6866 16 15.3 16H2.7C2.3134 16 2 15.6867 2 15.3V5.50005Z"
          fill="#8A38F5"
          stroke="#8A38F5"
          stroke-width="1.86667"
          stroke-linejoin="round"
        />
        <path
          d="M12.9371 12.1499H15.9996V8.6499H12.9371C11.9223 8.6499 11.0996 9.43341 11.0996 10.3999C11.0996 11.3664 11.9223 12.1499 12.9371 12.1499Z"
          fill="white"
          stroke="white"
          stroke-width="1.86667"
          stroke-linejoin="round"
        />
        <path
          d="M16 6.375V14.775"
          stroke="#8A38F5"
          stroke-width="1.86667"
          stroke-linecap="round"
        />
      </svg>
    ),
    color: "text-accent-purple",
    bg: "bg-icon-bg-purple",
  },
  health: {
    // Figma SVG for "Total Paid" (e.g. Wallet/Coins/Success icon)
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M9 16.5C11.071 16.5 12.9461 15.6605 14.3033 14.3033C15.6605 12.9461 16.5 11.071 16.5 9C16.5 6.92895 15.6605 5.05395 14.3033 3.6967C12.9461 2.33947 11.071 1.5 9 1.5C6.92895 1.5 5.05395 2.33947 3.6967 3.6967C2.33947 5.05395 1.5 6.92895 1.5 9C1.5 11.071 2.33947 12.9461 3.6967 14.3033C5.05395 15.6605 6.92895 16.5 9 16.5Z"
          fill="#0C9240"
          stroke="#0C9240"
          stroke-width="1.125"
        />
        <path
          d="M6 9L8.25 11.25L12.75 6.75"
          stroke="white"
          stroke-width="1.125"
        />
      </svg>
    ),
    color: "text-accent-green",
    bg: "bg-icon-bg-green",
  },
  events: {
    // Figma SVG for "Due Date" (e.g. Calendar/Clock icon)
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M1.875 7.125H16.125V15C16.125 15.4142 15.7892 15.75 15.375 15.75H2.625C2.21079 15.75 1.875 15.4142 1.875 15V7.125Z"
          fill="#4B5AF5"
          stroke="#4B5AF5"
          stroke-width="1.125"
        />
        <path
          d="M1.875 3.375C1.875 2.96079 2.21079 2.625 2.625 2.625H15.375C15.7892 2.625 16.125 2.96079 16.125 3.375V7.125H1.875V3.375Z"
          stroke="#4B5AF5"
          stroke-width="1.125"
        />
        <path d="M6 1.5V4.5" stroke="#4B5AF5" stroke-width="1.125" />
        <path d="M12 1.5V4.5" stroke="#4B5AF5" stroke-width="1.125" />
        <path d="M10.5 12.75H12.75" stroke="white" stroke-width="1.125" />
        <path d="M5.25 12.75H7.5" stroke="white" stroke-width="1.125" />
        <path d="M10.5 9.75H12.75" stroke="white" stroke-width="1.125" />
        <path d="M5.25 9.75H7.5" stroke="white" stroke-width="1.125" />
      </svg>
    ),
    color: "text-accent-blue",
    bg: "bg-icon-bg-blue",
  },
};

function BannerItemContent({ item, config }) {
  const isDownloadInvoice = item.description === "Download Invoice";

  // Check if the icon is a Figma-exported SVG (width="48" or has a 48px viewbox)
  const isFigmaIcon =
    config?.icon?.props &&
    (config.icon.props.width === "48" ||
      config.icon.props.viewBox === "0 0 48 48");

  return (
    <>
      {isFigmaIcon ? (
        <div className="flex shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105">
          {config.icon}
        </div>
      ) : (
        <div
          className={cn(
            " shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105",
            config.bg,
            config.color,
          )}
        >
          {config.icon}
        </div>
      )}
      <div className="flex min-w-0 flex-col gap-0.5">
        <p className="text-body-2 font-semibold text-gray-10">{item.title}</p>
        {item.description && (
          <p
            className={cn(
              "text-body-3",
              isDownloadInvoice
                ? "underline text-accent-purple font-medium hover:text-accent-purple/80 transition-colors"
                : "text-gray-5",
            )}
          >
            {item.description}
          </p>
        )}
      </div>
    </>
  );
}

export function StatusBanner({ items }) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-border bg-white p-3 xl:flex-row xl:items-center xl:justify-between">
      <div className="grid grid-cols-1 divide-y divide-border/60 sm:grid-cols-2 sm:divide-y-0 xl:grid-cols-4 xl:divide-x xl:divide-y-0 xl:flex-1">
        {items.map((item) => {
          const config = iconMap[item.iconKey];
          return (
            <div
              key={item.id}
              className="flex min-w-0 flex-1 items-center py-2 xl:py-1"
            >
              {item.href ? (
                <Link
                  href={item.href}
                  className="flex min-w-0 flex-1 items-center gap-3.5 rounded-lg px-4 py-2.5 transition-all duration-300 hover:bg-surface group"
                >
                  <BannerItemContent item={item} config={config} />
                </Link>
              ) : (
                <div className="flex min-w-0 flex-1 items-center gap-3.5 px-4 py-2.5">
                  <BannerItemContent item={item} config={config} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* <div className="px-4 py-2 xl:py-1 shrink-0 self-center xl:self-auto">
                <ButtonLink href="/financials" variant="secondary" className="w-full sm:w-auto hover:bg-neutral-grey hover:border-gray-300 transition-colors">
                    Make Payment
                    <ArrowRight className="size-4" strokeWidth={2}/>
                </ButtonLink>
            </div> */}
    </div>
  );
}
