import React, { useState } from 'react';
import { 
  FileText, 
  Search, 
  Upload, 
  ExternalLink, 
  Sparkles, 
  BookOpen, 
  CheckCircle2,
  FileSearch
} from 'lucide-react';
import { getLocalizedResearch, getLocalizedResearchDoc } from '../data/localizedData';
import { ResearchDocument } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface ResearchViewProps {
  onOpenAi: () => void;
  onNavigateToAi?: (mode?: string) => void;
}

type ResearchCategory = 'All' | 'Educational Knowledge' | 'Scientific Knowledge' | 'Research Papers' | 'Real-World Applications';

export const ResearchView: React.FC<ResearchViewProps> = ({ onOpenAi, onNavigateToAi }) => {
  const { t, language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<ResearchCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDoc, setSelectedDoc] = useState<ResearchDocument | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

  const categories: { id: ResearchCategory; label: string }[] = [
    { id: 'All', label: language === 'th' ? 'ทั้งหมด' : 'All' },
    { id: 'Educational Knowledge', label: language === 'th' ? 'ความรู้เพื่อการศึกษา' : 'Educational Knowledge' },
    { id: 'Scientific Knowledge', label: language === 'th' ? 'ความรู้ทางวิทยาศาสตร์' : 'Scientific Knowledge' },
    { id: 'Research Papers', label: language === 'th' ? 'บทความวิจัย' : 'Research Papers' },
    { id: 'Real-World Applications', label: language === 'th' ? 'การประยุกต์ใช้จริง' : 'Real-World Applications' },
  ];

  const researchDocs = getLocalizedResearch(language);

  const filteredDocs = researchDocs.filter((doc) => {
    const matchesCat = selectedCategory === 'All' || doc.category === selectedCategory;
    const matchesQuery =
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.abstract.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.authors.some((a) => a.toLowerCase().includes(searchQuery.toLowerCase())) ||
      doc.doi.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  const activeDoc = selectedDoc ? getLocalizedResearchDoc(selectedDoc.id, language) : null;

  const handleSimulateUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setUploadNotice(
      language === 'th'
        ? 'เอกสารได้รับการนำเข้าสู่บัฟเฟอร์ในเครื่องแล้ว ระบบ Vector Embedding ด้วย Gemini API และ Cloud Storage จะทำงานเมื่อเชื่อมต่อเซิร์ฟเวอร์'
        : 'Document ingested into local workspace buffer. RAG vector embedding with Gemini API & Cloud Storage will run upon backend binding.'
    );
    setTimeout(() => {
      setIsUploadModalOpen(false);
      setUploadNotice(null);
    }, 2500);
  };

  return (
    <div className="space-y-8 py-4">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="text-xs font-mono text-cyan-400 mb-1">
            {t('res.kicker')}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            {t('res.title')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            {t('res.desc')}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              if (onNavigateToAi) {
                onNavigateToAi('paper_analyzer');
              } else {
                setIsUploadModalOpen(true);
              }
            }}
            className="px-3.5 py-2 rounded-lg bg-[#152238] hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs font-medium flex items-center gap-1.5 transition-colors"
          >
            <Upload className="w-3.5 h-3.5 text-cyan-400" />
            <span>{t('res.upload_btn')}</span>
          </button>

          <button
            onClick={() => {
              if (onNavigateToAi) {
                onNavigateToAi('researcher');
              } else {
                onOpenAi();
              }
            }}
            className="px-3.5 py-2 rounded-lg bg-gradient-to-r from-purple-900/80 to-cyan-900/80 hover:from-purple-800 hover:to-cyan-800 text-cyan-200 border border-cyan-500/40 text-xs font-medium flex items-center gap-1.5 transition-all shadow-[0_0_12px_rgba(0,229,255,0.2)]"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            <span>{t('res.ask_paper_ai')}</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {/* Category Filter Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-md transition-all whitespace-nowrap shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                  : 'bg-[#111A2E] text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('res.search_placeholder')}
            className="w-full bg-[#111A2E] border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
          />
        </div>
      </div>

      {/* Document Catalog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredDocs.map((doc) => (
          <div
            key={doc.id}
            className="p-6 rounded-xl bg-[#111A2E] border border-slate-800 hover:border-cyan-500/30 transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>{doc.year} · {doc.category}</span>
                <span className="text-cyan-300 font-semibold">{doc.verificationStatus}</span>
              </div>

              <h3 className="text-base font-bold text-white leading-snug">
                {doc.title}
              </h3>

              <div className="text-xs text-slate-300">
                {doc.authors.join(', ')}
              </div>

              <div className="text-xs text-slate-400 font-mono">
                {t('res.source_label')} <span className="text-slate-300">{doc.originalSource}</span>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                {doc.abstract}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-800/80 space-y-2">
              <div className="text-[11px] font-mono text-cyan-400/90 truncate">
                DOI: {doc.doi}
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={() => setSelectedDoc(doc)}
                  className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                >
                  <FileSearch className="w-3.5 h-3.5" />
                  <span>{t('res.inspect_btn')}</span>
                </button>
                <button
                  onClick={onOpenAi}
                  className="text-xs text-purple-300 hover:text-purple-200 flex items-center gap-1"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t('res.analyze_btn')}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredDocs.length === 0 && (
        <div className="p-12 rounded-xl bg-[#111A2E] border border-slate-800 text-center space-y-2">
          <BookOpen className="w-8 h-8 text-slate-600 mx-auto" />
          <h4 className="text-sm font-semibold text-white">{t('res.no_docs_title')}</h4>
          <p className="text-xs text-slate-400">{t('res.no_docs_desc')}</p>
        </div>
      )}

      {/* Detail Modal */}
      {activeDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-[#0F172A] border border-cyan-500/30 rounded-xl p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="text-xs font-mono text-cyan-400">
                {activeDoc.year} · {activeDoc.category} · {activeDoc.verificationStatus}
              </div>
              <button
                onClick={() => setSelectedDoc(null)}
                className="text-slate-400 hover:text-white text-xs font-mono"
              >
                {t('res.close_btn')}
              </button>
            </div>

            <h2 className="text-xl font-bold text-white leading-snug">
              {activeDoc.title}
            </h2>

            <div className="text-xs text-slate-300">
              <span className="text-slate-400 font-mono">{t('res.authors_label')} </span>
              {activeDoc.authors.join(', ')}
            </div>

            <div className="text-xs text-slate-300">
              <span className="text-slate-400 font-mono">{t('res.pub_source_label')} </span>
              {activeDoc.originalSource}
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-mono text-slate-400 uppercase">{t('res.abstract_label')}</div>
              <p className="text-xs text-slate-300 leading-relaxed bg-[#0A0F1F] p-4 rounded-lg border border-slate-800">
                {activeDoc.abstract}
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-mono text-slate-400 uppercase">{t('res.findings_label')}</div>
              <div className="space-y-1.5">
                {activeDoc.keyFindings.map((kf, i) => (
                  <div key={i} className="text-xs text-slate-300 flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{kf}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>DOI: {activeDoc.doi}</span>
              <button
                onClick={() => {
                  setSelectedDoc(null);
                  onOpenAi();
                }}
                className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-sans"
              >
                <Sparkles className="w-3.5 h-3.5" /> {t('res.discuss_ai')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Paper Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#0F172A] border border-cyan-500/30 rounded-xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Upload className="w-4 h-4 text-cyan-400" />
              {t('res.ingest_title')}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t('res.ingest_desc')}
            </p>

            <form onSubmit={handleSimulateUpload} className="space-y-3">
              <div>
                <label className="text-xs text-slate-300 font-mono block mb-1">
                  {t('res.doi_label')}
                </label>
                <input
                  type="text"
                  placeholder="e.g. 10.1103/PhysRevLett.85.441"
                  required
                  className="w-full bg-[#0A0F1F] border border-slate-700 rounded-md p-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="text-xs text-slate-300 font-mono block mb-1">
                  {t('res.cat_label')}
                </label>
                <select className="w-full bg-[#0A0F1F] border border-slate-700 rounded-md p-2.5 text-xs text-white focus:outline-none focus:border-cyan-400">
                  <option value="Research Papers">{language === 'th' ? 'บทความวิจัย' : 'Research Papers'}</option>
                  <option value="Scientific Knowledge">{language === 'th' ? 'ความรู้ทางวิทยาศาสตร์' : 'Scientific Knowledge'}</option>
                  <option value="Educational Knowledge">{language === 'th' ? 'ความรู้เพื่อการศึกษา' : 'Educational Knowledge'}</option>
                  <option value="Real-World Applications">{language === 'th' ? 'การประยุกต์ใช้จริง' : 'Real-World Applications'}</option>
                </select>
              </div>

              {uploadNotice && (
                <div className="p-2.5 rounded bg-cyan-950/70 border border-cyan-500/30 text-xs text-cyan-200">
                  {uploadNotice}
                </div>
              )}

              <div className="pt-2 flex items-center justify-end gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  className="px-3 py-1.5 rounded text-slate-400 hover:text-white"
                >
                  {t('res.cancel_btn')}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold"
                >
                  {t('res.submit_ingest_btn')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
