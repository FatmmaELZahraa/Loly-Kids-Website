
import { useTranslations } from 'next-intl';
import Image from 'next/image';

const LolyLogo = () => {
  const t = useTranslations("LolyLogo");
  return (
    /* الحاوية الخارجية: هي التي تقوم بعملية القص */
    <div className="relative flex justify-center items-center mb-6">
      <div 
        className="
          /* تحديد أبعاد القص: 200px مثلاً */
          w-48 h-48 
          /* جعل الحاوية دائرية تماماً */
          rounded-full 
          /* إخفاء أي جزء من الصورة يخرج عن حدود هذه الدائرة */
          overflow-hidden 
          /* إضافة تظليل بسيط لتمييز الشعار */
          shadow-lg 
          border-4 border-white
        "
      >
        {/* الصورة نفسها داخل الحاوية */}
        <Image 
          src="/logo.jpg" // المسار داخل مجلد public
          alt={t("lolyKidsLogo")}
          width={400} // عرض الصورة الأصلي تقريباً
          height={400} // طول الصورة الأصلي
          className="
            /* جعل الصورة تملأ الحاوية وتقوم بتوسيط محتواها */
            object-cover 
            object-center 
            /* تصغير حجم الصورة قليلاً داخل الإطار لتوسيط الدائرة */
            scale-110 
          "
        />
      </div>
    </div>
  );
};

export default LolyLogo;