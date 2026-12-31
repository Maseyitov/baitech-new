"use client"
import React, { useState, useEffect, Suspense } from "react";
import "./ResetPasswordNew.scss";
import CloseRegister from "@/components/ui/auth/closeregister";
import InputField from "@/components/ui/auth/InputField";
import Button from "@/components/ui/auth/AuthButton";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { usePasswordResetComplete } from "@/lib/auth/hooks/hooks";

function ResetPasswordNewContent() {
  const { t } = useTranslation();
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const resetMutation = usePasswordResetComplete();

  useEffect(() => {
    const token = localStorage.getItem('reset_access_token');
    if (!token) {
      toast.error(t("newPassword.expired"), { id: "reset-expired" });
      router.push('/forgot-password');
    }
  }, [router, t]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!password || !confirmPassword) {
      toast.error(t("newPassword.empty"));
      return;
    }
    if (password !== confirmPassword) {
      toast.error(t("newPassword.mismatch"));
      return;
    }
    if (password.length < 8) {
      toast.error(t("newPassword.short"));
      return;
    }

    try {
      await resetMutation.mutateAsync({
        new_password: password,
        confirm_password: confirmPassword,
      });

      localStorage.removeItem('reset_access_token');
      localStorage.removeItem('reset_refresh_token');

      toast.success(t("authMessages.passwordChanged"));
      router.push("/login");
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.detail ||
        error?.response?.data?.new_password ||
        error?.response?.data?.confirm_password ||
        t("authMessages.passwordError");
      toast.error(message);
    }
  };

  const isLoading = resetMutation.isPending;

  return (
    <div className="forgot-password-page-container">
      <CloseRegister onClose={() => router.push("/")} />
      <div className="forgot-password-page">
        <h2 className="forgot-password-page__title">{t("newPassword.title")}</h2>
        <h4 className="forgot-password-page__subtitle">{t("newPassword.subtitle")}</h4>

        <form className="forgot-password-page__form" onSubmit={handleSubmit}>
          <InputField
            type="password"
            required
            placeholder={t("newPassword.password")}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLoading}
          />
          <InputField
            type="password"
            required
            placeholder={t("newPassword.repeat")}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={isLoading}
          />

          {resetMutation.isError && (
            <div className="forgot-password-page__error">
              {resetMutation.error?.response?.data?.message ||
                resetMutation.error?.response?.data?.detail ||
                resetMutation.error?.response?.data?.new_password ||
                t("authMessages.passwordError")}
            </div>
          )}

          <Button
            type="submit"
            variant="dark-blue"
            loading={isLoading}
            disabled={isLoading}
          >
            {t("newPassword.save")}
          </Button>
        </form>
      </div>
    </div>
  );
}

export default function ResetPasswordNew() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordNewContent />
    </Suspense>
  );
}