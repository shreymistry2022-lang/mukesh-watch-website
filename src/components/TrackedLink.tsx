"use client";

import { trackEvent } from "@/lib/analytics";

interface TrackedAnchorProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  eventName: "phone_click" | "whatsapp_click" | "directions_click";
  eventLocation: string;
}

export function TrackedAnchor({
  eventName,
  eventLocation,
  onClick,
  children,
  ...rest
}: TrackedAnchorProps) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        trackEvent(eventName, { location: eventLocation });
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
