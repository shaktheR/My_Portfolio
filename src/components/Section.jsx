/** Consistent section frame: thin top rule, title in a side column (or above, when wide). */
export default function Section({ id, title, children, wide = false, tone = '' }) {
  return (
    <section id={id} className={`scroll-mt-14 border-t border-ink/20 ${tone}`}>
      <div className="mx-auto max-w-page px-5 py-20 md:px-10 md:py-28">
        {wide ? (
          <>
            <h2 className="max-w-3xl font-display text-4xl leading-tight md:text-5xl">{title}</h2>
            <div className="mt-12 md:mt-16">{children}</div>
          </>
        ) : (
          <div className="grid gap-10 md:grid-cols-12">
            <h2 className="font-display text-3xl leading-tight md:col-span-3 md:self-start md:text-4xl lg:sticky lg:top-24">{title}</h2>
            <div className="md:col-span-8 md:col-start-5">{children}</div>
          </div>
        )}
      </div>
    </section>
  );
}
