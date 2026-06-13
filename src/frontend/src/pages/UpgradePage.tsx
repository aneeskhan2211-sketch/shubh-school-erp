import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useAppStore } from "@/store/useAppStore";
import { useNavigate } from "@tanstack/react-router";
import {
  Award,
  BarChart3,
  Check,
  Crown,
  Palette,
  Shield,
  Star,
  Users,
  Zap,
} from "lucide-react";

const FREE_FEATURES = [
  "Dashboard (view)",
  "Students list (view only)",
  "Staff list (view only)",
  "Fees records (view only)",
  "Attendance (view & mark)",
  "Exams (view only)",
  "Sessions management (full)",
  "Settings (full)",
  "Navy theme",
];

const PRO_FEATURES = [
  { icon: Users, text: "Students — add, edit & delete" },
  { icon: Users, text: "Staff — add, edit & delete" },
  { icon: Zap, text: "Fees — add, edit, delete & record payments" },
  { icon: Award, text: "Exams — add, edit & delete" },
  { icon: BarChart3, text: "Reports — full access" },
  { icon: Palette, text: "Emerald theme" },
  { icon: Palette, text: "Ruby theme" },
  { icon: Shield, text: "Priority support" },
];

export default function UpgradePage() {
  const navigate = useNavigate();
  const { userPlan, setUserPlan } = useAppStore();

  function handleUpgrade() {
    // Simulate upgrade: in production this would go through payment flow
    setUserPlan("paid");
    navigate({ to: "/dashboard" });
  }

  return (
    <div className="min-h-full bg-background" data-ocid="upgrade.page">
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-background border-b border-border px-6 py-12 text-center">
        <div className="mx-auto max-w-2xl">
          <div className="mb-4 flex justify-center">
            <div className="flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Crown className="size-8" />
            </div>
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground mb-3">
            Upgrade to <span className="text-primary">Shubh School Pro</span>
          </h1>
          <p className="text-muted-foreground text-base leading-relaxed mb-2">
            Unlock powerful school management features including full student
            &amp; staff management, fee collection, advanced reports, and
            exclusive color themes.
          </p>
          {userPlan === "paid" && (
            <Badge className="mt-2 bg-primary/10 text-primary border border-primary/30 px-4 py-1 text-sm font-semibold">
              <Star className="size-3 mr-1.5" />
              You're already on the Pro plan!
            </Badge>
          )}
        </div>
      </div>

      {/* Plan cards */}
      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Free Plan */}
          <Card
            className="p-6 border-2 border-border bg-card"
            data-ocid="upgrade.free_plan.card"
          >
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-display text-xl font-bold text-foreground">
                  Free Plan
                </h2>
                <Badge variant="secondary" className="text-xs font-medium">
                  Current
                </Badge>
              </div>
              <p className="text-3xl font-display font-bold text-foreground">
                ₹0
                <span className="text-sm text-muted-foreground font-normal ml-1">
                  /month
                </span>
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Essential tools to get started with school management.
              </p>
            </div>

            <Separator className="mb-6" />

            <ul
              className="space-y-2.5"
              data-ocid="upgrade.free_plan.features_list"
            >
              {FREE_FEATURES.map((feat) => (
                <li
                  key={feat}
                  className="flex items-center gap-2.5 text-sm text-foreground"
                >
                  <Check className="size-4 shrink-0 text-primary" />
                  {feat}
                </li>
              ))}
            </ul>

            <Button
              variant="outline"
              className="mt-8 w-full"
              disabled
              data-ocid="upgrade.free_plan.current_button"
            >
              Current Plan
            </Button>
          </Card>

          {/* Pro Plan */}
          <Card
            className="p-6 border-2 border-primary bg-primary/[0.03] relative overflow-hidden"
            data-ocid="upgrade.pro_plan.card"
          >
            {/* Popular badge */}
            <div className="absolute top-4 right-4">
              <Badge className="bg-primary text-primary-foreground text-xs font-bold px-2.5 py-1">
                <Star className="size-3 mr-1" />
                RECOMMENDED
              </Badge>
            </div>

            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <h2 className="font-display text-xl font-bold text-foreground">
                  Pro Plan
                </h2>
                <Crown className="size-4 text-primary" />
              </div>
              <p className="text-3xl font-display font-bold text-foreground">
                ₹999
                <span className="text-sm text-muted-foreground font-normal ml-1">
                  /month
                </span>
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Full-featured school management with all modules unlocked.
              </p>
            </div>

            <Separator className="mb-6" />

            <ul
              className="space-y-2.5"
              data-ocid="upgrade.pro_plan.features_list"
            >
              {PRO_FEATURES.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex items-center gap-2.5 text-sm text-foreground"
                >
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="size-3 text-primary" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>

            {userPlan === "paid" ? (
              <Button
                variant="outline"
                className="mt-8 w-full"
                disabled
                data-ocid="upgrade.pro_plan.active_button"
              >
                <Crown className="size-4 mr-2" />
                Active — You're on Pro
              </Button>
            ) : (
              <Button
                className="mt-8 w-full font-semibold"
                onClick={handleUpgrade}
                data-ocid="upgrade.pro_plan.upgrade_button"
              >
                <Zap className="size-4 mr-2" />
                Upgrade to Pro
              </Button>
            )}
          </Card>
        </div>

        {/* Trust indicators */}
        <div className="mt-10 text-center">
          <p className="text-xs text-muted-foreground">
            Secure upgrade · Instant activation · Cancel anytime
          </p>
        </div>
      </div>
    </div>
  );
}
