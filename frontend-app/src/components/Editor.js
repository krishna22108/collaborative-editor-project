import React, { useState, useEffect, useCallback, useRef } from "react";
import io from "socket.io-client";
import { useAuth } from "./AuthProvider";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { 
  Sparkles, 
  Users, 
  ChevronLeft, 
  Cloud, 
  X,
  FileText,
  Save,
  Check
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import RichTextEditor from "./RichTextEditor";
import { generateSummary } from "../services/gemini";
import { cn } from "../lib/utils";

const socket = io("http://localhost:4000");

function Editor() {
  const navigate = useNavigate();
  const { user: loggedInUser } = useAuth();
  const [room, setRoom] = useState("");
  const [documentTitle, setDocumentTitle] = useState("Untitled Document");
  const [documentContent, setDocumentContent] = useState("<p>Start writing...</p>");
  const [isSaving, setIsSaving] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summary, setSummary] = useState("");
  const [showCollabPanel, setShowCollabPanel] = useState(false);
  const [typingUsers, setTypingUsers] = useState([]);
  const [roomJoined, setRoomJoined] = useState(false);

  const editorRef = useRef(null);
  const isRemoteUpdateRef = useRef(false);

  useEffect(() => {
    if (!loggedInUser) {
      navigate("/");
      return;
    }

    socket.on("document-content-update", (updatedContent) => {
      isRemoteUpdateRef.current = true;
      setDocumentContent(updatedContent);
    });

    socket.on("typing_indicator", ({ fullname, isTyping }) => {
      setTypingUsers((prevUsers) => {
        if (isTyping) {
          if (!prevUsers.includes(fullname)) return [...prevUsers, fullname];
        } else {
          return prevUsers.filter((user) => user !== fullname);
        }
        return prevUsers;
      });
    });

    socket.on("save-document-success", () => {
      toast.success("Document saved!");
      setIsSaving(false);
    });

    return () => {
      socket.off("document-content-update");
      socket.off("typing_indicator");
      socket.off("save-document-success");
    };
  }, [loggedInUser, navigate]);

  const joinRoom = () => {
    if (room !== "") {
      socket.emit("join_room", room);
      setRoomJoined(true);
      toast.info(`Joined room ${room}`);
    } else {
      toast.warning("Enter a room number");
    }
  };

  const handleContentChange = (newContent) => {
    if (isRemoteUpdateRef.current) {
      isRemoteUpdateRef.current = false;
      return;
    }
    setDocumentContent(newContent);
    if (roomJoined) {
      socket.emit("edit-document", { room, content: newContent });
    }
  };

  const handleSaveDocument = () => {
    setIsSaving(true);
    socket.emit("save-document", {
      title: documentTitle,
      content: documentContent,
      fullname: loggedInUser.fullname,
      email: loggedInUser.email,
    });
  };

  const handleSummarize = async () => {
    if (!documentContent || documentContent === "<p>Start writing...</p>") {
        toast.warning("Write some content first!");
        return;
    }
    setIsSummarizing(true);
    setShowSummary(true);
    
    // Strip HTML tags for AI processing
    const plainText = documentContent.replace(/<[^>]*>/g, ' ');
    const result = await generateSummary(plainText);
    setSummary(result);
    setIsSummarizing(false);
  };

  return (
    <div className="flex flex-col h-screen bg-[#f8fafc] overflow-hidden">
      {/* Refined Header */}
      <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 shrink-0 z-50 shadow-sm">
        <div className="flex items-center gap-3 overflow-hidden">
          <button onClick={() => navigate("/dashboard")} className="p-2 hover:bg-slate-100 rounded-lg transition-colors shrink-0">
            <ChevronLeft className="w-5 h-5 text-slate-500" />
          </button>
          <div className="bg-blue-600 p-1.5 rounded-lg text-white shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div className="flex flex-col min-w-0">
            <input 
              value={documentTitle} 
              onChange={(e) => setDocumentTitle(e.target.value)}
              className="bg-transparent border-none focus:ring-0 p-0 font-bold text-sm text-slate-900 truncate outline-none w-full"
              placeholder="Untitled Document"
            />
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <Cloud className={cn("w-3 h-3", isSaving && "animate-pulse text-blue-500")} />
              <span>{isSaving ? 'Saving...' : 'Synced'}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Join Room UI - Cleaned up */}
          <div className="hidden md:flex items-center bg-slate-100 rounded-xl p-1 mr-2 border border-slate-200">
            <input
              type="text"
              className="bg-transparent border-none focus:ring-0 text-[10px] font-bold px-3 w-20 outline-none"
              placeholder="ROOM ID"
              value={room}
              onChange={(e) => setRoom(e.target.value)}
            />
            <button
              className={cn(
                "px-3 py-1 rounded-lg text-[10px] font-black transition-all",
                roomJoined ? "bg-green-500 text-white" : "bg-white text-slate-700 shadow-sm hover:bg-slate-50"
              )}
              onClick={joinRoom}
            >
              {roomJoined ? <Check className="w-3 h-3" /> : "JOIN"}
            </button>
          </div>

          <button 
            onClick={handleSummarize}
            className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl border border-slate-200 transition-all active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="hidden sm:inline">AI Summary</span>
          </button>

          <button 
            onClick={() => setShowCollabPanel(!showCollabPanel)}
            className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-blue-600 bg-blue-50 rounded-xl border border-blue-100 hover:bg-blue-100 transition-all active:scale-95"
          >
            <Users className="w-4 h-4" />
            <span>{typingUsers.length + 1}</span>
          </button>
          
          <button 
            onClick={handleSaveDocument}
            disabled={isSaving}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl text-xs font-black shadow-lg shadow-blue-500/20 disabled:opacity-50 transition-all active:scale-95"
          >
            <Save className="w-4 h-4" />
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden relative">
        <main className="flex-1 relative overflow-hidden">
          <RichTextEditor
            ref={editorRef}
            content={documentContent}
            onChange={handleContentChange}
            placeholder="Write something amazing..."
          />
        </main>

        <AnimatePresence>
          {showSummary && (
            <motion.aside 
              initial={{ x: 350 }}
              animate={{ x: 0 }}
              exit={{ x: 350 }}
              className="w-80 bg-white border-l border-slate-200 flex flex-col shadow-2xl z-40"
            >
              <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-2 text-blue-600">
                  <Sparkles className="w-5 h-5 fill-blue-50" />
                  <h3 className="font-black text-sm uppercase tracking-tighter">AI Summary</h3>
                </div>
                <button onClick={() => setShowSummary(false)} className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                {isSummarizing ? (
                  <div className="space-y-4">
                    <div className="h-3 bg-slate-100 rounded-full animate-pulse w-3/4" />
                    <div className="h-3 bg-slate-100 rounded-full animate-pulse w-full" />
                    <div className="h-3 bg-slate-100 rounded-full animate-pulse w-5/6" />
                  </div>
                ) : (
                  <div className="text-sm text-slate-600 leading-relaxed font-medium">
                    {summary}
                  </div>
                )}
              </div>

              <div className="p-5 bg-slate-50 border-t border-slate-100">
                <button 
                  onClick={handleSummarize}
                  className="w-full py-3 bg-blue-600 text-white rounded-xl text-xs font-black shadow-lg shadow-blue-500/10 hover:bg-blue-700 transition-all"
                >
                  REGENERATE
                </button>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default Editor;
