import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const days = [
  { abbr: "Mon", num: 12, available: true },
  { abbr: "Tue", num: 13, available: true },
  { abbr: "Wed", num: 14, available: true },
  { abbr: "Thu", num: 15, available: true },
  { abbr: "Fri", num: 16, available: false },
  { abbr: "Sat", num: 17, available: true },
  { abbr: "Sun", num: 18, available: true },
];

const timeSlots = ["10:00 AM", "12:30 PM", "03:00 PM", "05:30 PM"];

const ticketTypes = [
  { name: "Adult", desc: "Full admission", price: 25 },
  { name: "Student", desc: "With valid student ID", price: 15 },
  { name: "Senior", desc: "Ages 65 and over", price: 18 },
];

export default function Tickets() {
  const [selectedDay, setSelectedDay] = useState(12);
  const [selectedTime, setSelectedTime] = useState("12:30 PM");
  const [tickets, setTickets] = useState<Record<string, number>>({ Adult: 2, Student: 0, Senior: 0 });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const total = ticketTypes.reduce((sum, t) => sum + t.price * (tickets[t.name] || 0), 0);
  const bookingFee = 2.5;

  const updateTicket = (type: string, delta: number) => {
    setTickets((prev) => ({ ...prev, [type]: Math.max(0, (prev[type] || 0) + delta) }));
  };

  if (confirmed) {
    return (
      <div className="px-6 md:px-10 py-16">
        <motion.div
          className="max-w-md mx-auto text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="w-16 h-16 mx-auto mb-6 rounded-full bg-museum-red flex items-center justify-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
          >
            <span className="text-2xl" style={{ color: "hsl(var(--museum-cream))" }}>✓</span>
          </motion.div>
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">Booking Confirmed</h1>
          <p className="museum-body text-sm mb-8">Your tickets have been reserved. A confirmation email has been sent.</p>

          <div className="p-6 border border-border text-left space-y-3 mb-6">
            <div className="flex justify-between items-center">
              <span className="font-accent italic text-lg text-foreground">abh</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Invoice #ABH-77021</span>
            </div>
            <div className="border-t border-border pt-3">
              <h3 className="font-display text-xl font-semibold text-foreground">Exhibition Entry</h3>
              {ticketTypes.filter(t => tickets[t.name] > 0).map(t => (
                <div key={t.name} className="flex justify-between text-sm mt-1">
                  <span className="font-accent italic text-muted-foreground">{tickets[t.name]}x {t.name}</span>
                  <span className="text-foreground">${(t.price * tickets[t.name]).toFixed(2)}</span>
                </div>
              ))}
              <div className="flex justify-between text-sm mt-1">
                <span className="font-accent italic text-muted-foreground">Booking Fee</span>
                <span className="text-foreground">${bookingFee.toFixed(2)}</span>
              </div>
              <div className="border-t border-border mt-3 pt-3 flex justify-between items-center">
                <span className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Total</span>
                <span className="museum-heading text-2xl">${(total + bookingFee).toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="p-4 mb-6" style={{ background: "hsl(var(--museum-dark))" }}>
            <p className="museum-label text-[9px] mb-2" style={{ color: "hsl(var(--museum-cream))" }}>Confirmed Details</p>
            <div className="grid grid-cols-2 gap-2 text-xs" style={{ color: "hsl(var(--museum-cream))" }}>
              <div>
                <span className="text-museum-red">calendar_today</span>
                <p className="mt-1 font-display">Monday, {selectedDay} Oct 2023</p>
              </div>
              <div>
                <span className="text-museum-red">schedule</span>
                <p className="mt-1 font-display">{selectedTime} — {selectedTime === "12:30 PM" ? "02:00 PM" : "01:30 PM"}</p>
              </div>
            </div>
          </div>

          <Link to="/" className="cta-btn w-full justify-center">
            Complete Booking
          </Link>
          <p className="text-[10px] text-muted-foreground mt-3 font-accent italic">
            Secure checkout via Abh Curatorial Services.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="px-6 md:px-10 py-8">
      <div className="grid md:grid-cols-[1fr,320px] gap-8">
        {/* Left: Booking Form */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display text-4xl md:text-5xl text-foreground font-bold leading-tight mb-1">
              <span className="text-museum-red">Reserve your</span>
              <br />
              <span className="font-accent italic font-normal">Experience</span>
            </h1>
            <p className="font-accent italic text-muted-foreground mb-10">
              Curating moments of timeless beauty.
            </p>
          </motion.div>

          {/* Date Selection */}
          <motion.div
            className="mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="museum-label text-[10px]">01</span>
              <span className="text-xs uppercase tracking-[0.15em] font-semibold text-foreground">Select Date</span>
            </div>
            <div className="flex gap-2 flex-wrap">
              {days.map((day) => (
                <button
                  key={day.num}
                  onClick={() => day.available && setSelectedDay(day.num)}
                  className={`w-14 h-16 flex flex-col items-center justify-center text-xs transition-all duration-300 border ${
                    selectedDay === day.num
                      ? "border-museum-red text-museum-red"
                      : day.available
                      ? "border-border text-foreground hover:border-muted-foreground"
                      : "border-border text-muted-foreground opacity-50"
                  }`}
                >
                  <span className="text-[10px] uppercase">{day.abbr}</span>
                  <span className={`text-lg font-display font-semibold ${!day.available ? "text-museum-red" : ""}`}>
                    {day.num}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Time Selection */}
          <motion.div
            className="mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="museum-label text-[10px]">02</span>
              <span className="text-xs uppercase tracking-[0.15em] font-semibold text-foreground">Time Slot</span>
            </div>
            <div className="flex gap-2 flex-wrap">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  onClick={() => setSelectedTime(slot)}
                  className={`px-4 py-2 text-xs transition-all duration-300 ${
                    selectedTime === slot
                      ? "bg-museum-red text-primary-foreground"
                      : "border border-border text-foreground hover:border-muted-foreground"
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Ticket Types */}
          <motion.div
            className="mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="museum-label text-[10px]">03</span>
              <span className="text-xs uppercase tracking-[0.15em] font-semibold text-foreground">Ticket Type</span>
            </div>
            <div className="space-y-4">
              {ticketTypes.map((t) => (
                <div key={t.name} className="flex items-center justify-between border-b border-border pb-4">
                  <div>
                    <p className="font-display text-lg font-semibold text-foreground">{t.name}</p>
                    <p className="font-accent italic text-xs text-muted-foreground">{t.desc}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-display font-semibold text-foreground">${t.price.toFixed(2)}</span>
                    <button
                      onClick={() => updateTicket(t.name, -1)}
                      className="text-xs text-museum-red hover:underline"
                    >
                      remove
                    </button>
                    <span className="w-6 text-center text-sm font-display font-semibold text-foreground">
                      {String(tickets[t.name] || 0).padStart(2, "0")}
                    </span>
                    <button
                      onClick={() => updateTicket(t.name, 1)}
                      className="text-xs text-museum-red font-semibold hover:underline"
                    >
                      add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Visitor Details */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="museum-label text-[10px]">04</span>
              <span className="text-xs uppercase tracking-[0.15em] font-semibold text-foreground">Visitor Details</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Julian Vane"
                  className="w-full border-b border-border bg-transparent py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-museum-red transition-colors"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="j.vane@curator.abh"
                  className="w-full border-b border-border bg-transparent py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-museum-red transition-colors"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right: Summary (sticky on desktop) */}
        <div className="md:sticky md:top-8 self-start">
          <AnimatePresence mode="wait">
            <motion.div
              key={total}
              className="p-6 border border-border"
              style={{ background: "hsl(var(--museum-cream))" }}
              initial={{ opacity: 0.8 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex justify-between items-center mb-6">
                <span className="font-accent italic text-lg text-foreground">abh</span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Invoice</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-4">Exhibition Entry</h3>
              {ticketTypes.filter(t => tickets[t.name] > 0).map(t => (
                <div key={t.name} className="flex justify-between text-sm mb-1">
                  <span className="font-accent italic text-muted-foreground">{tickets[t.name]}x {t.name} Admission</span>
                  <span className="text-foreground">${(t.price * tickets[t.name]).toFixed(2)}</span>
                </div>
              ))}
              <div className="flex justify-between text-sm mb-1">
                <span className="font-accent italic text-muted-foreground">Booking Fee</span>
                <span className="text-foreground">${bookingFee.toFixed(2)}</span>
              </div>
              <div className="border-t border-border mt-4 pt-4 flex justify-between items-center">
                <span className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Total</span>
                <span className="museum-heading text-3xl">${(total + bookingFee).toFixed(2)}</span>
              </div>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={() => setConfirmed(true)}
            className="cta-btn w-full mt-4 justify-center"
          >
            Complete Booking
          </button>
          <p className="text-[10px] text-muted-foreground mt-2 text-center font-accent italic">
            Secure checkout via Abh Curatorial Services.
          </p>
        </div>
      </div>

      {/* Floating buy ticket */}
      <div className="fixed bottom-4 left-4 z-50 md:hidden">
        <button onClick={() => setConfirmed(true)} className="ticket-btn">
          Buy Ticket · ${(total + bookingFee).toFixed(2)}
        </button>
      </div>
    </div>
  );
}
