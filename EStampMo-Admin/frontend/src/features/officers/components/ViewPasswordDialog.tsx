import { useState } from "react";
import {
  Check,
  Copy,
  Eye,
  EyeOff,
  RefreshCw,
  ShieldAlert,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { Officer } from "../types/OfficerTypes";

interface ViewPasswordDialogProps {
  officer: Officer | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onResetPassword?: (officer: Officer, newPassword: string) => void;
}

const generatePassword = () => {
  const chars =
    "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  const special = "!@#$%";

  let password = "";

  for (let i = 0; i < 8; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  password += special.charAt(
    Math.floor(Math.random() * special.length),
  );

  password += Math.floor(Math.random() * 10);

  return password;
};

export default function ViewPasswordDialog({
  officer,
  open,
  onOpenChange,
  onResetPassword,
}: ViewPasswordDialogProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [copied, setCopied] = useState(false);

  if (!officer) {
    return null;
  }

  const currentPassword = officer.password ?? "••••••••";

  const handleOpenChange = (value: boolean) => {
    if (!value) {
      setShowPassword(false);
      setIsResetting(false);
      setNewPassword("");
      setCopied(false);
    }

    onOpenChange(value);
  };

  const handleStartReset = () => {
    setNewPassword(generatePassword());
    setIsResetting(true);
  };

  const handleCancelReset = () => {
    setIsResetting(false);
    setNewPassword("");
  };

  const handleResetPassword = () => {
    if (!newPassword) return;

    onResetPassword?.(officer, newPassword);
    setIsResetting(false);
    setShowPassword(true);
  };

  const handleCopy = async () => {
    const password = isResetting ? newPassword : currentPassword;

    await navigator.clipboard.writeText(password);
    setCopied(true);

    window.setTimeout(() => {
      setCopied(false);
    }, 1500);
  };

  const displayedPassword = isResetting ? newPassword : currentPassword;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {isResetting ? "Reset Password" : "Officer Password"}
          </DialogTitle>

          <DialogDescription>
            {isResetting
              ? `Generate a new password for ${officer.name}.`
              : `View and manage the account password for ${officer.name}.`}
          </DialogDescription>
        </DialogHeader>

        {!isResetting ? (
          <div className="space-y-5 pt-2">
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-900/50">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                    {officer.name}
                  </p>
                  <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                    {officer.officerId}
                  </p>
                </div>

                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                    officer.status === "Active"
                      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
                      : "bg-stone-200 text-stone-600 dark:bg-stone-800 dark:text-stone-400"
                  }`}
                >
                  {officer.status}
                </span>
              </div>

              <div className="rounded-lg border border-stone-200 bg-white px-3 py-2.5 dark:border-stone-700 dark:bg-stone-950">
                <div className="flex items-center gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-stone-400">
                      Password
                    </p>

                    <p className="truncate font-mono text-sm font-medium tracking-wide text-stone-900 dark:text-stone-100">
                      {showPassword
                        ? displayedPassword
                        : "•".repeat(displayedPassword.length)}
                    </p>
                  </div>

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-8 shrink-0"
                    onClick={() => setShowPassword((value) => !value)}
                  >
                    {showPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </Button>

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-8 shrink-0"
                    onClick={handleCopy}
                  >
                    {copied ? (
                      <Check className="size-4 text-emerald-600" />
                    ) : (
                      <Copy className="size-4" />
                    )}
                  </Button>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5 dark:border-amber-900/50 dark:bg-amber-950/20">
              <ShieldAlert className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-500" />

              <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-400">
                Passwords should only be shared with the officer when
                necessary. Resetting the password will invalidate the
                previous password.
              </p>
            </div>

            <div className="flex justify-end gap-2 border-t border-stone-100 pt-4 dark:border-stone-800">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Close
              </Button>

              <Button
                type="button"
                onClick={handleStartReset}
                className="gap-2"
              >
                <RefreshCw className="size-4" />
                Reset Password
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-5 pt-2">
            <div className="rounded-xl border border-violet-200 bg-violet-50 p-4 dark:border-violet-900/50 dark:bg-violet-950/20">
              <div className="flex items-start gap-3">
                <RefreshCw className="mt-0.5 size-4 shrink-0 text-violet-600 dark:text-violet-400" />

                <div>
                  <p className="text-sm font-semibold text-violet-900 dark:text-violet-300">
                    New password generated
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-violet-700 dark:text-violet-400">
                    Make sure to provide this password to the officer after
                    the reset is completed.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-900/50">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-stone-400">
                New Password
              </p>

              <div className="flex items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 py-2.5 dark:border-stone-700 dark:bg-stone-950">
                <p className="min-w-0 flex-1 truncate font-mono text-sm font-semibold tracking-wide text-stone-900 dark:text-stone-100">
                  {newPassword}
                </p>

                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-8 shrink-0"
                  onClick={() => setShowPassword((value) => !value)}
                >
                  {showPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-8 shrink-0"
                  onClick={handleCopy}
                >
                  {copied ? (
                    <Check className="size-4 text-emerald-600" />
                  ) : (
                    <Copy className="size-4" />
                  )}
                </Button>
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t border-stone-100 pt-4 dark:border-stone-800">
              <Button
                type="button"
                variant="outline"
                onClick={handleCancelReset}
                disabled={isResetting && !newPassword}
              >
                <X className="mr-2 size-4" />
                Cancel
              </Button>

              <Button
                type="button"
                onClick={handleResetPassword}
                disabled={!isResetting}
                className="gap-2"
              >
                <Check className="size-4" />
                Confirm Reset
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}