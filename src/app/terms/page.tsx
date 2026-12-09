import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "شرایط استفاده",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-14 space-y-8">
      <header className="border-b border-border pb-6">
        <h1 className="text-3xl font-bold text-foreground">شرایط استفاده</h1>
        <p className="text-sm text-muted mt-2">
          قوانین و ضوابط استفاده از محتوای آموزشی سامانه سفیران مهارت
        </p>
      </header>

      <div className="space-y-6 text-sm text-foreground/90 leading-8">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">
            ۱. مالکیت معنوی محتوا
          </h2>
          <p>
            تمامی ویدیوها، جزوه‌ها و سرفصل‌های ارائه‌شده متعلق به سامانه سفیران
            مهارت و اساتید آن است. هرگونه بازنشر تجاری یا غیرمجاز محتوا ممنوع
            می‌باشد.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">
            ۲. حساب کاربری و دسترسی
          </h2>
          <p>
            دسترسی هر پکیج آموزشی مختص کاربر خریدار است. مسئولیت حفظ امنیت
            اطلاعات ورود به حساب بر عهده کاربر خواهد بود.
          </p>
        </section>
      </div>
    </div>
  );
}
