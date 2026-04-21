import { useState } from 'react';
import { 
  ArrowLeft, User, Bell, Lock, Globe, CreditCard, 
  Shield, Trash2, Save, Check, ChevronRight
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

interface SettingsProps {
  onNavigate: (page: string) => void;
}

export function Settings({ onNavigate }: SettingsProps) {
  const { isRTL, lang, setLang } = useLanguage();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [saved, setSaved] = useState(false);

  const tabs = [
    { id: 'profile', icon: User, label: isRTL ? 'الملف الشخصي' : 'Profile' },
    { id: 'notifications', icon: Bell, label: isRTL ? 'الإشعارات' : 'Notifications' },
    { id: 'security', icon: Lock, label: isRTL ? 'الأمان' : 'Security' },
    { id: 'language', icon: Globe, label: isRTL ? 'اللغة' : 'Language' },
    { id: 'billing', icon: CreditCard, label: isRTL ? 'الفواتير' : 'Billing' },
    { id: 'privacy', icon: Shield, label: isRTL ? 'الخصوصية' : 'Privacy' },
  ];

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => onNavigate('dashboard')}
                className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-slate-600" />
              </button>
              <h1 className="text-xl font-bold text-slate-900">
                {isRTL ? 'الإعدادات' : 'Settings'}
              </h1>
            </div>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
              <span>{saved ? (isRTL ? 'تم الحفظ' : 'Saved') : (isRTL ? 'حفظ' : 'Save')}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full md:w-64 shrink-0">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                  <ChevronRight className={`w-4 h-4 ms-auto ${activeTab === tab.id ? 'text-blue-500' : 'text-slate-400'}`} />
                </button>
              ))}
            </nav>

            {/* Danger Zone */}
            <div className="mt-8 pt-8 border-t border-slate-200">
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
                <Trash2 className="w-5 h-5" />
                <span>{isRTL ? 'حذف الحساب' : 'Delete Account'}</span>
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              {activeTab === 'profile' && (
                <div className="space-y-6">
                  <h2 className="text-lg font-semibold text-slate-900">
                    {isRTL ? 'الملف الشخصي' : 'Profile Settings'}
                  </h2>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xl font-bold">
                      {user?.name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || 'U'}
                    </div>
                    <button className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
                      {isRTL ? 'تغيير الصورة' : 'Change Photo'}
                    </button>
                  </div>

                  <div className="grid gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        {isRTL ? 'الاسم' : 'Name'}
                      </label>
                      <input
                        type="text"
                        defaultValue={user?.name || ''}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        {isRTL ? 'البريد الإلكتروني' : 'Email'}
                      </label>
                      <input
                        type="email"
                        defaultValue={user?.email || ''}
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'language' && (
                <div className="space-y-6">
                  <h2 className="text-lg font-semibold text-slate-900">
                    {isRTL ? 'إعدادات اللغة' : 'Language Settings'}
                  </h2>
                  
                  <div className="space-y-3">
                    <button
                      onClick={() => setLang('en')}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border transition-colors ${
                        lang === 'en' ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <span className="font-medium">English</span>
                      {lang === 'en' && <Check className="w-5 h-5 text-blue-600" />}
                    </button>
                    <button
                      onClick={() => setLang('ar')}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border transition-colors ${
                        lang === 'ar' ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <span className="font-medium">العربية</span>
                      {lang === 'ar' && <Check className="w-5 h-5 text-blue-600" />}
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'notifications' && (
                <div className="space-y-6">
                  <h2 className="text-lg font-semibold text-slate-900">
                    {isRTL ? 'إعدادات الإشعارات' : 'Notification Settings'}
                  </h2>
                  <p className="text-slate-500">
                    {isRTL ? 'قم بإدارة إشعاراتك هنا' : 'Manage your notifications here'}
                  </p>
                </div>
              )}

              {activeTab === 'security' && (
                <div className="space-y-6">
                  <h2 className="text-lg font-semibold text-slate-900">
                    {isRTL ? 'إعدادات الأمان' : 'Security Settings'}
                  </h2>
                  <p className="text-slate-500">
                    {isRTL ? 'قم بإدارة إعدادات الأمان هنا' : 'Manage your security settings here'}
                  </p>
                </div>
              )}

              {activeTab === 'billing' && (
                <div className="space-y-6">
                  <h2 className="text-lg font-semibold text-slate-900">
                    {isRTL ? 'إعدادات الفواتير' : 'Billing Settings'}
                  </h2>
                  <p className="text-slate-500">
                    {isRTL ? 'قم بإدارة الفواتير والدفع هنا' : 'Manage your billing and payments here'}
                  </p>
                </div>
              )}

              {activeTab === 'privacy' && (
                <div className="space-y-6">
                  <h2 className="text-lg font-semibold text-slate-900">
                    {isRTL ? 'إعدادات الخصوصية' : 'Privacy Settings'}
                  </h2>
                  <p className="text-slate-500">
                    {isRTL ? 'قم بإدارة إعدادات الخصوصية هنا' : 'Manage your privacy settings here'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
