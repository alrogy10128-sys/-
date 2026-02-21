/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, User, UserPlus, Send, CheckCircle2, AlertCircle, ExternalLink } from 'lucide-react';

const LOGO_URL = "https://i.postimg.cc/YSLPwKCp/Chill-Town.gif";
const BANNER_URL = "https://i.postimg.cc/ydqb1QD0/Bannar-Discord.png";
const DISCORD_LINK = "https://discord.gg/c1rp";

export default function App() {
  const [formData, setFormData] = useState({
    gangName: '',
    leader: '',
    deputy: '',
    manager: '',
    discordId: '',
    members: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ gangName: '', leader: '', deputy: '', manager: '', discordId: '', members: '' });
      } else {
        const data = await response.json();
        throw new Error(data.error || 'حدث خطأ أثناء إرسال الطلب');
      }
    } catch (err: any) {
      setStatus('error');
      setErrorMessage(err.message);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#0a0a0a]">
      {/* Background Banner with Overlay */}
      <div 
        className="fixed inset-0 z-0 opacity-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${BANNER_URL})` }}
      />
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-black/80 via-transparent to-black/80" />

      <main className="relative z-10 container mx-auto px-4 py-12 flex flex-col items-center">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <img 
            src={LOGO_URL} 
            alt="Chilltown Logo" 
            className="w-32 h-32 mx-auto mb-6 rounded-full shadow-2xl shadow-amber-500/20 border-2 border-amber-500/30"
            referrerPolicy="no-referrer"
          />
          <h1 className="text-5xl font-bold mb-2 tracking-tight text-white">Chill Town RP</h1>
          <p className="text-amber-400 text-lg font-medium">نظام تقديم طلبات فتح العصابات</p>
        </motion.div>

        {/* Application Form Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="w-full max-w-2xl bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl"
        >
          <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-amber-500/10 rounded-2xl">
                <Users className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">نموذج فتح عصابة</h2>
                <p className="text-zinc-400 text-sm">يرجى تعبئة كافة البيانات بدقة</p>
              </div>
            </div>
            <a 
              href={DISCORD_LINK} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white transition-colors bg-white/5 px-4 py-2 rounded-full border border-white/5"
            >
              <ExternalLink className="w-3 h-3" />
              ديسكورد السيرفر
            </a>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6" dir="rtl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Gang Name */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-300 flex items-center gap-2">
                  <Users className="w-4 h-4 text-amber-400" />
                  اسم العصابة
                </label>
                <input
                  required
                  type="text"
                  placeholder="مثال: Grove Street"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all"
                  value={formData.gangName}
                  onChange={(e) => setFormData({ ...formData, gangName: e.target.value })}
                />
              </div>

              {/* Discord ID */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-300 flex items-center gap-2">
                  <User className="w-4 h-4 text-amber-400" />
                  ايدي الديسكورد (لليدر)
                </label>
                <input
                  required
                  type="text"
                  placeholder="مثال: 123456789012345678"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all"
                  value={formData.discordId}
                  onChange={(e) => setFormData({ ...formData, discordId: e.target.value })}
                />
              </div>

              {/* Leader */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-300 flex items-center gap-2">
                  <User className="w-4 h-4 text-amber-400" />
                  ليدر العصابة
                </label>
                <input
                  required
                  type="text"
                  placeholder="الاسم الثلاثي"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all"
                  value={formData.leader}
                  onChange={(e) => setFormData({ ...formData, leader: e.target.value })}
                />
              </div>

              {/* Deputy */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-300 flex items-center gap-2">
                  <UserPlus className="w-4 h-4 text-amber-400" />
                  نائب الليدر
                </label>
                <input
                  required
                  type="text"
                  placeholder="الاسم الثلاثي"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all"
                  value={formData.deputy}
                  onChange={(e) => setFormData({ ...formData, deputy: e.target.value })}
                />
              </div>

              {/* Manager */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-semibold text-zinc-300 flex items-center gap-2">
                  <User className="w-4 h-4 text-amber-400" />
                  مسؤول العصابة
                </label>
                <input
                  required
                  type="text"
                  placeholder="الاسم الثلاثي"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all"
                  value={formData.manager}
                  onChange={(e) => setFormData({ ...formData, manager: e.target.value })}
                />
              </div>
            </div>

            {/* Members */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-300 flex items-center gap-2">
                <Users className="w-4 h-4 text-amber-400" />
                قائمة الأعضاء (6 لاعبين كحد أدنى)
              </label>
              <textarea
                required
                rows={5}
                placeholder="قم بكتابة أسماء الأعضاء هنا (عضو 1، عضو 2...)"
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all resize-none"
                value={formData.members}
                onChange={(e) => setFormData({ ...formData, members: e.target.value })}
              />
            </div>

            {/* Submit Button */}
            <button
              disabled={status === 'loading'}
              type="submit"
              className="w-full bg-amber-600 hover:bg-amber-500 disabled:bg-amber-800 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl shadow-lg shadow-amber-600/20 transition-all flex items-center justify-center gap-3 group"
            >
              {status === 'loading' ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  إرسال طلب العصابة
                </>
              )}
            </button>

            {/* Status Messages */}
            <AnimatePresence>
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl flex items-center gap-3 text-emerald-400"
                >
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm font-medium">تم إرسال طلبك بنجاح! سيتم مراجعته من قبل الإدارة خلال 48 ساعة.</p>
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl flex items-center gap-3 text-rose-400"
                >
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm font-medium">{errorMessage}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </motion.div>

        {/* Footer Info */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center text-zinc-500 text-sm max-w-lg"
        >
          <p className="mb-4 text-amber-400 font-bold">📌 شروط فتح العصابة:</p>
          <ul className="space-y-2 opacity-80 text-right" dir="rtl">
            <li>• يجب أن يكون الليدر والنائب متواجدين داخل السيرفر بشكل دائم.</li>
            <li>• يجب أن يكون عدد الأعضاء لا يقل عن 6 لاعبين نشطين.</li>
            <li>• يجب أن تكون الفكرة والأسلوب متوافقين مع قوانين المدينة.</li>
            <li>• يمنع تقليد أو نسخ عصابات موجودة مسبقاً.</li>
            <li>• الطلبات الناقصة أو غير الجادة سيتم تجاهلها.</li>
          </ul>
          <p className="mt-8 font-semibold text-amber-500/50">Chill Town RP © 2026</p>
        </motion.div>
      </main>
    </div>
  );
}
