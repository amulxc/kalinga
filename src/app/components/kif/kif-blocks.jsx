/** Small building blocks shared by the sections of the KIF page. */

export function SubHeading({ children, className = "" }) {
    return (
        <h3 className={`font-stix !text-xl md:!text-[22px] !leading-snug text-[var(--foreground)] ${className}`}>
            {children}
        </h3>
    );
}

/** One-line statement in the brand red, under a heading. */
export function Tagline({ children }) {
    return <p className="font-medium text-[var(--button-red)]">{children}</p>;
}

/** Bullets in up to two columns. */
export function BulletList({ items, columns = 2 }) {
    return (
        <ul className={`grid gap-x-8 gap-y-2 ${columns === 2 ? "sm:grid-cols-2" : ""}`}>
            {items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                    <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--button-red)]" aria-hidden="true" />
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    );
}

/** Title + text, or title + bullets, in a card grid. */
export function CardGrid({ items, className = "sm:grid-cols-2" }) {
    return (
        <div className={`grid gap-4 ${className}`}>
            {items.map((item) => (
                <div key={item.title} className="rounded-xl bg-gray-50 p-5">
                    <h4 className="mb-2 font-plus-jakarta-sans !text-base font-semibold text-[var(--foreground)]">{item.title}</h4>
                    {item.text && <p>{item.text}</p>}
                    {item.items && <BulletList items={item.items} columns={1} />}
                </div>
            ))}
        </div>
    );
}

/** "Idea → Validation → …" strip. */
export function Pathway({ title, steps }) {
    return (
        <div className="rounded-xl bg-[var(--dark-blue)] p-5 text-white md:p-6">
            {title && <p className="mb-3 !text-white font-semibold">{title}</p>}
            <ol className="flex flex-wrap items-center gap-x-3 gap-y-2">
                {steps.map((step, index) => (
                    <li key={step} className="flex items-center gap-3 font-medium">
                        {index > 0 && <span aria-hidden="true">→</span>}
                        <span>{step}</span>
                    </li>
                ))}
            </ol>
        </div>
    );
}
