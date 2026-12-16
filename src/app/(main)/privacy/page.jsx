import { pageMeta } from "@/lib/seo/meta";
import PrivacyClient from '@/components/info/privacy/PrivacyClient';

export const metadata = pageMeta({
  path: "/privacy",
  title: "Политика конфиденциальности",
  description:
    "Политика обработки персональных данных Baitech.kg для покупателей, клиентов и пользователей сайта.",
});

const Privacy = () => {
  return <PrivacyClient />;
};

export default Privacy;