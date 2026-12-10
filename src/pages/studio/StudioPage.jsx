import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Sparkles,
  Palette,
  Compass,
  Image as ImageIcon,
  BarChart3,
  Settings,
  ArrowLeft,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react';
import { loadWorkspace, saveWorkspace } from '../../services/storageService';
import StudioOverview from './StudioOverview';
import StudioOnboarding from './StudioOnboarding';
import StudioProposals from './StudioProposals';
import StudioAIComposer from './StudioAIComposer';
import StudioBrandStudio from './StudioBrandStudio';
import StudioCatalogue from './StudioCatalogue';
import StudioMediaLibrary from './StudioMediaLibrary';
import StudioAnalytics from './StudioAnalytics';
import StudioSettings from './StudioSettings';

const STUDIO_NAV = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'proposals', label: 'Proposals', icon: FileText },
  { id: 'composer', label: 'AI Composer', icon: Sparkles },
  { id: 'brand', label: 'Brand Studio', icon: Palette },
  { id: 'catalogue', label: 'Experience Catalogue', icon: Compass },
  { id: 'media', label: 'Media Library', icon: ImageIcon },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function StudioPage() {
  const [workspace, setWorkspace] = useState(() => loadWorkspace());
  const [activeSection, setActiveSection] = useState('overview');
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const handleUpdateWorkspace = (next) => {
    saveWorkspace(next);
    setWorkspace(next);
  };

  const handleNavClick = (id) => {
    setShowOnboarding(false);
    setActiveSection(id);
    setMobileNavOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF3EB] text-brand-forest flex flex-col lg:flex-row font-sans">
      {/* Studio Sidebar (Desktop) + Mobile Top Bar */}
      <aside className="lg:w-72 bg-brand-forest text-brand-cream shrink-0 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-brand-travertine/20">
        <div>
          <div className="px-6 py-5 flex items-center justify-between border-b border-brand-travertine/15">
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/assets/logo/salesmuse-logo.png"
                alt="SalesMuse"
                className="h-10 w-10 object-contain"
              />
              <div>
                <p className="font-editorial text-2xl font-bold text-white leading-none">
                  SalesMuse
                </p>
                <p className="text-[9px] font-mono uppercase tracking-[0.22em] text-brand-pink font-bold mt-1">
                  Studio Workspace
                </p>
              </div>
            </Link>

            <button
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="lg:hidden p-2 rounded-lg text-brand-cream hover:bg-white/10"
              aria-label="Toggle studio menu"
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          <nav className={`p-4 space-y-1 ${mobileNavOpen ? 'block' : 'hidden lg:block'}`}>
            {STUDIO_NAV.map((item) => {
              const Icon = item.icon;
              const isActive = !showOnboarding && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                    isActive
                      ? 'bg-brand-emerald text-white shadow-sm border border-brand-travertine/25'
                      : 'text-brand-cream/75 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-brand-pink' : 'text-brand-travertine/80'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Workspace Quick Links */}
        <div className={`p-4 border-t border-brand-travertine/15 space-y-2 ${mobileNavOpen ? 'block' : 'hidden lg:block'}`}>
          <Link
            to="/p/sample-proposal"
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-brand-travertine font-medium transition-colors"
          >
            <span>Customer Proposal View</span>
            <ExternalLink className="w-3.5 h-3.5 text-brand-pink" />
          </Link>
          <Link
            to="/"
            className="w-full flex items-center gap-2 px-4 py-2 text-xs text-brand-cream/70 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Public Website</span>
          </Link>
        </div>
      </aside>

      {/* Main Studio Workspace Canvas */}
      <main className="flex-1 min-w-0 flex flex-col">
        {/* Top Studio Context Bar */}
        <header className="bg-white/80 backdrop-blur-md border-b border-brand-travertine/40 px-6 md:px-10 py-4 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-emerald" />
            <span className="text-xs font-semibold text-brand-forest">
              {workspace.businessProfile.businessName}
            </span>
            <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-brand-travertine/40 text-brand-forest">
              {workspace.businessProfile.type === 'travel' ? 'Travel Brand' : 'Hotel & Resort'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowOnboarding(true)}
              className="text-xs font-semibold text-brand-emerald hover:text-brand-pink transition-colors"
            >
              Business Onboarding
            </button>
            <Link
              to="/demos/hotel"
              className="px-3.5 py-1.5 rounded-full border border-brand-travertine text-xs font-semibold text-brand-forest hover:border-brand-emerald"
            >
              Demo A / B
            </Link>
          </div>
        </header>

        {/* Active Studio Module */}
        <div className="p-6 md:p-10 flex-1">
          {showOnboarding ? (
            <StudioOnboarding
              workspace={workspace}
              onComplete={(updated) => {
                handleUpdateWorkspace(updated);
                setShowOnboarding(false);
                setActiveSection('overview');
              }}
              onCancel={() => setShowOnboarding(false)}
            />
          ) : (
            <>
              {activeSection === 'overview' && (
                <StudioOverview
                  workspace={workspace}
                  onNavigate={handleNavClick}
                  onStartOnboarding={() => setShowOnboarding(true)}
                />
              )}
              {activeSection === 'proposals' && (
                <StudioProposals
                  workspace={workspace}
                  onUpdateWorkspace={handleUpdateWorkspace}
                  onNavigate={handleNavClick}
                />
              )}
              {activeSection === 'composer' && (
                <StudioAIComposer
                  workspace={workspace}
                  onUpdateWorkspace={handleUpdateWorkspace}
                  onNavigate={handleNavClick}
                />
              )}
              {activeSection === 'brand' && (
                <StudioBrandStudio
                  workspace={workspace}
                  onUpdateWorkspace={handleUpdateWorkspace}
                />
              )}
              {activeSection === 'catalogue' && (
                <StudioCatalogue
                  workspace={workspace}
                  onUpdateWorkspace={handleUpdateWorkspace}
                />
              )}
              {activeSection === 'media' && (
                <StudioMediaLibrary
                  workspace={workspace}
                  onUpdateWorkspace={handleUpdateWorkspace}
                />
              )}
              {activeSection === 'analytics' && (
                <StudioAnalytics workspace={workspace} />
              )}
              {activeSection === 'settings' && (
                <StudioSettings
                  workspace={workspace}
                  onUpdateWorkspace={handleUpdateWorkspace}
                  onStartOnboarding={() => setShowOnboarding(true)}
                />
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}
