
import { useTranslations } from 'next-intl';
import { Link } from '../../../i18n/navigation';

export default function EmptyCart() {
  const t = useTranslations("Cart");
  return (
    <div className="text-center py-20 bg-gray-50 rounded-[3rem]">
      <p className="text-gray-400 mb-6">{t("yourCartIsCurrentlyEmpty")}</p>
      <Link href="/products" className="bg-loly-pink text-white px-8 py-3 rounded-full font-bold shadow-lg">
        {t("startShopping")}</Link>
    </div>
  );
}