"use client";

import React, { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { useCreateDiller, useDealerApplication } from '@/lib/dealer/hook';
import { getApplicationState, getApiErrorText } from '@/lib/dealer/api';
import { isLoggedIn } from '@/lib/api/client';
import { useMyProfile } from '@/lib/auth/hooks/hooks';
import { getCustomerFromProfile } from '@/lib/cart/api/guestOrder';

const noopSubscribe = () => () => {};

const pickEmail = (profile) =>
  [profile, profile?.user, profile?.profile]
    .map((src) => src?.email)
    .find((v) => typeof v === 'string' && v.trim()) || '';

// Блок с сообщением в том же стиле, что и «Заявка отправлена»
function Notice({ tone = 'green', title, text, children }) {
  const tones = {
    green: 'bg-green-50 border-green-200 text-green-700',
    blue: 'bg-blue-50 border-blue-200 text-[#0f3161]',
    red: 'bg-red-50 border-red-200 text-red-700',
  };
  return (
    <div className={`border rounded-xl p-6 text-center ${tones[tone]}`}>
      <p className="text-lg font-semibold mb-1">{title}</p>
      {text && <p className="text-sm">{text}</p>}
      {children}
    </div>
  );
}

const buttonClass =
  'inline-block bg-[#0f3161] hover:bg-[#163d75] text-white font-semibold px-8 py-3 rounded-lg text-base transition-all';
const outlineButtonClass =
  'inline-block border border-[#0f3161] text-[#0f3161] hover:bg-[#eef3fb] font-semibold px-8 py-3 rounded-lg text-base transition-all';

export default function Diller() {
  const { t } = useTranslation();
  // На сервере не знаем, вошёл ли пользователь (токен в localStorage) — null
  const loggedIn = useSyncExternalStore(noopSubscribe, isLoggedIn, () => null);
  const { mutate, isPending, isSuccess, isError, error, reset } = useCreateDiller();
  const application = useDealerApplication({ enabled: loggedIn === true });
  const { data: profile } = useMyProfile({ enabled: loggedIn === true });
  const [reapply, setReapply] = useState(false);

  // null — поле ещё не трогали, подставляем данные из профиля
  const [formData, setFormData] = useState({
    fullName: null,
    phone: null,
    email: null,
  });
  const customer = profile ? getCustomerFromProfile(profile) : null;
  const values = {
    fullName: formData.fullName ?? customer?.name ?? '',
    phone: formData.phone ?? customer?.phone ?? '',
    email: formData.email ?? pickEmail(profile),
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    mutate(values);
  };

  const unauthorized = error?.response?.status === 401;
  const applicationState = getApplicationState(application.data);
  const errorText = getApiErrorText(error);
  const dealerCode = application.data?.code || '';
  const rejectReason = application.data?.reject_reason || '';
  const reviewDeadline = application.data?.review_deadline
    ? new Date(application.data.review_deadline)
    : null;
  const reviewUntil =
    reviewDeadline && !Number.isNaN(reviewDeadline.getTime())
      ? reviewDeadline.toLocaleDateString('ru-RU')
      : '';

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-[1280px] mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10 text-[#2c3e50] font-sans">

        <h2 className="text-[#0f3161] text-2xl font-semibold mb-4">
          {t('diller.title')}
        </h2>

        <p className="text-sm md:text-base leading-relaxed mb-5 text-justify">
          {t('diller.description')}
        </p>

        <div className="mb-5">
          <h3 className="text-base font-semibold mb-2">
            {t('diller.advantages.title')}
          </h3>
          <ul className="list-disc pl-5 space-y-1 text-sm md:text-base">
            {t('diller.advantages.items', { returnObjects: true }).map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <p className="mb-6">{t('diller.requestText')}</p>

        {loggedIn === null || (loggedIn && application.isLoading) ? (
          <p className="text-sm text-gray-500">{t('diller.checking')}</p>
        ) : !loggedIn || unauthorized ? (
          <Notice tone="blue" title={t('diller.loginTitle')} text={t('diller.loginText')}>
            <div className="flex flex-wrap justify-center gap-3 mt-4">
              <Link href="/login" className={buttonClass}>
                {t('diller.loginButton')}
              </Link>
              <Link href="/register" className={outlineButtonClass}>
                {t('diller.registerButton')}
              </Link>
            </div>
          </Notice>
        ) : isSuccess ? (
          <Notice title={t('diller.sentTitle')} text={t('diller.sentText')} />
        ) : applicationState === 'approved' ? (
          <Notice title={t('diller.approvedTitle')} text={t('diller.approvedText')}>
            {dealerCode && (
              <p className="text-sm mt-2">
                {t('diller.dealerCode')}: <b>{dealerCode}</b>
              </p>
            )}
            <div className="mt-4">
              <Link href="/catalog/" className={buttonClass}>
                {t('diller.goCatalog')}
              </Link>
            </div>
          </Notice>
        ) : applicationState === 'pending' ? (
          <Notice tone="blue" title={t('diller.pendingTitle')} text={t('diller.pendingText')}>
            {reviewUntil && (
              <p className="text-sm mt-2">
                {t('diller.reviewUntil')}: <b>{reviewUntil}</b>
              </p>
            )}
          </Notice>
        ) : applicationState === 'rejected' && !reapply ? (
          <Notice tone="red" title={t('diller.rejectedTitle')} text={t('diller.rejectedText')}>
            {rejectReason && (
              <p className="text-sm mt-2">
                {t('diller.rejectReason')}: {rejectReason}
              </p>
            )}
            <div className="mt-4">
              <button
                type="button"
                className={buttonClass}
                onClick={() => {
                  reset();
                  setReapply(true);
                }}
              >
                {t('diller.form.submitButton')}
              </button>
            </div>
          </Notice>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-lg font-semibold text-[#0f3161]">
              {t('diller.form.title')}
            </h3>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-800">
                * {t('diller.form.fullName')}
              </label>
              <input
                type="text"
                name="fullName"
                placeholder={t('diller.form.fullNamePlaceholder')}
                value={values.fullName}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base outline-none focus:border-[#0f3161] transition-colors placeholder:text-gray-400"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-800">
                * {t('diller.form.phone')}
              </label>
              <input
                type="tel"
                name="phone"
                placeholder={t('diller.form.phonePlaceholder')}
                value={values.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base outline-none focus:border-[#0f3161] transition-colors placeholder:text-gray-400"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-800">
                * {t('diller.form.email')}
              </label>
              <input
                type="email"
                name="email"
                placeholder={t('diller.form.emailPlaceholder')}
                value={values.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base outline-none focus:border-[#0f3161] transition-colors placeholder:text-gray-400"
              />
            </div>

            {isError && (
              <p className="text-red-500 text-sm">{errorText || t('diller.sendError')}</p>
            )}

            <div className="pt-2">
              <button
                type="submit"
                disabled={isPending}
                className="bg-[#0f3161] hover:bg-[#163d75] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold px-12 py-3.5 rounded-lg text-base transition-all cursor-pointer"
              >
                {isPending ? t('diller.sending') : t('diller.form.submitButton')}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}