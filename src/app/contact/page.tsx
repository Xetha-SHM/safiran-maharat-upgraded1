"use client";
import { useState } from "react";
import { CheckIcon, ClockIcon, MailIcon } from "../../components/Icons";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-14">
      <div className="mb-10">
        <div className="text-xs font-semibold text-accent mb-1.5">پشتیبانی</div>
        <h1 className="text-3xl font-bold text-foreground">تماس با ما</h1>
        <p className="text-sm text-muted mt-2">
          برای پرسش‌های آموزشی، پشتیبانی فنی یا پیشنهادها با ما در ارتباط باشید.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-5 space-y-4">
          <div className="surface-card p-5 flex items-start gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
              <MailIcon size={18} />
            </span>
            <div>
              <div className="text-sm font-semibold text-foreground">
                پست الکترونیک پشتیبانی
              </div>
              <p className="text-xs text-muted mt-1 font-mono" dir="ltr">
                support@safiran-maharat.ir
              </p>
            </div>
          </div>

          <div className="surface-card p-5 flex items-start gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
              <ClockIcon size={18} />
            </span>
            <div>
              <div className="text-sm font-semibold text-foreground">
                ساعات پاسخ‌گویی
              </div>
              <p className="text-xs text-muted mt-1 leading-6">
                شنبه تا چهارشنبه، ساعت ۸:۰۰ تا ۱۶:۰۰
              </p>
            </div>
          </div>
        </div>

        <div className="md:col-span-7 surface-card p-6">
          {sent ? (
            <div className="py-6 text-center space-y-3">
              <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent">
                <CheckIcon size={20} />
              </div>
              <h2 className="text-base font-bold text-foreground">
                پیام شما ثبت شد
              </h2>
              <p className="text-sm text-muted">
                تیم پشتیبانی در کوتاه‌ترین زمان پاسخ را به ایمیل شما ارسال خواهد
                کرد.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="btn-secondary h-9 px-4 rounded-lg text-xs font-medium cursor-pointer"
              >
                ارسال پیام جدید
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">
                    نام و نام خانوادگی
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="input-field w-full h-10 px-3 text-sm"
                    placeholder="نام شما"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">
                    ایمیل
                  </label>
                  <input
                    type="email"
                    required
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-field w-full h-10 px-3 text-sm text-left"
                    placeholder="name@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-muted mb-1.5">
                  متن پیام
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="input-field w-full p-3 text-sm leading-6"
                  placeholder="پیام یا سوال خود را بنویسید..."
                />
              </div>
              <button
                type="submit"
                className="btn-primary h-10 px-6 rounded-lg text-sm font-semibold cursor-pointer"
              >
                ارسال پیام
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
