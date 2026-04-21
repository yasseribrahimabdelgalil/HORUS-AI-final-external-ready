import { useState, useMemo } from 'react';
import { 
  Monitor, Tablet, Smartphone, RefreshCw, ExternalLink, 
  ChevronDown, Home, Building2, User, PenSquare, ShoppingCart,
  BarChart3, FileText, MessageSquare, Zap
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAdmin, AdminConfig } from '../../contexts/AdminContext';

interface LivePreviewProps {
  previewDevice: 'desktop' | 'tablet' | 'mobile';
  setPreviewDevice: (device: 'desktop' | 'tablet' | 'mobile') => void;
  isPreviewMode: boolean;
}

type PreviewPage = 'home' | 'companies' | 'individuals' | 'bloggers' | 'sellers' | 'dashboard' | 'reports' | 'ai-chat';

// ============================================================================
// PREVIEW PAGE RENDERERS
// ============================================================================

function PreviewNavbar({ config, isRTL }: { config: AdminConfig; isRTL: boolean }) {
  return (
    <div 
      className="h-12 flex items-center justify-between px-4 border-b"
      style={{ 
        backgroundColor: config.brand.backgroundColor,
        borderColor: config.brand.primaryColor + '20'
      }}
    >
      <div className="flex items-center gap-2">
        <div 
          className="w-6 h-6 rounded-md flex items-center justify-center"
          style={{ backgroundColor: config.brand.primaryColor }}
        >
          <Zap className="w-4 h-4 text-white" />
        </div>
        <span 
          className="text-sm font-bold"
          style={{ color: config.brand.textColor }}
        >
          {config.brand.name}
        </span>
      </div>
      <div className="hidden sm:flex items-center gap-3">
        {config.navbar.items.filter(item => item.visible).slice(0, 4).map(item => (
          <span 
            key={item.id} 
            className="text-xs"
            style={{ color: config.brand.textColor + 'aa' }}
          >
            {isRTL ? item.label.ar : item.label.en}
          </span>
        ))}
      </div>
      <div 
        className="px-3 py-1 rounded-md text-xs font-medium"
        style={{ 
          backgroundColor: config.brand.primaryColor,
          color: 'white'
        }}
      >
        {isRTL ? config.navbar.ctaButton?.text.ar : config.navbar.ctaButton?.text.en}
      </div>
    </div>
  );
}

function PreviewHero({ config, isRTL }: { config: AdminConfig; isRTL: boolean }) {
  return (
    <div 
      className="py-12 px-4 text-center"
      style={{ 
        background: `linear-gradient(135deg, ${config.brand.primaryColor}15, ${config.brand.secondaryColor}15)`
      }}
    >
      <h1 
        className="text-2xl font-bold mb-2"
        style={{ color: config.brand.textColor }}
      >
        {isRTL ? config.hero.headline.text.ar : config.hero.headline.text.en}
      </h1>
      <p 
        className="text-sm mb-6 opacity-70"
        style={{ color: config.brand.textColor }}
      >
        {isRTL ? config.hero.subheadline.text.ar : config.hero.subheadline.text.en}
      </p>
      <div className="flex justify-center gap-3">
        <button 
          className="px-4 py-2 rounded-lg text-xs font-medium text-white"
          style={{ backgroundColor: config.brand.primaryColor }}
        >
          {isRTL ? config.hero.ctaButton.text.ar : config.hero.ctaButton.text.en}
        </button>
        {config.hero.secondaryButton?.visible && (
          <button 
            className="px-4 py-2 rounded-lg text-xs font-medium border"
            style={{ 
              borderColor: config.brand.primaryColor,
              color: config.brand.primaryColor
            }}
          >
            {isRTL ? config.hero.secondaryButton.text.ar : config.hero.secondaryButton.text.en}
          </button>
        )}
      </div>
      {/* Audience Cards */}
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
        {config.hero.audienceCards.filter(c => c.visible).map(card => (
          <div 
            key={card.id}
            className="p-3 rounded-lg text-center"
            style={{ 
              backgroundColor: config.brand.backgroundColor,
              boxShadow: config.brand.shadowIntensity !== 'none' ? '0 4px 12px rgba(0,0,0,0.1)' : 'none'
            }}
          >
            <p className="text-xs font-medium" style={{ color: config.brand.textColor }}>
              {isRTL ? card.title.ar : card.title.en}
            </p>
            <p className="text-xs opacity-60" style={{ color: config.brand.textColor }}>
              {isRTL ? card.description.ar : card.description.en}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PreviewDashboard({ config, isRTL }: { config: AdminConfig; isRTL: boolean }) {
  return (
    <div className="p-4 space-y-4">
      <h2 className="text-lg font-bold" style={{ color: config.brand.textColor }}>
        {isRTL ? 'لوحة التحكم' : 'Dashboard'}
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {config.dashboard.widgets.filter(w => w.visible && w.type === 'kpi').slice(0, 4).map(widget => (
          <div 
            key={widget.id}
            className="p-3 rounded-lg"
            style={{ 
              backgroundColor: config.brand.primaryColor + '15',
              borderRadius: config.brand.borderRadius
            }}
          >
            <p className="text-xs opacity-60" style={{ color: config.brand.textColor }}>
              {isRTL ? widget.title.ar : widget.title.en}
            </p>
            <p className="text-lg font-bold mt-1" style={{ color: config.brand.primaryColor }}>
              --
            </p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {config.dashboard.widgets.filter(w => w.visible && w.type === 'chart').slice(0, 2).map(widget => (
          <div 
            key={widget.id}
            className="p-4 rounded-lg border"
            style={{ 
              backgroundColor: config.brand.backgroundColor,
              borderColor: config.brand.primaryColor + '30',
              borderRadius: config.brand.borderRadius
            }}
          >
            <p className="text-sm font-medium mb-3" style={{ color: config.brand.textColor }}>
              {isRTL ? widget.title.ar : widget.title.en}
            </p>
            <div className="h-24 rounded flex items-center justify-center" style={{ backgroundColor: config.brand.primaryColor + '10' }}>
              <BarChart3 className="w-8 h-8 opacity-30" style={{ color: config.brand.primaryColor }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PreviewReports({ config, isRTL }: { config: AdminConfig; isRTL: boolean }) {
  return (
    <div className="p-4 space-y-4">
      <h2 className="text-lg font-bold" style={{ color: config.brand.textColor }}>
        {isRTL ? 'التقارير' : 'Reports'}
      </h2>
      <div className="space-y-3">
        {config.reports.blocks.filter(b => b.visible).slice(0, 4).map(block => (
          <div 
            key={block.id}
            className="p-4 rounded-lg border"
            style={{ 
              backgroundColor: config.brand.backgroundColor,
              borderColor: config.brand.primaryColor + '20',
              borderRadius: config.brand.borderRadius
            }}
          >
            {block.title && (
              <p className="text-sm font-medium" style={{ color: config.brand.textColor }}>
                {isRTL ? block.title.ar : block.title.en}
              </p>
            )}
            <div className="h-8 mt-2 rounded" style={{ backgroundColor: config.brand.primaryColor + '10' }} />
          </div>
        ))}
      </div>
    </div>
  );
}

function PreviewAIChat({ config, isRTL }: { config: AdminConfig; isRTL: boolean }) {
  return (
    <div className="p-4 space-y-4">
      <div 
        className="p-4 rounded-lg"
        style={{ 
          background: `linear-gradient(135deg, ${config.brand.primaryColor}, ${config.brand.secondaryColor})`,
          borderRadius: config.brand.borderRadius
        }}
      >
        <p className="text-white text-sm font-medium">
          {isRTL ? config.aiChat.assistantLabel.ar : config.aiChat.assistantLabel.en}
        </p>
      </div>
      <div 
        className="p-4 rounded-lg border"
        style={{ 
          backgroundColor: config.brand.backgroundColor,
          borderColor: config.brand.primaryColor + '20',
          borderRadius: config.brand.borderRadius
        }}
      >
        <p className="text-sm mb-4" style={{ color: config.brand.textColor }}>
          {isRTL ? config.aiChat.introText.ar : config.aiChat.introText.en}
        </p>
        <div className="grid grid-cols-2 gap-2">
          {config.aiChat.suggestedPrompts.filter(p => p.visible).slice(0, 4).map(prompt => (
            <div 
              key={prompt.id}
              className="p-2 rounded text-xs text-center"
              style={{ 
                backgroundColor: config.brand.primaryColor + '15',
                color: config.brand.primaryColor,
                borderRadius: config.brand.borderRadius
              }}
            >
              {isRTL ? prompt.ar : prompt.en}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PreviewAudiencePage({ config, isRTL, type }: { config: AdminConfig; isRTL: boolean; type: string }) {
  const pageConfig = config.pages[type];
  const titles: Record<string, { ar: string; en: string }> = {
    companies: { ar: 'للشركات', en: 'For Companies' },
    individuals: { ar: 'للأفراد', en: 'For Individuals' },
    bloggers: { ar: 'للبلوجر', en: 'For Bloggers' },
    sellers: { ar: 'لتجار أونلاين', en: 'For Online Sellers' },
  };

  return (
    <div className="p-4 space-y-4">
      <div 
        className="p-6 rounded-lg text-center"
        style={{ 
          background: `linear-gradient(135deg, ${config.brand.primaryColor}, ${config.brand.secondaryColor})`,
          borderRadius: config.brand.borderRadius
        }}
      >
        <h2 className="text-xl font-bold text-white">
          {isRTL ? titles[type]?.ar : titles[type]?.en}
        </h2>
        <p className="text-white/70 text-sm mt-1">
          {isRTL ? pageConfig?.title?.ar : pageConfig?.title?.en}
        </p>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {['upload', 'clean', 'analyze'].map((step, i) => (
          <div 
            key={step}
            className="p-3 rounded-lg text-center border"
            style={{ 
              backgroundColor: config.brand.backgroundColor,
              borderColor: config.brand.primaryColor + '20',
              borderRadius: config.brand.borderRadius
            }}
          >
            <div 
              className="w-8 h-8 rounded-full mx-auto mb-2 flex items-center justify-center text-white text-xs font-bold"
              style={{ backgroundColor: config.brand.primaryColor }}
            >
              {i + 1}
            </div>
            <p className="text-xs" style={{ color: config.brand.textColor }}>
              {isRTL 
                ? ['رفع البيانات', 'تنظيف', 'تحليل'][i]
                : ['Upload Data', 'Clean', 'Analyze'][i]
              }
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PreviewFooter({ config, isRTL }: { config: AdminConfig; isRTL: boolean }) {
  return (
    <div 
      className="py-6 px-4 border-t mt-auto"
      style={{ 
        backgroundColor: config.brand.backgroundColor,
        borderColor: config.brand.primaryColor + '20'
      }}
    >
      <div className="flex flex-wrap justify-between gap-4 text-xs" style={{ color: config.brand.textColor + '80' }}>
        <div className="flex items-center gap-2">
          <div 
            className="w-5 h-5 rounded flex items-center justify-center"
            style={{ backgroundColor: config.brand.primaryColor }}
          >
            <Zap className="w-3 h-3 text-white" />
          </div>
          <span className="font-medium">{config.brand.name}</span>
        </div>
        <div className="flex gap-4">
          {config.footer.columns.filter(c => c.visible).slice(0, 2).map(col => (
            <span key={col.id}>{isRTL ? col.title.ar : col.title.en}</span>
          ))}
        </div>
      </div>
      <p className="text-xs mt-4 opacity-50" style={{ color: config.brand.textColor }}>
        {isRTL ? config.footer.copyright.ar : config.footer.copyright.en}
      </p>
    </div>
  );
}

// ============================================================================
// MAIN LIVE PREVIEW COMPONENT
// ============================================================================

export function LivePreview({ previewDevice, setPreviewDevice, isPreviewMode }: LivePreviewProps) {
  const { isRTL } = useLanguage();
  const { draftConfig, publishedConfig } = useAdmin();
  const [selectedPage, setSelectedPage] = useState<PreviewPage>('home');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Use draft config for live editing preview, published for final preview
  const activeConfig = isPreviewMode ? publishedConfig : draftConfig;

  const pageOptions: { value: PreviewPage; label: string; labelAr: string; icon: typeof Home }[] = [
    { value: 'home', label: 'Homepage', labelAr: 'الرئيسية', icon: Home },
    { value: 'companies', label: 'Companies', labelAr: 'الشركات', icon: Building2 },
    { value: 'individuals', label: 'Individuals', labelAr: 'الأفراد', icon: User },
    { value: 'bloggers', label: 'Bloggers', labelAr: 'البلوجر', icon: PenSquare },
    { value: 'sellers', label: 'Online Sellers', labelAr: 'تجار أونلاين', icon: ShoppingCart },
    { value: 'dashboard', label: 'Dashboard', labelAr: 'لوحة التحكم', icon: BarChart3 },
    { value: 'reports', label: 'Reports', labelAr: 'التقارير', icon: FileText },
    { value: 'ai-chat', label: 'AI Chat', labelAr: 'محادثة AI', icon: MessageSquare },
  ];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 500);
  };

  const deviceWidths = {
    desktop: 'w-full',
    tablet: 'max-w-2xl',
    mobile: 'max-w-sm',
  };

  const renderPreviewContent = useMemo(() => {
    switch (selectedPage) {
      case 'home':
        return (
          <>
            <PreviewNavbar config={activeConfig} isRTL={isRTL} />
            <PreviewHero config={activeConfig} isRTL={isRTL} />
            <PreviewFooter config={activeConfig} isRTL={isRTL} />
          </>
        );
      case 'companies':
      case 'individuals':
      case 'bloggers':
      case 'sellers':
        return (
          <>
            <PreviewNavbar config={activeConfig} isRTL={isRTL} />
            <PreviewAudiencePage config={activeConfig} isRTL={isRTL} type={selectedPage} />
            <PreviewFooter config={activeConfig} isRTL={isRTL} />
          </>
        );
      case 'dashboard':
        return (
          <>
            <PreviewNavbar config={activeConfig} isRTL={isRTL} />
            <PreviewDashboard config={activeConfig} isRTL={isRTL} />
          </>
        );
      case 'reports':
        return (
          <>
            <PreviewNavbar config={activeConfig} isRTL={isRTL} />
            <PreviewReports config={activeConfig} isRTL={isRTL} />
          </>
        );
      case 'ai-chat':
        return (
          <>
            <PreviewNavbar config={activeConfig} isRTL={isRTL} />
            <PreviewAIChat config={activeConfig} isRTL={isRTL} />
          </>
        );
      default:
        return null;
    }
  }, [selectedPage, activeConfig, isRTL]);

  return (
    <div className="flex-1 flex flex-col">
      {/* Preview Controls */}
      <div className="h-12 bg-slate-800/50 border-b border-slate-700 flex items-center justify-between px-4">
        {/* Page Selector */}
        <div className="relative">
          <select
            value={selectedPage}
            onChange={(e) => setSelectedPage(e.target.value as PreviewPage)}
            className="appearance-none bg-slate-700 border border-slate-600 rounded-lg px-3 py-1.5 pr-8 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          >
            {pageOptions.map(opt => (
              <option key={opt.value} value={opt.value}>
                {isRTL ? opt.labelAr : opt.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        </div>

        {/* Device Toggle */}
        <div className="flex items-center gap-1 p-1 bg-slate-700 rounded-lg">
          <button
            onClick={() => setPreviewDevice('desktop')}
            className={`p-1.5 rounded transition-colors ${previewDevice === 'desktop' ? 'bg-slate-600 text-white' : 'text-slate-400 hover:text-white'}`}
            title="Desktop"
          >
            <Monitor className="w-4 h-4" />
          </button>
          <button
            onClick={() => setPreviewDevice('tablet')}
            className={`p-1.5 rounded transition-colors ${previewDevice === 'tablet' ? 'bg-slate-600 text-white' : 'text-slate-400 hover:text-white'}`}
            title="Tablet"
          >
            <Tablet className="w-4 h-4" />
          </button>
          <button
            onClick={() => setPreviewDevice('mobile')}
            className={`p-1.5 rounded transition-colors ${previewDevice === 'mobile' ? 'bg-slate-600 text-white' : 'text-slate-400 hover:text-white'}`}
            title="Mobile"
          >
            <Smartphone className="w-4 h-4" />
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleRefresh}
            className={`p-1.5 text-slate-400 hover:text-white transition-colors ${isRefreshing ? 'animate-spin' : ''}`}
            title={isRTL ? 'تحديث' : 'Refresh'}
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <a
            href={`/${selectedPage === 'home' ? '' : selectedPage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 text-slate-400 hover:text-white transition-colors"
            title={isRTL ? 'فتح في نافذة جديدة' : 'Open in new tab'}
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Preview Frame */}
      <div className="flex-1 p-4 sm:p-6 overflow-auto bg-slate-950/50">
        <div 
          className={`mx-auto transition-all duration-300 ${deviceWidths[previewDevice]}`}
          style={{ minHeight: '400px' }}
        >
          {/* Browser Chrome */}
          <div className="bg-slate-800 rounded-t-xl border border-slate-700 border-b-0">
            <div className="flex items-center gap-2 px-4 py-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="flex-1 mx-4">
                <div className="px-3 py-1 bg-slate-700 rounded text-xs text-slate-400 text-center max-w-xs mx-auto">
                  {isPreviewMode ? 'horus-ai.com (Published)' : 'horus-ai.com (Draft)'}
                </div>
              </div>
            </div>
          </div>

          {/* Preview Content */}
          <div 
            className="bg-white rounded-b-xl border border-slate-700 border-t-0 overflow-hidden min-h-[400px] flex flex-col"
            style={{ 
              backgroundColor: activeConfig.brand.backgroundColor === '#0f172a' ? '#ffffff' : activeConfig.brand.backgroundColor,
            }}
            dir={isRTL ? 'rtl' : 'ltr'}
          >
            {isRefreshing ? (
              <div className="flex-1 flex items-center justify-center">
                <RefreshCw className="w-8 h-8 animate-spin text-slate-400" />
              </div>
            ) : (
              renderPreviewContent
            )}
          </div>
        </div>

        {/* Preview Status */}
        <div className="text-center mt-4">
          <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${
            isPreviewMode 
              ? 'bg-green-500/20 text-green-400' 
              : 'bg-amber-500/20 text-amber-400'
          }`}>
            <span className={`w-2 h-2 rounded-full ${isPreviewMode ? 'bg-green-500' : 'bg-amber-500'}`} />
            {isPreviewMode 
              ? (isRTL ? 'معاينة النسخة المنشورة' : 'Viewing Published Version') 
              : (isRTL ? 'معاينة المسودة - التغييرات تظهر مباشرة' : 'Viewing Draft - Changes appear instantly')
            }
          </span>
        </div>
      </div>
    </div>
  );
}
