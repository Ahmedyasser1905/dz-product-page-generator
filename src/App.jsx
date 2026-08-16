import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import BasicInfoSection from './components/FormBuilder/BasicInfoSection';
import PricingSection from './components/FormBuilder/PricingSection';
import MediaSection from './components/FormBuilder/MediaSection';
import TelegramSection from './components/FormBuilder/TelegramSection';
import UrgencySection from './components/FormBuilder/UrgencySection';
import BenefitsSection from './components/FormBuilder/BenefitsSection';
import ReviewsSection from './components/FormBuilder/ReviewsSection';
import ShippingSection from './components/FormBuilder/ShippingSection';
import TrackingSection from './components/FormBuilder/TrackingSection';
import ThemeSection from './components/FormBuilder/ThemeSection';
import DeviceFrame from './components/Preview/DeviceFrame';
import ExportModal from './components/ExportModal/ExportModal';

import { PRODUCT_PRESETS } from './data/defaultPresets';
import { generateStandaloneHTML } from './utils/htmlGenerator';

import { 
  FileText, 
  DollarSign, 
  Image as ImageIcon, 
  Send, 
  Clock, 
  CheckCircle, 
  Star, 
  Truck, 
  Target, 
  Palette,
  RotateCcw,
  Sparkles,
  Download
} from 'lucide-react';

export default function App() {
  const [selectedPresetId, setSelectedPresetId] = useState(PRODUCT_PRESETS[0].id);
  const [formData, setFormData] = useState(PRODUCT_PRESETS[0].data);
  const [activeTab, setActiveTab] = useState('basic');
  const [viewMode, setViewMode] = useState('mobile'); // 'mobile' | 'desktop'
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  // Synchronized compiled HTML output
  const generatedHtml = useMemo(() => {
    return generateStandaloneHTML(formData);
  }, [formData]);

  // Handle Preset Switching
  const handleSelectPreset = (presetId) => {
    const preset = PRODUCT_PRESETS.find(p => p.id === presetId);
    if (preset) {
      setSelectedPresetId(presetId);
      setFormData(preset.data);
    }
  };

  // Generic Field Updater
  const handleFieldChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Reset to current preset defaults
  const handleResetToPreset = () => {
    const preset = PRODUCT_PRESETS.find(p => p.id === selectedPresetId);
    if (preset && window.confirm('هل أنت متأكد من إعادة تعيين البيانات إلى القالب الأصلي؟')) {
      setFormData(preset.data);
    }
  };

  // Open Preview in External New Tab
  const handleOpenLiveTab = () => {
    const blob = new Blob([generatedHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
  };

  // Navigation Tabs Definition
  const tabs = [
    { id: 'basic', label: 'المعلومات الأساسية', icon: FileText },
    { id: 'pricing', label: 'السعر والعروض', icon: DollarSign },
    { id: 'media', label: 'معرض الصور', icon: ImageIcon },
    { id: 'telegram', label: 'إشعارات تليغرام', icon: Send },
    { id: 'urgency', label: 'العداد والندرة', icon: Clock },
    { id: 'benefits', label: 'المميزات والفوائد', icon: CheckCircle },
    { id: 'reviews', label: 'آراء الزبائن', icon: Star },
    { id: 'shipping', label: 'التوصيل والضمان', icon: Truck },
    { id: 'tracking', label: 'بيكسل الإعلانات', icon: Target },
    { id: 'theme', label: 'المظهر والخطوط', icon: Palette },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-cairo selection:bg-emerald-500 selection:text-white">
      
      {/* Top Main Navigation */}
      <Header
        selectedPresetId={selectedPresetId}
        onSelectPreset={handleSelectPreset}
        viewMode={viewMode}
        setViewMode={setViewMode}
        onOpenExportModal={() => setIsExportModalOpen(true)}
        onOpenLiveTab={handleOpenLiveTab}
      />

      {/* Main Workspace Layout (Builder on Left/Right, Live Preview on Right/Left) */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        {/* BUILDER DASHBOARD PANE (5 Cols on large screens) */}
        <div className="lg:col-span-6 xl:col-span-5 flex flex-col bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          
          {/* Builder Tabs Header (Scrollable) */}
          <div className="bg-slate-950/80 border-b border-slate-800 p-2 overflow-x-auto no-scrollbar">
            <div className="flex gap-1.5 min-w-max">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/30 ring-1 ring-emerald-400/40'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Builder Form Content Area */}
          <div className="flex-1 p-4 sm:p-5 overflow-y-auto max-h-[calc(100vh-190px)] space-y-4">
            {activeTab === 'basic' && (
              <BasicInfoSection formData={formData} onChange={handleFieldChange} />
            )}
            {activeTab === 'pricing' && (
              <PricingSection formData={formData} onChange={handleFieldChange} />
            )}
            {activeTab === 'media' && (
              <MediaSection formData={formData} onChange={handleFieldChange} />
            )}
            {activeTab === 'telegram' && (
              <TelegramSection formData={formData} onChange={handleFieldChange} />
            )}
            {activeTab === 'urgency' && (
              <UrgencySection formData={formData} onChange={handleFieldChange} />
            )}
            {activeTab === 'benefits' && (
              <BenefitsSection formData={formData} onChange={handleFieldChange} />
            )}
            {activeTab === 'reviews' && (
              <ReviewsSection formData={formData} onChange={handleFieldChange} />
            )}
            {activeTab === 'shipping' && (
              <ShippingSection formData={formData} onChange={handleFieldChange} />
            )}
            {activeTab === 'tracking' && (
              <TrackingSection formData={formData} onChange={handleFieldChange} />
            )}
            {activeTab === 'theme' && (
              <ThemeSection formData={formData} onChange={handleFieldChange} />
            )}
          </div>

          {/* Builder Footer Actions */}
          <div className="bg-slate-950/90 border-t border-slate-800 p-3 px-4 flex items-center justify-between gap-2 text-xs">
            <button
              type="button"
              onClick={handleResetToPreset}
              className="flex items-center gap-1.5 text-slate-400 hover:text-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>إعادة تعيين</span>
            </button>

            <button
              type="button"
              onClick={() => setIsExportModalOpen(true)}
              className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2 rounded-xl transition-all shadow-md shadow-emerald-900/30"
            >
              <Download className="w-3.5 h-3.5" />
              <span>تصدير الصفحة (HTML)</span>
            </button>
          </div>

        </div>

        {/* LIVE INTERACTIVE PREVIEW PANE (7 Cols on large screens) */}
        <div className="lg:col-span-6 xl:col-span-7 flex flex-col min-h-[600px] lg:min-h-0">
          <DeviceFrame
            viewMode={viewMode}
            generatedHtml={generatedHtml}
            onOpenLiveTab={handleOpenLiveTab}
          />
        </div>

      </div>

      {/* Standalone HTML & ZIP Export Modal */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        formData={formData}
        generatedHtml={generatedHtml}
      />

    </div>
  );
}
