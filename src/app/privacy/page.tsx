import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "حریم خصوصی",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-14 space-y-8">
      <header className="border-b border-border pb-6">
        <h1 className="text-3xl font-bold text-foreground">حریم خصوصی</h1>
        <p className="text-sm text-muted mt-2">
          تعهد سامانه سفیران مهارت به حفاظت از اطلاعات شخصی کاربران
        </p>
      </header>

      <div className="space-y-6 text-sm text-foreground/90 leading-8">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">
            ۱. اطلاعات جمع‌آوری‌شده
          </h2>
          <p>
            اطلاعات پایه مانند نام، نشانی ایمیل و سوابق خرید دوره‌ها صرفاً برای
            ارائه دسترسی به محتوای آموزشی و پشتیبانی کاربری ذخیره می‌شود.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">
            ۲. عدم اشتراک‌گذاری با اشخاص ثالث
          </h2>
          <p>
            سامانه سفیران مهارت اطلاعات کاربران را به هیچ شخص یا سازمان ثالثی
            واگذار نمی‌کند و از آن تنها در چارچوب ارائه خدمات آموزشی استفاده
            می‌نماید.
          </p>
        </section>
      </div>
    </div>
  );
}
