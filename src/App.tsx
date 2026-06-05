/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import {
  BookOpen,
  Heart,
  Star,
  MessageSquare,
  Search,
  Tag,
  FolderOpen,
  Clock,
  Sparkles,
  ChevronRight,
  Send,
  Lock,
  PlusCircle,
  TrendingUp,
  Image as ImageIcon,
  History,
  Terminal,
  LogOut,
  PenSquare,
  Trash2,
  Calendar,
  Layers,
  ArrowLeft,
  Loader2,
  ThumbsUp,
  Smile,
  ShieldAlert,
  Info,
  Sun,
  Moon,
  ArrowUp,
  BarChart2,
  X
} from "lucide-react";
import { Article, Comment, TimelineEvent, GalleryImage, ChatMessage } from "./types";

// Reusable stateful CodeBlock with a beautiful hover copy button and toast feedback.
function CodeBlock({ code, theme }: { code: string; theme: "light" | "dark"; key?: any }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {});
  };

  return (
    <div className="relative group/code my-4">
      <pre 
        className={`p-4 pr-12 rounded-xl border font-mono text-xs overflow-x-auto shadow-inner transition-all duration-300 ${
          theme === 'light' 
            ? 'bg-amber-50/50 border-amber-100/70 text-amber-950' 
            : 'bg-slate-950 border-slate-800 text-emerald-400'
        }`}
      >
        <code>{code}</code>
      </pre>
      <button
        type="button"
        onClick={handleCopy}
        className={`absolute top-2.5 right-2.5 p-1.5 rounded-lg border text-[10px] font-mono transition-all duration-200 flex items-center gap-1 opacity-100 md:opacity-0 group-hover/code:opacity-100 focus:opacity-100 cursor-pointer ${
          copied 
            ? 'bg-emerald-500/25 text-emerald-400 border-emerald-500/35 shadow-[0_0_8px_rgba(16,185,129,0.3)]' 
            : theme === 'light' 
              ? 'bg-white/80 hover:bg-white text-slate-500 hover:text-pink-500 border-rose-100 shadow-sm' 
              : 'bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-pink-400 border-slate-800/80 shadow-md'
        }`}
        title="复制极客魔法代码"
      >
        {copied ? (
          <>
            <span className="text-emerald-400 font-bold">✓</span>
            <span className="font-semibold text-emerald-400">已复制 nya!</span>
          </>
        ) : (
          <>
            <span>📋</span>
            <span>复制</span>
          </>
        )}
      </button>
    </div>
  );
}

// Cute Anime Avatars selector preset
const PRESET_AVATARS = ["🐱", "🍰", "🍭", "🍩", "🌸", "⭐", "🐰", "🦊", "🍉", "☕"];
const categories = ["All", "插画生活", "技术干货", "动漫屋"];
const allTags = ["手账", "板绘", "插画", "Vite", "React", "TypeScript", "魔能", "星宿", "日常", "企划"];

const KAOMOJI_PACK = [
  "(*^▽^*)",
  "(≧▽≦)",
  "(｡･ω･｡)",
  "(｀・ω・´)",
  "(´；ω；`)",
  "(。>︿<)_θ",
  "(๑•̀ㅂ•́)و✧",
  "(ﾉ>ω<)ﾉ",
  "(￣▽￣)~*",
  "ฅ(＾・ω・＾ฅ)",
  "QAQ",
  "OvO"
];

const getThemeForTime = (date = new Date()): "light" | "dark" => {
  const hour = date.getHours();
  return hour >= 6 && hour < 18 ? "light" : "dark";
};

const getReadingStats = (text = "") => {
  const withoutCode = text.replace(/```[\s\S]*?```/g, " ");
  const cjkCount = (withoutCode.match(/[\u4e00-\u9fff]/g) || []).length;
  const wordCount = (withoutCode.replace(/[\u4e00-\u9fff]/g, " ").match(/[A-Za-z0-9]+(?:[-'][A-Za-z0-9]+)*/g) || []).length;
  const count = cjkCount + wordCount;
  return {
    wordCount: count,
    readingMinutes: Math.max(1, Math.ceil(count / 350)),
  };
};

const formatGalleryDate = (date?: string) => {
  if (!date) return "未记录";
  return new Date(date).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
};

export default function App() {
  // Theme state: defaults to time of day (6:00 ~ 18:00 light, night is dark) if no preference is cached
  const [theme, setTheme] = useState<"light" | "dark">(
    () => {
      const stored = localStorage.getItem("hoshino_theme") as "light" | "dark" | null;
      if (stored) return stored;
      return getThemeForTime();
    }
  );

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem("hoshino_theme", nextTheme);
  };

  // Click particles for cute anime-style visual explosion
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; emoji: string; tx: string; ty: string; rot: string }[]>([]);

  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      // Create lovely anime particles (hearts, stars, candies)
      const emojis = ["✨", "💖", "🌸", "⭐", "💫", "🍓", "🍰", "🎈", "🍭", "🍩"];
      const clickX = e.clientX;
      const clickY = e.clientY;
      
      const newParticles = Array.from({ length: 6 }).map((_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const distance = 35 + Math.random() * 55;
        const ptx = (Math.cos(angle) * distance).toFixed(0) + "px";
        const pty = (Math.sin(angle) * distance).toFixed(0) + "px";
        const prot = (Math.random() * 360 - 180).toFixed(0) + "deg";
        return {
          id: Date.now() + i + Math.random(),
          x: clickX,
          y: clickY,
          emoji: emojis[Math.floor(Math.random() * emojis.length)],
          tx: ptx,
          ty: pty,
          rot: prot
        };
      });

      setParticles((prev) => [...prev, ...newParticles].slice(-40));
    };

    window.addEventListener("click", handleGlobalClick);
    return () => window.removeEventListener("click", handleGlobalClick);
  }, []);

  // Navigation / Tabs
  const [activeTab, setActiveTab] = useState<"articles" | "gallery" | "timeline" | "admin">("articles");
  
  // Article states
  const [articles, setArticles] = useState<Article[]>([]);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"latest" | "popular" | "likes">("latest");
  const [loadingArticles, setLoadingArticles] = useState(false);

  // New Comment formulation
  const [commentName, setCommentName] = useState("");
  const [commentAvatar, setCommentAvatar] = useState("🐱");
  const [commentContent, setCommentContent] = useState("");
  const [enableAiReply, setEnableAiReply] = useState(true);
  const [commentSubmitting, setCommentSubmitting] = useState(false);

  // Gallery & Timeline states
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [timeline, setTimeline] = useState<TimelineEvent[]>([]);

  // Hoshino Mascot Chat console
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "init-msg",
      sender: "bot",
      content: "大家哈喽！我是这里的博主兼智能助理 **星野 (Hoshino)** ~ 喵哈！我是一个19岁努力画插画和写代码的全栈程序员！有什么想聊的吗？快来和我对话吧 nya~ ⭐",
      createdAt: new Date().toISOString(),
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);
  const commentTextareaRef = useRef<HTMLTextAreaElement>(null);
  const articlesAbortRef = useRef<AbortController | null>(null);

  // Local interaction storage (to prevent double actions)
  const [likedArticles, setLikedArticles] = useState<string[]>([]);
  const [favoritedArticles, setFavoritedArticles] = useState<string[]>([]);
  const [likedGalleryItems, setLikedGalleryItems] = useState<string[]>([]);

  // Admin states
  const [adminPassword, setAdminPassword] = useState("");
  const [adminToken, setAdminToken] = useState<string | null>(
    localStorage.getItem("hoshino_admin_token")
  );
  const [adminStats, setAdminStats] = useState<any>(null);
  const [adminError, setAdminError] = useState("");
  const [adminArticles, setAdminArticles] = useState<Article[]>([]);
  
  // Custom admin subtab tracking and preview modal states
  const [adminSubTab, setAdminSubTab] = useState<"dashboard" | "articles" | "comments">("dashboard");
  const [previewArticle, setPreviewArticle] = useState<Article | null>(null);
  const [adminComments, setAdminComments] = useState<Comment[]>([]);

  // Gallery viewer details lightbox modal
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryImage | null>(null);

  // Debounced search query state to throttle backend requests
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");

  // Scroll listening progress and floating control state
  const [readingProgress, setReadingProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  // Article Editor Modal/State
  const [editingArticle, setEditingArticle] = useState<Partial<Article> | null>(null);
  const [adminStatusMsg, setAdminStatusMsg] = useState("");

  // UTC clock state
  const [currentTime, setCurrentTime] = useState(new Date());

  // Dynamic greetings based on current local hour (morning, afternoon, evening)
  const getGreetingByTime = () => {
    const hour = currentTime.getHours();
    if (hour >= 6 && hour < 12) {
      return {
        tag: "☀️ 朝阳初升 · 元气清晨 nya~",
        text: "“早安呀旅行者！晨光微露，温暖的草莓大福和热摩卡已经备好。今天也要元气满满地敲击键盘，和星野一起创造奇迹唷！⭐”"
      };
    } else if (hour >= 12 && hour < 18) {
      return {
        tag: "☕ 午后怡然 · 甜点时刻 nya~",
        text: "“午安！阳光正好照在书桌的猫咪雕刻上，暖洋洋的。喝杯下午茶，给大脑充个电，继续在神秘的代码星空里遨游吧！🍰”"
      };
    } else {
      return {
        tag: "🌙 繁星缀空 · 深夜灵感 desu~",
        text: "“晚上好！夜幕降临，繁星点点，正是灵感魔能最充沛的极客时间。星野陪你一同听着舒缓的Lofi，在霓虹倒影中绘梦写代码 nya~ 💫”"
      };
    }
  };

  // Listen to viewport scroll positions
  useEffect(() => {
    const handleScrollTracker = () => {
      // Reading progress indicator calculation based on content depth
      if (selectedArticle) {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalHeight > 0) {
          const calculatedPercentage = (window.scrollY / totalHeight) * 100;
          setReadingProgress(Math.min(100, Math.max(0, calculatedPercentage)));
        } else {
          setReadingProgress(0);
        }
      } else {
        setReadingProgress(0);
      }

      // Back-to-top trigger visibility
      if (window.scrollY > 350) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScrollTracker, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollTracker);
  }, [selectedArticle]);

  // Debounce searchQuery to reduce API overhead & boost UI responsiveness
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 400); // 400ms debounce
    return () => clearTimeout(handler);
  }, [searchQuery]);

  // Fetch Articles on load & filter change (utilizes debounced search query)
  useEffect(() => {
    fetchArticles();
  }, [selectedCategory, selectedTag, sortBy, debouncedSearchQuery]);

  useEffect(() => {
    return () => articlesAbortRef.current?.abort();
  }, []);

  // Load other constants on start
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const resetInitialScroll = () => window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    resetInitialScroll();
    const scrollFrame = window.requestAnimationFrame(resetInitialScroll);
    const scrollTimer = window.setTimeout(resetInitialScroll, 120);

    fetchGallery();
    fetchTimeline();
    
    // Live clock interval
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => {
      window.cancelAnimationFrame(scrollFrame);
      window.clearTimeout(scrollTimer);
      clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (!localStorage.getItem("hoshino_theme")) {
      setTheme(getThemeForTime(currentTime));
    }
  }, [currentTime]);

  // Fetch comments when viewing a specific article
  useEffect(() => {
    if (selectedArticle) {
      fetchComments(selectedArticle.id);
    }
  }, [selectedArticle]);

  // Scroll mascot chat to bottom
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, chatLoading]);

  // Load Admin list and stats if already authorized
  useEffect(() => {
    if (adminToken) {
      fetchAdminData();
    }
  }, [adminToken]);

  const fetchArticles = async () => {
    articlesAbortRef.current?.abort();
    const controller = new AbortController();
    articlesAbortRef.current = controller;
    setLoadingArticles(true);
    try {
      let url = `/api/articles?sortBy=${sortBy}`;
      if (selectedCategory) url += `&category=${encodeURIComponent(selectedCategory)}`;
      if (selectedTag) url += `&tag=${encodeURIComponent(selectedTag)}`;
      if (debouncedSearchQuery) url += `&search=${encodeURIComponent(debouncedSearchQuery)}`;

      const res = await fetch(url, { signal: controller.signal });
      const data = await res.json();
      setArticles(data);
    } catch (e: any) {
      if (e?.name !== "AbortError") {
        console.error(e);
      }
    } finally {
      if (articlesAbortRef.current === controller) {
        setLoadingArticles(false);
      }
    }
  };

  const fetchComments = async (artId: string) => {
    try {
      const res = await fetch(`/api/articles/${artId}/comments`);
      const data = await res.json();
      setComments(data);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchGallery = async () => {
    try {
      const res = await fetch("/api/gallery");
      const data = await res.json();
      setGallery(data);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchTimeline = async () => {
    try {
      const res = await fetch("/api/timeline");
      const data = await res.json();
      setTimeline(data);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchAdminData = async () => {
    try {
      // Stats
      const statsRes = await fetch("/api/admin/stats", {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (statsRes.ok) {
        const statsData = await statsRes.json();
        setAdminStats(statsData);
      }

      // Live raw articles for editable grid
      const artRes = await fetch("/api/articles");
      const artData = await artRes.json();
      setAdminArticles(artData);

      // Fetch all comments from administrative comments API (Requirement 5)
      const commentsRes = await fetch("/api/admin/comments", {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (commentsRes.ok) {
        const commentsData = await commentsRes.json();
        setAdminComments(commentsData);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!window.confirm("确定要删除这条读者言灵吗？喵 (・ω・)")) return;
    try {
      const res = await fetch(`/api/admin/comments/${commentId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const data = await res.json();
      if (data.success) {
        setAdminStatusMsg("✨ 读者言灵已被魔法震碎 desu！");
        fetchAdminData();
      } else {
        setAdminStatusMsg(`❌ 震碎失败：${data.error}`);
      }
    } catch (err) {
      setAdminStatusMsg("❌ 魔能失控，言灵消除失败！");
    }
  };

  // Article View Detail Handlers
  const handleOpenArticle = async (art: Article) => {
    setSelectedArticle(art);
    // Track local view bump
    try {
      const res = await fetch(`/api/articles/${art.id}`);
      const updatedArt = await res.json();
      // Update in our master list locally
      setArticles(articles.map((item) => (item.id === art.id ? updatedArt : item)));
    } catch (e) {
      console.error(e);
    }
  };

  // Likes & Favorites Actions
  const handleLikeArticle = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (likedArticles.includes(id)) return; // Already liked
    try {
      const res = await fetch(`/api/articles/${id}/like`, { method: "POST" });
      const data = await res.json();
      if (data.success) {
        setLikedArticles([...likedArticles, id]);
        setArticles(articles.map((a) => (a.id === id ? { ...a, likeCount: data.likeCount } : a)));
        if (selectedArticle && selectedArticle.id === id) {
          setSelectedArticle({ ...selectedArticle, likeCount: data.likeCount });
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleFavoriteArticle = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (favoritedArticles.includes(id)) return;
    try {
      const res = await fetch(`/api/articles/${id}/favorite`, { method: "POST" });
      const data = await res.json();
      if (data.success) {
        setFavoritedArticles([...favoritedArticles, id]);
        setArticles(articles.map((a) => (a.id === id ? { ...a, favoriteCount: data.favoriteCount } : a)));
        if (selectedArticle && selectedArticle.id === id) {
          setSelectedArticle({ ...selectedArticle, favoriteCount: data.favoriteCount });
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleLikeGallery = async (id: string) => {
    if (likedGalleryItems.includes(id)) return;
    try {
      const res = await fetch(`/api/gallery/${id}/like`, { method: "POST" });
      const data = await res.json();
      if (data.success) {
        setLikedGalleryItems([...likedGalleryItems, id]);
        setGallery(gallery.map((g) => (g.id === id ? { ...g, likes: data.likes } : g)));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const insertKaomoji = (kaomoji: string) => {
    const textarea = commentTextareaRef.current;
    if (!textarea) {
      setCommentContent((prev) => `${prev}${prev ? " " : ""}${kaomoji}`);
      return;
    }

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const before = commentContent.slice(0, start);
    const after = commentContent.slice(end);
    const spacerBefore = before && !before.endsWith(" ") ? " " : "";
    const spacerAfter = after && !after.startsWith(" ") ? " " : "";
    const next = `${before}${spacerBefore}${kaomoji}${spacerAfter}${after}`;
    const cursor = before.length + spacerBefore.length + kaomoji.length + spacerAfter.length;

    setCommentContent(next);
    requestAnimationFrame(() => {
      textarea.focus();
      textarea.setSelectionRange(cursor, cursor);
    });
  };

  // Submit Comments
  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedArticle) return;
    if (!commentName.trim() || !commentContent.trim()) return;

    setCommentSubmitting(true);
    try {
      const res = await fetch(`/api/articles/${selectedArticle.id}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: commentName,
          avatar: commentAvatar,
          content: commentContent,
          enableAiReply,
        }),
      });

      if (res.ok) {
        setCommentContent("");
        fetchComments(selectedArticle.id);
        // Toast notifications logic can slide in
      }
    } catch (err) {
      console.error(err);
    } finally {
      setCommentSubmitting(false);
    }
  };

  // Mascot Custom Chat with Gemini
  const handleSendMascotChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || chatLoading) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: "user",
      content: chatInput,
      createdAt: new Date().toISOString(),
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setChatLoading(true);

    try {
      const convos = [...chatMessages, userMsg];
      // Keep only last 10 messages for token context efficiency
      const slicedConvos = convos.slice(-10);

      const res = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: slicedConvos }),
      });

      const data = await res.json();
      if (data.reply) {
        setChatMessages((prev) => [
          ...prev,
          {
            id: `bot-${Date.now()}`,
            sender: "bot",
            content: data.reply,
            createdAt: new Date().toISOString(),
          },
        ]);
      } else if (data.error) {
        setChatMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            sender: "bot",
            content: `（呜呜，星野的网络好像有点失灵：${data.error} nya~ ）`,
            createdAt: new Date().toISOString(),
          },
        ]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setChatLoading(false);
    }
  };

  // Admin Security & Authenticity Flow
  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: adminPassword }),
      });
      const data = await res.json();
      if (data.success) {
        localStorage.setItem("hoshino_admin_token", data.token);
        setAdminToken(data.token);
        setAdminPassword("");
      } else {
        setAdminError(data.error || "口令不对噢！");
      }
    } catch (err) {
      setAdminError("连接服务器失败，密码错误或崩溃 (´д｀)");
    }
  };

  const handleAdminLogout = () => {
    localStorage.removeItem("hoshino_admin_token");
    setAdminToken(null);
    setAdminStats(null);
  };

  // Admin CRUD Tools
  const handleOpenCreator = () => {
    setEditingArticle({
      title: "",
      summary: "",
      content: "",
      coverImage: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=800",
      category: "插画生活",
      tags: [],
    });
  };

  const handleSaveArticle = async () => {
    if (!editingArticle || !editingArticle.title || !editingArticle.content) {
      setAdminStatusMsg("❌ 标题和内容都必须要填好噢！");
      return;
    }

    const isEdit = !!editingArticle.id;
    const url = isEdit
      ? `/api/admin/articles/${editingArticle.id}`
      : "/api/admin/articles";
    const method = isEdit ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(editingArticle),
      });

      const data = await res.json();
      if (data.success) {
        setAdminStatusMsg(`✨ 文章「${editingArticle.title}」已成功保存并上线 nya!`);
        setEditingArticle(null);
        fetchAdminData();
        fetchArticles(); // Refresh user side
      } else {
        setAdminStatusMsg(`❌ 保存失败：${data.error}`);
      }
    } catch (err) {
      setAdminStatusMsg("❌ 遇到了可怕的网络风暴，保存失败 (´·ω·`)");
    }
  };

  const handleDeleteArticle = async (id: string, title: string) => {
    if (!window.confirm(`确定要彻底销毁「${title}」吗？这个魔法不可逆 nya！`)) return;

    try {
      const res = await fetch(`/api/admin/articles/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const data = await res.json();
      if (data.success) {
        setAdminStatusMsg(`✨ 文章「${title}」及它的魔法已被彻底消除 desu！`);
        fetchAdminData();
        fetchArticles();
      } else {
        setAdminStatusMsg(`❌ 消除失败：${data.error}`);
      }
    } catch (err) {
      setAdminStatusMsg("❌ 空间魔能波动，销毁失败 (T__T)");
    }
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans selection:bg-pink-500 selection:text-white transition-colors duration-300 ${
      theme === 'light' ? 'bg-[#fdfbfb] text-slate-800' : 'bg-slate-900 text-slate-100'
    }`} id="app_root">
      
      {/* Scroll Reading Progress Bar (Requirement 1) */}
      {selectedArticle && (
        <div className="fixed top-0 left-0 w-full h-[5px] z-[100] bg-purple-950/20">
          <div
            className="h-full bg-gradient-to-r from-pink-400 via-rose-400 to-pink-600 transition-all duration-75 shadow-[0_0_8px_rgba(244,63,94,0.6)]"
            style={{ width: `${readingProgress}%` }}
          ></div>
        </div>
      )}

      {/* Floating Back to Top Control Button (Requirement 3) */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`fixed bottom-6 right-6 z-50 p-3 rounded-full border shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-115 hover:-translate-y-1 active:scale-95 group cursor-pointer ${
            theme === 'light'
              ? 'bg-white hover:bg-rose-50 border-rose-250 text-pink-500 hover:text-pink-600 shadow-rose-100/40'
              : 'bg-slate-950/90 hover:bg-slate-900 border-pink-500/35 text-pink-400 hover:text-pink-300 shadow-pink-900/45'
          }`}
          title="飞回星海顶部 nya~ 🚀"
        >
          <ArrowUp className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          <span className="sr-only">回到顶部</span>
        </button>
      )}

      {/* Dynamic Background Gradients reminiscent of dream starry anime ambiance */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className={`absolute top-[10%] left-[5%] w-[45vw] h-[45vw] rounded-full blur-[120px] animate-pulse transition-all duration-500 ${
          theme === 'light' ? 'bg-pink-200/15 mix-blend-multiply opacity-60' : 'bg-purple-900/10 mix-blend-screen opacity-100'
        }`}></div>
        <div className={`absolute bottom-[20%] right-[10%] w-[40vw] h-[40vw] rounded-full blur-[140px] transition-all duration-500 ${
          theme === 'light' ? 'bg-amber-100/15 mix-blend-multiply opacity-60' : 'bg-pink-900/10 mix-blend-screen opacity-100'
        }`}></div>
        <div className={`absolute top-[40%] right-[20%] w-[30vw] h-[30vw] rounded-full blur-[100px] transition-all duration-500 ${
          theme === 'light' ? 'bg-purple-100/15 mix-blend-multiply opacity-65' : 'bg-cyan-900/10 mix-blend-screen opacity-100'
        }`}></div>
      </div>

      {/* Primary Top Header bar */}
      <header className={`sticky top-0 z-40 backdrop-blur-md px-4 py-3 shadow-md transition-all duration-300 ${
        theme === 'light' 
          ? 'bg-white/90 border-b border-rose-100 shadow-rose-100/30' 
          : 'bg-slate-900/80 border-b border-purple-950 shadow-md'
      }`} id="app_header">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo & Subtitle */}
          <div className="flex items-center gap-3">
            <span className="text-2xl animate-spin-slow">✨</span>
            <div>
              <h1 className={`text-xl font-bold bg-gradient-to-r tracking-wide transition-all ${
                theme === 'light'
                  ? 'from-pink-600 via-purple-600 to-indigo-650'
                  : 'from-pink-400 via-purple-300 to-cyan-300'
              } bg-clip-text text-transparent`}>
                星野の秘密基地
              </h1>
              <p className={`text-xs tracking-widest font-mono transition-colors ${
                theme === 'light' ? 'text-purple-600/80' : 'text-purple-300/80'
              }`}>HOSHINO'S SECRET SPACE</p>
            </div>
          </div>

          <div className={`w-full sm:w-[300px] flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-mono transition-colors ${
            theme === 'light'
              ? 'bg-rose-50/80 border-rose-100/70 text-slate-700'
              : 'bg-slate-950/60 border-slate-800 text-slate-200'
          }`}>
            <Search className={`w-3.5 h-3.5 flex-shrink-0 ${theme === 'light' ? 'text-pink-500' : 'text-pink-400'}`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setActiveTab("articles");
                setSelectedArticle(null);
              }}
              placeholder="搜索文章..."
              className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-slate-400"
              aria-label="Search posts"
            />
          </div>

          {/* Main Navigation Menu */}
          <nav className={`flex items-center p-1.5 rounded-full border transition-all ${
            theme === 'light' ? 'bg-rose-50/70 border-rose-100/50' : 'bg-slate-950/60 border-slate-800'
          }`} id="main_navigation">
            <button
              id="nav_articles"
              onClick={() => { setActiveTab("articles"); setSelectedArticle(null); }}
              className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                activeTab === "articles"
                  ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md shadow-pink-500/20"
                  : theme === 'light'
                    ? "text-slate-600 hover:text-pink-600"
                    : "text-slate-400 hover:text-purple-300"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              随笔文章
            </button>
            <button
              id="nav_gallery"
              onClick={() => setActiveTab("gallery")}
              className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                activeTab === "gallery"
                  ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md shadow-pink-500/20"
                  : theme === 'light'
                    ? "text-slate-600 hover:text-pink-600"
                    : "text-slate-400 hover:text-purple-300"
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              幻之画册
            </button>
            <button
              id="nav_timeline"
              onClick={() => setActiveTab("timeline")}
              className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                activeTab === "timeline"
                  ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md shadow-pink-500/20"
                  : theme === 'light'
                    ? "text-slate-600 hover:text-pink-600"
                    : "text-slate-400 hover:text-purple-300"
              }`}
            >
              <History className="w-3.5 h-3.5" />
              时光成长轨
            </button>
            <button
              id="nav_admin"
              onClick={() => setActiveTab("admin")}
              className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                activeTab === "admin"
                  ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md shadow-pink-500/20"
                  : theme === 'light'
                    ? "text-slate-600 hover:text-pink-600"
                    : "text-slate-400 hover:text-purple-300"
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              秘密中枢
            </button>
          </nav>

          <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-end">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-mono transition-colors ${
              theme === 'light'
                ? 'bg-rose-50 border-rose-100/60 text-rose-700'
                : 'bg-purple-950/40 border-purple-900/50 text-purple-200'
            }`}>
              <Clock className={`w-3.5 h-3.5 animate-pulse ${theme === 'light' ? 'text-rose-500' : 'text-pink-400'}`} />
              <span>{currentTime.toLocaleString("zh-CN")}</span>
            </div>

            <button
              onClick={toggleTheme}
              className={`p-1.5 rounded-full border transition-all duration-500 hover:rotate-180 focus:outline-none ${
                theme === 'light'
                  ? 'bg-rose-50 border-rose-200 hover:bg-rose-100 text-purple-700 hover:scale-110 active:scale-95'
                  : 'bg-slate-950/60 border-slate-800 hover:border-pink-500/50 text-slate-300 hover:text-pink-400 hover:scale-110 active:scale-95'
              }`}
              title={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            >
              {theme === "light" ? (
                <Moon className="w-4 h-4 text-purple-600" />
              ) : (
                <Sun className="w-4 h-4 text-yellow-400" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Artistic Hero Banner displaying full cozy watercolor scene illustration */}
      <section className="relative w-full h-[320px] md:h-[380px] overflow-hidden flex items-end z-10" id="hero_banner">
        {/* Watercolor cozy illustration banner background */}
        <img
          src="/assets/images/anime_banner_1780569326472.png"
          alt="Cozy Anime Room"
          className={`absolute inset-0 w-full h-full object-cover origin-center scale-102 transition-all duration-1000 ${theme === 'light' ? 'brightness-[1.0] saturate-[1.1]' : 'brightness-[0.7] saturate-[1.2]'}`}
        />
        {/* Soft overlay gradient to ensure text readability */}
        <div className={`absolute inset-0 bg-gradient-to-t transition-all duration-300 ${theme === 'light' ? 'from-[#fdfbfb] via-[#fdfbfb]/30 to-transparent' : 'from-slate-900 via-slate-900/40 to-transparent'}`}></div>

        {/* Character/Mascot Floating overlay tag */}
        <div className={`absolute top-6 left-6 flex items-center gap-2 border rounded-lg px-3 py-1 text-[11px] font-mono tracking-wider backdrop-blur-sm transition-all duration-300 ${theme === 'light' ? 'bg-white/85 border-pink-200 text-slate-700 shadow-sm' : 'bg-slate-950/70 border-pink-500/40 text-slate-200'}`}>
          <Sparkles className="w-3.5 h-3.5 text-pink-400 animate-spin-slow" />
          <span className="text-current font-medium">{getGreetingByTime().tag}</span>
        </div>

        {/* Banner interior content representing creator vibe */}
        <div className="relative max-w-7xl mx-auto w-full px-4 md:px-8 pb-8 flex flex-col md:flex-row items-center md:items-end justify-between gap-6">
          <div className="flex flex-col md:flex-row items-center md:items-end gap-5 text-center md:text-left">
            
            {/* Avatar block with absolute high visual charm and subtle breathe glow */}
            <div className="relative group/avatar">
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-pink-500 via-purple-500 to-cyan-400 rounded-full blur-md opacity-75 group-hover/avatar:opacity-100 animate-pulse duration-1000"></div>
              <img
                src="/assets/images/anime_avatar_1780569315263.webp"
                alt="Hoshino"
                className={`relative w-24 h-24 md:w-28 md:h-28 rounded-full border-4 object-cover shadow-xl transition-all duration-300 ${theme === 'light' ? 'border-white bg-[#fdfbfb]' : 'border-slate-900 bg-slate-950'}`}
              />
              <span className={`absolute bottom-1 right-1 border-2 w-4 h-4 rounded-full ${theme === 'light' ? 'bg-green-500 border-white shadow-sm' : 'bg-green-500 border-slate-950'}`} title="星野在线写Bug中"></span>
            </div>

            {/* Title / Description */}
            <div className="space-y-1">
              <h2 className={`text-3xl md:text-4xl font-extrabold tracking-wide flex items-center justify-center md:justify-start gap-2 transition-colors duration-300 ${theme === 'light' ? 'text-slate-850 drop-shadow-sm' : 'text-white drop-shadow-md'}`}>
                星野 Hoshino
                <span className={`text-xs font-mono font-normal px-2 py-0.5 rounded-full border transition-all duration-300 ${theme === 'light' ? 'bg-pink-50 text-pink-600 border-pink-200' : 'bg-pink-500/20 text-pink-300 border-pink-500/30'}`}>
                  魔法程序员
                </span>
              </h2>
              <p className={`text-sm md:text-base max-w-xl transition-colors duration-300 ${theme === 'light' ? 'text-slate-650 font-medium' : 'text-slate-300'}`}>
                {getGreetingByTime().text}
              </p>
            </div>
          </div>

          {/* Core Blog Statistics in Banner Margin (No tech-larping indicators, clear human labels) */}
          <div className={`flex items-center gap-6 px-5 py-3 rounded-xl border backdrop-blur-md transition-all duration-300 ${
            theme === 'light'
              ? 'bg-white/80 border-pink-200/50 shadow-md text-slate-800'
              : 'bg-slate-950/65 border-purple-900/30 text-slate-200'
          }`}>
            <div className="text-center">
              <div className={`text-xl font-bold font-mono transition-colors ${theme === 'light' ? 'text-pink-600' : 'bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent'}`}>2026</div>
              <div className={`text-[10px] font-mono transition-colors ${theme === 'light' ? 'text-slate-500 font-medium' : 'text-slate-400'}`}>START YEAR</div>
            </div>
            <div className={`h-6 w-px transition-colors ${theme === 'light' ? 'bg-pink-100' : 'bg-purple-950'}`}></div>
            <div className="text-center">
              <div className={`text-xl font-bold font-mono transition-colors ${theme === 'light' ? 'text-purple-700' : 'text-teal-400'}`}>4</div>
              <div className={`text-[10px] font-mono transition-colors ${theme === 'light' ? 'text-slate-500 font-medium' : 'text-slate-400'}`}>CATEGORIES</div>
            </div>
            <div className={`h-6 w-px transition-colors ${theme === 'light' ? 'bg-pink-100' : 'bg-purple-950'}`}></div>
            <div className="text-center">
              <div className={`text-xl font-bold font-mono transition-colors ${theme === 'light' ? 'text-rose-600 font-extrabold' : 'text-pink-400'}`}>{articles.length}</div>
              <div className={`text-[10px] font-mono transition-colors ${theme === 'light' ? 'text-slate-500 font-medium' : 'text-slate-400'}`}>TOTAL POSTS</div>
            </div>
          </div>

        </div>
      </section>

      {/* Main Content Area: Responsive Grid combining Sidebar or Sub-consoles */}
      <main className="max-w-7xl mx-auto w-full px-4 py-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 z-10" id="main_content">
        
        {/* Left Column (8 cols): Primary Active Tab Views */}
        <div className="lg:col-span-8 flex flex-col gap-6" id="view_container">
          
          {/* ==================== TAB 1: ARTICLES FEED ==================== */}
          {activeTab === "articles" && (
            <div className="space-y-6" id="tab_articles">
              
              {/* Back button when reading a full article */}
              {selectedArticle ? (
                <div className="space-y-6 animate-fade-in" id="article_detailed_view">
                  
                  {/* Action Bar */}
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => setSelectedArticle(null)}
                      className="flex items-center gap-2 text-xs bg-slate-850 hover:bg-slate-800 text-slate-300 hover:text-white px-3.5 py-2 rounded-lg border border-slate-750 transition-all font-mono"
                    >
                      <ArrowLeft className="w-4 h-4 text-pink-400" />
                      返回文章列表
                    </button>
                    
                    <span className={`text-[11px] font-mono px-3 py-1 rounded-full border transition-all duration-300 ${theme === 'light' ? 'text-pink-600 bg-pink-50 border-pink-100 shadow-sm shadow-pink-50' : 'text-purple-300 bg-purple-950/55 border-purple-900/40'}`}>
                      第 {selectedArticle.category} 篇秘密随笔
                    </span>
                  </div>

                  {/* Glass Card containing the full styled Article */}
                  <article className={`backdrop-blur-lg rounded-2xl border overflow-hidden shadow-2xl p-6 md:p-8 space-y-6 transition-all duration-300 ${theme === 'light' ? 'bg-white/80 border-rose-100 shadow-rose-100/10' : 'bg-slate-950/40 border-slate-800'}`} id="styled_article_body">
                    
                    {/* Header Details */}
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        <span className={`text-[11px] px-2.5 py-1 rounded-md font-mono font-medium border transition-colors ${theme === 'light' ? 'bg-pink-50 text-pink-600 border-pink-100 shadow-sm' : 'bg-pink-500/20 text-pink-300 border-pink-500/30'}`}>
                          {selectedArticle.category}
                        </span>
                        {selectedArticle.tags.map((tg) => (
                          <span key={tg} className={`text-[11px] border px-2.5 py-1 rounded-md font-mono transition-colors ${theme === 'light' ? 'bg-purple-50 text-purple-650 border-purple-150' : 'bg-purple-950/50 text-purple-300/90 border-purple-900/40'}`}>
                            #{tg}
                          </span>
                        ))}
                      </div>

                      <h1 className={`text-2xl md:text-3xl font-extrabold leading-tight transition-colors ${theme === 'light' ? 'text-slate-800' : 'text-white'}`}>
                        {selectedArticle.title}
                      </h1>

                      <div className={`flex flex-wrap items-center gap-4 text-xs font-mono border-b pb-4 transition-all duration-300 ${theme === 'light' ? 'text-slate-500 border-rose-100/50' : 'text-slate-400 border-slate-850'}`}>
                        <span className="flex items-center gap-1">
                          <Clock className={`w-3.5 h-3.5 ${theme === 'light' ? 'text-pink-500' : 'text-pink-400'}`} />
                          {new Date(selectedArticle.createdAt).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <BookOpen className={`w-3.5 h-3.5 ${theme === 'light' ? 'text-teal-600' : 'text-teal-400'}`} />
                          阅读量: {selectedArticle.viewCount}
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="w-3.5 h-3.5 text-pink-500" />
                          赞同数: {selectedArticle.likeCount}
                        </span>
                        <span className="flex items-center gap-1">
                          <BarChart2 className={`w-3.5 h-3.5 ${theme === 'light' ? 'text-indigo-500' : 'text-indigo-300'}`} />
                          {getReadingStats(selectedArticle.content).wordCount} words
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className={`w-3.5 h-3.5 ${theme === 'light' ? 'text-amber-500' : 'text-amber-300'}`} />
                          {getReadingStats(selectedArticle.content).readingMinutes} min read
                        </span>
                      </div>
                    </div>

                    {/* Styled Markdown Markdown Body mimicking personal handwriting or terminal */}
                    <div className={`prose max-w-none leading-relaxed space-y-4 text-sm md:text-base transition-colors duration-300 ${theme === 'light' ? 'prose-slate text-slate-700' : 'prose-invert text-slate-300'}`}>
                      {selectedArticle.content.split("\n\n").map((para, idx) => {
                        if (para.startsWith("## ")) {
                          return <h2 key={idx} className={`text-xl font-bold border-l-4 border-pink-500 pl-3 pt-4 transition-colors ${theme === 'light' ? 'text-pink-600' : 'text-pink-400'}`}>{para.replace("## ", "")}</h2>;
                        }
                        if (para.startsWith("### ")) {
                          return <h3 key={idx} className={`text-lg font-semibold pt-3 transition-colors ${theme === 'light' ? 'text-purple-700' : 'text-purple-300'}`}>{para.replace("### ", "")}</h3>;
                        }
                        if (para.startsWith("* ")) {
                          return (
                            <ul key={idx} className="list-disc pl-5 space-y-1.5">
                              {para.split("\n").map((li, lidx) => (
                                <li key={lidx}>{li.replace("* ", "")}</li>
                              ))}
                            </ul>
                          );
                        }
                        if (para.startsWith("1. ")) {
                          return (
                            <ol key={idx} className="list-decimal pl-5 space-y-1.5">
                              {para.split("\n").map((li, lidx) => (
                                <li key={lidx}>{li.substring(3)}</li>
                              ))}
                            </ol>
                          );
                        }
                        if (para.startsWith("```")) {
                          const lines = para.split("\n").filter(l => !l.startsWith("```"));
                          return (
                            <CodeBlock key={idx} code={lines.join("\n")} theme={theme} />
                          );
                        }
                        return <p key={idx} className="indent-0 whitespace-pre-line">{para}</p>;
                      })}
                    </div>

                    {/* Cute Article Tail Footer containing Interactions and Love triggers */}
                    <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl border mt-8 transition-all duration-300 ${theme === 'light' ? 'bg-rose-50/45 border-rose-100/55' : 'bg-slate-900/50 border-slate-800'}`}>
                      <div className="flex items-center gap-2">
                        <span className={`text-sm transition-colors ${theme === 'light' ? 'text-slate-650 font-medium' : 'text-slate-300'}`}>觉得写得好吗？把喜欢的星星点亮吧！Nya~</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={(e) => handleLikeArticle(selectedArticle.id, e)}
                          disabled={likedArticles.includes(selectedArticle.id)}
                          className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-mono font-medium transition-all duration-300 border ${
                            likedArticles.includes(selectedArticle.id)
                              ? theme === 'light' ? 'bg-pink-50 border-pink-200 text-pink-600' : "bg-pink-500/20 border-pink-500/30 text-pink-400 cursor-default"
                              : theme === 'light' ? 'bg-white hover:bg-rose-50 border-rose-150 text-slate-600 hover:text-pink-600' : "bg-slate-850 hover:bg-slate-800 border-slate-755 text-slate-300 hover:text-pink-400 active:scale-95"
                          }`}
                        >
                          <ThumbsUp className={`w-4 h-4 ${likedArticles.includes(selectedArticle.id) ? "fill-current" : ""}`} />
                          点赞 ({selectedArticle.likeCount})
                        </button>
                        <button
                          onClick={(e) => handleFavoriteArticle(selectedArticle.id, e)}
                          disabled={favoritedArticles.includes(selectedArticle.id)}
                          className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-mono font-medium transition-all duration-300 border ${
                            favoritedArticles.includes(selectedArticle.id)
                              ? theme === 'light' ? 'bg-yellow-50 border-yellow-200 text-yellow-600' : "bg-yellow-500/20 border-yellow-500/30 text-yellow-400 cursor-default"
                              : theme === 'light' ? 'bg-white hover:bg-rose-50 border-rose-150 text-slate-600 hover:text-yellow-600' : "bg-slate-850 hover:bg-slate-800 border-slate-755 text-slate-300 hover:text-yellow-400 active:scale-95"
                          }`}
                        >
                          <Star className={`w-4 h-4 ${favoritedArticles.includes(selectedArticle.id) ? "fill-current" : ""}`} />
                          收藏 ({selectedArticle.favoriteCount})
                        </button>
                      </div>
                    </div>

                  </article>

                  {/* Comments System with Gemini Auto response Mascot */}
                  <div className="space-y-4" id="article_comments_system">
                    <h3 className={`text-lg font-bold flex items-center gap-2 font-mono transition-colors ${theme === 'light' ? 'text-slate-800' : 'text-purple-200'}`}>
                      <MessageSquare className="w-5 h-5 text-pink-400" />
                      互动评论室 ({comments.length})
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                      
                      {/* Form: Add Comment */}
                      <form onSubmit={handleSubmitComment} className={`md:col-span-5 border rounded-xl p-5 space-y-4 h-fit transition-all duration-300 ${theme === 'light' ? 'bg-white/95 border-rose-100 shadow-md shadow-rose-100/10' : 'bg-slate-950/40 border-slate-800'}`}>
                        <div className="text-xs font-bold text-pink-400 tracking-wider flex items-center gap-1.5">
                          <Smile className="w-3.5 h-3.5" />
                          留下你的拜访记号吧！
                        </div>

                        {/* Avatar preset selection */}
                        <div className="space-y-2">
                          <label className={`text-[11px] font-mono transition-colors ${theme === 'light' ? 'text-slate-650 font-semibold' : 'text-slate-400'}`}>选择一个代表你的可爱头像：</label>
                          <div className="flex flex-wrap gap-1.5">
                            {PRESET_AVATARS.map((av) => (
                              <button
                                key={av}
                                type="button"
                                onClick={() => setCommentAvatar(av)}
                                className={`text-base p-1.5 w-8 h-8 rounded-lg border transition-all ${
                                  commentAvatar === av
                                    ? "bg-pink-500/20 border-pink-500 text-pink-650 scale-110"
                                    : theme === 'light'
                                      ? "bg-rose-50/50 border-rose-100 hover:border-pink-300 text-slate-600"
                                      : "bg-slate-900 border-slate-880 hover:border-slate-600 text-slate-400"
                                }`}
                              >
                                {av}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Username Input */}
                        <div className="space-y-1">
                          <label className={`text-[11px] font-mono transition-colors ${theme === 'light' ? 'text-slate-655 font-semibold' : 'text-slate-400'}`}>昵称 / 极客代号 *</label>
                          <input
                            type="text"
                            placeholder="你的真实或网络代号..."
                            value={commentName}
                            onChange={(e) => setCommentName(e.target.value)}
                            className={`w-full border rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-pink-500 focus:outline-none transition-all duration-300 ${theme === 'light' ? 'bg-rose-50/20 border-rose-150 text-slate-700' : 'bg-slate-900 border-slate-800 text-slate-100'}`}
                            required
                          />
                        </div>

                        {/* Comment Content with Picker */}
                        <div className="space-y-2">
                          <div className="space-y-1">
                            <label className={`text-[11px] font-mono transition-colors ${theme === 'light' ? 'text-slate-655 font-semibold' : 'text-slate-400'}`}>留言内容 *</label>
                            <textarea
                              ref={commentTextareaRef}
                              rows={3}
                              placeholder="这里写下你想对星野或者文章内容想说的话... 提问或者调侃都大欢迎 nya~"
                              value={commentContent}
                              onChange={(e) => setCommentContent(e.target.value)}
                              className={`w-full border rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-pink-500 focus:outline-none resize-none transition-all duration-300 ${theme === 'light' ? 'bg-rose-50/20 border-rose-150 text-slate-700' : 'bg-slate-900 border-slate-880 text-slate-100'}`}
                              required
                            ></textarea>
                          </div>

                          {/* Kaomoji Anime Emoji Picker */}
                          <div className="space-y-1.5">
                            <label className={`text-[10px] font-mono flex items-center gap-1 transition-colors ${theme === 'light' ? 'text-purple-650 font-bold' : 'text-purple-300'}`}>
                              <span>(✿◠‿◠) 注入极客表情法力 (Kaomoji Picker)：</span>
                            </label>
                            <div className={`flex flex-wrap gap-1.5 p-2 rounded-xl border border-dashed text-xs transition-colors ${theme === 'light' ? 'bg-rose-50/15 border-rose-150' : 'bg-slate-900/40 border-slate-800'}`}>
                              {KAOMOJI_PACK.map((km) => (
                                <button
                                  key={km}
                                  type="button"
                                  onClick={() => insertKaomoji(km)}
                                  className={`text-[10px] font-mono px-2 py-0.8 rounded-md transition-all active:scale-95 duration-100 cursor-pointer border ${
                                    theme === 'light'
                                      ? 'bg-white hover:bg-rose-50 border-rose-100/75 hover:border-pink-300 text-slate-650 hover:text-pink-600 shadow-sm'
                                      : 'bg-slate-950 hover:bg-slate-900 border border-slate-850 hover:border-pink-500/40 text-slate-300 hover:text-pink-400'
                                  }`}
                                  title="点击插入颜文字"
                                >
                                  {km}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Automated Gemini Reply Switch (Uses the core capability of the prompt) */}
                        <div className={`flex items-center justify-between border-t pt-3 transition-colors duration-300 ${theme === 'light' ? 'border-rose-100/50' : 'border-slate-850'}`}>
                          <div className="flex items-center gap-1.5">
                            <input
                              type="checkbox"
                              id="enable_ai_reply"
                              checked={enableAiReply}
                              onChange={(e) => setEnableAiReply(e.target.checked)}
                              className="accent-pink-500 h-3.5 w-3.5 cursor-pointer"
                            />
                            <label htmlFor="enable_ai_reply" className={`text-[11px] font-mono select-none cursor-pointer transition-colors ${theme === 'light' ? 'text-purple-650' : 'text-purple-300'}`}>
                              召唤「星野」AI 立即互动回复
                            </label>
                          </div>
                          <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono transition-all ${theme === 'light' ? 'bg-pink-100 text-pink-650' : 'bg-purple-950 text-pink-400'}`}>PRO</span>
                        </div>

                        <button
                          type="submit"
                          disabled={commentSubmitting}
                          className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white text-xs py-2 px-4 rounded-lg font-mono font-bold tracking-wider transition-all shadow-lg flex items-center justify-center gap-1.5 active:translate-y-0.5 disabled:opacity-50"
                        >
                          {commentSubmitting ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              正在通过虫洞呈递...
                            </>
                          ) : (
                            <>
                              <Send className="w-3.5 h-3.5" />
                              投递魔法纸条
                            </>
                          )}
                        </button>
                      </form>

                      {/* Display Comments List */}
                      <div className="md:col-span-7 space-y-4">
                        {comments.length === 0 ? (
                          <div className={`border rounded-xl p-8 text-center text-xs transition-colors ${theme === 'light' ? 'bg-rose-50/10 border-rose-100 text-slate-400' : 'bg-slate-950/20 border-slate-850/50 text-slate-500'}`}>
                             空的评论室静悄悄的... 赶紧在纸盆里写下第一张纸条把这里的精灵唤醒吧！
                          </div>
                        ) : (
                          <div className="space-y-3 max-h-[420px] overflow-y-auto pr-2 custom-scroll">
                            {comments.map((com) => (
                              <div
                                key={com.id}
                                className={`p-4 rounded-xl border text-xs leading-relaxed transition-all duration-300 ${
                                  com.isBot
                                    ? theme === 'light' ? "bg-purple-50/50 border-purple-150/60 shadow-sm ml-8" : "bg-purple-950/20 border-purple-900/50 shadow-md shadow-purple-950/10 ml-8"
                                    : theme === 'light' ? "bg-white border-rose-100 shadow-sm" : "bg-slate-950/40 border-slate-850"
                                }`}
                              >
                                <div className="flex items-center justify-between mb-2">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-base">{com.avatar || "🥧"}</span>
                                    <span className={`font-mono font-bold ${com.isBot ? "text-pink-600 font-extrabold flex items-center gap-1" : theme === 'light' ? 'text-slate-700' : "text-slate-300"}`}>
                                      {com.username}
                                      {com.isBot && <Sparkles className="w-3 h-3 text-pink-400 animate-pulse" />}
                                    </span>
                                  </div>
                                  <span className="text-[10px] text-slate-500 font-mono">
                                    {new Date(com.createdAt).toLocaleDateString()}
                                  </span>
                                </div>
                                <div className={`whitespace-pre-line ${com.isBot ? (theme === 'light' ? 'font-sans leading-relaxed text-purple-950' : 'font-sans leading-relaxed text-pink-200/90') : (theme === 'light' ? 'text-slate-600' : 'text-slate-300')}`}>
                                  {com.content}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                    </div>
                  </div>

                </div>
              ) : (
                // Article List Feed (With Filters and Category Tabs)
                <div className="space-y-6">
                  
                  {/* Category Filter Pills (Top) */}
                  <div className={`flex items-center justify-between gap-4 flex-wrap border-b pb-2 transition-colors ${theme === 'light' ? 'border-rose-100' : 'border-slate-850'}`}>
                    <div className="flex flex-wrap gap-1.5">
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => {
                            setSelectedCategory(cat === "All" ? null : cat);
                            setSelectedTag(null); // Reset Tag filters if category changes
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium font-mono transition-all duration-300 border ${
                            (cat === "All" && selectedCategory === null) || selectedCategory === cat
                              ? "bg-pink-500 text-white border-pink-500 shadow-md"
                              : theme === 'light'
                                ? "bg-rose-50/50 text-slate-600 hover:text-pink-600 border-rose-100"
                                : "bg-slate-900/70 text-slate-400 hover:text-slate-200 border-transparent"
                          }`}
                        >
                          {cat === "All" ? "🌸 绝全收藏" : cat}
                        </button>
                      ))}
                    </div>

                    {/* Sorting selector */}
                    <div className="flex items-center gap-1">
                      <span className={`text-[11px] font-mono transition-colors ${theme === 'light' ? 'text-slate-500' : 'text-slate-500'}`}>排序规则:</span>
                      <select
                        value={sortBy}
                        onChange={(e: any) => setSortBy(e.target.value)}
                        className={`text-xs rounded border py-1 px-1.5 focus:outline-none focus:ring-1 focus:ring-pink-500 font-mono transition-all duration-300 ${theme === 'light' ? 'bg-white border-rose-100 text-slate-700' : 'bg-slate-900 border-slate-850 text-slate-300'}`}
                      >
                        <option value="latest">按最新发布</option>
                        <option value="popular">按人气热度</option>
                        <option value="likes">按赞同量</option>
                      </select>
                    </div>
                  </div>

                  {/* Active filters status bar */}
                  {(selectedCategory || selectedTag || searchQuery) && (
                    <div className={`flex items-center justify-between text-xs font-mono border px-3 py-2 rounded-lg transition-all ${theme === 'light' ? 'bg-rose-50/20 border-rose-100 text-slate-600' : 'bg-purple-950/20 border-purple-950'}`}>
                      <div className="flex items-center gap-2">
                        <span className={`transition-colors ${theme === 'light' ? 'text-slate-600 font-semibold' : 'text-slate-400'}`}>当前激活魔法筛选:</span>
                        {selectedCategory && (
                          <span className={`border px-2 py-0.5 rounded text-[10px] transition-all ${theme === 'light' ? 'bg-pink-50 text-pink-600 border-pink-200' : 'bg-pink-500/20 text-pink-400 border-pink-500/30'}`}>
                            分类: {selectedCategory}
                          </span>
                        )}
                        {selectedTag && (
                          <span className={`border px-2 py-0.5 rounded text-[10px] transition-all ${theme === 'light' ? 'bg-purple-100 text-purple-700 border-purple-200' : 'bg-purple-950 text-purple-300 border-purple-900'}`}>
                            标签: #{selectedTag}
                          </span>
                        )}
                        {searchQuery && (
                          <span className={`border px-2 py-0.5 rounded text-[10px] transition-all ${theme === 'light' ? 'bg-slate-100 text-slate-600 border-slate-200' : 'bg-slate-900 text-teal-400 border-slate-850'}`}>
                            搜索: "{searchQuery}"
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => {
                          setSelectedCategory(null);
                          setSelectedTag(null);
                          setSearchQuery("");
                        }}
                        className="text-pink-400 hover:text-pink-300 underline underline-offset-2 hover:scale-102 transition-transform cursor-pointer"
                      >
                        清除所有锁定
                      </button>
                    </div>
                  )}

                  {/* Articles Feed list */}
                  {loadingArticles ? (
                    <div className="flex flex-col items-center justify-center p-16 text-slate-400 space-y-3 font-mono">
                      <Loader2 className="w-8 h-8 text-pink-400 animate-spin" />
                      <span>正在启动时空通路，抽取随笔卡片中...</span>
                    </div>
                  ) : articles.length === 0 ? (
                    <div className={`border rounded-2xl p-16 text-center transition-all ${theme === 'light' ? 'bg-white border-rose-100 text-slate-400' : 'bg-slate-950/40 border-slate-850 text-slate-500'}`}>
                      <Info className="w-8 h-8 mx-auto text-pink-500/35 mb-2.5" />
                      <span>找不到对应的随笔，星野可能在睡觉或者这篇文章在二次元黑洞里 nya~ ( ´д｀ )</span>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="articles_list_grid">
                      {articles.map((art) => (
                        <div
                          key={art.id}
                          onClick={() => handleOpenArticle(art)}
                          className={`group relative transition-all duration-300 rounded-2xl border overflow-hidden shadow-lg h-full flex flex-col cursor-pointer ${theme === 'light' ? 'bg-white hover:bg-slate-50 border-rose-100 hover:border-pink-300 shadow-rose-100/10' : 'bg-slate-950/30 hover:bg-slate-950/60 border-slate-850 hover:border-pink-500/30'}`}
                        >
                          
                          {/* Pin Status Overlay */}
                          {art.isPinned && (
                            <span className="absolute top-3 left-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-[10px] font-bold font-mono px-2 py-0.7 rounded shadow-md z-10 animate-pulse">
                              📌 置顶推荐
                            </span>
                          )}

                          {/* Image Thumbnail wrapper with subtle zoom */}
                          <div className={`relative h-44 overflow-hidden ${theme === 'light' ? 'bg-rose-50/20' : 'bg-slate-900'}`}>
                            <img
                              src={art.coverImage}
                              alt={art.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className={`absolute inset-0 bg-gradient-to-t transition-all ${theme === 'light' ? 'from-white/50 to-transparent' : 'from-slate-950 via-transparent'}`}></div>
                            
                            {/* Metadata Pill bottom left */}
                            <span className={`absolute bottom-2.5 left-3.5 text-[10px] font-mono border px-2 py-0.5 rounded backdrop-blur-sm transition-all ${theme === 'light' ? 'bg-white/90 text-pink-600 border-rose-100 shadow-sm' : 'bg-slate-950/80 text-teal-400 border-slate-850'}`}>
                              {art.category}
                            </span>
                            <span className={`absolute bottom-2.5 right-3.5 text-[10px] font-mono border px-2 py-0.5 rounded-full backdrop-blur-sm flex items-center gap-1 transition-all ${theme === 'light' ? 'bg-white/90 text-amber-600 border-amber-100 shadow-sm' : 'bg-slate-950/80 text-amber-300 border-slate-850'}`}>
                              <Clock className="w-3 h-3" />
                              {getReadingStats(art.content).readingMinutes} min
                            </span>
                          </div>

                          {/* Detail panel */}
                          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                            <div className="space-y-2">
                              <h3 className={`text-base font-extrabold group-hover:text-pink-500 transition-colors leading-snug ${theme === 'light' ? 'text-slate-850' : 'text-slate-100'}`}>
                                {art.title}
                              </h3>
                              <p className={`text-xs line-clamp-2 leading-relaxed transition-colors ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>
                                {art.summary}
                              </p>
                            </div>

                            {/* Tags and views footer */}
                            <div className={`border-t pt-3.5 flex items-center justify-between transition-colors ${theme === 'light' ? 'border-rose-100/50' : 'border-slate-900'}`}>
                              <div className="flex flex-wrap gap-1 max-w-[65%]">
                                {art.tags.slice(0, 2).map((tg) => (
                                  <span key={tg} className={`text-[9px] px-1.5 py-0.5 rounded transition-all ${theme === 'light' ? 'bg-purple-50 text-purple-600 border border-purple-100/40' : 'text-purple-300 bg-purple-950/40'}`}>
                                    #{tg}
                                  </span>
                                ))}
                              </div>

                              <div className={`flex items-center gap-2.5 text-[10px] font-mono transition-colors ${theme === 'light' ? 'text-slate-400' : 'text-slate-500'}`}>
                                <span className="flex items-center gap-0.5">
                                  <BookOpen className={`w-3 h-3 ${theme === 'light' ? 'text-slate-400' : 'text-slate-600'}`} />
                                  {art.viewCount}
                                </span>
                                
                                {/* Like Interactive Heart on Card (stops propagation to parent article open click) */}
                                <button
                                  onClick={(e) => handleLikeArticle(art.id, e)}
                                  className={`flex items-center gap-0.5 transition-colors ${
                                    likedArticles.includes(art.id) ? "text-pink-400" : "hover:text-pink-400"
                                  }`}
                                  title="表达喜爱"
                                >
                                  <Heart className={`w-3 h-3 ${likedArticles.includes(art.id) ? "fill-current" : ""}`} />
                                  {art.likeCount}
                                </button>
                              </div>
                            </div>
                          </div>

                        </div>
                      ))}
                    </div>
                  )}

                </div>
              )}

            </div>
          )}


          {/* ==================== TAB 2: GALLERY GRID ==================== */}
          {activeTab === "gallery" && (
            <div className="space-y-6 animate-fade-in" id="tab_gallery">
              
              <div className={`border-b pb-3 flex items-center justify-between transition-colors ${theme === 'light' ? 'border-rose-100' : 'border-slate-850'}`}>
                <div>
                  <h3 className={`text-lg font-bold transition-colors ${theme === 'light' ? 'text-slate-800' : 'text-slate-100'}`}>💻 Hoshino's 幻之手帐画廊</h3>
                  <p className={`text-xs transition-colors ${theme === 'light' ? 'text-slate-650 font-medium' : 'text-slate-400'}`}>全部由星野用笔尖画出的二次元美好视界汇总。</p>
                </div>
                <span className="text-xs font-mono text-pink-400">点击爱心灌注法力</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="gallery_grid">
                {gallery.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedGalleryItem(item)}
                    className={`group border rounded-xl overflow-hidden shadow-lg hover:border-purple-500/30 transition-all duration-300 cursor-pointer ${theme === 'light' ? 'bg-white border-rose-100 shadow-rose-100/10' : 'bg-slate-950/40 border-slate-850'}`}
                  >
                    
                    {/* Image display */}
                    <div className="relative h-56 overflow-hidden bg-slate-900 bg-cover bg-center">
                      <img
                        src={item.url}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
                      
                      {/* Floating tag category inside picture shadow */}
                      <span className={`absolute bottom-3 left-3 text-[10px] font-mono px-2 py-0.5 rounded backdrop-blur-sm border transition-all ${theme === 'light' ? 'bg-white/95 text-purple-600 border-rose-100/60 shadow-sm' : 'bg-purple-950/70 text-purple-300 border-purple-900/50'}`}>
                        {item.category}
                      </span>
                    </div>

                    {/* Metadata summary */}
                    <div className="p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className={`text-sm font-extrabold transition-colors ${theme === 'light' ? 'text-slate-850' : 'text-slate-100'}`}>{item.title}</h4>
                        
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleLikeGallery(item.id);
                          }}
                          className={`flex items-center gap-1 text-[10px] px-2 py-0.5 rounded font-mono transition-all border ${
                            likedGalleryItems.includes(item.id)
                              ? "bg-pink-500/20 text-pink-400 border-pink-500/30"
                              : theme === 'light'
                                ? "bg-rose-50 text-slate-500 hover:text-pink-500 border-rose-100 hover:bg-rose-100"
                                : "bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-pink-400 border-slate-850 active:scale-95"
                          }`}
                        >
                          <Heart className={`w-3 h-3 ${likedGalleryItems.includes(item.id) ? "fill-current" : ""}`} />
                          点赞 {item.likes}
                        </button>
                      </div>
                      <p className={`text-xs leading-relaxed transition-colors ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>{item.description}</p>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          )}


          {/* ==================== TAB 3: TIMELINE HISTORY ==================== */}
          {activeTab === "timeline" && (
            <div className="space-y-6 animate-fade-in" id="tab_timeline">
              
              <div className={`border-b pb-3 transition-colors ${theme === 'light' ? 'border-rose-100' : 'border-slate-850'}`}>
                <h3 className={`text-lg font-bold transition-colors ${theme === 'light' ? 'text-slate-800' : 'text-slate-100'}`}>⏳ 年代记：二次元全栈成长之路</h3>
                <p className={`text-xs transition-colors ${theme === 'light' ? 'text-slate-650 font-medium' : 'text-slate-400'}`}>时光长河里，一砖一瓦敲击代码和用数位笔绘制幻想星空的悠长奇迹。</p>
              </div>

              {/* Styled Interactive Timeline */}
              <div className={`relative pl-6 border-l space-y-8 py-4 ml-3 transition-colors ${theme === 'light' ? 'border-rose-100' : 'border-purple-950'}`} id="timeline_list">
                
                {timeline.map((evt) => (
                  <div key={evt.id} className="relative group/time">
                    
                    {/* Node floating pin absolute */}
                    <div className={`absolute -left-[35px] top-1.5 w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs group-hover/time:scale-115 transition-all duration-300 ${theme === 'light' ? 'bg-white border-pink-400 text-slate-800' : 'bg-slate-900 border-pink-500 text-slate-100'}`}>
                      {evt.icon}
                    </div>

                    {/* Timeline Event Card */}
                    <div className={`p-5 rounded-xl border transition-all duration-300 space-y-1.5 shadow-md ${theme === 'light' ? 'bg-white hover:bg-slate-50 border-rose-100 hover:border-pink-500/20 shadow-rose-100/10' : 'bg-slate-950/40 border-slate-850 hover:bg-slate-950/60 hover:border-pink-500/20'}`}>
                      <span className={`text-[10px] font-mono font-bold tracking-wider py-0.5 px-2.5 rounded-full border transition-all ${theme === 'light' ? 'bg-pink-50 text-pink-650 border-pink-100 shadow-sm' : 'bg-pink-500/20 text-pink-300 border border-pink-500/30'}`}>
                        {evt.year} 年
                      </span>
                      <h4 className={`text-sm font-extrabold pt-1 group-hover/time:text-pink-500 transition-colors ${theme === 'light' ? 'text-slate-850' : 'text-slate-100'}`}>
                        {evt.title}
                      </h4>
                      <p className={`text-xs leading-relaxed font-sans transition-colors ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
                        {evt.description}
                      </p>
                    </div>

                  </div>
                ))}

              </div>

            </div>
          )}


          {/* ==================== TAB 4: ADMIN CONSOLE BACKEND ==================== */}
          {activeTab === "admin" && (
            <div className="space-y-6 animate-fade-in" id="tab_admin">
              
              <div className={`border-b pb-3 flex items-center justify-between transition-colors ${theme === 'light' ? 'border-rose-100' : 'border-slate-850'}`}>
                <div>
                  <h3 className={`text-lg font-bold transition-colors ${theme === 'light' ? 'text-slate-800' : 'text-slate-100'}`}>🔒 秘密基地管理中枢</h3>
                  <p className={`text-xs transition-colors ${theme === 'light' ? 'text-slate-650 font-medium' : 'text-slate-400'}`}>只有手握口令的星野才能解锁的高级魔术面板噢！</p>
                </div>
                {adminToken && (
                  <button
                    onClick={handleAdminLogout}
                    className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-300 font-mono underline"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    安全注销
                  </button>
                )}
              </div>

              {!adminToken ? (
                // Login Request form
                <div className={`max-w-md mx-auto border rounded-2xl p-6 md:p-8 space-y-4 shadow-xl transition-all duration-300 ${theme === 'light' ? 'bg-white border-rose-100/80 shadow-rose-100/10' : 'bg-slate-950/50 border-slate-800'}`}>
                  
                  <div className="text-center space-y-1.5">
                    <span className="text-3xl animate-bounce">🔐</span>
                    <h4 className={`text-base font-extrabold transition-colors ${theme === 'light' ? 'text-slate-800' : 'text-slate-100'}`}>管理中枢身份认证 desu</h4>
                    <p className={`text-xs transition-colors ${theme === 'light' ? 'text-slate-650 font-medium' : 'text-slate-400'}`}>
                      请敲入魔法秘密凭证。提示：本博客演示用标准口令为 <code className={`px-1.5 py-0.5 rounded border transition-all ${theme === 'light' ? 'bg-rose-50 border-rose-100 text-pink-650 font-semibold' : 'bg-slate-900 border-slate-800 text-pink-400'}`}>admin</code> 或 <code className={`px-1.5 py-0.5 rounded border transition-all ${theme === 'light' ? 'bg-rose-50 border-rose-100 text-pink-650 font-semibold' : 'bg-slate-900 border-slate-800 text-pink-400'}`}>hoshino2026</code>
                    </p>
                  </div>

                  <form onSubmit={handleAdminLogin} className="space-y-4">
                    <div className="space-y-1">
                      <label className={`text-[11px] font-mono transition-colors ${theme === 'light' ? 'text-slate-650 font-semibold' : 'text-slate-400'}`}>星野酱的隐藏秘钥 *</label>
                      <input
                        type="password"
                        placeholder="请输入管理口令 (admin)..."
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        className={`w-full border rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-pink-500 focus:outline-none transition-all duration-300 ${theme === 'light' ? 'bg-rose-50/20 border-rose-150 text-slate-700' : 'bg-slate-900 border-slate-800 text-slate-100'}`}
                        required
                      />
                    </div>

                    {adminError && (
                      <div className="p-2.5 bg-red-950/40 text-red-400 border border-red-950 text-[10px] rounded flex items-center gap-1.5 font-mono">
                        <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                        {adminError}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xs py-2 px-4 rounded-lg font-mono font-bold tracking-wider transition-all shadow-md flex items-center justify-center gap-1"
                    >
                      验证魔法咒语
                    </button>
                  </form>

                </div>
              ) : (
                // Authorized Dashboard (Requirement 5: Proper custom admin client control panel)
                <div className="space-y-6">
                  
                  {/* Status update banner if any */}
                  {adminStatusMsg && (
                    <div className="bg-teal-950/20 border border-teal-950 text-teal-400 text-xs px-4 py-3 rounded-xl flex items-center justify-between font-mono animate-fade-in z-20">
                      <span>{adminStatusMsg}</span>
                      <button
                        onClick={() => setAdminStatusMsg("")}
                        className="text-teal-500 font-bold hover:text-teal-400 cursor-pointer"
                      >
                        [知道了 nya]
                      </button>
                    </div>
                  )}

                  {/* Proper multi-column system dashboard split (Requirement 5) */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="proper_admin_dashboard">
                    
                    {/* Left Column (3 cols): Cute Subtab Sidebar Selector */}
                    <div className="lg:col-span-3 flex flex-col gap-3">
                      
                      {/* Admin Mascot Profile Card */}
                      <div className={`p-4 rounded-xl border flex items-center gap-3 transition-all duration-300 ${
                        theme === 'light' ? 'bg-rose-50/40 border-rose-100 shadow-sm' : 'bg-slate-950/40 border-slate-850'
                      }`}>
                        <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center text-xl animate-bounce">
                          🐱
                        </div>
                        <div>
                          <h4 className={`text-xs font-extrabold transition-colors ${theme === 'light' ? 'text-slate-800' : 'text-white'}`}>管理员 星野酱</h4>
                          <p className="text-[10px] text-pink-500 font-mono">Status: 正在施展魔法</p>
                        </div>
                      </div>

                      {/* Navigation Buttons */}
                      <div className="flex flex-col gap-2">
                        <button
                          onClick={() => setAdminSubTab("dashboard")}
                          className={`w-full text-left px-4 py-2.5 rounded-xl border flex items-center gap-2.5 text-xs font-bold font-mono transition-all duration-200 cursor-pointer ${
                            adminSubTab === "dashboard"
                              ? "bg-gradient-to-r from-pink-500 to-purple-650 text-white border-transparent shadow shadow-pink-500/20"
                              : theme === 'light'
                                ? "bg-white hover:bg-rose-50 border-rose-105 text-slate-705 hover:text-pink-500"
                                : "bg-slate-950/40 hover:bg-slate-900 border-slate-800 text-slate-350 hover:text-pink-400"
                          }`}
                        >
                          <BarChart2 className="w-4 h-4 text-pink-450" />
                          魔法数据大盘
                        </button>

                        <button
                          onClick={() => setAdminSubTab("articles")}
                          className={`w-full text-left px-4 py-2.5 rounded-xl border flex items-center gap-2.5 text-xs font-bold font-mono transition-all duration-200 cursor-pointer ${
                            adminSubTab === "articles"
                              ? "bg-gradient-to-r from-pink-500 to-purple-650 text-white border-transparent shadow shadow-pink-500/20"
                              : theme === 'light'
                                ? "bg-white hover:bg-rose-50 border-rose-105 text-slate-705 hover:text-pink-500"
                                : "bg-slate-950/40 hover:bg-slate-900 border-slate-800 text-slate-355 hover:text-pink-400"
                          }`}
                        >
                          <Layers className="w-4 h-4 text-pink-450" />
                          随笔写账主库 ({adminArticles.length})
                        </button>

                        <button
                          onClick={() => setAdminSubTab("comments")}
                          className={`w-full text-left px-4 py-2.5 rounded-xl border flex items-center gap-2.5 text-xs font-bold font-mono transition-all duration-200 cursor-pointer ${
                            adminSubTab === "comments"
                              ? "bg-gradient-to-r from-pink-500 to-purple-650 text-white border-transparent shadow shadow-pink-500/20"
                              : theme === 'light'
                                ? "bg-white hover:bg-rose-50 border-rose-105 text-slate-705 hover:text-pink-500"
                                : "bg-slate-950/40 hover:bg-slate-900 border-slate-800 text-slate-355 hover:text-pink-400"
                          }`}
                        >
                          <MessageSquare className="w-4 h-4 text-pink-450" />
                          言灵安全审计 ({adminComments.length})
                        </button>
                      </div>

                      <div className="p-3.5 rounded-xl border border-dashed border-slate-500/15 text-[10px] font-mono leading-relaxed text-slate-400">
                        ✨ 操作说明：在此后台模块触发的所有修改、预览、删除，都会实时投射至全站现世唷！Nya~
                      </div>

                    </div>

                    {/* Right Column (9 cols): Selected Tab Workspace */}
                    <div className="lg:col-span-9 space-y-6">
                      
                      {/* SUBTAB 1: DASHBOARD METRICS */}
                      {adminSubTab === "dashboard" && adminStats && (
                        <div className="space-y-6 animate-fade-in" id="admin_metrics_panel">
                          
                          {/* Summary Grid */}
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            <div className={`p-4 rounded-xl border text-center space-y-1 transition-all duration-300 ${theme === 'light' ? 'bg-white border-rose-100 shadow-sm' : 'bg-slate-950/30 border-slate-850'}`}>
                              <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">文章仓库</span>
                              <span className="text-sm font-bold text-pink-500 font-mono">{adminStats.articlesCount} 篇</span>
                            </div>
                            <div className={`p-4 rounded-xl border text-center space-y-1 transition-all duration-300 ${theme === 'light' ? 'bg-white border-rose-100 shadow-sm' : 'bg-slate-950/30 border-slate-850'}`}>
                              <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">幻画原设</span>
                              <span className="text-sm font-bold text-teal-400 font-mono">{adminStats.galleryCount} 件</span>
                            </div>
                            <div className={`p-4 rounded-xl border text-center space-y-1 transition-all duration-300 ${theme === 'light' ? 'bg-white border-rose-100 shadow-sm' : 'bg-slate-950/30 border-slate-850'}`}>
                              <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">累积阅读人次</span>
                              <span className="text-sm font-bold text-purple-400 font-mono">{adminStats.totalViews} 次</span>
                            </div>
                            <div className={`p-4 rounded-xl border text-center space-y-1 transition-all duration-300 ${theme === 'light' ? 'bg-white border-rose-100 shadow-sm' : 'bg-slate-950/30 border-slate-850'}`}>
                              <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">获注入能赞赞</span>
                              <span className="text-sm font-bold text-yellow-500 font-mono">{adminStats.totalLikes} 颗</span>
                            </div>
                          </div>

                          {/* Interactive Ranking & Analytics Visual Charts */}
                          <div className={`p-5 rounded-2xl border transition-all duration-300 ${
                            theme === 'light' ? 'bg-white border-rose-100 shadow-sm' : 'bg-slate-950/40 border-slate-800'
                          }`}>
                            <h4 className={`text-xs font-extrabold font-mono tracking-wider mb-4 flex items-center gap-1.5 ${
                              theme === 'light' ? 'text-slate-800' : 'text-slate-200'
                            }`}>
                              <TrendingUp className="w-4 h-4 text-pink-550 animate-pulse" />
                              随笔人气能量柱（浏览量排行）
                            </h4>
                            
                            <div className="space-y-4">
                              {adminArticles.slice().sort((a,b) => b.viewCount - a.viewCount).slice(0, 5).map((art, idx) => {
                                const maxViews = Math.max(...adminArticles.map(a => a.viewCount), 1);
                                const pctWidth = (art.viewCount / maxViews) * 100;
                                return (
                                  <div key={art.id} className="space-y-1.5">
                                    <div className="flex items-center justify-between text-xs font-mono">
                                      <span className="flex items-center gap-1.5 truncate max-w-[75%]">
                                        <span className={`w-4.5 h-4.5 rounded-full flex items-center justify-center text-[9px] font-bold ${
                                          idx === 0 ? 'bg-pink-500 text-white' : idx === 1 ? 'bg-purple-500 text-white' : 'bg-slate-500/20 text-slate-400'
                                        }`}>
                                          {idx + 1}
                                        </span>
                                        <span className={theme === 'light' ? 'text-slate-700 font-medium' : 'text-slate-300'}>{art.title}</span>
                                      </span>
                                      <span className="text-pink-500 text-[10px] font-bold">{art.viewCount} 👁️</span>
                                    </div>
                                    <div className="w-full h-3 bg-slate-500/10 rounded-full overflow-hidden">
                                      <div
                                        className="h-full bg-gradient-to-r from-pink-400 to-purple-500 transition-all duration-500 rounded-full"
                                        style={{ width: `${pctWidth}%` }}
                                      ></div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                        </div>
                      )}

                      {/* SUBTAB 2: ARTICLES MANAGEMENT */}
                      {adminSubTab === "articles" && (
                        <div className="space-y-6 animate-fade-in" id="admin_articles_panel">
                          
                          <div className={`p-5 rounded-2xl border space-y-4 transition-all duration-300 ${theme === 'light' ? 'bg-white border-rose-100 shadow-md' : 'bg-slate-950/40 border-slate-800'}`}>
                            
                            <div className="flex items-center justify-between flex-wrap gap-4 border-b pb-3 border-dashed border-slate-500/15">
                              <h4 className={`text-sm font-bold flex items-center gap-1.5 font-mono transition-colors ${theme === 'light' ? 'text-slate-800' : 'text-slate-100'}`}>
                                <Layers className="w-4 h-4 text-pink-400" />
                                随笔手账主库 ({adminArticles.length} 篇)
                              </h4>

                              <button
                                onClick={handleOpenCreator}
                                className="bg-pink-500 hover:bg-pink-600 text-white text-xs px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 font-mono tracking-wider shadow-md transition-all cursor-pointer hover:scale-102"
                              >
                                <PlusCircle className="w-4 h-4" />
                                创作随笔 nya~
                              </button>
                            </div>

                            {/* Article Writer/Editor Form */}
                            {editingArticle && (
                              <div className={`border rounded-xl p-5 space-y-4 animate-fade-in shadow-inner transition-colors duration-300 ${theme === 'light' ? 'bg-rose-50/20 border-pink-100 shadow-xs' : 'bg-slate-900 border-purple-950'}`}>
                                <div className="flex items-center justify-between border-b border-dashed border-slate-500/20 pb-2">
                                  <span className="text-xs font-bold text-pink-400 font-mono flex items-center gap-1">
                                    <PenSquare className="w-4 h-4 text-pink-500" />
                                    {editingArticle.id ? `正在修改魔法文章: ${editingArticle.title}` : "撰写全新随笔 nya~"}
                                  </span>
                                  <button
                                    onClick={() => setEditingArticle(null)}
                                    className="text-xs text-slate-500 hover:text-slate-300 hover:underline cursor-pointer"
                                  >
                                    [取消编辑 ✕]
                                  </button>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                  <div className="space-y-1">
                                    <label className={`text-[10px] font-mono transition-colors ${theme === 'light' ? 'text-slate-650 font-semibold' : 'text-slate-400'}`}>随笔名 *</label>
                                    <input
                                      type="text"
                                      value={editingArticle.title || ""}
                                      onChange={(e) => setEditingArticle({ ...editingArticle, title: e.target.value })}
                                      placeholder="请输入手账标题..."
                                      className={`w-full border rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-pink-500 transition-all duration-300 ${theme === 'light' ? 'bg-white border-rose-100 text-slate-750' : 'bg-slate-950 border border-slate-850 text-slate-100'}`}
                                    />
                                  </div>

                                  <div className="space-y-1">
                                    <label className={`text-[10px] font-mono transition-colors ${theme === 'light' ? 'text-slate-655 font-semibold' : 'text-slate-400'}`}>冒险大类 *</label>
                                    <select
                                      value={editingArticle.category || "插画生活"}
                                      onChange={(e) => setEditingArticle({ ...editingArticle, category: e.target.value })}
                                      className={`w-full border rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-pink-500 font-mono transition-all duration-300 ${theme === 'light' ? 'bg-white border-rose-100 text-slate-750' : 'bg-slate-950 border border-slate-850 text-slate-100'}`}
                                    >
                                      <option value="插画生活">插画生活</option>
                                      <option value="技术干货">技术干货</option>
                                      <option value="动漫屋">动漫屋</option>
                                    </select>
                                  </div>
                                </div>

                                <div className="space-y-1">
                                  <label className={`text-[10px] font-mono transition-colors ${theme === 'light' ? 'text-slate-655 font-semibold' : 'text-slate-400'}`}>封面插画 URL (支持外链)</label>
                                  <input
                                    type="text"
                                    value={editingArticle.coverImage || ""}
                                    onChange={(e) => setEditingArticle({ ...editingArticle, coverImage: e.target.value })}
                                    placeholder="默认配画配色 URL..."
                                    className={`w-full border rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-pink-500 font-mono transition-all duration-300 ${theme === 'light' ? 'bg-white border-rose-100 text-slate-750' : 'bg-slate-950 border border-slate-850 text-slate-100'}`}
                                  />
                                </div>

                                <div className="space-y-1">
                                  <label className={`text-[10px] font-mono transition-colors ${theme === 'light' ? 'text-slate-655 font-semibold' : 'text-slate-400'}`}>导言简析 (留空则自正文解析提取)</label>
                                  <input
                                    type="text"
                                    value={editingArticle.summary || ""}
                                    onChange={(e) => setEditingArticle({ ...editingArticle, summary: e.target.value })}
                                    placeholder="留空则自动提取..."
                                    className={`w-full border rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-pink-500 transition-all duration-300 ${theme === 'light' ? 'bg-white border-rose-100 text-slate-750' : 'bg-slate-950 border border-slate-850 text-slate-100'}`}
                                  />
                                </div>

                                <div className="space-y-1">
                                  <label className={`text-[10px] font-mono transition-colors ${theme === 'light' ? 'text-slate-655 font-semibold' : 'text-slate-400'}`}>正文大乾坤 (支持标准 Markdown 语法) *</label>
                                  <textarea
                                    rows={8}
                                    value={editingArticle.content || ""}
                                    onChange={(e) => setEditingArticle({ ...editingArticle, content: e.target.value })}
                                    placeholder="使用 ## 表示一级标题，必须要分行空两格噢(空两行Nya)~"
                                    className={`w-full border rounded-lg p-3 text-xs focus:outline-none focus:ring-1 focus:ring-pink-500 resize-none font-mono transition-all duration-300 ${theme === 'light' ? 'bg-white border-rose-100 text-slate-750' : 'bg-slate-950 border border-slate-850 text-slate-100'}`}
                                  ></textarea>
                                </div>

                                {/* Pins switch */}
                                <div className="flex items-center gap-1.5">
                                  <input
                                    type="checkbox"
                                    id="admin_is_pinned"
                                    checked={!!editingArticle.isPinned}
                                    onChange={(e) => setEditingArticle({ ...editingArticle, isPinned: e.target.checked })}
                                    className="accent-pink-500 w-3.5 h-3.5 cursor-pointer"
                                  />
                                  <label htmlFor="admin_is_pinned" className={`text-xs font-mono select-none cursor-pointer transition-colors ${theme === 'light' ? 'text-slate-650 font-semibold' : 'text-slate-450'}`}>
                                    将此文章在现世置顶 📌
                                  </label>
                                </div>

                                <button
                                  onClick={handleSaveArticle}
                                  className="bg-gradient-to-r from-pink-500 to-purple-650 text-white text-xs py-2 px-5 rounded-lg font-mono font-bold tracking-wider hover:from-pink-650 hover:to-purple-700 active:scale-98 transition-all flex items-center gap-1 cursor-pointer"
                                >
                                  <Sparkles className="w-3.5 h-3.5" />
                                  施展魔印：存入随笔主库 🚀
                                </button>
                              </div>
                            )}

                            {/* Master editable list */}
                            <div className="space-y-3 max-h-[460px] overflow-y-auto pr-2 custom-scroll animate-fade-in">
                              {adminArticles.map((art) => (
                                <div
                                  key={art.id}
                                  className={`p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-300 ${theme === 'light' ? 'bg-rose-50/20 border border-rose-100 hover:border-pink-300' : 'bg-slate-900 border border-slate-850/60 hover:border-slate-750'}`}
                                >
                                  <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                      <span className={`text-[10px] font-mono border px-2 py-0.5 rounded transition-all ${theme === 'light' ? 'bg-pink-50 text-pink-600 border-pink-105 font-bold' : 'bg-slate-950 text-pink-400 border-slate-800'}`}>
                                        {art.category}
                                      </span>
                                      {art.isPinned && (
                                        <span className="text-[9px] bg-red-950/40 text-red-400 border border-red-900/40 px-1.5 py-0.5 rounded font-bold">
                                          📌 PINNED
                                        </span>
                                      )}
                                    </div>
                                    <h5 className={`text-xs font-semibold transition-colors ${theme === 'light' ? 'text-slate-800' : 'text-slate-200'}`}>{art.title}</h5>
                                    <p className="text-[10px] text-slate-500 font-mono">
                                      发表日期: {new Date(art.createdAt).toLocaleDateString()} | 👁️ 人气: {art.viewCount} | ❤️ 赞数: {art.likeCount}
                                    </p>
                                  </div>

                                  <div className="flex items-center gap-2 self-end sm:self-auto flex-wrap sm:flex-nowrap">
                                    {/* Requirement 4: Preview article button */}
                                    <button
                                      onClick={() => setPreviewArticle(art)}
                                      className={`text-[10px] border px-2.5 py-1.5 rounded-md flex items-center gap-1 font-mono transition-colors cursor-pointer ${
                                        theme === 'light'
                                          ? 'bg-sky-50 hover:bg-sky-100 border-sky-150 text-sky-655 hover:text-sky-700 font-bold shadow-sm'
                                          : 'bg-slate-955 border border-slate-800 hover:border-sky-500/40 text-slate-355 hover:text-sky-400 shadow-md'
                                      }`}
                                      title="随笔排版格式安全自检"
                                    >
                                      <BookOpen className="w-3 h-3 text-sky-500" />
                                      排版自检
                                    </button>
                                    
                                    <button
                                      onClick={() => setEditingArticle(art)}
                                      className={`text-[10px] border px-2.5 py-1.5 rounded-md flex items-center gap-1 font-mono transition-colors cursor-pointer ${
                                        theme === 'light'
                                          ? 'bg-white border-rose-100 hover:border-pink-300 text-slate-650 hover:text-pink-500 font-bold shadow-sm'
                                          : 'bg-slate-955 border border-slate-850 hover:border-pink-500/40 text-slate-300 hover:text-pink-400 shadow-md'
                                      }`}
                                    >
                                      <PenSquare className="w-3 h-3" />
                                      修改
                                    </button>
                                    
                                    <button
                                      onClick={() => handleDeleteArticle(art.id, art.title)}
                                      className="text-[10px] bg-red-950/25 border border-red-950/45 hover:bg-red-950 hover:text-red-300 text-red-400 px-2.5 py-1.5 rounded-md flex items-center gap-1 font-mono transition-all hover:scale-102 cursor-pointer"
                                    >
                                      <Trash2 className="w-3 h-3" />
                                      销毁
                                    </button>
                                  </div>

                                </div>
                              ))}
                            </div>

                          </div>
                        </div>
                      )}

                      {/* SUBTAB 3: COMMENTS AUDITING */}
                      {adminSubTab === "comments" && (
                        <div className="space-y-6 animate-fade-in" id="admin_comments_panel">
                          <div className={`p-5 rounded-2xl border space-y-4 transition-all duration-300 ${theme === 'light' ? 'bg-white border-rose-100 shadow-md shadow-rose-100/10' : 'bg-slate-950/40 border-slate-800'}`}>
                            <h4 className={`text-sm font-bold flex items-center gap-1.5 font-mono transition-colors ${theme === 'light' ? 'text-slate-800' : 'text-slate-100'}`}>
                              <MessageSquare className="w-4 h-4 text-pink-400" />
                              游览者言灵契约审计 ({adminComments.length} 篇)
                            </h4>

                            <div className="space-y-3 max-h-[460px] overflow-y-auto pr-2 custom-scroll">
                              {adminComments.length === 0 ? (
                                <div className="text-center py-8 text-xs text-slate-500 font-mono">
                                  当前全站暂时没有游客投递言灵唷 =^•^=
                                </div>
                              ) : (
                                adminComments.map((com) => {
                                  const matchedArt = adminArticles.find(a => a.id === com.articleId);
                                  return (
                                    <div
                                      key={com.id}
                                      className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-300 ${
                                        theme === 'light' ? 'bg-rose-50/20 border-rose-100 hover:border-pink-300 shadow-xs' : 'bg-slate-900 border border-slate-850/60 hover:border-slate-800'
                                      }`}
                                    >
                                      <div className="space-y-1 max-w-[80%]">
                                        <div className="flex items-center gap-2 flex-wrap text-xs">
                                          <span className="text-pink-500 font-bold flex items-center gap-1.5">
                                            <span>{com.avatar}</span>
                                            <span>{com.username}</span>
                                          </span>
                                          {com.isBot && (
                                            <span className="text-[9px] bg-purple-950/40 text-purple-300 border border-purple-900/40 px-1 py-0.2 rounded font-bold">
                                              AI HELPER
                                            </span>
                                          )}
                                          <span className="text-[10px] text-slate-500 font-mono">
                                            ({new Date(com.createdAt).toLocaleString()})
                                          </span>
                                        </div>
                                        <p className={`text-xs transition-colors whitespace-pre-wrap leading-relaxed ${theme === 'light' ? 'text-slate-700 font-medium' : 'text-slate-350'}`}>
                                          {com.content}
                                        </p>
                                        {matchedArt && (
                                          <div className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
                                            <span>📄 归宿随笔: </span>
                                            <span className="underline truncate">「{matchedArt.title}」</span>
                                          </div>
                                        )}
                                      </div>

                                      <button
                                        type="button"
                                        onClick={() => handleDeleteComment(com.id)}
                                        className="text-[10px] cursor-pointer bg-red-950/25 border border-red-950/45 hover:bg-red-950 hover:text-red-300 text-red-400 px-2.5 py-1.5 rounded-md flex items-center gap-1 font-mono transition-colors self-end sm:self-center"
                                      >
                                        <Trash2 className="w-3 h-3" />
                                        消除自省
                                      </button>
                                    </div>
                                  );
                                })
                              )}
                            </div>

                          </div>
                        </div>
                      )}

                    </div>

                  </div>

                </div>
              )}

          {/* Requirement 4: Preview Article format Modal wrapper */}
          {activeTab === "admin" && previewArticle && (
            <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in" id="preview_modal_overlay">
              <div className={`w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-2xl border p-6 md:p-8 space-y-6 shadow-2xl relative custom-scroll ${
                theme === 'light' ? 'bg-white border-rose-100 shadow-rose-100/15' : 'bg-slate-900 border-slate-800 shadow-black/85'
              }`}>
                {/* Close Button Top */}
                <div className="flex items-center justify-between border-b pb-3 border-dashed border-slate-500/15">
                  <div className="flex items-center gap-2">
                    <span className="text-xl animate-pulse">🌸</span>
                    <h4 className={`text-sm font-extrabold font-mono flex items-center gap-1 ${theme === 'light' ? 'text-slate-800 font-bold' : 'text-slate-100'}`}>星野手账排版自检器 (Hoshino Checker V2)</h4>
                  </div>
                  <button
                    onClick={() => setPreviewArticle(null)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-mono transition-all duration-200 cursor-pointer ${
                      theme === 'light' 
                        ? 'bg-rose-50 hover:bg-rose-100 border-rose-150 text-pink-655 font-semibold' 
                        : 'bg-slate-955 border border-slate-800 text-slate-350 hover:text-white hover:bg-slate-850'
                    }`}
                  >
                    ✕ 取消预览
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <span className={`text-[11px] px-2.5 py-1 rounded-md font-mono font-medium border ${theme === 'light' ? 'bg-pink-50 text-pink-600 border-pink-100' : 'bg-pink-500/20 text-pink-300 border-pink-500/30'}`}>
                      {previewArticle.category}
                    </span>
                    {previewArticle.tags?.map((tg) => (
                      <span key={tg} className={`text-[11px] border px-2.5 py-1 rounded-md font-mono ${theme === 'light' ? 'bg-purple-50 text-purple-650 border-purple-150' : 'bg-purple-950/50 text-purple-300/90 border-purple-900/40'}`}>
                        #{tg}
                      </span>
                    ))}
                  </div>

                  <h1 className={`text-2xl md:text-3xl font-extrabold leading-tight ${theme === 'light' ? 'text-slate-800 font-bold' : 'text-white'}`}>
                    {previewArticle.title}
                  </h1>

                  {previewArticle.coverImage && (
                    <div className="rounded-xl overflow-hidden max-h-64 border border-rose-100/30">
                      <img
                        src={previewArticle.coverImage}
                        alt="Preview Cover"
                        className="w-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}

                  {/* Rendering Body split mapping */}
                  <div className={`prose max-w-none leading-relaxed space-y-4 text-sm md:text-base transition-colors duration-300 ${theme === 'light' ? 'prose-slate text-slate-700' : 'prose-invert text-slate-300'}`}>
                    {previewArticle.content.split("\n\n").map((para, idx) => {
                      if (para.startsWith("## ")) {
                        return <h2 key={idx} className={`text-xl font-bold border-l-4 border-pink-500 pl-3 pt-4 transition-colors ${theme === 'light' ? 'text-pink-600 font-bold' : 'text-pink-400'}`}>{para.replace("## ", "")}</h2>;
                      }
                      if (para.startsWith("### ")) {
                        return <h3 key={idx} className={`text-lg font-semibold pt-3 transition-colors ${theme === 'light' ? 'text-purple-700' : 'text-purple-300'}`}>{para.replace("### ", "")}</h3>;
                      }
                      if (para.startsWith("* ")) {
                        return (
                          <ul key={idx} className="list-disc pl-5 space-y-1.5">
                            {para.split("\n").map((li, lidx) => (
                              <li key={lidx}>{li.replace("* ", "")}</li>
                            ))}
                          </ul>
                        );
                      }
                      if (para.startsWith("1. ")) {
                        return (
                          <ol key={idx} className="list-decimal pl-5 space-y-1.5">
                            {para.split("\n").map((li, lidx) => (
                              <li key={lidx}>{li.substring(3)}</li>
                            ))}
                          </ol>
                        );
                      }
                      if (para.startsWith("```")) {
                        const lines = para.split("\n").filter(l => !l.startsWith("```"));
                        return (
                          <CodeBlock key={idx} code={lines.join("\n")} theme={theme} />
                        );
                      }
                      return <p key={idx} className="indent-0 whitespace-pre-line">{para}</p>;
                    })}
                  </div>
                </div>

              </div>
            </div>
          )}

            </div>
          )}

        </div>

        {/* Right Column (4 cols): Smart Interactive Sidebar featuring Mascot, Chat system and Category Cloud */}
        <div className="lg:col-span-4 flex flex-col gap-6" id="sidebar_container">
          
          {/* Section 1: Hoshino's Cute Bio Card */}
          <section className={`backdrop-blur-lg border rounded-2xl p-5 space-y-4 shadow-xl transition-all duration-300 ${theme === 'light' ? 'bg-white/80 border-rose-100 shadow-rose-100/10' : 'bg-slate-950/40 border-slate-800'}`} id="mascot_bio_card">
            
            <div className={`flex items-center justify-between border-b pb-3 transition-colors ${theme === 'light' ? 'border-rose-100' : 'border-slate-850'}`}>
              <span className={`text-xs font-mono font-bold tracking-wider transition-colors ${theme === 'light' ? 'text-pink-655 font-semibold' : 'text-pink-400'}`}>🌸 基地作者卡片</span>
              <span className={`text-[10px] border px-2 py-0.5 rounded-full font-mono transition-all ${theme === 'light' ? 'bg-sky-50 text-sky-600 border-sky-100 font-semibold' : 'bg-sky-950 text-sky-400 border-sky-900'}`}>LIVE OK</span>
            </div>

            <div className="flex items-center gap-4">
              <img
                src="/assets/images/anime_avatar_1780569315263.webp"
                alt="Hoshino"
                className={`w-14 h-14 rounded-full border-2 transition-all duration-300 ${theme === 'light' ? 'border-pink-200 bg-[#fdfbfb]' : 'border-slate-800 bg-slate-900'}`}
              />
              <div className="space-y-1">
                <h4 className={`text-sm font-extrabold flex items-center gap-1 transition-colors ${theme === 'light' ? 'text-slate-850' : 'text-slate-100'}`}>
                  星野 Hoshino
                  <span className="text-[10px] text-pink-400">⚡</span>
                </h4>
                <p className={`text-xs font-mono transition-all ${theme === 'light' ? 'text-slate-650 font-medium' : 'text-slate-400'}`}>职业: 二次元插画 / 咖啡控程序员</p>
              </div>
            </div>

            <p className={`text-xs leading-relaxed p-3 rounded-lg border transition-all ${theme === 'light' ? 'bg-rose-50/30 text-slate-655 border-rose-100 font-semibold' : 'bg-slate-900/40 text-slate-300 border-slate-850/50'}`}>
              这里是星野倾注魔法的个人博客。无论是数位板落下的星河，还是夜晚在服务器端追逐的Bug，每一次编译 and 绘制都散落在此，很高兴遇到对星河同样向往的你 desu！ 
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className={`text-[10px] px-2 py-0.5 rounded font-mono border transition-all duration-300 ${theme === 'light' ? 'bg-pink-50 text-pink-600 border-pink-200 font-medium' : 'bg-pink-500/10 text-pink-400 border-pink-500/20'}`}>
                🎨 数位板狂魔
              </span>
              <span className={`text-[10px] px-2 py-0.5 rounded font-mono border transition-all duration-300 ${theme === 'light' ? 'bg-purple-50 text-purple-650 border-purple-200 font-medium' : 'bg-purple-500/10 text-purple-400 border-purple-500/20'}`}>
                🥑 React 19 / Express 全栈
              </span>
              <span className={`text-[10px] px-2 py-0.5 rounded font-mono border transition-all duration-300 ${theme === 'light' ? 'bg-sky-50 text-sky-600 border-sky-00 font-medium' : 'bg-blue-500/10 text-blue-400 border-blue-500/20'}`}>
                🍓 草莓冷泡茶中毒者
              </span>
            </div>

          </section>


          {/* Key capability: Gemini-Powered Sidebar Chat Bot: Conversing with Hoshino Mascot */}
          <section className={`backdrop-blur-lg border rounded-2xl p-5 flex flex-col h-[400px] shadow-2xl transition-all duration-300 ${theme === 'light' ? 'bg-white/80 border-rose-100/80 shadow-rose-100/10' : 'bg-slate-950/40 border-slate-850'}`} id="mascot_chat_console">
            
            <div className={`border-b pb-3 flex items-center justify-between transition-colors ${theme === 'light' ? 'border-rose-100' : 'border-slate-850'}`}>
              <h4 className="text-xs font-bold text-pink-400 font-mono tracking-wider flex items-center gap-1.5 uppercase">
                <Sparkles className="w-3.5 h-3.5 text-pink-400 animate-spin-slow" />
                星野のAI 傲娇聊天室
              </h4>
              <span className={`border px-2 py-0.5 text-[9px] font-mono rounded-full transition-all ${theme === 'light' ? 'bg-purple-50 text-purple-600 border-purple-150' : 'bg-purple-950/60 text-purple-300 border-purple-900/40'}`}>
                Gemini 3.5 Active
              </span>
            </div>

            {/* Messages box */}
            <div className="flex-1 overflow-y-auto my-3 pr-1.5 space-y-3 custom-scroll flex flex-col" id="mascot_chat_messages">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`text-xs p-3 rounded-xl max-w-[85%] border leading-relaxed break-words transition-all duration-300 ${
                    msg.sender === "user"
                      ? theme === 'light' ? "bg-rose-50 border-rose-100 text-slate-700 self-end rounded-tr-none" : "bg-slate-900 border-slate-800 text-slate-200 self-end rounded-tr-none"
                      : theme === 'light' ? "bg-purple-50 border-purple-100/60 text-purple-850 self-start rounded-tl-none font-sans" : "bg-purple-950/20 border-purple-900/40 text-pink-200 self-start rounded-tl-none font-sans"
                  }`}
                >
                  <div className="font-bold font-mono text-[9px] text-slate-500 mb-1">
                    {msg.sender === "user" ? "旅行者" : "星野 (Mascot)"}
                  </div>
                  <div className="whitespace-pre-line">{msg.content}</div>
                </div>
              ))}

              {chatLoading && (
                <div className={`text-xs p-3 rounded-xl max-w-[85%] self-start rounded-tl-none font-mono animate-pulse flex items-center gap-1.5 border transition-all ${theme === 'light' ? 'bg-purple-50 border-purple-100 text-purple-600' : 'bg-purple-950/20 border-purple-900/40 text-pink-200'}`}>
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-pink-400" />
                  星野正拼命咬着草莓吸管打字 nya...
                </div>
              )}
              <div ref={chatBottomRef} />
            </div>

            {/* Input wrapper Form */}
            <form onSubmit={handleSendMascotChat} className="flex gap-2">
              <input
                type="text"
                placeholder="跟智能助理星野大聊特聊..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className={`flex-1 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-pink-500 transition-all duration-300 ${theme === 'light' ? 'bg-rose-50/40 border-rose-100 text-slate-700 placeholder:text-slate-400' : 'bg-slate-900 border-slate-800 text-slate-100 placeholder:text-slate-600'}`}
                disabled={chatLoading}
              />
              <button
                type="submit"
                disabled={chatLoading}
                className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white rounded-lg p-2 transition-all flex items-center justify-center shadow-lg active:scale-95 disabled:opacity-50 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

          </section>


          {/* Section 3: Popular Tags Cloud for fast filtering action */}
          <section className={`border rounded-2xl p-5 space-y-4 shadow-xl transition-all duration-300 ${theme === 'light' ? 'bg-white border-rose-100 shadow-rose-100/10' : 'bg-slate-950/40 border-slate-800'}`} id="tags_cloud_sidebar">
            <h4 className={`text-xs font-mono font-bold text-pink-400 tracking-wider flex items-center gap-1.5 border-b pb-2 transition-colors ${theme === 'light' ? 'border-rose-100' : 'border-slate-850'}`}>
              <Tag className="w-3.5 h-3.5 text-pink-400" />
              魔力标签星云 (点击直接魔法筛选)
            </h4>

            <div className="flex flex-wrap gap-1.7">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => {
                    setActiveTab("articles");
                    // Toggle tag filter
                    setSelectedTag(selectedTag === tag ? null : tag);
                  }}
                  className={`text-[10px] font-mono px-2.5 py-1 rounded transition-all duration-300 border ${
                    selectedTag === tag
                      ? "bg-pink-500 text-white border-pink-500 shadow-md shadow-pink-500/20"
                      : theme === 'light'
                        ? "bg-rose-50/50 border-rose-100 text-slate-500 hover:text-pink-650 hover:border-pink-300"
                        : "bg-slate-900 border-slate-850 text-slate-400 hover:text-pink-300 hover:border-pink-500/40"
                  }`}
                >
                  #{tag}
                </button>
              ))}
            </div>
          </section>

        </div>

      </main>

      {selectedGalleryItem && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedGalleryItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedGalleryItem.title}
        >
          <div
            className={`relative w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl border shadow-2xl grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] ${
              theme === 'light'
                ? 'bg-white border-rose-100 shadow-rose-100/20'
                : 'bg-slate-950 border-slate-800 shadow-black/80'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedGalleryItem(null)}
              className={`absolute right-3 top-3 z-10 p-2 rounded-full border backdrop-blur-md transition-all ${
                theme === 'light'
                  ? 'bg-white/90 border-rose-100 text-slate-500 hover:text-pink-600 hover:bg-rose-50'
                  : 'bg-slate-950/85 border-slate-800 text-slate-300 hover:text-pink-300 hover:border-pink-500/40'
              }`}
              aria-label="Close gallery viewer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="min-h-[320px] max-h-[70vh] lg:max-h-[90vh] bg-slate-950 flex items-center justify-center">
              <img
                src={selectedGalleryItem.url}
                alt={selectedGalleryItem.title}
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <aside className={`p-5 md:p-6 space-y-5 overflow-y-auto ${theme === 'light' ? 'text-slate-700' : 'text-slate-200'}`}>
              <div className="space-y-2 pr-10">
                <span className={`inline-flex text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                  theme === 'light'
                    ? 'bg-pink-50 text-pink-600 border-pink-100'
                    : 'bg-pink-500/15 text-pink-300 border-pink-500/25'
                }`}>
                  {selectedGalleryItem.category}
                </span>
                <h3 className={`text-xl font-extrabold leading-snug ${theme === 'light' ? 'text-slate-850' : 'text-white'}`}>
                  {selectedGalleryItem.title}
                </h3>
                <p className={`text-sm leading-relaxed ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
                  {selectedGalleryItem.description}
                </p>
              </div>

              <div className={`grid grid-cols-1 gap-3 text-xs font-mono border-t pt-4 ${theme === 'light' ? 'border-rose-100' : 'border-slate-850'}`}>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-2 text-slate-500">
                    <Calendar className="w-3.5 h-3.5 text-pink-400" />
                    发布日期
                  </span>
                  <span>{formatGalleryDate(selectedGalleryItem.createdAt)}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-2 text-slate-500">
                    <MessageSquare className="w-3.5 h-3.5 text-purple-400" />
                    评论数
                  </span>
                  <span>{selectedGalleryItem.commentsCount ?? 0}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-2 text-slate-500">
                    <Heart className="w-3.5 h-3.5 text-pink-400" />
                    Likes
                  </span>
                  <span>{selectedGalleryItem.likes}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedGalleryItem(null)}
                className={`w-full py-2 rounded-lg border text-xs font-mono transition-all ${
                  theme === 'light'
                    ? 'bg-rose-50 border-rose-100 text-pink-600 hover:bg-rose-100'
                    : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:border-pink-500/35'
                }`}
              >
                Close
              </button>
            </aside>
          </div>
        </div>
      )}

      {/* Styled Footer */}
      <footer className={`border-t py-8 px-4 text-center text-xs transition-colors duration-300 ${theme === 'light' ? 'bg-white border-rose-100 text-slate-400' : 'bg-slate-950 border-purple-950 text-slate-500'}`} id="app_footer">
        <div className="max-w-7xl mx-auto space-y-2 font-mono">
          <p>© 2026 星野の秘密基地. All database states are safely active and persistent deep in custom containers.</p>
          <p className="text-slate-600">Built using React 19, Tailwind CSS v4, Express, and Google Gemini Core Intelligence.</p>
        </div>
      </footer>


      {/* Global anime bubble burst mouse-click particles overlay */}
      {particles.map((p) => (
        <span
          key={p.id}
          className="click-particle"
          style={{
            left: p.x - 12 + 'px',
            top: p.y - 12 + 'px',
            '--tx': p.tx,
            '--ty': p.ty,
            '--rot': p.rot,
          } as React.CSSProperties}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}
