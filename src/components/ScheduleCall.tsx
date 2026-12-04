import { useEffect, useMemo, useState } from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  Video,
  Globe,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  CheckCircle2,
  UserPlus,
  Download,
  ExternalLink,
} from "lucide-react";
import logo from "@/assets/logo.png";
import { SITE } from "@/data/site";
import { useLocale } from "@/lib/locale";

interface TimezoneOption {
  id: string;
  label: string;
  iana: string;
  offsetMinutes: number; // relative to UTC
}

const TIMEZONES: TimezoneOption[] = [
  { id: "ist", label: "India Standard Time (Mumbai)", iana: "Asia/Kolkata", offsetMinutes: 330 },
  { id: "gst", label: "Gulf Standard Time (Dubai)", iana: "Asia/Dubai", offsetMinutes: 240 },
  { id: "gmt", label: "United Kingdom (London)", iana: "Europe/London", offsetMinutes: 0 },
  { id: "est", label: "US Eastern Time (EST)", iana: "America/New_York", offsetMinutes: -300 },
  { id: "pst", label: "US Pacific Time (PST)", iana: "America/Los_Angeles", offsetMinutes: -480 },
];

// Base slots in IST (9:30 AM – 8:00 PM IST so India, Dubai, UK & US East overlap cleanly)
const BASE_IST_MINUTES = [
  570, 600, 630, 660, 690, 720, 750, 780, 810, 840, 870, 900, 930, 960, 990, 1020, 1050, 1080,
  1110, 1140, 1170, 1200,
];

function formatMinutes(totalMinutes: number, use24h: boolean): string {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const h = Math.floor(normalized / 60);
  const m = normalized % 60;
  const mm = m.toString().padStart(2, "0");
  if (use24h) {
    return `${h.toString().padStart(2, "0")}:${mm}`;
  }
  const suffix = h >= 12 ? "pm" : "am";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${mm} ${suffix}`;
}

function getLiveZoneClock(iana: string, use24h: boolean): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: iana,
      hour: "numeric",
      minute: "2-digit",
      hour12: !use24h,
    }).format(new Date());
  } catch {
    return "";
  }
}

function pad2(n: number) {
  return n.toString().padStart(2, "0");
}

const ScheduleCall = () => {
  const { locale } = useLocale();
  const isArabic = locale === "ar-ae";

  const [today, setToday] = useState<Date>(() => new Date(2026, 11, 4));
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(11); // 0-indexed (11 = December)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlotIst, setSelectedSlotIst] = useState<number | null>(null);
  const [step, setStep] = useState<"calendar" | "details" | "confirmed">("calendar");

  const [tzId, setTzId] = useState<string>(
    locale === "ar-ae" ? "gst" : locale === "en-us" ? "est" : "ist"
  );
  const [use24h, setUse24h] = useState(false);
  const [liveClock, setLiveClock] = useState("");

  // Form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [showGuests, setShowGuests] = useState(false);
  const [guests, setGuests] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const now = new Date();
    setToday(now);
    setViewYear(now.getFullYear());
    setViewMonth(now.getMonth());

    // Pre-select next available Monday–Saturday date
    const candidate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    if (candidate.getDay() === 0) {
      candidate.setDate(candidate.getDate() + 1);
    }
    setSelectedDate(candidate);
  }, []);

  const activeTz = TIMEZONES.find((t) => t.id === tzId) ?? TIMEZONES[0];

  useEffect(() => {
    setLiveClock(getLiveZoneClock(activeTz.iana, use24h));
    const timer = setInterval(() => {
      setLiveClock(getLiveZoneClock(activeTz.iana, use24h));
    }, 30000);
    return () => clearInterval(timer);
  }, [activeTz.iana, use24h]);

  const monthLabel = useMemo(() => {
    return new Intl.DateTimeFormat(isArabic ? "ar-AE" : "en-US", {
      month: "long",
      year: "numeric",
    }).format(new Date(viewYear, viewMonth, 1));
  }, [viewYear, viewMonth, isArabic]);

  // Build Monday-first calendar cells for viewMonth
  const calendarDays = useMemo(() => {
    const firstOfMonth = new Date(viewYear, viewMonth, 1);
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const mondayOffset = (firstOfMonth.getDay() + 6) % 7; // Mon=0 ... Sun=6
    const cells: (Date | null)[] = Array(mondayOffset).fill(null);
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(new Date(viewYear, viewMonth, d));
    }
    return cells;
  }, [viewYear, viewMonth]);

  const canGoPrevMonth =
    viewYear > today.getFullYear() ||
    (viewYear === today.getFullYear() && viewMonth > today.getMonth());

  const prevMonth = () => {
    if (!canGoPrevMonth) return;
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const isDateSelectable = (d: Date) => {
    const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    if (d <= todayMidnight) return false; // Today & past disabled (like Phitany/Calendly)
    if (d.getDay() === 0) return false; // Sundays closed
    return true;
  };

  const isSameDay = (a: Date | null, b: Date | null) =>
    Boolean(
      a &&
        b &&
        a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate()
    );

  // Convert IST minutes to selected timezone and filter reasonable waking hours (7:00 AM - 10:00 PM local)
  const visibleSlots = useMemo(() => {
    const delta = activeTz.offsetMinutes - 330;
    return BASE_IST_MINUTES.map((istMin) => {
      const localMin = istMin + delta;
      return {
        istMin,
        localMin,
        label: formatMinutes(localMin, use24h),
        endLabel: formatMinutes(localMin + 30, use24h),
      };
    }).filter((s) => s.localMin >= 450 && s.localMin <= 1290);
  }, [activeTz.offsetMinutes, use24h]);

  const activeSlot = visibleSlots.find((s) => s.istMin === selectedSlotIst) ?? null;

  const formattedSelectedDate = selectedDate
    ? new Intl.DateTimeFormat(isArabic ? "ar-AE" : "en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      }).format(selectedDate)
    : "";

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const store = JSON.parse(localStorage.getItem("dc_scheduled_calls") || "[]");
      store.push({
        name,
        email,
        guests,
        notes,
        date: selectedDate?.toISOString(),
        slotIstMinutes: selectedSlotIst,
        timezone: activeTz.label,
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem("dc_scheduled_calls", JSON.stringify(store));
    } catch {
      // Ignore storage errors
    }
    setStep("confirmed");
  };

  // Build Google Calendar URL & downloadable .ics invite for confirmed booking
  const getCalendarUrls = () => {
    if (!selectedDate || selectedSlotIst === null) return { gcalUrl: "#", icsHref: "#" };
    const utcMinutes = selectedSlotIst - 330;
    const startUtc = new Date(
      Date.UTC(
        selectedDate.getFullYear(),
        selectedDate.getMonth(),
        selectedDate.getDate(),
        0,
        utcMinutes
      )
    );
    const endUtc = new Date(startUtc.getTime() + 30 * 60000);
    const fmt = (dt: Date) =>
      `${dt.getUTCFullYear()}${pad2(dt.getUTCMonth() + 1)}${pad2(dt.getUTCDate())}T${pad2(
        dt.getUTCHours()
      )}${pad2(dt.getUTCMinutes())}00Z`;

    const datesParam = `${fmt(startUtc)}/${fmt(endUtc)}`;
    const title = encodeURIComponent("Digital Coyotes — 30-Min Strategy Call");
    const details = encodeURIComponent(
      `Strategy Call with ${SITE.founder.name} & Digital Coyotes Team.\nAttendee: ${name} (${email})\nNotes: ${notes || "General growth strategy"}`
    );
    const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${datesParam}&details=${details}&location=${encodeURIComponent("Google Meet (link sent via email)")}`;

    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Digital Coyotes//Schedule Call//EN",
      "BEGIN:VEVENT",
      `DTSTART:${fmt(startUtc)}`,
      `DTEND:${fmt(endUtc)}`,
      "SUMMARY:Digital Coyotes — 30-Min Strategy Call",
      `DESCRIPTION:Strategy Call with Digital Coyotes (${SITE.email}). Notes: ${notes || "N/A"}`,
      "LOCATION:Web Conferencing (details sent upon confirmation)",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const icsHref = `data:text/calendar;charset=utf-8,${encodeURIComponent(icsContent)}`;

    return { gcalUrl, icsHref };
  };

  const { gcalUrl, icsHref } = step === "confirmed" ? getCalendarUrls() : { gcalUrl: "#", icsHref: "#" };

  return (
    <section id="schedule-call" className="py-16 md:py-24 bg-[#FFF9F5]/85 border-t border-border scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <p className="mono-label text-primary mb-2">
            {isArabic ? "— احجز مكالمة" : "— SCHEDULE A CALL"}
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            {isArabic ? "اختر الموعد المناسب" : "Book your 30-minute"}{" "}
            <span className="text-gradient-orange">
              {isArabic ? "لمكالمة الاستراتيجية" : "strategy call"}
            </span>
          </h2>
          <p className="text-muted-foreground mt-3 text-sm sm:text-base">
            {isArabic
              ? "اختر اليوم والوقت بتوقيتك المحلي وسنرسل لك رابط الاجتماع مباشرة."
              : "Pick a date and time slot in your local timezone. Web conferencing details are sent upon confirmation."}
          </p>
        </div>

        {/* Framed container inspired by Phitany #schedule-call */}
        <div className="max-w-5xl mx-auto rounded-[2rem] p-4 sm:p-8 bg-gradient-to-br from-[#0e0c0b] via-[#1a120d] to-[#2e170a] shadow-2xl border border-primary/20">
          <div className="rounded-3xl bg-white text-[#0a0a0a] shadow-xl overflow-hidden grid lg:grid-cols-12">
            {/* Left Host / Meeting Summary Panel */}
            <div className="lg:col-span-4 p-6 sm:p-8 border-b lg:border-b-0 lg:border-e border-border bg-[#FFF9F5]/70 flex flex-col justify-between">
              <div>
                {step !== "calendar" && step !== "confirmed" && (
                  <button
                    type="button"
                    onClick={() => setStep("calendar")}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary mb-5 hover:underline"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back to date &amp; time
                  </button>
                )}

                <div className="flex items-center gap-3 mb-5">
                  <img src={logo} alt="Digital Coyotes" className="w-10 h-10 object-contain" />
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground">
                      {SITE.founder.name} &amp; Pack
                    </p>
                    <p className="font-display font-bold text-lg leading-tight">Digital Coyotes</p>
                  </div>
                </div>

                <h3 className="font-display text-xl font-bold mb-5">
                  {isArabic ? "مكالمة استراتيجية (٣٠ دقيقة)" : "Schedule a Strategy Meeting"}
                </h3>

                <div className="space-y-3 text-sm text-gray-700">
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-primary shrink-0" />
                    <span>30 min</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Video className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>Web conferencing details provided upon confirmation.</span>
                  </div>
                  {selectedDate && activeSlot && (
                    <div className="flex items-start gap-2.5 pt-2 border-t border-border font-medium text-[#0a0a0a]">
                      <CalendarIcon className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <div>
                        <p>
                          {activeSlot.label} – {activeSlot.endLabel}
                        </p>
                        <p className="text-xs text-muted-foreground">{formattedSelectedDate}</p>
                      </div>
                    </div>
                  )}
                  <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
                    <Globe className="w-4 h-4 text-primary shrink-0" />
                    <span>{activeTz.label}</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-border/70 text-[11px] text-muted-foreground">
                India · UAE · UK · US — Direct Senior Strategy Desk
              </div>
            </div>

            {/* Right Interactive Booking Area */}
            <div className="lg:col-span-8 p-6 sm:p-8">
              {step === "calendar" && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <h4 className="font-display font-bold text-lg">
                      {isArabic ? "اختر التاريخ والوقت" : "Select a Date & Time"}
                    </h4>

                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-muted-foreground">Format:</span>
                      <button
                        type="button"
                        onClick={() => setUse24h(false)}
                        className={`px-2.5 py-1 rounded-full font-semibold ${
                          !use24h ? "bg-primary text-white" : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        am/pm
                      </button>
                      <button
                        type="button"
                        onClick={() => setUse24h(true)}
                        className={`px-2.5 py-1 rounded-full font-semibold ${
                          use24h ? "bg-primary text-white" : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        24h
                      </button>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-12 gap-6">
                    {/* Calendar Grid */}
                    <div className="md:col-span-7">
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-display font-semibold text-base">{monthLabel}</span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={prevMonth}
                            disabled={!canGoPrevMonth}
                            aria-label="Previous month"
                            className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:border-primary disabled:opacity-35 disabled:pointer-events-none"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={nextMonth}
                            aria-label="Next month"
                            className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:border-primary"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-7 text-center text-[11px] font-semibold uppercase text-muted-foreground mb-2">
                        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                          <div key={d} className="py-1">
                            {d}
                          </div>
                        ))}
                      </div>

                      <div className="grid grid-cols-7 gap-1.5 text-center">
                        {calendarDays.map((day, idx) => {
                          if (!day) return <div key={`empty-${idx}`} />;
                          const selectable = isDateSelectable(day);
                          const isSelected = isSameDay(day, selectedDate);
                          const isToday = isSameDay(day, today);
                          return (
                            <button
                              key={day.toISOString()}
                              type="button"
                              disabled={!selectable}
                              onClick={() => {
                                setSelectedDate(day);
                                setSelectedSlotIst(null);
                              }}
                              className={`relative h-10 rounded-full text-sm font-semibold transition-all ${
                                isSelected
                                  ? "bg-primary text-white shadow-md"
                                  : selectable
                                  ? "bg-[#FFF3EC] text-primary hover:bg-primary/20"
                                  : "text-gray-300 cursor-not-allowed"
                              }`}
                            >
                              {day.getDate()}
                              {isToday && (
                                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Timezone Picker */}
                      <div className="mt-6 pt-4 border-t border-border">
                        <label
                          htmlFor="schedule-tz"
                          className="block text-xs font-semibold text-muted-foreground mb-1.5"
                        >
                          Time zone {liveClock ? `(${liveClock})` : ""}
                        </label>
                        <div className="relative">
                          <select
                            id="schedule-tz"
                            value={tzId}
                            onChange={(e) => setTzId(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-[#f8f7f5] text-xs sm:text-sm font-medium focus:outline-none focus:border-primary"
                          >
                            {TIMEZONES.map((tz) => (
                              <option key={tz.id} value={tz.id}>
                                {tz.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Time Slots List */}
                    <div className="md:col-span-5">
                      <p className="text-xs font-semibold text-muted-foreground mb-3">
                        {formattedSelectedDate || "Select a date"}
                      </p>

                      <div className="max-h-72 overflow-y-auto pr-1 space-y-2">
                        {visibleSlots.map((slot) => {
                          const isChosen = selectedSlotIst === slot.istMin;
                          return (
                            <div key={slot.istMin} className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => setSelectedSlotIst(slot.istMin)}
                                className={`flex-1 py-2.5 px-3 rounded-xl text-sm font-semibold border transition-all ${
                                  isChosen
                                    ? "bg-[#0a0a0a] text-white border-[#0a0a0a]"
                                    : "bg-white text-primary border-primary/30 hover:border-primary"
                                }`}
                              >
                                {slot.label}
                              </button>
                              {isChosen && (
                                <button
                                  type="button"
                                  onClick={() => setStep("details")}
                                  className="px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:opacity-90 shrink-0"
                                >
                                  Next
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === "details" && (
                <form onSubmit={handleScheduleSubmit} className="space-y-4">
                  <h4 className="font-display font-bold text-lg mb-2">Enter Details</h4>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="sched-name" className="block text-xs font-semibold mb-1.5">
                        Name *
                      </label>
                      <input
                        id="sched-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-[#f8f7f5] text-sm focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label htmlFor="sched-email" className="block text-xs font-semibold mb-1.5">
                        Email *
                      </label>
                      <input
                        id="sched-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-[#f8f7f5] text-sm focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>

                  {!showGuests ? (
                    <button
                      type="button"
                      onClick={() => setShowGuests(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
                    >
                      <UserPlus className="w-3.5 h-3.5" /> Add Guests
                    </button>
                  ) : (
                    <div>
                      <label htmlFor="sched-guests" className="block text-xs font-semibold mb-1.5">
                        Guest Email(s) — comma separated
                      </label>
                      <input
                        id="sched-guests"
                        type="text"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        placeholder="partner@company.com, founder@company.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-[#f8f7f5] text-sm focus:outline-none focus:border-primary"
                      />
                    </div>
                  )}

                  <div>
                    <label htmlFor="sched-notes" className="block text-xs font-semibold mb-1.5">
                      Please share anything that will help prepare for our meeting.
                    </label>
                    <textarea
                      id="sched-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Website URL, target market (India / UAE / UK / US), and goals..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-[#f8f7f5] text-sm focus:outline-none focus:border-primary resize-none"
                    />
                  </div>

                  <p className="text-[11px] text-muted-foreground">
                    By scheduling, you confirm you have read Digital Coyotes&apos; Privacy Policy.
                  </p>

                  <button
                    type="submit"
                    className="px-7 py-3 rounded-full bg-primary text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-md"
                  >
                    Schedule Event
                  </button>
                </form>
              )}

              {step === "confirmed" && (
                <div className="py-6 space-y-5">
                  <div className="flex items-center gap-3 text-emerald-700">
                    <CheckCircle2 className="w-9 h-9 shrink-0" />
                    <div>
                      <h4 className="font-display font-bold text-2xl text-[#0a0a0a]">
                        You are scheduled!
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        A strategy call slot is reserved for {name}. Add it to your calendar below or confirm via WhatsApp.
                      </p>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#FFF9F5] border border-primary/20 space-y-1.5 text-sm">
                    <p className="font-bold text-[#0a0a0a]">
                      Digital Coyotes — 30-Minute Strategy Call
                    </p>
                    <p className="text-gray-700">
                      {activeSlot?.label} – {activeSlot?.endLabel} · {formattedSelectedDate}
                    </p>
                    <p className="text-xs text-muted-foreground">{activeTz.label}</p>
                    {guests && <p className="text-xs text-muted-foreground">Guests: {guests}</p>}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={gcalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-white text-xs font-semibold hover:opacity-90"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Add to Google Calendar
                    </a>
                    <a
                      href={icsHref}
                      download="Digital-Coyotes-Strategy-Call.ics"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border bg-white text-xs font-semibold text-foreground hover:border-primary"
                    >
                      <Download className="w-3.5 h-3.5" /> Download .ICS Invite
                    </a>
                    <a
                      href={`${SITE.whatsappUrl}?text=${encodeURIComponent(
                        `Hi Digital Coyotes, I scheduled a 30-min call for ${formattedSelectedDate} at ${activeSlot?.label} (${activeTz.label}). Name: ${name}, Email: ${email}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-white text-xs font-semibold hover:opacity-90"
                    >
                      Confirm on WhatsApp
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setStep("calendar");
                      setSelectedSlotIst(null);
                    }}
                    className="text-xs font-semibold text-primary hover:underline pt-2 block"
                  >
                    Schedule another time
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScheduleCall;
