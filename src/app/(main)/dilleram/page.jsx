"use client";

import React, { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { isLoggedIn } from '@/lib/api/client';
import { useMyProfile } from '@/lib/auth/hooks/hooks';
import DealerApplication from '@/components/profile/dealer/DealerApplication';

const noopSubscribe = () => () => {};

const buttonClass =
  'inline-block bg-[#0f3161] hover:bg-[#163d75] text-white font-semibold px-8 py-3 rounded-lg text-base transition-all';
const outlineButtonClass =
  'inline-block border border-[#0f3161] text-[#0f3161] hover:bg-[#eef3fb] font-semibold px-8 py-3 rounded-lg text-base transition-all';

export default function Diller() {
  const { t } = useTranslation();
  // На сервере не знаем, вошёл ли пользователь (токен в localStorage) — null
  const loggedIn = useSyncExternalStore(noopSubscribe, isLoggedIn, () => null);
  const { data: profile, isLoading } = useMyProfile({ enabled: loggedIn === true });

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

        {loggedIn === null || (loggedIn && isLoading) ? (
          <p className="text-sm text-gray-500">{t('diller.checking')}</p>
        ) : !loggedIn ? (
          <div className="border rounded-xl p-6 text-center bg-blue-50 border-blue-200 text-[#0f3161]">
            <p className="text-lg font-semibold mb-1">{t('diller.loginTitle')}</p>
            <p className="text-sm">{t('diller.loginText')}</p>
            <div className="flex flex-wrap justify-center gap-3 mt-4">
              <Link href="/login" className={buttonClass}>
                {t('diller.loginButton')}
              </Link>
              <Link href="/register" className={outlineButtonClass}>
                {t('diller.registerButton')}
              </Link>
            </div>
          </div>
        ) : (
          <DealerApplication profile={profile} />
        )}
      </div>
    </div>
  );
}