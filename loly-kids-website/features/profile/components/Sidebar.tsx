
import { useTranslations } from 'next-intl';
import { Link } from '../../../i18n/navigation';
import { FaUserCircle, FaBoxOpen, FaMapMarkerAlt, FaSignOutAlt, FaCamera } from 'react-icons/fa';
import { IoSettingsOutline } from 'react-icons/io5';
import type { CurrentUser } from '../profile.types';
import { useLogout } from '../../Auth/hooks/useLogOut';

const tabs = [
  { id: 'orders', label: 'myOrders', icon: <FaBoxOpen /> },
  { id: 'address', label: 'addresses', icon: <FaMapMarkerAlt /> },
  { id: 'settings', label: 'settings', icon: <IoSettingsOutline /> },
] as const;

export type Tab = (typeof tabs)[number]['id'];


export default function Sidebar({ user, active, onChange }: { user: CurrentUser; active: Tab; onChange: (tab: Tab) => void }) {
  const t = useTranslations("Profile");
    const { mutate, isPending } = useLogout();

  return (
    <aside className="w-full md:w-1/3 bg-white rounded-3xl shadow-sm border border-loly-pink/20 overflow-hidden order-1 md:order-2 md:sticky md:top-24">
      <div className="bg-loly-pink/10 p-6 md:p-8 flex flex-col items-center">
        <div className="relative group">
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-loly-pink flex items-center justify-center text-white border-4 border-white shadow-md overflow-hidden">
            <FaUserCircle size={50} className="md:size-60" />
          </div>
          <button type="button" aria-label={t("changePhoto")} className="absolute bottom-0 end-0 bg-loly-rose text-white p-2 rounded-full shadow-lg hover:scale-110 transition-transform border-2 border-white">
            <FaCamera size={12} />
          </button>
        </div>
        <h2 className="mt-4 text-lg md:text-xl font-bold text-gray-800">{user.fullName || t("mamaLoly")}</h2>
        <p className="text-gray-500 text-xs md:text-sm">{user.email}</p>
      </div>

      <nav className="p-4">
        <ul className="grid grid-cols-3 md:grid-cols-1 gap-2">
          {tabs.map((tab) => (
            <li key={tab.id}>
              <button type="button" onClick={() => onChange(tab.id)}
                className={`w-full flex flex-col md:flex-row items-center gap-2 md:gap-3 px-2 md:px-4 py-3 rounded-2xl transition-all ${active === tab.id ? 'bg-loly-rose text-white shadow-md shadow-loly-rose/30' : 'text-gray-600 hover:bg-loly-pink/10 hover:text-loly-rose'}`}>
                <span className="text-lg">{tab.icon}</span>
                <span className="font-medium text-[10px] md:text-sm">{t(tab.label)}</span>
              </button>
            </li>
          ))}
          <li className="pt-2 md:pt-4 border-t border-gray-100 col-span-3 md:col-span-1">
            <button onClick={()=>mutate()} disabled={isPending} className="w-full flex items-center justify-center md:justify-start gap-3 px-4 py-3 rounded-2xl text-red-400 hover:bg-red-50 transition-all">
              <FaSignOutAlt className="text-lg" />
              <span className="font-medium text-sm">{t("logout")}</span>
            </button>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
