"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

function OperoLogo() {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="mx-auto"
    >
      <circle cx="32" cy="32" r="30" fill="var(--color-brand)" />
      <text
        x="32"
        y="32"
        textAnchor="middle"
        dominantBaseline="central"
        fill="white"
        fontSize="32"
        fontWeight="700"
        fontFamily="var(--font-inter), sans-serif"
      >
        O
      </text>
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const { requestOtp, verifyOtp } = useAuth();

  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleRequestOtp() {
    setIsSubmitting(true);
    setError("");
    try {
      await requestOtp(phone);
      setStep("otp");
    } catch {
      setError("שגיאה בשליחת הקוד. נסה שנית.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleVerifyOtp() {
    setIsSubmitting(true);
    setError("");
    try {
      const success = await verifyOtp(phone, otp);
      if (success) {
        router.push("/chat");
      } else {
        setError("קוד שגוי. נסה שנית.");
      }
    } catch {
      setError("שגיאה באימות. נסה שנית.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="w-full max-w-md px-4">
      <Card className="rounded-3xl border-0 bg-card/80 shadow-2xl backdrop-blur-sm">
        <CardHeader className="items-center gap-4 pb-2 pt-8">
          <OperoLogo />
          <div className="text-center">
            <CardTitle className="text-2xl font-bold">Opero AI</CardTitle>
            <CardDescription className="mt-1">
              {step === "phone"
                ? "הזן את מספר הטלפון שלך להתחברות"
                : "הזן את הקוד שנשלח אליך"}
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-4 px-8 pb-8">
          {step === "phone" ? (
            <>
              <Input
                type="tel"
                placeholder="05X-XXX-XXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-12 rounded-xl text-center text-lg"
                dir="ltr"
              />
              <Button
                onClick={handleRequestOtp}
                disabled={!phone || isSubmitting}
                className="h-12 w-full rounded-xl bg-brand text-base font-semibold text-white hover:bg-brand-hover"
              >
                {isSubmitting ? "שולח..." : "שלח קוד"}
              </Button>
            </>
          ) : (
            <>
              <Input
                type="text"
                inputMode="numeric"
                maxLength={4}
                placeholder="____"
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value.replace(/\D/g, "").slice(0, 4))
                }
                className="h-12 rounded-xl text-center font-inter text-2xl tracking-[0.5em]"
                dir="ltr"
              />
              <Button
                onClick={handleVerifyOtp}
                disabled={otp.length !== 4 || isSubmitting}
                className="h-12 w-full rounded-xl bg-brand text-base font-semibold text-white hover:bg-brand-hover"
              >
                {isSubmitting ? "מאמת..." : "אימות"}
              </Button>
              <button
                type="button"
                onClick={() => {
                  setStep("phone");
                  setOtp("");
                  setError("");
                }}
                className="w-full text-center text-sm text-muted-foreground hover:text-foreground"
              >
                שינוי מספר טלפון
              </button>
            </>
          )}

          {error && (
            <p className="text-center text-sm text-destructive">{error}</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
