import { useEffect, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import DemoShell from './DemoShell';
import { Calendar, Clock, MapPin, Users, Star, Ticket, ChevronRight, CheckCircle, Zap, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const COLOR = '#c9a870';

const EVENTS = [
  { id: 1, titleAr: 'نهائي دوري المحترفين', titleEn: 'Pro League Final', date: '2026-09-10', time: '19:00', homeAr: 'هلال القدس', homeEn: 'Jerusalem Hilal', awayAr: 'نادي رام الله', awayEn: 'Ramallah FC', homeColor: '#1b5e20', awayColor: '#b71c1c', homeBadge: 'هق', awayBadge: 'رم', capacity: 12000, sold: 9840, category: 'football', priceFrom: 35 },
  { id: 2, titleAr: 'حفل فيروز', titleEn: 'Fairuz Concert', date: '2026-09-22', time: '20:30', homeAr: '', homeEn: '', awayAr: '', awayEn: '', homeColor: '#7c3aed', awayColor: '', homeBadge: '', awayBadge: '', capacity: 8000, sold: 7200, category: 'concert', priceFrom: 80 },
  { id: 3, titleAr: 'مباراة ودية دولية', titleEn: 'International Friendly', date: '2026-10-05', time: '17:00', homeAr: 'منتخب فلسطين', homeEn: 'Palestine NT', awayAr: 'منتخب الأردن', awayEn: 'Jordan NT', homeColor: '#2d6a4f', awayColor: '#c9242f', homeBadge: 'فل', awayBadge: 'أر', capacity: 15000, sold: 11200, category: 'football', priceFrom: 25 },
  { id: 4, titleAr: 'بطولة كرة السلة', titleEn: 'Basketball Championship', date: '2026-10-18', time: '18:00', homeAr: 'أسود نابلس', homeEn: 'Nablus Lions', awayAr: 'نجوم غزة', awayEn: 'Gaza Stars', homeColor: '#92400e', awayColor: '#1e40af', homeBadge: 'نب', awayBadge: 'غز', capacity: 5000, sold: 2800, category: 'basketball', priceFrom: 20 },
];

// Seat map grid: 0=empty, 1=available, 2=sold, 3=selected
type SeatState = 0 | 1 | 2 | 3;

function generateSeats(rows: number, cols: number, soldRatio: number): SeatState[][] {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => {
      if (Math.random() < 0.1) return 0; // aisle
      if (Math.random() < soldRatio) return 2; // sold
      return 1; // available
    })
  );
}

const SECTOR_PRICES = [
  { id: 'vip', ar: 'VIP', en: 'VIP', price: 150, color: '#c9a870', rows: 3, cols: 12, sold: 0.7 },
  { id: 'east', ar: 'المدرج الشرقي', en: 'East Stand', price: 60, color: '#7090c9', rows: 5, cols: 15, sold: 0.65 },
  { id: 'west', ar: 'المدرج الغربي', en: 'West Stand', price: 60, color: '#70c990', rows: 5, cols: 15, sold: 0.55 },
  { id: 'north', ar: 'الجمهور الشمالي', en: 'North End', price: 35, color: '#c97060', rows: 6, cols: 20, sold: 0.85 },
  { id: 'south', ar: 'الجمهور الجنوبي', en: 'South End', price: 35, color: '#a870c9', rows: 6, cols: 20, sold: 0.8 },
];

function MatchCountdown() {
  const getTime = () => Math.max(0, new Date('2026-09-15T19:00:00').getTime() - Date.now());
  const [remaining, setRemaining] = useState(getTime);
  useEffect(() => { const timer = window.setInterval(() => setRemaining(getTime()), 1000); return () => window.clearInterval(timer); }, []);
  const units = [['يوم', 86400000], ['ساعة', 3600000], ['دقيقة', 60000], ['ثانية', 1000]];
  let rest = remaining;
  return <div className="mt-9 flex justify-center gap-3" dir="rtl">{units.map(([label, divisor]) => { const value = Math.floor(rest / Number(divisor)); rest %= Number(divisor); return <div key={label} className="min-w-16 rounded-lg border border-[#00e676]/40 bg-black/60 px-3 py-2"><b className="block text-xl text-[#00e676]">{String(value).padStart(2, '0')}</b><span className="text-[10px] text-white/60">{label}</span></div>; })}</div>;
}

export default function StadiumDemo() {
  const { lang } = useI18n();
  const [page, setPage] = useState<'home' | 'events' | 'seatmap' | 'ticket' | 'admin'>('home');
  const [selectedEvent, setSelectedEvent] = useState<(typeof EVENTS)[0] | null>(null);
  const [selectedSector, setSelectedSector] = useState<(typeof SECTOR_PRICES)[0] | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [seatGrid, setSeatGrid] = useState<Record<string, SeatState[][]>>({});
  const [ticketDone, setTicketDone] = useState(false);

  const navItems = [
    { id: 'home', labelAr: 'الرئيسية', labelEn: 'Home' },
    { id: 'events', labelAr: 'الفعاليات', labelEn: 'Events' },
    { id: 'seatmap', labelAr: 'خريطة المقاعد', labelEn: 'Seat Map' },
    { id: 'ticket', labelAr: 'تذكرتي', labelEn: 'My Ticket' },
    { id: 'admin', labelAr: 'إدارة الفعاليات', labelEn: 'Event Admin' },
  ];

  const openSeatMap = (event: (typeof EVENTS)[0]) => {
    setSelectedEvent(event);
    setSelectedSeats([]);
    setSelectedSector(null);
    const grids: Record<string, SeatState[][]> = {};
    SECTOR_PRICES.forEach(s => { grids[s.id] = generateSeats(s.rows, s.cols, s.sold); });
    setSeatGrid(grids);
    setPage('seatmap');
  };

  const toggleSeat = (sector: string, row: number, col: number) => {
    const key = `${sector}-${row}-${col}`;
    setSeatGrid(prev => {
      const grid = prev[sector].map(r => [...r]);
      if (grid[row][col] === 1) {
        grid[row][col] = 3;
        setSelectedSeats(s => [...s, key]);
      } else if (grid[row][col] === 3) {
        grid[row][col] = 1;
        setSelectedSeats(s => s.filter(k => k !== key));
      }
      return { ...prev, [sector]: grid };
    });
  };

  const totalPrice = selectedSeats.length * (selectedSector?.price || 0);

  return (
    <DemoShell
      nameAr="فعاليات"
      nameEn="Events"
      navItems={navItems}
      currentPage={page}
      onNavigate={p => setPage(p as any)}
      color={COLOR}
    >
      <AnimatePresence mode="wait">
        {page === 'home' && (
          <motion.section key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="bg-[#0a0a0a]" dir="rtl">
            <style dangerouslySetInnerHTML={{ __html: '@keyframes electric-shake { 0%,100% { transform: translateX(0) } 20% { transform: translateX(-7px) } 40% { transform: translateX(7px) } 60% { transform: translateX(-5px) } 80% { transform: translateX(5px) } } @keyframes green-glow { 0%,100% { box-shadow: 0 0 16px rgba(0,230,118,.4) } 50% { box-shadow: 0 0 38px rgba(0,230,118,.95) } }' }} />
            <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 text-center" style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,.72),rgba(0,0,0,.82)),url(/assets/showcase/stadium-1.png)', backgroundPosition: 'center', backgroundSize: 'cover' }}>
              <div><p className="mb-5 font-bold tracking-[.25em] text-[#00e676]">ملعب فلسطين الوطني</p><h1 className="max-w-5xl text-5xl font-black leading-tight text-white md:text-7xl">مرحباً بك في ملعب <span className="text-[#00e676]">فلسطين</span> الوطني</h1><p className="mt-6 text-lg text-white/70">احجز تذكرتك. اختر مقعدك. عِش اللحظة.</p><button onClick={() => openSeatMap(EVENTS[0])} className="mt-9 rounded-xl bg-[#00e676] px-9 py-4 font-black text-[#080808]" style={{ animation: 'electric-shake .3s 1, green-glow 1.8s infinite' }}>احجز تذكرتك الآن</button><MatchCountdown /></div>
            </div>
            <div className="mx-auto max-w-6xl px-6 py-20"><h2 className="text-3xl font-black text-white">المباريات القادمة</h2><div className="mt-9 grid gap-5 md:grid-cols-3">{EVENTS.filter(event => event.category !== 'concert').map(event => <motion.div whileHover={{ scale: 1.03 }} key={event.id} className="rounded-2xl border border-[#00e676]/30 bg-[#111] p-6 transition-shadow hover:shadow-[0_0_25px_rgba(0,230,118,.25)]"><p className="text-sm text-[#00e676]">{event.date} · {event.time}</p><h3 className="mt-5 text-lg font-bold text-white">{event.homeAr} <span className="text-white/40">ضد</span> {event.awayAr}</h3><p className="mt-5 text-sm text-white/55">{event.capacity - event.sold} مقعد متاح</p><button onClick={() => openSeatMap(event)} className="mt-5 text-sm font-bold text-[#00e676]">اختر مقعدك</button></motion.div>)}</div>
              <div className="mt-16 rounded-3xl border border-white/10 bg-[#111] p-8 md:flex md:items-center md:justify-between"><div><p className="font-bold text-[#00e676]">تجربة حجز ذكية</p><h2 className="mt-2 text-3xl font-black text-white">الأقسام والمقاعد</h2><p className="mt-3 text-white/55">شاهد الملعب واختر موقعك المثالي قبل إتمام الحجز.</p></div><div className="mt-6 grid grid-cols-8 gap-1 md:mt-0">{Array.from({ length: 40 }).map((_, i) => <span key={i} className="h-4 w-4 rounded-sm bg-[#00e676]/50" style={{ opacity: i % 7 === 0 ? .2 : 1 }} />)}</div><button onClick={() => openSeatMap(EVENTS[0])} className="mt-6 rounded-xl bg-[#00e676] px-6 py-3 font-bold text-black md:mt-0">اختر مقعدك</button></div>
            </div>
          </motion.section>
        )}

        {/* EVENTS */}
        {page === 'events' && (
          <motion.div key="events" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {/* Hero banner */}
            <div className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0a1628 0%, #1b2b41 50%, #2a1b00 100%)', minHeight: '220px' }}>
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'url(/assets/showcase/stadium-2.png)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
              <div className="relative z-10 flex flex-col items-center justify-center py-12 text-center px-4">
                <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: COLOR }}>
                  {lang === 'ar' ? 'ملعب فلسطين الوطني' : 'Palestine National Stadium'}
                </p>
                <h1 className="font-serif text-3xl md:text-4xl font-bold text-white mb-2">
                  {lang === 'ar' ? 'احجز تذكرتك الآن' : 'Book Your Ticket Now'}
                </h1>
                <p className="text-sm text-gray-400">
                  {lang === 'ar' ? 'تجارب لا تُنسى في قلب الرياضة والترفيه الفلسطيني' : 'Unforgettable experiences at the heart of Palestinian sports'}
                </p>
              </div>
            </div>

            <div className="mx-auto max-w-6xl px-4 md:px-6 py-10">
              <h2 className="font-serif text-2xl font-bold mb-6">{lang === 'ar' ? 'الفعاليات القادمة' : 'Upcoming Events'}</h2>

              <div className="grid sm:grid-cols-2 gap-5">
                {EVENTS.map(event => {
                  const pct = Math.round((event.sold / event.capacity) * 100);
                  return (
                    <div key={event.id} className="bg-card border border-border rounded-2xl overflow-hidden hover:border-amber-500/40 hover:-translate-y-1 transition-all">
                      {/* Match / Event header */}
                      <div className="p-5" style={{ background: 'linear-gradient(135deg, hsl(213 38% 18%), hsl(213 38% 14%))' }}>
                        {event.category !== 'concert' ? (
                          <div className="flex items-center justify-between">
                            <div className="text-center flex-1">
                              <div className="w-14 h-14 rounded-full mx-auto flex items-center justify-center text-base font-bold text-white mb-2" style={{ background: event.homeColor }}>{event.homeBadge}</div>
                              <p className="text-xs font-medium text-foreground">{lang === 'ar' ? event.homeAr : event.homeEn}</p>
                            </div>
                            <div className="text-center px-4">
                              <p className="text-xs text-muted-foreground mb-0.5">{lang === 'ar' ? 'مقابل' : 'VS'}</p>
                              <span className="text-2xl font-bold" style={{ color: COLOR }}>VS</span>
                            </div>
                            <div className="text-center flex-1">
                              <div className="w-14 h-14 rounded-full mx-auto flex items-center justify-center text-base font-bold text-white mb-2" style={{ background: event.awayColor }}>{event.awayBadge}</div>
                              <p className="text-xs font-medium text-foreground">{lang === 'ar' ? event.awayAr : event.awayEn}</p>
                            </div>
                          </div>
                        ) : (
                          <div className="text-center py-2">
                            <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-2" style={{ background: event.homeColor }}>
                              <Music className="w-8 h-8 text-white" />
                            </div>
                            <p className="font-semibold text-foreground mt-2">{lang === 'ar' ? event.titleAr : event.titleEn}</p>
                          </div>
                        )}
                      </div>

                      <div className="p-5">
                        <h3 className="font-semibold text-foreground mb-3">{lang === 'ar' ? event.titleAr : event.titleEn}</h3>
                        <div className="flex flex-wrap gap-3 mb-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {event.date}</span>
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {event.time}</span>
                          <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {event.sold.toLocaleString()} / {event.capacity.toLocaleString()}</span>
                        </div>

                        {/* Availability bar */}
                        <div className="mb-4">
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-muted-foreground">{lang === 'ar' ? 'الإشغال' : 'Occupancy'}</span>
                            <span className={pct > 80 ? 'text-red-400' : pct > 60 ? 'text-amber-400' : 'text-green-400'}>{pct}%</span>
                          </div>
                          <div className="h-1.5 bg-secondary rounded-full">
                            <div className="h-full rounded-full" style={{ width: `${pct}%`, background: pct > 80 ? '#c97060' : pct > 60 ? COLOR : '#70c990' }} />
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs text-muted-foreground">{lang === 'ar' ? 'تبدأ من' : 'From'}</p>
                            <p className="font-bold" style={{ color: COLOR }}>₪{event.priceFrom}</p>
                          </div>
                          <button
                            onClick={() => openSeatMap(event)}
                            className="px-5 py-2.5 rounded-xl font-semibold text-sm text-black hover:-translate-y-px transition-all"
                            style={{ background: COLOR }}
                          >
                            {lang === 'ar' ? 'احجز الآن' : 'Book Now'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* SEAT MAP */}
        {page === 'seatmap' && selectedEvent && (
          <motion.div key="seatmap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-6xl px-4 md:px-6 py-8">
              <div className="mb-6">
                <h1 className="font-serif text-2xl font-bold mb-1">{lang === 'ar' ? selectedEvent.titleAr : selectedEvent.titleEn}</h1>
                <p className="text-sm text-muted-foreground">{selectedEvent.date} — {selectedEvent.time}</p>
              </div>

              {/* Field / Stage */}
              <div className="w-full max-w-lg mx-auto mb-6">
                <div className="h-16 rounded-xl border-2 border-dashed flex items-center justify-center text-sm font-semibold" style={{ borderColor: `${COLOR}40`, color: COLOR, background: `${COLOR}08` }}>
                  {selectedEvent.category === 'concert' ? (lang === 'ar' ? '🎭 المسرح' : '🎭 Stage') : (lang === 'ar' ? '⚽ الملعب' : '⚽ Field')}
                </div>
              </div>

              {/* Sector selector */}
              <div className="flex gap-2 flex-wrap mb-6">
                {SECTOR_PRICES.map(s => (
                  <button key={s.id} onClick={() => setSelectedSector(s)} className="px-4 py-2 rounded-full text-xs font-semibold border transition-all" style={selectedSector?.id === s.id ? { background: s.color, borderColor: s.color, color: 'white' } : { borderColor: 'hsl(213 32% 27%)', color: 'hsl(213 20% 55%)' }}>
                    {lang === 'ar' ? s.ar : s.en} — ₪{s.price}
                  </button>
                ))}
              </div>

              {/* Seat grid */}
              {selectedSector && seatGrid[selectedSector.id] && (
                <div className="bg-card border border-border rounded-2xl p-5 mb-6">
                  <p className="text-sm font-semibold mb-4">{lang === 'ar' ? selectedSector.ar : selectedSector.en}</p>
                  <div className="overflow-x-auto">
                    <div className="inline-flex flex-col gap-1.5">
                      {seatGrid[selectedSector.id].map((row, ri) => (
                        <div key={ri} className="flex gap-1.5 items-center">
                          <span className="text-xs text-muted-foreground w-5 text-center">{String.fromCharCode(65 + ri)}</span>
                          {row.map((seat, ci) => (
                            <button
                              key={ci}
                              disabled={seat === 0 || seat === 2}
                              onClick={() => toggleSeat(selectedSector.id, ri, ci)}
                              className="w-5 h-5 rounded-sm transition-all"
                              style={{
                                background: seat === 0 ? 'transparent' : seat === 2 ? '#3a3a3a' : seat === 3 ? selectedSector.color : 'hsl(213 38% 25%)',
                                cursor: seat === 0 || seat === 2 ? 'default' : 'pointer',
                                border: seat === 3 ? `1px solid ${selectedSector.color}` : '1px solid transparent',
                              }}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Legend */}
                  <div className="flex gap-4 mt-4 flex-wrap">
                    {[
                      { style: 'bg-[hsl(213_38%_25%)]', ar: 'متاح', en: 'Available' },
                      { style: 'bg-[#3a3a3a]', ar: 'محجوز', en: 'Sold' },
                    ].map(l => (
                      <div key={l.en} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <div className={`w-4 h-4 rounded-sm ${l.style}`} />
                        {lang === 'ar' ? l.ar : l.en}
                      </div>
                    ))}
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <div className="w-4 h-4 rounded-sm" style={{ background: selectedSector.color }} />
                      {lang === 'ar' ? 'مختار' : 'Selected'}
                    </div>
                  </div>
                </div>
              )}

              {/* Booking bar */}
              {selectedSeats.length > 0 && (
                <div className="sticky bottom-20 bg-card border border-border rounded-2xl p-4 flex items-center justify-between shadow-xl">
                  <div>
                    <p className="font-semibold text-foreground">{selectedSeats.length} {lang === 'ar' ? 'مقاعد مختارة' : 'seats selected'}</p>
                    <p className="text-accent font-bold" style={{ color: COLOR }}>₪{totalPrice}</p>
                  </div>
                  <button onClick={() => setPage('ticket')} className="px-6 py-3 rounded-xl font-bold text-black text-sm" style={{ background: COLOR }}>
                    {lang === 'ar' ? 'متابعة' : 'Continue'}
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* TICKET */}
        {page === 'ticket' && (
          <motion.div key="ticket" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-md px-4 md:px-6 py-10">
              {ticketDone ? (
                <div className="text-center">
                  {/* Ticket card */}
                  <div className="bg-card border border-border rounded-3xl overflow-hidden mb-8">
                    <div className="p-6 text-center" style={{ background: `linear-gradient(135deg, ${COLOR}20, ${COLOR}08)` }}>
                      <Ticket className="w-10 h-10 mx-auto mb-3" style={{ color: COLOR }} />
                      <h2 className="font-serif text-xl font-bold text-foreground">{selectedEvent ? (lang === 'ar' ? selectedEvent.titleAr : selectedEvent.titleEn) : ''}</h2>
                    </div>
                    <div className="p-5 space-y-3 border-t border-border">
                      {[
                        { label: lang === 'ar' ? 'التاريخ' : 'Date', val: selectedEvent?.date || '-' },
                        { label: lang === 'ar' ? 'الوقت' : 'Time', val: selectedEvent?.time || '-' },
                        { label: lang === 'ar' ? 'القطاع' : 'Sector', val: lang === 'ar' ? selectedSector?.ar : selectedSector?.en },
                        { label: lang === 'ar' ? 'المقاعد' : 'Seats', val: `${selectedSeats.length}` },
                        { label: lang === 'ar' ? 'المبلغ المدفوع' : 'Total Paid', val: `₪${totalPrice}` },
                      ].map(r => (
                        <div key={r.label} className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{r.label}</span>
                          <span className="font-semibold text-foreground">{r.val}</span>
                        </div>
                      ))}
                    </div>
                    {/* Barcode */}
                    <div className="px-5 pb-6 pt-3 text-center border-t border-dashed border-border">
                      <div className="flex gap-0.5 items-end justify-center h-10 mb-2">
                        {Array.from({ length: 32 }, (_, i) => (
                          <div key={i} className="w-1 rounded-sm" style={{ height: `${20 + Math.sin(i * 1.7) * 15}px`, background: 'hsl(213 20% 40%)' }} />
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground font-mono">WA-STD-{Math.random().toString(36).slice(2, 10).toUpperCase()}</p>
                    </div>
                  </div>
                  <button onClick={() => { setTicketDone(false); setPage('events'); setSelectedSeats([]); setSelectedEvent(null); }} className="px-6 py-3 rounded-xl border border-border text-foreground font-medium hover:bg-secondary transition-all">
                    {lang === 'ar' ? 'فعاليات أخرى' : 'More Events'}
                  </button>
                </div>
              ) : (
                <>
                  <h1 className="font-serif text-2xl font-bold mb-6">{lang === 'ar' ? 'إتمام الحجز' : 'Complete Booking'}</h1>

                  {selectedEvent && (
                    <div className="bg-card border border-border rounded-2xl p-5 mb-5">
                      <p className="font-semibold text-foreground mb-1">{lang === 'ar' ? selectedEvent.titleAr : selectedEvent.titleEn}</p>
                      <p className="text-sm text-muted-foreground">{selectedEvent.date} — {selectedEvent.time}</p>
                      {selectedSector && (
                        <p className="text-sm mt-2"><span className="text-muted-foreground">{lang === 'ar' ? 'القطاع:' : 'Sector:'}</span> <span className="font-medium" style={{ color: selectedSector.color }}>{lang === 'ar' ? selectedSector.ar : selectedSector.en}</span></p>
                      )}
                      <p className="text-sm"><span className="text-muted-foreground">{lang === 'ar' ? 'المقاعد:' : 'Seats:'}</span> <span className="font-medium text-foreground">{selectedSeats.length}</span></p>
                      <p className="text-lg font-bold mt-3" style={{ color: COLOR }}>₪{totalPrice}</p>
                    </div>
                  )}

                  <div className="bg-card border border-border rounded-2xl p-5 mb-5 space-y-4">
                    {[
                      { ar: 'الاسم الكامل', en: 'Full Name', placeholder: lang === 'ar' ? 'محمد خالد' : 'John Doe' },
                      { ar: 'البريد الإلكتروني', en: 'Email', placeholder: 'email@example.com' },
                    ].map(f => (
                      <div key={f.en}>
                        <label className="text-sm font-medium block mb-1.5">{lang === 'ar' ? f.ar : f.en}</label>
                        <input placeholder={f.placeholder} className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none" />
                      </div>
                    ))}
                  </div>

                  <button onClick={() => setTicketDone(true)} className="w-full py-4 rounded-xl font-bold text-black hover:-translate-y-0.5 transition-all" style={{ background: COLOR }}>
                    <Ticket className="w-4 h-4 inline me-2" />
                    {lang === 'ar' ? 'إصدار التذكرة' : 'Issue Ticket'} — ₪{totalPrice}
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}

        {page === 'admin' && (
          <motion.div key="admin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-h-[calc(100vh-112px)] bg-[#0b1018] px-4 py-8 text-white sm:px-6 sm:py-10">
            <div className="mx-auto max-w-7xl"><div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-black uppercase tracking-[.18em]" style={{ color: COLOR }}>{lang === 'ar' ? 'غرفة تحكم الملعب' : 'Venue control room'}</p><h1 className="mt-2 text-3xl font-black sm:text-4xl">{lang === 'ar' ? 'إدارة الفعاليات والتذاكر' : 'Events & ticket operations'}</h1><p className="mt-2 text-sm text-slate-400">{lang === 'ar' ? 'المبيعات والسعة والبوابات من لوحة تشغيل خاصة بالملعب.' : 'Sales, capacity and gates in a purpose-built venue dashboard.'}</p></div><button onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback', { detail: lang === 'ar' ? 'تم إنشاء فعالية جديدة' : 'New event created' }))} className="min-h-12 rounded-xl px-5 font-black text-black" style={{ background: COLOR }}>{lang === 'ar' ? 'إضافة فعالية' : 'Add event'}</button></div><div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{[[Ticket,'28,640','تذكرة مباعة'],[Users,'74%','الإشغال العام'],[CheckCircle,'12,804','دخول اليوم'],[Zap,'6/8','بوابات نشطة']].map(([Icon,value,label]: any) => <article key={label} className="rounded-2xl border border-white/10 bg-[#131b27] p-5"><Icon className="size-5" style={{ color: COLOR }} /><b className="mt-4 block text-2xl">{value}</b><span className="text-xs text-slate-400">{label}</span></article>)}</div><div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_.8fr]"><section className="rounded-3xl border border-white/10 bg-[#131b27] p-5 sm:p-6"><h2 className="text-xl font-black">{lang === 'ar' ? 'أداء الفعاليات' : 'Event performance'}</h2><div className="mt-5 space-y-4">{EVENTS.map((event,index) => { const percent = Math.round(event.sold/event.capacity*100); return <article key={event.id} className="rounded-2xl border border-white/8 bg-black/15 p-4"><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><b>{lang === 'ar' ? event.titleAr : event.titleEn}</b><p className="mt-1 text-xs text-slate-400">{event.date} · {event.time}</p></div><div className="sm:text-end"><b style={{ color: COLOR }}>{event.sold.toLocaleString()} / {event.capacity.toLocaleString()}</b><p className="text-xs text-slate-400">{percent}% {lang === 'ar' ? 'مباع' : 'sold'}</p></div></div><div className="mt-3 h-2 rounded-full bg-white/8"><div className="h-full rounded-full" style={{ width: `${percent}%`, background: index === 1 ? '#9b7cff' : COLOR }} /></div></article>})}</div></section><aside className="space-y-6"><section className="rounded-3xl border border-white/10 bg-[#131b27] p-5"><h2 className="font-black">{lang === 'ar' ? 'حالة البوابات' : 'Gate status'}</h2><div className="mt-4 grid grid-cols-2 gap-3">{Array.from({length:8},(_,i) => <button key={i} onClick={() => window.dispatchEvent(new CustomEvent('demo-feedback'))} className="rounded-xl border border-white/8 bg-white/5 p-3 text-start"><span className={`mb-2 block size-2 rounded-full ${i < 6 ? 'bg-emerald-400' : 'bg-rose-400'}`} /><b className="text-sm">{lang === 'ar' ? `البوابة ${i+1}` : `Gate ${i+1}`}</b><p className="mt-1 text-[10px] text-slate-400">{i < 6 ? (lang === 'ar' ? 'تعمل' : 'Online') : (lang === 'ar' ? 'مغلقة' : 'Closed')}</p></button>)}</div></section><section className="rounded-3xl border border-amber-300/20 bg-amber-300/8 p-5"><h2 className="font-black text-amber-200">{lang === 'ar' ? 'ملاحظات التشغيل' : 'Operations notes'}</h2><div className="mt-4 space-y-3 text-xs text-amber-50/70"><p>• {lang === 'ar' ? 'فتح القطاع C قبل 18:30' : 'Open sector C before 18:30'}</p><p>• {lang === 'ar' ? 'فحص أجهزة المسح في البوابة 7' : 'Inspect scanners at gate 7'}</p><p>• {lang === 'ar' ? 'تأكيد فريق الأمن الإضافي' : 'Confirm additional security team'}</p></div></section></aside></div></div>
          </motion.div>
        )}

      </AnimatePresence>
    </DemoShell>
  );
}
