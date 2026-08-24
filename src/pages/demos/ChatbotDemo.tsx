import { useState, useRef, useEffect } from 'react';
import { useI18n } from '@/lib/i18n';
import DemoShell from './DemoShell';
import { Send, Bot, User, BarChart3, Clock, Trash2, Plus, Check, RefreshCw, Zap, X, BrainCircuit, Languages, Code2, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const COLOR = '#22d3ee';
const CHAT_PHOTO = `${import.meta.env.BASE_URL}assets/showcase/chatbot-1.png`;

type Message = { id: number; role: 'user' | 'bot'; text: string; time: string };

const BOT_RESPONSES_AR: Record<string, string[]> = {
  greeting: [
    'مرحباً بك! كيف يمكنني مساعدتك اليوم؟',
    'أهلاً وسهلاً! أنا هنا لمساعدتك. ما الذي تبحث عنه؟',
    'وعليكم السلام! كيف يمكنني خدمتك؟',
  ],
  price: [
    'أسعارنا تبدأ من ₪49 شهرياً للخطة الأساسية. يمكنني إرسال تفاصيل كاملة عن الخطط إذا أردت.',
    'لدينا ثلاث خطط: أساسية ₪49، احترافية ₪99، وخطة المؤسسات بسعر مخصص.',
  ],
  hours: [
    'خدمة العملاء متاحة 24/7 عبر هذا الروبوت. للتواصل مع فريق بشري: الأحد-الخميس 9-17.',
    'نحن متاحون على مدار الساعة عبر البوت. الدعم البشري متاح في أوقات العمل.',
  ],
  default: [
    'شكراً لرسالتك! سأقوم بتوجيهك للقسم المناسب. هل تريد تفاصيل أكثر؟',
    'فهمت استفسارك! يمكنني مساعدتك بهذا الأمر. هل تريد مزيداً من المعلومات؟',
    'سؤال ممتاز! دعني أبحث عن أفضل إجابة لك.',
    'أنا هنا لمساعدتك. يمكنني أن أشرح لك بالتفصيل إذا أردت.',
  ],
};

const BOT_RESPONSES_EN: Record<string, string[]> = {
  greeting: [
    'Hello! How can I help you today?',
    'Welcome! I\'m here to assist you. What are you looking for?',
    'Hi there! How can I be of service?',
  ],
  price: [
    'Our plans start from ₪49/month for the basic tier. Would you like full plan details?',
    'We have three plans: Basic ₪49, Professional ₪99, and Enterprise with custom pricing.',
  ],
  hours: [
    'Our chatbot is available 24/7. Human support is available Sun-Thu 9:00-17:00.',
    'We\'re always available through the bot. Human agents are available during business hours.',
  ],
  default: [
    'Thank you for your message! Let me direct you to the right department. Want more details?',
    'Got it! I can help with that. Would you like more information?',
    'Great question! Let me find the best answer for you.',
    'I\'m here to help. I can explain in detail if you\'d like.',
  ],
};

const HISTORY = [
  { id: 'h1', titleAr: 'استفسار عن الأسعار', titleEn: 'Pricing inquiry', time: (l: string) => l === 'ar' ? 'منذ ساعتين' : '2 hours ago', count: 5 },
  { id: 'h2', titleAr: 'مشكلة في تسجيل الدخول', titleEn: 'Login issue', time: (l: string) => l === 'ar' ? 'أمس' : 'Yesterday', count: 12 },
  { id: 'h3', titleAr: 'طلب كتالوج المنتجات', titleEn: 'Product catalog request', time: (l: string) => l === 'ar' ? '3 أيام' : '3 days ago', count: 3 },
];

const QUICK_REPLIES_AR = ['الأسعار', 'ساعات العمل', 'تحدث مع موظف', 'إلغاء الاشتراك'];
const QUICK_REPLIES_EN = ['Pricing', 'Working hours', 'Talk to agent', 'Cancel subscription'];

const ANALYTICS_DATA = [
  { dayAr: 'الأحد', dayEn: 'Sun', conversations: 45, resolved: 38 },
  { dayAr: 'الاثنين', dayEn: 'Mon', conversations: 62, resolved: 55 },
  { dayAr: 'الثلاثاء', dayEn: 'Tue', conversations: 51, resolved: 44 },
  { dayAr: 'الأربعاء', dayEn: 'Wed', conversations: 78, resolved: 71 },
  { dayAr: 'الخميس', dayEn: 'Thu', conversations: 63, resolved: 58 },
  { dayAr: 'الجمعة', dayEn: 'Fri', conversations: 29, resolved: 25 },
  { dayAr: 'السبت', dayEn: 'Sat', conversations: 34, resolved: 30 },
];

function getResponse(text: string, lang: string): string {
  const lower = text.toLowerCase();
  const responses = lang === 'ar' ? BOT_RESPONSES_AR : BOT_RESPONSES_EN;
  if (/مرحب|أهل|سلام|hello|hi|hey/i.test(lower)) return responses.greeting[Math.floor(Math.random() * responses.greeting.length)];
  if (/سعر|تكلف|خطة|price|plan|cost/i.test(lower)) return responses.price[Math.floor(Math.random() * responses.price.length)];
  if (/وقت|ساع|متى|hour|when|time/i.test(lower)) return responses.hours[Math.floor(Math.random() * responses.hours.length)];
  return responses.default[Math.floor(Math.random() * responses.default.length)];
}

let msgId = 100;

export default function ChatbotDemo() {
  const { lang } = useI18n();
  const [page, setPage] = useState<'home' | 'conversation' | 'settings' | 'analytics' | 'history'>('home');
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, role: 'bot', text: lang === 'ar' ? 'مرحباً! أنا المساعد الذكي. كيف يمكنني مساعدتك اليوم؟' : 'Hello! I\'m the smart assistant. How can I help you today?', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [botName, setBotName] = useState(lang === 'ar' ? 'المساعد الذكي' : 'Smart Assistant');
  const [primaryColor, setPrimaryColor] = useState(COLOR);
  const [tone, setTone] = useState<'formal' | 'friendly'>('friendly');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const navItems = [
    { id: 'home', labelAr: 'الرئيسية', labelEn: 'Home' },
    { id: 'conversation', labelAr: 'المحادثة', labelEn: 'Conversation' },
    { id: 'settings', labelAr: 'الإعدادات', labelEn: 'Settings' },
    { id: 'analytics', labelAr: 'الإحصاءات', labelEn: 'Analytics' },
    { id: 'history', labelAr: 'السجل', labelEn: 'History' },
  ];

  const sendMessage = (text?: string) => {
    const t = text || input.trim();
    if (!t) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: Message = { id: ++msgId, role: 'user', text: t, time: now };
    setMessages(m => [...m, userMsg]);
    setInput('');
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const botMsg: Message = { id: ++msgId, role: 'bot', text: getResponse(t, lang), time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
      setMessages(m => [...m, botMsg]);
    }, 1200 + Math.random() * 800);
  };

  const maxConversations = Math.max(...ANALYTICS_DATA.map(d => d.conversations));

  return (
    <DemoShell
      nameAr="مساعد ذكي"
      nameEn="Chat Assistant"
      navItems={navItems}
      currentPage={page}
      onNavigate={p => setPage(p as any)}
      color={COLOR}
    >
      <style dangerouslySetInnerHTML={{ __html: `@keyframes orb-pulse { 0%,100% { transform:scale(.95); opacity:.65; } 50% { transform:scale(1.12); opacity:1; } } @keyframes cursor-blink { 50% { opacity:0; } } .ai-orb { animation: orb-pulse 3s ease-in-out infinite; } .typing-cursor { animation: cursor-blink .8s step-end infinite; } .ai-capability:hover { box-shadow: 0 0 24px #00f5ff44; border-color: #00f5ff !important; }` }} />
      <AnimatePresence mode="wait">
        {page === 'home' && <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} dir={lang === 'ar' ? 'rtl' : 'ltr'} style={{ background: '#050b14', color: '#fff' }}>
          <section className="relative min-h-[calc(100vh-64px)] flex items-center justify-center overflow-hidden px-5 text-center"><div className="absolute inset-0 opacity-30" style={{ backgroundImage: `radial-gradient(#00f5ff55 1px, transparent 1px), linear-gradient(#050b1466,#050b14cc), url(${CHAT_PHOTO})`, backgroundSize: '35px 35px, cover, cover', backgroundPosition: 'center' }} /><div className="relative z-10 max-w-3xl"><div className="ai-orb w-36 h-36 mx-auto rounded-full mb-9" style={{ background: 'radial-gradient(circle at 38% 35%, #d9ffff, #00f5ff55 35%, #00a5b8 65%, transparent 70%)', boxShadow: '0 0 70px #00f5ff88' }} /><motion.div initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: .15 } } }} className="absolute inset-0 pointer-events-none">{['مرحباً، كيف أساعدك؟', 'تم تحليل طلبك بنجاح', 'رد ذكي خلال ثوانٍ'].map((text,i) => <motion.div key={text} variants={{ hidden: { y: 50, opacity: 0 }, visible: { y: 0, opacity: 1 } }} animate={{ y: [0, -16, 0] }} transition={{ y: { repeat: Infinity, duration: 4 + i } }} className={`absolute hidden md:block rounded-xl border border-cyan-300/30 bg-[#0a1725]/90 px-4 py-3 text-xs text-cyan-100 ${i === 0 ? '-start-52 top-12' : i === 1 ? '-end-52 top-28' : 'start-1/2 -translate-x-1/2 top-52'}`}>{text}</motion.div>)}</motion.div><h1 className="text-5xl md:text-7xl font-bold"> {lang === 'ar' ? <>ذكاء اصطناعي <span className="text-cyan-300">يفهمك.</span></> : <>AI that <span className="text-cyan-300">understands you.</span></>}</h1><p className="mt-6 text-lg text-slate-400">{lang === 'ar' ? 'محادثة طبيعية، ردود ذكية، تكامل فوري مع موقعك' : 'Natural conversation, smart responses, instant website integration.'}</p><button onClick={() => setPage('conversation')} className="mt-9 px-7 py-4 rounded-xl font-bold text-[#050b14] bg-cyan-300 shadow-lg shadow-cyan-300/30">{lang === 'ar' ? 'ابدأ المحادثة الآن' : 'Start chatting now'}<span className="typing-cursor ms-1">|</span></button></div></section>
          <section className="bg-[#0a0f1a] px-5 py-20"><div className="max-w-6xl mx-auto"><h2 className="text-center text-3xl font-bold mb-10">{lang === 'ar' ? 'قدراتنا' : 'Our capabilities'}</h2><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{[[BrainCircuit,'فهم النصوص'],[Zap,'ردود فورية'],[Languages,'تعدد اللغات'],[Code2,'تكامل API']].map(([Icon,label]) => { const CapabilityIcon = Icon as typeof Zap; return <div key={label as string} className="ai-capability rounded-2xl border border-cyan-400/30 bg-[#0d1725] p-6 transition-all"><CapabilityIcon className="w-7 h-7 text-cyan-300 mb-5" /><h3 className="font-bold">{label as string}</h3></div> })}</div><div className="mt-20"><h2 className="text-center text-3xl font-bold mb-10">{lang === 'ar' ? 'كيف يعمل الذكاء الاصطناعي' : 'How AI works'}</h2><div className="grid md:grid-cols-3 gap-5 relative">{[['01','أرسل رسالتك'],['02','يفهم السياق'],['03','يقدم الإجابة']].map(([num,text],i) => <div key={num} className="relative text-center p-5"><div className="w-12 h-12 rounded-full bg-cyan-300 text-[#050b14] flex items-center justify-center font-bold mx-auto mb-4">{num}</div><p>{text}</p>{i < 2 && <div className="hidden md:block absolute top-10 start-[65%] w-[70%] border-t border-dashed border-cyan-300/40" />}</div>)}</div></div><div className="mt-16 text-center"><button onClick={() => setPage('conversation')} className="rounded-xl bg-cyan-300 text-[#050b14] px-8 py-3 font-bold">{lang === 'ar' ? 'جرّب الآن' : 'Try it now'} <MessageSquare className="inline w-4 h-4 ms-1" /></button></div></div></section>
        </motion.div>}

        {/* CONVERSATION */}
        {page === 'conversation' && (
          <motion.div key="conversation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col h-[calc(100vh-110px)]">
            {/* Chat header */}
            <div className="flex items-center gap-3 px-5 py-3 border-b border-border bg-card shrink-0">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: `${primaryColor}20` }}>
                <Bot className="w-5 h-5" style={{ color: primaryColor }} />
              </div>
              <div>
                <p className="font-semibold text-sm text-foreground">{botName}</p>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <p className="text-xs text-muted-foreground">{lang === 'ar' ? 'متاح الآن' : 'Online now'}</p>
                </div>
              </div>
              <div className="ms-auto flex gap-2">
                <button onClick={() => setMessages([{ id: ++msgId, role: 'bot', text: lang === 'ar' ? 'مرحباً! أنا المساعد الذكي. كيف يمكنني مساعدتك؟' : 'Hello! How can I help you?', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }])} className="w-8 h-8 flex items-center justify-center rounded-lg border border-border hover:bg-secondary transition-colors">
                  <RefreshCw className="w-3.5 h-3.5 text-muted-foreground" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {messages.map(msg => (
                <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ background: msg.role === 'bot' ? `${primaryColor}20` : 'hsl(213 38% 25%)' }}>
                    {msg.role === 'bot' ? <Bot className="w-4 h-4" style={{ color: primaryColor }} /> : <User className="w-4 h-4 text-muted-foreground" />}
                  </div>
                  <div className={`max-w-[75%] ${msg.role === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                    <div className="rounded-2xl px-4 py-2.5 text-sm leading-relaxed" style={msg.role === 'bot' ? { background: 'hsl(213 38% 21%)', color: 'hsl(213 20% 85%)' } : { background: primaryColor, color: 'white' }}>
                      {msg.text}
                    </div>
                    <p className="text-xs text-muted-foreground px-1">{msg.time}</p>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ background: `${primaryColor}20` }}>
                    <Bot className="w-4 h-4" style={{ color: primaryColor }} />
                  </div>
                  <div className="bg-secondary rounded-2xl px-4 py-3 flex gap-1.5 items-center">
                    {[0, 1, 2].map(i => (
                      <div key={i} className="w-2 h-2 rounded-full animate-bounce" style={{ background: primaryColor, animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick replies */}
            <div className="px-4 py-2 flex gap-2 overflow-x-auto shrink-0">
              {(lang === 'ar' ? QUICK_REPLIES_AR : QUICK_REPLIES_EN).map(r => (
                <button key={r} onClick={() => sendMessage(r)} className="px-3 py-1.5 rounded-full text-xs font-medium border border-border whitespace-nowrap hover:border-opacity-60 transition-all" style={{ borderColor: `${primaryColor}40`, color: primaryColor, background: `${primaryColor}10` }}>
                  {r}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="px-4 pb-4 pt-1 shrink-0">
              <div className="flex gap-2 bg-card border border-border rounded-2xl px-4 py-2.5">
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                  placeholder={lang === 'ar' ? 'اكتب رسالتك...' : 'Type a message...'}
                  className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
                <button
                  onClick={() => sendMessage()}
                  disabled={!input.trim()}
                  className="w-8 h-8 rounded-xl flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                  style={{ background: primaryColor }}
                >
                  <Send className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
              <p className="text-center text-xs text-muted-foreground mt-2">{lang === 'ar' ? 'نموذج توضيحي — لا يتم تخزين البيانات' : 'Demo — No data is stored'}</p>
            </div>
          </motion.div>
        )}

        {/* SETTINGS */}
        {page === 'settings' && (
          <motion.div key="settings" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-2xl px-4 md:px-6 py-10">
              <h1 className="font-serif text-3xl font-bold mb-8">{lang === 'ar' ? 'إعدادات الروبوت' : 'Bot Settings'}</h1>

              <div className="space-y-5">
                <div className="bg-card border border-border rounded-2xl p-5">
                  <h3 className="font-semibold mb-4">{lang === 'ar' ? 'الهوية' : 'Identity'}</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium block mb-1.5">{lang === 'ar' ? 'اسم الروبوت' : 'Bot Name'}</label>
                      <input value={botName} onChange={e => setBotName(e.target.value)} className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm text-foreground focus:outline-none" />
                    </div>

                    <div>
                      <label className="text-sm font-medium block mb-2">{lang === 'ar' ? 'لون الروبوت' : 'Bot Color'}</label>
                      <div className="flex gap-3">
                        {['#c97060', '#7090c9', '#70c990', '#c9a870', '#a870c9', '#70c9c9'].map(c => (
                          <button key={c} onClick={() => setPrimaryColor(c)} className="w-8 h-8 rounded-full border-2 transition-all" style={{ background: c, borderColor: primaryColor === c ? 'white' : 'transparent' }} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-2xl p-5">
                  <h3 className="font-semibold mb-4">{lang === 'ar' ? 'نبرة المحادثة' : 'Conversation Tone'}</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {([['formal', lang === 'ar' ? 'رسمي' : 'Formal'], ['friendly', lang === 'ar' ? 'ودود' : 'Friendly']] as ['formal' | 'friendly', string][]).map(([v, l]) => (
                      <button key={v} onClick={() => setTone(v)} className="py-3 rounded-xl text-sm font-medium border transition-all" style={tone === v ? { borderColor: primaryColor, background: `${primaryColor}15`, color: primaryColor } : { borderColor: 'hsl(213 32% 27%)', color: 'hsl(213 20% 55%)' }}>
                        {tone === v && <Check className="w-4 h-4 inline me-1" />}
                        {l}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-card border border-border rounded-2xl p-5">
                  <h3 className="font-semibold mb-4">{lang === 'ar' ? 'ردود سريعة' : 'Quick Replies'}</h3>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {(lang === 'ar' ? QUICK_REPLIES_AR : QUICK_REPLIES_EN).map(r => (
                      <div key={r} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border" style={{ borderColor: `${primaryColor}30`, color: primaryColor, background: `${primaryColor}10` }}>
                        {r}
                        <X className="w-3 h-3 cursor-pointer" />
                      </div>
                    ))}
                  </div>
                  <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="flex items-center gap-2 text-sm font-medium" style={{ color: primaryColor }}>
                    <Plus className="w-4 h-4" /> {lang === 'ar' ? 'إضافة رد سريع' : 'Add Quick Reply'}
                  </button>
                </div>

                <button onClick={() => setPage('conversation')} className="w-full py-3.5 rounded-xl font-bold text-white" style={{ background: primaryColor }}>
                  {lang === 'ar' ? 'حفظ التغييرات' : 'Save Changes'}
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* ANALYTICS */}
        {page === 'analytics' && (
          <motion.div key="analytics" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-5xl px-4 md:px-6 py-10">
              <h1 className="font-serif text-3xl font-bold mb-8">{lang === 'ar' ? 'إحصاءات الروبوت' : 'Bot Analytics'}</h1>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { ar: 'إجمالي المحادثات', en: 'Total Conversations', val: '362', color: COLOR },
                  { ar: 'معدل الحل', en: 'Resolution Rate', val: '89%', color: '#70c990' },
                  { ar: 'متوسط الوقت', en: 'Avg. Response', val: '1.2s', color: '#c9a870' },
                  { ar: 'رضا المستخدمين', en: 'Satisfaction', val: '4.7/5', color: '#7090c9' },
                ].map(({ ar, en, val, color }) => (
                  <div key={en} className="bg-card border border-border rounded-2xl p-5 text-center">
                    <p className="text-2xl font-bold text-foreground mb-1" style={{ color }}>{val}</p>
                    <p className="text-xs text-muted-foreground">{lang === 'ar' ? ar : en}</p>
                  </div>
                ))}
              </div>

              {/* Chart */}
              <div className="bg-card border border-border rounded-2xl p-6 mb-6">
                <h3 className="font-semibold mb-5">{lang === 'ar' ? 'المحادثات الأسبوعية' : 'Weekly Conversations'}</h3>
                <div className="flex items-end gap-3 h-40">
                  {ANALYTICS_DATA.map((d, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                      <span className="text-xs font-bold" style={{ color: COLOR }}>{d.conversations}</span>
                      <div className="w-full flex flex-col gap-0.5">
                        <div className="w-full rounded-t-sm" style={{ height: `${(d.conversations / maxConversations) * 80}px`, background: COLOR }} />
                        <div className="w-full rounded-t-sm" style={{ height: `${(d.resolved / maxConversations) * 80}px`, background: `${COLOR}50`, marginTop: '-40px' }} />
                      </div>
                      <span className="text-xs text-muted-foreground">{lang === 'ar' ? d.dayAr.slice(0, 2) : d.dayEn}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-4 mt-4">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground"><div className="w-3 h-3 rounded-sm" style={{ background: COLOR }} />{lang === 'ar' ? 'إجمالي' : 'Total'}</div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground"><div className="w-3 h-3 rounded-sm" style={{ background: `${COLOR}50` }} />{lang === 'ar' ? 'محلولة' : 'Resolved'}</div>
                </div>
              </div>

              {/* Top intents */}
              <div className="bg-card border border-border rounded-2xl p-5">
                <h3 className="font-semibold mb-4">{lang === 'ar' ? 'أكثر الموضوعات شيوعاً' : 'Top Conversation Topics'}</h3>
                <div className="space-y-3">
                  {[
                    { ar: 'استفسارات الأسعار', en: 'Pricing inquiries', pct: 35 },
                    { ar: 'الدعم التقني', en: 'Technical support', pct: 28 },
                    { ar: 'معلومات المنتج', en: 'Product information', pct: 20 },
                    { ar: 'الشكاوى', en: 'Complaints', pct: 10 },
                    { ar: 'أخرى', en: 'Other', pct: 7 },
                  ].map((t, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-foreground">{lang === 'ar' ? t.ar : t.en}</span>
                        <span className="font-semibold" style={{ color: COLOR }}>{t.pct}%</span>
                      </div>
                      <div className="h-1.5 bg-secondary rounded-full">
                        <div className="h-full rounded-full" style={{ width: `${t.pct}%`, background: COLOR }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* HISTORY */}
        {page === 'history' && (
          <motion.div key="history" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-3xl px-4 md:px-6 py-10">
              <div className="flex items-center justify-between mb-8">
                <h1 className="font-serif text-3xl font-bold">{lang === 'ar' ? 'سجل المحادثات' : 'Conversation History'}</h1>
                <button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="text-sm text-red-400 hover:text-red-300 flex items-center gap-1.5 transition-colors">
                  <Trash2 className="w-4 h-4" /> {lang === 'ar' ? 'حذف الكل' : 'Clear all'}
                </button>
              </div>

              <div className="space-y-3">
                {HISTORY.map(h => (
                  <button key={h.id} onClick={() => setPage('conversation')} className="w-full text-start flex items-center gap-4 p-5 bg-card border border-border rounded-2xl hover:border-red-500/30 transition-all">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ background: `${COLOR}15` }}>
                      <Bot className="w-5 h-5" style={{ color: COLOR }} />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground mb-0.5">{lang === 'ar' ? h.titleAr : h.titleEn}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {h.time(lang)} · {h.count} {lang === 'ar' ? 'رسائل' : 'messages'}
                      </p>
                    </div>
                    <Zap className="w-4 h-4 text-muted-foreground" />
                  </button>
                ))}

                <button onClick={() => setPage('conversation')} className="w-full py-4 rounded-2xl border-2 border-dashed border-border text-muted-foreground hover:border-red-500/30 hover:text-foreground transition-all font-medium text-sm">
                  <Plus className="w-4 h-4 inline me-1" /> {lang === 'ar' ? 'محادثة جديدة' : 'New Conversation'}
                </button>
              </div>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </DemoShell>
  );
}
