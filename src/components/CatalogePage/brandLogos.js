// Логотипы брендов для плиток каталога.
//
// Файлы лежат в assets/png/BrandsCotolog/<ключ>.png
// Новый логотип: положи файл в эту папку и добавь две строки —
// import вверху и ключ в LOGOS.
// Когда бэк начнёт отдавать brand.logo — он будет в приоритете.
// Нет логотипа — на плитке будет название бренда.
import AjaxLogo from "../../../assets/png/BrandsCotolog/ajax.png";
import AstraLogo from "../../../assets/png/BrandsCotolog/astra.png";
import CanonLogo from "../../../assets/png/BrandsCotolog/canon.png";
import DahuaLogo from "../../../assets/png/BrandsCotolog/dahua.png";
import EzvizLogo from "../../../assets/png/BrandsCotolog/ezviz.png";
import HikvisionLogo from "../../../assets/png/BrandsCotolog/hikvision.png";
import HilookLogo from "../../../assets/png/BrandsCotolog/hilook.png";
import HivideoLogo from "../../../assets/png/BrandsCotolog/hivideo.png";
import HiwatchLogo from "../../../assets/png/BrandsCotolog/hiwatch.png";
import HuaweiLogo from "../../../assets/png/BrandsCotolog/huawei.png";
import ImouLogo from "../../../assets/png/BrandsCotolog/imou.png";
import LinkffLogo from "../../../assets/png/BrandsCotolog/linkff.png";
import MicrolabLogo from "../../../assets/png/BrandsCotolog/microlab.png";
import MikrotikLogo from "../../../assets/png/BrandsCotolog/mikrotik.png";
import MsiLogo from "../../../assets/png/BrandsCotolog/msi.png";
import PantumLogo from "../../../assets/png/BrandsCotolog/pantum.png";
import SeagateLogo from "../../../assets/png/BrandsCotolog/seagate.png";
import SigurLogo from "../../../assets/png/BrandsCotolog/sigur.png";
import SvenLogo from "../../../assets/png/BrandsCotolog/sven.png";
import TplinkLogo from "../../../assets/png/BrandsCotolog/tplink.png";
import WdLogo from "../../../assets/png/BrandsCotolog/wd.png";
import XiaomiLogo from "../../../assets/png/BrandsCotolog/xiaomi.png";

const LOGOS = {
  ajax: AjaxLogo,
  astra: AstraLogo,
  canon: CanonLogo,
  dahua: DahuaLogo,
  ezviz: EzvizLogo,
  hikvision: HikvisionLogo,
  hilook: HilookLogo,
  hivideo: HivideoLogo,
  hiwatch: HiwatchLogo,
  huawei: HuaweiLogo,
  imou: ImouLogo,
  linkff: LinkffLogo,
  microlab: MicrolabLogo,
  mikrotik: MikrotikLogo,
  msi: MsiLogo,
  pantum: PantumLogo,
  seagate: SeagateLogo,
  sigur: SigurLogo,
  sven: SvenLogo,
  tplink: TplinkLogo,
  wd: WdLogo,
  xiaomi: XiaomiLogo,
};

// Другие написания того же бренда
const ALIASES = {
  westerndigital: "wd",
  хиквижн: "hikvision",
  дахуа: "dahua",
  астра: "astra",
  теко: "astra",
  tekoastra: "astra",
  teko: "astra",
  свен: "sven",
  сигур: "sigur",
  хуавей: "huawei",
  сяоми: "xiaomi",
  канон: "canon",
};

// «TP-Link», «TP LINK», «tplink» → «tplink»
const normalizeBrand = (name) =>
  String(name || "")
    .toLowerCase()
    .replace(/[^a-z0-9а-яё]/g, "");

// Ключ логотипа для бренда (или null). «Dahua», «DAHUA Technology» → «dahua»
export const getBrandLogoKey = (brandName) => {
  const normalized = normalizeBrand(brandName);
  if (!normalized) return null;
  if (ALIASES[normalized]) return ALIASES[normalized];
  return (
    Object.keys(LOGOS).find(
      (key) => normalized === key || normalized.startsWith(key),
    ) || null
  );
};

// URL логотипа: сначала с бэка (brand.logo), потом файл из проекта, иначе null
export const getBrandLogo = (brand) => {
  if (brand?.logo) return brand.logo;
  const key = getBrandLogoKey(brand?.name);
  const image = key ? LOGOS[key] : null;
  return image?.src ?? image ?? null;
};

// Логотип по ключу (или null)
export const getLogoByKey = (key) => {
  const image = key ? LOGOS[key] : null;
  return image?.src ?? image ?? null;
};

// Бренд в названии КАТЕГОРИИ: «IP Dahua» → dahua, «TurboHD Hikvision» → hikvision,
// «Сетевые видеорегистраторы TP-Link» → tplink, «Wi-Fi камеры» → null
export const getCategoryBrandKey = (categoryName) => {
  const words = String(categoryName || "")
    .toLowerCase()
    .split(/[^a-z0-9а-яё]+/)
    .filter(Boolean);
  const candidates = new Set(words);
  // «TP-Link» разбивается на «tp» и «link» — склеиваем соседние слова
  for (let i = 0; i < words.length - 1; i++)
    candidates.add(words[i] + words[i + 1]);
  for (const word of candidates) {
    if (ALIASES[word]) return ALIASES[word];
    if (LOGOS[word]) return word;
  }
  return null;
};
