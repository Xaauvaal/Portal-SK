import { useState, FC, FormEvent } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import type { DocumentRequirement, UserAccount } from '../../types';
import { ChevronDown, ExternalLink, ArrowLeft, Trash2, PlusCircle, FileText, Link, Info } from 'lucide-react';
import Card from '../common/Card';

interface AccordionItemProps {
    item: DocumentRequirement;
    isOpen: boolean;
    onClick: () => void;
    isAdmin: boolean;
    onDelete: (id: number) => void;
}

const AccordionItem: FC<AccordionItemProps> = ({ item, isOpen, onClick, isAdmin, onDelete }) => {
  return (
    <div className="border-b border-gray-200">
      <h2 className="flex items-center">
        <button
          type="button"
          className="flex-grow flex justify-between items-center w-full p-6 text-left font-semibold text-gray-800 hover:bg-gray-50 focus:outline-none"
          onClick={onClick}
          aria-expanded={isOpen}
        >
          <span>{item.title}</span>
          <ChevronDown
            className={`w-5 h-5 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>
        {isAdmin && (
          <button 
            onClick={() => onDelete(item.id)}
            className="p-2 mr-4 text-red-500 hover:bg-red-100 rounded-full transition-colors"
            aria-label={`Hapus ${item.title}`}
          >
            <Trash2 size={18} />
          </button>
        )}
      </h2>
      <div
        className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <div className="p-6 bg-gray-50">
            <p className="text-gray-600 mb-4">{item.description}</p>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-brand-secondary text-white font-semibold rounded-lg hover:bg-brand-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary transition-colors duration-200"
            >
              <ExternalLink size={18} />
              <span>Buka Berkas</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};


interface DocumentRequirementsProps {
    currentUser: UserAccount;
    documents: DocumentRequirement[];
    onAddDocument: (doc: Omit<DocumentRequirement, 'id'>) => void;
    onDeleteDocument: (id: number) => void;
}

const DocumentRequirements: FC<DocumentRequirementsProps> = ({ currentUser, documents, onAddDocument, onDeleteDocument }) => {
  const navigate = ReactRouterDOM.useNavigate();
  const [openId, setOpenId] = useState<number | null>(documents.length > 0 ? documents[0].id : null);

  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newUrl, setNewUrl] = useState('');
  
  const isAdmin = currentUser.role === 'admin';

  const handleToggle = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  const handleAddDocument = (e: FormEvent) => {
      e.preventDefault();
      if (!newTitle || !newDescription || !newUrl) {
          alert("Semua kolom harus diisi.");
          return;
      }
      onAddDocument({
          title: newTitle,
          description: newDescription,
          url: newUrl,
      });
      // Reset form
      setNewTitle('');
      setNewDescription('');
      setNewUrl('');
  };

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-brand-secondary hover:text-brand-primary font-semibold transition-colors duration-200"
      >
        <ArrowLeft size={20} />
        <span>Kembali</span>
      </button>

       {isAdmin && (
        <Card className="p-6 bg-gray-50 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Panel Admin: Tambah Berkas</h2>
          <form onSubmit={handleAddDocument} className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Judul</label>
              <div className="relative">
                <FileText className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  id="title"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-brand-primary focus:border-brand-primary"
                  placeholder="e.g., Form Kerja Praktek"
                  required
                />
              </div>
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
               <div className="relative">
                <Info className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <textarea
                  id="description"
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-brand-primary focus:border-brand-primary"
                  placeholder="Deskripsi singkat mengenai berkas"
                  rows={3}
                  required
                />
               </div>
            </div>
            <div>
              <label htmlFor="url" className="block text-sm font-medium text-gray-700 mb-1">URL Berkas</label>
              <div className="relative">
                <Link className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="url"
                  id="url"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-brand-primary focus:border-brand-primary"
                  placeholder="https://..."
                  required
                />
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-brand-secondary text-white font-semibold rounded-lg hover:bg-brand-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary transition-colors"
              >
                <PlusCircle size={18} />
                Tambah Berkas
              </button>
            </div>
          </form>
        </Card>
      )}

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="divide-y divide-gray-200">
          {documents.map((item) => (
            <AccordionItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onClick={() => handleToggle(item.id)}
              isAdmin={isAdmin}
              onDelete={onDeleteDocument}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DocumentRequirements;