import React from 'react';
import { Attachment } from '../types';

interface SidebarProps {
  files: Attachment[];
  isOpen: boolean;
  toggleSidebar: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ files, isOpen, toggleSidebar }) => {
  return (
    <div 
      className={`fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 text-slate-200 transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } md:relative md:translate-x-0 flex flex-col shadow-xl`}
    >
      <div className="p-6 border-b border-slate-700 flex justify-between items-center">
        <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          EconAI
        </h1>
        <button onClick={toggleSidebar} className="md:hidden text-slate-400 hover:text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="mb-6">
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Fuentes Activas</h2>
          {files.length === 0 ? (
            <p className="text-sm text-slate-500 italic">No hay documentos cargados.</p>
          ) : (
            <ul className="space-y-2">
              {files.map((file, idx) => (
                <li key={idx} className="bg-slate-800 rounded p-2 flex items-center gap-2 text-sm border border-slate-700">
                   <svg className="w-4 h-4 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                   </svg>
                   <span className="truncate text-slate-300">{file.name}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mb-6">
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Accesos Rápidos</h2>
          <div className="flex flex-col gap-2">
             <button className="text-left text-sm px-3 py-2 bg-slate-800 hover:bg-slate-700 rounded text-slate-300 transition-colors">
                📈 IBR & IPC Hoy
             </button>
             <button className="text-left text-sm px-3 py-2 bg-slate-800 hover:bg-slate-700 rounded text-slate-300 transition-colors">
                📰 Noticias Macro
             </button>
             <button className="text-left text-sm px-3 py-2 bg-slate-800 hover:bg-slate-700 rounded text-slate-300 transition-colors">
                🔍 Análisis de Riesgos
             </button>
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-slate-700 bg-slate-950">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-teal-400 flex items-center justify-center font-bold text-white text-xs">
            SR
          </div>
          <div>
            <p className="text-sm font-medium text-white">Senior Analyst</p>
            <p className="text-xs text-slate-500">Sesión Activa</p>
          </div>
        </div>
      </div>
    </div>
  );
};