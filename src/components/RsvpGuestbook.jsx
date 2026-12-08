import React, { useState } from 'react';
import { Send, CheckCircle2, MessageSquareHeart, Heart, Sparkles, User, Users } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function RsvpGuestbook() {
  const [formData, setFormData] = useState({
    name: '',
    attendance: 'attending',
    guests: '1',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [blessings, setBlessings] = useState([
    {
      id: 1,
      name: "Grandma Evelyn & Grandpa James",
      attendance: "Joyfully Attending (2)",
      message: "Happy 1st Birthday to our handsome little boss! May your life be filled with endless smiles and boundless blessings.",
      time: "2 hours ago"
    },
    {
      id: 2,
      name: "Auntie Chloe & Uncle Marcus",
      attendance: "Joyfully Attending (3)",
      message: "Can't wait to cuddle our favourite little prince! We are bringing the biggest hugs for Alexander!",
      time: "Yesterday"
    },
    {
      id: 3,
      name: "The Harrison Family",
      attendance: "Joyfully Attending (4)",
      message: "Watching you grow this first year has been pure sunshine. Happy 1st Birthday little boss!",
      time: "2 days ago"
    }
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    const newBlessing = {
      id: Date.now(),
      name: formData.name,
      attendance: formData.attendance === 'attending' ? `Joyfully Attending (${formData.guests})` : 'Cheering from Afar',
      message: formData.message || 'Sending lots of love, hugs and blessings to little Alexander! 💙',
      time: 'Just now'
    };

    setBlessings([newBlessing, ...blessings]);
    setSubmitted(true);

    confetti({
      particleCount: 70,
      spread: 60,
      colors: ['#38bdf8', '#0284c7', '#facc15', '#ffffff']
    });

    // Reset after 3 seconds so another RSVP can be entered if needed
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', attendance: 'attending', guests: '1', message: '' });
    }, 4000);
  };

  return (
    <section id="rsvp" className="relative py-16 px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="flex flex-col items-center text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-baby-blue-100 border border-baby-blue-300 text-baby-blue-800 text-xs font-semibold uppercase tracking-wider mb-2">
          <MessageSquareHeart className="w-3.5 h-3.5 text-baby-blue-600" />
          <span>RSVP &amp; Blessings</span>
          <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-300" />
        </div>

        <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-slate-800 tracking-tight">
          Join the Royal Celebration
        </h2>
        <p className="font-poppins text-xs sm:text-base text-slate-600 mt-2 max-w-md">
          Please let us know if you can make it, and leave your sweet blessings for Alexander.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: RSVP Form */}
        <div className="lg:col-span-6 bg-white/95 rounded-[2rem] border-4 border-baby-blue-200 p-6 sm:p-8 card-soft-shadow linen-texture">
          {submitted ? (
            <div className="py-12 flex flex-col items-center text-center">
              <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-4 animate-bounce" />
              <h3 className="font-playfair text-2xl font-bold text-slate-800">
                Thank You for Responding!
              </h3>
              <p className="font-poppins text-sm text-slate-600 mt-2 max-w-xs">
                Your RSVP and lovely blessing have been added to our guestbook. We can't wait to see you!
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-xs text-baby-blue-600 font-semibold">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>See you on December 19th!</span>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold font-poppins text-slate-700 uppercase tracking-wider mb-1.5">
                  Your Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah & Michael"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-baby-blue-200 bg-white text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-baby-blue-500 focus:ring-2 focus:ring-baby-blue-200 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold font-poppins text-slate-700 uppercase tracking-wider mb-1.5">
                    Will you attend?
                  </label>
                  <select
                    value={formData.attendance}
                    onChange={(e) => setFormData({ ...formData, attendance: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-baby-blue-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-baby-blue-500 focus:ring-2 focus:ring-baby-blue-200 transition-all font-poppins"
                  >
                    <option value="attending">Joyfully Accept 💙</option>
                    <option value="declined">Regretfully Decline ✨</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold font-poppins text-slate-700 uppercase tracking-wider mb-1.5">
                    Number of Guests
                  </label>
                  <div className="relative">
                    <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <select
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                      className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-baby-blue-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-baby-blue-500 focus:ring-2 focus:ring-baby-blue-200 transition-all font-poppins"
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="5+">5+ Guests (Family)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold font-poppins text-slate-700 uppercase tracking-wider mb-1.5">
                  Sweet Birthday Blessing / Message
                </label>
                <textarea
                  rows="3"
                  placeholder="Share a sweet wish for Alexander's 1st birthday..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full p-3 rounded-xl border border-baby-blue-200 bg-white text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-baby-blue-500 focus:ring-2 focus:ring-baby-blue-200 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-baby-blue-500 to-baby-blue-600 hover:from-baby-blue-600 hover:to-baby-blue-700 text-white font-poppins font-bold text-sm tracking-wide btn-stitched flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Send className="w-4 h-4" />
                <span>CONFIRM RSVP &amp; SEND BLESSINGS</span>
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Live Guestbook Wishes */}
        <div className="lg:col-span-6 space-y-3">
          <div className="flex items-center justify-between mb-2 px-1">
            <h3 className="font-playfair font-bold text-xl text-slate-800">
              Heartfelt Blessings ({blessings.length})
            </h3>
            <span className="text-xs font-poppins text-baby-blue-600 font-semibold">
              Guestbook
            </span>
          </div>

          <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
            {blessings.map((b) => (
              <div
                key={b.id}
                className="p-4 rounded-2xl bg-white/90 border border-baby-blue-200 shadow-sm card-soft-shadow"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-poppins font-semibold text-sm text-slate-800">
                    {b.name}
                  </h4>
                  <span className="text-[10px] text-slate-400 font-poppins">
                    {b.time}
                  </span>
                </div>
                <div className="inline-block mt-1 px-2 py-0.5 rounded-md bg-baby-blue-50 text-[11px] font-semibold text-baby-blue-700 border border-baby-blue-100">
                  {b.attendance}
                </div>
                <p className="font-poppins text-xs text-slate-600 mt-2 italic leading-relaxed">
                  "{b.message}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
