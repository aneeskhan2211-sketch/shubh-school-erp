import { Button } from "@/components/ui/button";
import { useAppStore } from "@/store/useAppStore";
import { useNavigate } from "@tanstack/react-router";
import { Crown, Lock } from "lucide-react";
import type React from "react";

/**
 * PaidFeatureGate — wraps any interactive element (button, trigger, etc.).
 *
 * For FREE users:
 *  - The child element is rendered visually (visible but intercepted).
 *  - All clicks are intercepted and user is redirected to /upgrade.
 *  - An optional lock indicator is shown when `showLockBadge` is true.
 *
 * For PRO users:
 *  - Children render and behave normally.
 */
interface PaidFeatureGateProps {
  children: React.ReactNode;
  /** Show a small lock / PRO badge overlay on the child element */
  showLockBadge?: boolean;
  /** Additional class for the wrapper span */
  className?: string;
  /** data-ocid forwarded to the gate wrapper */
  "data-ocid"?: string;
}

export function PaidFeatureGate({
  children,
  showLockBadge = false,
  className,
  "data-ocid": ocid,
}: PaidFeatureGateProps) {
  const navigate = useNavigate();
  const userPlan = useAppStore((s) => s.userPlan);
  const isPaid = userPlan === "paid";

  if (isPaid) {
    // PRO user — render children as-is
    return <>{children}</>;
  }

  // FREE user — intercept clicks
  return (
    <button
      type="button"
      className={`relative inline-flex bg-transparent border-0 p-0 m-0 cursor-pointer ${className ?? ""}`}
      data-ocid={ocid}
      onClick={(e) => {
        e.stopPropagation();
        e.preventDefault();
        navigate({ to: "/upgrade" });
      }}
      aria-label="Upgrade to Pro to unlock this feature"
    >
      {/* Render children with reduced opacity to signal locked state */}
      <span className="pointer-events-none opacity-70 select-none">
        {children}
      </span>
      {showLockBadge && (
        <span
          className="absolute -top-1.5 -right-1.5 flex items-center gap-0.5 rounded-full bg-accent text-accent-foreground text-[9px] font-bold px-1 py-0.5 leading-none shadow"
          aria-hidden
        >
          <Lock className="size-2" />
          PRO
        </span>
      )}
    </button>
  );
}

/**
 * UpgradePrompt — inline CTA for empty/gated sections.
 * Use inside a page area that's fully behind the paywall.
 */
export function UpgradePrompt({ feature }: { feature: string }) {
  const navigate = useNavigate();
  return (
    <div
      className="flex flex-col items-center justify-center gap-4 py-16 px-6 text-center"
      data-ocid="upgrade.prompt"
    >
      <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10">
        <Crown className="size-7 text-primary" />
      </div>
      <div className="space-y-1.5">
        <h3 className="font-display text-lg font-bold text-foreground">
          {feature} requires Pro
        </h3>
        <p className="text-sm text-muted-foreground max-w-xs">
          Upgrade your plan to unlock full access to {feature} and all other
          premium features.
        </p>
      </div>
      <Button
        onClick={() => navigate({ to: "/upgrade" })}
        data-ocid="upgrade.prompt_button"
        className="font-semibold"
      >
        <Zap className="size-4 mr-2" />
        Upgrade to Pro
      </Button>
    </div>
  );
}

// Zap import for UpgradePrompt
import { Zap } from "lucide-react";
