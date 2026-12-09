"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  User,
  Key,
  BookOpen,
  Package,
  RotateCcw,
  CreditCard,
  Gift,
  Handshake,
  LogOut,
  ShieldCheck,
  Loader2,
  Sparkles,
  Snowflake,
} from "lucide-react";
import ChangePassword from "../change-password/ChangePassword";
import OrderHistory from "../order-history/HistoryOrders";
import TransactionHistory from "../transaction-history/TransactionHistory";
import { Returns } from "../returns/Returns";
import AddressBook from "../address-book/AddressBook";
import DealerTab from "../dealer/DealerTab";
import { LogoutModal } from "../../auth/logout-modal/LogoutModal";
import Breadcrumb from "../../product/ui/Breadcrumb/Breadcrumb.jsx";
import { useMyProfile, usePatchProfile } from "@/lib/auth/hooks/hooks";
import { useDealerApplication } from "@/lib/dealer/hook";
import { getApplicationState } from "@/lib/dealer/api";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getAccessToken } from "@/lib/cart/api/guestOrder";
import {
  setSnowEnabled,
  useSnowEnabled,
  useWinterSeason,
} from "@/lib/winter/winter";
import styles from "../Profile.module.scss";

const TABS = [
  { id: "profile", label: "profile.menu.myInfo", icon: User },
  { id: "password", label: "profile.menu.changePassword", icon: Key },
  { id: "address", label: "profile.menu.addressBook", icon: BookOpen },
  { id: "orders", label: "profile.menu.orderHistory", icon: Package },
  { id: "returns", label: "profile.menu.returns", icon: RotateCcw },
  { id: "transactions", label: "profile.menu.transactions", icon: CreditCard },
  { id: "bonuses", label: "profile.menu.bonuses", icon: Gift },
  { id: "dealer", label: "profile.menu.dealer", icon: Handshake },
];
const TAB_IDS = TABS.map((tab) => tab.id);

const initialsOf = (profile) =>
  [profile?.name, profile?.surname]
    .filter(Boolean)
    .map((part) => String(part).trim()[0])
    .join("")
    .toUpperCase() || "B";

export default function SidebarApp() {
  const { t } = useTranslation();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const router = useRouter();
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();

  useEffect(() => {
    const checkAuth = () => {
      // Общая проверка входа: учитывает и adminToken
      setIsAuthenticated(!!getAccessToken());
      setIsCheckingAuth(false);
    };

    checkAuth();
    window.addEventListener("authChange", checkAuth);
    return () => window.removeEventListener("authChange", checkAuth);
  }, []);

  const { data: profile, isLoading: profileLoading } = useMyProfile({
    enabled: isAuthenticated,
  });
  const { data: dealerData } = useDealerApplication({
    enabled: isAuthenticated,
  });
  const isDealer = getApplicationState(dealerData) === "approved";
  const bonusBalance = Number(profile?.bonus_balance ?? 0);

  const patchMutation = usePatchProfile();
  const isWinter = useWinterSeason();
  const snowEnabled = useSnowEnabled();

  const [profileForm, setProfileForm] = useState({
    name: "",
    surname: "",
    email: "",
    number: "",
  });

  useEffect(() => {
    if (profile) {
      setProfileForm({
        name: profile.name || "",
        surname: profile.surname || "",
        email: profile.email || "",
        number: profile.number || "",
      });
    }
  }, [profile]);

  // Открытая вкладка хранится в адресе (?tab=...), чтобы работали ссылки и «Назад»
  const tabParam = searchParams.get("tab");
  const activePage = TAB_IDS.includes(tabParam) ? tabParam : "profile";

  // На телефоне меню — горизонтальная лента: подкручиваем к открытой вкладке
  const menuRef = useRef(null);
  useEffect(() => {
    const menu = menuRef.current;
    const active = menu?.querySelector('[aria-current="page"]');
    if (!menu || !active || menu.scrollWidth <= menu.clientWidth) return;
    const left =
      active.offsetLeft - menu.clientWidth / 2 + active.offsetWidth / 2;
    menu.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [activePage, isAuthenticated]);

  const openTab = (id) => {
    if (id === activePage) return;
    router.replace(`/profile?tab=${id}`, { scroll: false });
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      await patchMutation.mutateAsync(profileForm);
      toast.success(t("profile.messages.profileUpdated"));
    } catch (error) {
      console.error("Ошибка обновления профиля:", error);
      toast.error(t("profile.messages.profileUpdateError"));
    }
  };

  const handleLogout = () => {
    queryClient.clear();
    [
      "access_token",
      "accessToken",
      "accesToken",
      "acces_token",
      "refresh_token",
      "adminToken",
      "adminRefreshToken",
      "isAdmin",
      "userRole",
      "user",
    ].forEach((key) => localStorage.removeItem(key));
    setProfileForm({ name: "", surname: "", email: "", number: "" });
    setIsAuthenticated(false);
    window.dispatchEvent(new Event("authChange"));
    toast.success(t("profile.messages.loggedOut"));
    router.push("/");
  };

  if (isCheckingAuth) {
    return (
      <div className={styles.center}>
        <Loader2 className={styles.spin} size={34} />
        <p>{t("profile.loading")}</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className={styles.center}>
        <div className={styles.guestCard}>
          <span className={styles.guestIcon}>
            <User size={30} />
          </span>
          <h2>{t("profile.notRegistered.title")}</h2>
          <p>{t("profile.notRegistered.description")}</p>
          <button
            type="button"
            onClick={() => router.push("/login")}
            className={styles.primaryBtn}
          >
            {t("profile.notRegistered.loginButton")}
          </button>
        </div>
      </div>
    );
  }

  const activeTab = TABS.find((tab) => tab.id === activePage) || TABS[0];
  const fullName = [profile?.name, profile?.surname].filter(Boolean).join(" ");

  const renderProfileForm = () =>
    profileLoading ? (
      <div className={styles.loadingRow}>
        <Loader2 className={styles.spin} size={20} />
        {t("profile.myInfo.loadingProfile")}
      </div>
    ) : (
      <form onSubmit={handleProfileUpdate} className={styles.form}>
        <div className={styles.fields}>
          {[
            { key: "name", type: "text" },
            { key: "surname", type: "text" },
          ].map(({ key, type }) => (
            <label key={key} className={styles.field}>
              <span className={styles.label}>
                {t(`profile.myInfo.fields.${key}`)}
              </span>
              <input
                type={type}
                className={styles.input}
                placeholder={t(`profile.myInfo.placeholders.${key}`)}
                value={profileForm[key]}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, [key]: e.target.value })
                }
                disabled={patchMutation.isPending}
              />
            </label>
          ))}
          <label className={styles.field}>
            <span className={styles.label}>
              {t("profile.myInfo.fields.email")}
            </span>
            <input
              type="email"
              className={styles.input}
              placeholder="email@example.com"
              value={profileForm.email}
              disabled
            />
            <span className={styles.hint}>{t("profile.myInfo.emailNote")}</span>
          </label>
          <label className={styles.field}>
            <span className={styles.label}>
              {t("profile.myInfo.fields.phone")}
            </span>
            <input
              type="tel"
              className={styles.input}
              placeholder="+996 XXX XXX XXX"
              value={profileForm.number}
              onChange={(e) =>
                setProfileForm({ ...profileForm, number: e.target.value })
              }
              disabled={patchMutation.isPending}
            />
          </label>
        </div>
        <button
          type="submit"
          className={styles.primaryBtn}
          disabled={patchMutation.isPending}
        >
          {patchMutation.isPending && (
            <Loader2 className={styles.spin} size={18} />
          )}
          {patchMutation.isPending
            ? t("profile.myInfo.saving")
            : t("profile.myInfo.save")}
        </button>
      </form>
    );

  const renderBonuses = () => {
    const how = t("profile.account.bonuses.how", { returnObjects: true });
    return (
      <div className={styles.bonuses}>
        <div className={styles.bonusCard}>
          <span className={styles.bonusIcon}>
            <Gift size={26} />
          </span>
          <div>
            <p className={styles.bonusLabel}>
              {t("profile.account.bonuses.balance")}
            </p>
            <p className={styles.bonusValue}>
              {bonusBalance.toLocaleString("ru-RU")}{" "}
              <span>{t("profile.bonuses.bonusesText")}</span>
            </p>
          </div>
        </div>
        {bonusBalance <= 0 && (
          <p className={styles.emptyNote}>{t("profile.bonuses.empty")}</p>
        )}
        <div className={styles.infoBox}>
          <p className={styles.infoTitle}>
            <Sparkles size={18} /> {t("profile.account.bonuses.howTitle")}
          </p>
          <ul>
            {(Array.isArray(how) ? how : []).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    );
  };

  const renderPageContent = () => {
    switch (activeTab.id) {
      case "profile":
        return renderProfileForm();
      case "password":
        return <ChangePassword />;
      case "address":
        return <AddressBook />;
      case "orders":
        return <OrderHistory />;
      case "returns":
        return <Returns />;
      case "transactions":
        return <TransactionHistory />;
      case "bonuses":
        return renderBonuses();
      case "dealer":
        return <DealerTab profile={profile} />;
      default:
        return null;
    }
  };

  return (
    <div className={styles.page}>
      <Breadcrumb
        items={[
          { label: t("orderHistory.breadcrumbs.home"), path: "/" },
          { label: t("profile.account.title"), path: "/profile" },
          { label: t(activeTab.label), path: "" },
        ]}
      />

      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <div className={styles.userCard}>
            <span className={styles.avatar}>{initialsOf(profile)}</span>
            <div className={styles.userInfo}>
              <p className={styles.userName}>
                {fullName || t("profile.account.guest")}
              </p>
              {profile?.email && (
                <p className={styles.userEmail}>{profile.email}</p>
              )}
              <div className={styles.chips}>
                <button
                  type="button"
                  className={`${styles.chip} ${styles.chipGreen}`}
                  onClick={() => openTab("bonuses")}
                >
                  <Gift size={14} />
                  {t("profile.account.bonusChip", {
                    count: bonusBalance.toLocaleString("ru-RU"),
                  })}
                </button>
                {isDealer && (
                  <button
                    type="button"
                    className={`${styles.chip} ${styles.chipNavy}`}
                    onClick={() => openTab("dealer")}
                  >
                    <ShieldCheck size={14} />
                    {t("profile.account.dealerChip")}
                  </button>
                )}
              </div>
            </div>
          </div>

          <nav
            ref={menuRef}
            className={styles.menu}
            aria-label={t("profile.account.title")}
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => openTab(tab.id)}
                  className={`${styles.menuItem} ${isActive ? styles.menuItemActive : ""}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <Icon size={19} />
                  <span>{t(tab.label)}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setIsLogoutOpen(true)}
              className={`${styles.menuItem} ${styles.logout}`}
            >
              <LogOut size={19} />
              <span>{t("profile.account.logout")}</span>
            </button>
          </nav>

          {isWinter && (
            <div className={styles.winterCard}>
              <span className={styles.winterIcon}>
                <Snowflake size={20} />
              </span>
              <div className={styles.winterText}>
                <p className={styles.winterTitle}>
                  {t("profile.account.winter.title")}
                </p>
                <p className={styles.winterNote}>
                  {t("profile.account.winter.season")}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={snowEnabled}
                aria-label={t("profile.account.winter.title")}
                className={`${styles.switch} ${snowEnabled ? styles.switchOn : ""}`}
                onClick={() => setSnowEnabled(!snowEnabled)}
              >
                <span />
              </button>
            </div>
          )}
        </aside>

        <main className={styles.content}>
          <header className={styles.contentHeader} key={`h-${activeTab.id}`}>
            <h1>{t(activeTab.label)}</h1>
            <p>{t(`profile.account.subtitles.${activeTab.id}`)}</p>
          </header>
          <div className={styles.contentBody} key={activeTab.id}>
            {renderPageContent()}
          </div>
        </main>
      </div>

      <LogoutModal
        isOpen={isLogoutOpen}
        onClose={() => setIsLogoutOpen(false)}
        onConfirm={() => {
          setIsLogoutOpen(false);
          handleLogout();
        }}
      />
    </div>
  );
}
