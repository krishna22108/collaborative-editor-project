import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, 
  Grid, 
  List, 
  Filter, 
  ArrowUpDown, 
  ChevronDown,
  FileText,
  Clock,
  MoreHorizontal,
  Search,
  Users,
  Trash2
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './Header'; // Reusing your existing Header or I will create a refined version
import { toast } from 'react-toastify';
import axios from 'axios';

export default function Dashboard() {
  const navigate = useNavigate();
  const [documents, setDocuments] = useState([]);
  const [view, setView] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      // Assuming your backend has this endpoint, otherwise I'll fallback to dummy data
      const response = await axios.get('http://localhost:4000/documents');
      setDocuments(response.data || []);
    } catch (error) {
      console.error("Error fetching documents:", error);
      // Fallback for demo if API isn't ready
      setDocuments([
        { id: '1', title: 'Project Proposal', updated_at: new Date(), owner: 'You' },
        { id: '2', title: 'Meeting Notes', updated_at: new Date(), owner: 'You' },
        { id: '3', title: 'Design Specs', updated_at: new Date(), owner: 'You' },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation(); // Prevent opening the editor
    if (window.confirm("Are you sure you want to delete this document?")) {
      try {
        await axios.delete(`http://localhost:4000/documents/${id}`);
        toast.success("Document deleted");
        fetchDocuments(); // Refresh the list
      } catch (error) {
        console.error("Error deleting document:", error);
        // Fallback for demo: remove from local state
        setDocuments(prev => prev.filter(doc => doc.id !== id));
        toast.info("Removed from view (Demo mode)");
      }
    }
  };

  const createNewDoc = () => {
    const id = Math.floor(100 + Math.random() * 900); // Simple numeric room ID
    toast.success("Creating new document...");
    setTimeout(() => {
      navigate(`/editor`); // In your app, Editor handles the room join
    }, 500);
  };

  const filteredDocs = documents.filter(doc => 
    doc.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col">
      <Header />
      
      <main className="flex-1 max-w-7xl mx-auto w-full p-6 md:p-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-slate-900">My Workspace</h1>
            <p className="text-slate-500 mt-2 font-medium">Manage your collaborative documents and real-time sessions.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative group">
               <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
               <input 
                type="text"
                placeholder="Search documents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all w-64 shadow-sm"
               />
            </div>
            
            <div className="flex items-center bg-white rounded-xl border border-slate-200 p-1 shadow-sm">
              <button 
                onClick={() => setView('grid')}
                className={cn("p-1.5 px-3 rounded-lg flex items-center gap-1.5 transition-all", view === 'grid' ? "bg-blue-50 text-blue-600 shadow-sm" : "text-slate-500 hover:text-blue-600")}
              >
                <Grid className="w-4 h-4" />
                <span className="text-xs font-bold">Grid</span>
              </button>
              <button 
                onClick={() => setView('list')}
                className={cn("p-1.5 px-3 rounded-lg flex items-center gap-1.5 transition-all", view === 'list' ? "bg-blue-50 text-blue-600 shadow-sm" : "text-slate-500 hover:text-blue-600")}
              >
                <List className="w-4 h-4" />
                <span className="text-xs font-bold">List</span>
              </button>
            </div>
            
            <button 
              onClick={createNewDoc}
              className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20"
            >
              <Plus className="w-4 h-4" />
              New Doc
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-48 bg-white border border-slate-200 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className={cn(
            "grid gap-6",
            view === 'grid' ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"
          )}>
            {/* Create New Card */}
            {view === 'grid' && (
              <motion.button 
                whileHover={{ y: -5 }}
                onClick={createNewDoc}
                className="group flex flex-col items-center justify-center p-8 bg-white border-2 border-dashed border-blue-200 rounded-2xl hover:border-blue-500 hover:bg-blue-50 transition-all min-h-[220px] shadow-sm"
              >
                <div className="w-14 h-14 bg-blue-100 group-hover:bg-blue-600 group-hover:text-white text-blue-600 rounded-full flex items-center justify-center mb-4 transition-all shadow-sm">
                  <Plus className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-lg group-hover:text-blue-600 transition-colors text-slate-900">Start New</h3>
                <p className="text-slate-500 text-xs mt-1 font-medium italic">Create a fresh document</p>
              </motion.button>
            )}

            {filteredDocs.map(doc => (
              <DocumentCard 
                key={doc.id} 
                doc={doc} 
                view={view} 
                onClick={() => navigate(`/editor`)} 
                onDelete={(e) => handleDelete(e, doc.id)}
              />
            ))}
            
            {filteredDocs.length === 0 && (
               <div className="col-span-full py-20 flex flex-col items-center justify-center text-slate-400">
                  <FileText className="w-16 h-16 opacity-10 mb-4" />
                  <p className="text-lg font-medium">No documents found</p>
               </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

function DocumentCard({ doc, view, onClick, onDelete }) {
  const isGrid = view === 'grid';
  
  return (
    <motion.div 
      layout
      whileHover={{ y: -5 }}
      onClick={onClick}
      className={cn(
        "bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all group cursor-pointer overflow-hidden",
        isGrid ? "p-6 flex flex-col justify-between min-h-[220px]" : "p-4 flex items-center gap-4"
      )}
    >
      <div className={cn("flex items-start justify-between", !isGrid && "flex-1")}>
        <div className={cn(
          "rounded-xl flex items-center justify-center transition-transform group-hover:scale-110",
          isGrid ? "w-12 h-12 bg-blue-50 text-blue-600" : "w-10 h-10 bg-blue-50 text-blue-600"
        )}>
          <FileText className="w-6 h-6" />
        </div>
        {!isGrid && (
          <div className="flex-1 ml-4">
            <h3 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors truncate">{doc.title}</h3>
            <p className="text-[10px] text-slate-400 font-medium mt-0.5 uppercase tracking-wider">
               Updated {new Date(doc.updated_at).toLocaleDateString()}
            </p>
          </div>
        )}
        <div className="flex items-center gap-1">
          <button 
            onClick={onDelete}
            className="text-slate-300 hover:text-red-500 p-2 rounded-xl hover:bg-red-50 transition-all"
            title="Delete Document"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button className="text-slate-300 hover:text-blue-600 p-2 rounded-xl hover:bg-slate-50 transition-all">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>

      {isGrid && (
        <div className="mt-4">
          <h3 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors line-clamp-2">{doc.title}</h3>
          <p className="text-[10px] text-slate-400 font-bold mt-2 flex items-center gap-1.5 uppercase tracking-wider">
            <Clock className="w-3 h-3" />
            Edited {new Date(doc.updated_at).toLocaleDateString()}
          </p>
        </div>
      )}

      <div className={cn("flex items-center justify-between", isGrid ? "mt-6" : "ml-auto")}>
        <div className="flex -space-x-2">
          {[1, 2].map(i => (
            <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 overflow-hidden ring-1 ring-slate-100 shadow-sm">
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${doc.id + i}`} alt="User" />
            </div>
          ))}
          <div className="w-8 h-8 rounded-full border-2 border-white bg-blue-50 flex items-center justify-center text-[10px] font-black text-blue-600 shadow-sm">
            +2
          </div>
        </div>
        <div className="flex items-center gap-2">
            <Users className="w-3.5 h-3.5 text-slate-300" />
            <span className="text-[9px] font-black uppercase tracking-widest px-2 py-1 bg-slate-50 text-slate-500 rounded-md group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
              Active
            </span>
        </div>
      </div>
    </motion.div>
  );
}
