import Link from "next/link";
import { readingFormats } from "@/lib/reading";

export function ReadingFormats() {
  return (
    <section className="shell discovery" aria-labelledby="formats-title">
      <h2 id="formats-title">À découvrir</h2>
      <div className="reading-formats">
        {readingFormats.map((format) => (
          <Link
            className="reading-format"
            href={`/rendez-vous/${format.slug}`}
            key={format.slug}
            data-reading-format={format.slug}
          >
            <h3>
              {format.title}
              <span aria-hidden="true">→</span>
            </h3>
            <p>{format.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
