import Image from "next/image";
import Link from "next/link";
import { SlidePagination } from "src/components/ui/slide-pagination";
import { cn } from "src/lib/utils";
import { PageFade } from "@/components/page-fade";
import { formatDateForPost } from "@/lib/dates";
import { getSortedPostsWithMetadata } from "@/lib/posts";
export default async function HomePage() {
  const postsToDisplay = await getSortedPostsWithMetadata();

  return (
    <PageFade>
      <div className="flex flex-col items-center justify-center gap-y-26">
        {/* 📄📄📄 */}
        <ul className="list-none space-y-7">
          {postsToDisplay.map(
            ({ slug, metadata: { title, excerpt, date, illustration } }) => (
              <li
                className={cn(
                  "border-b border-gray-100 last:border-none",
                  "pb-7 last:pb-0"
                )}
                key={slug}
              >
                <Link href={`/post/${slug}`}>
                  <article className="flex items-start justify-between gap-x-6">
                    {/* ⬅️🆎📅🔡 */}
                    <div>
                      {/* 🆎📅 */}
                      <header className="mb-2">
                        {/* 🆎 */}
                        <PostTitle>{title}</PostTitle>
                        {/* 📅 */}
                        <PostDate dateString={date}>
                          {formatDateForPost(date)}
                        </PostDate>
                      </header>
                      {/* 🔡 */}
                      <PostExcerpt>{excerpt}</PostExcerpt>
                    </div>
                    {/* ➡️🖼️ */}
                    <PostIllustration illustration={illustration} />
                  </article>
                </Link>
              </li>
            )
          )}
        </ul>
        {/* 1️⃣2️⃣...9️⃣ */}
        <Pagination />
      </div>
    </PageFade>
  );
}

// 🆎
function PostTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-[1.65rem] leading-none font-medium text-pretty">
      {children}
    </h3>
  );
}

// 📅
function PostDate({
  children,
  dateString,
}: {
  children: React.ReactNode;
  dateString: string;
}) {
  return (
    <time
      className={cn(
        "mt-0.5",
        "font-regular text-sm text-gray-500",
        "empty:hidden",
        "font-gluten"
      )}
      dateTime={dateString}
    >
      {children}
    </time>
  );
}

// 🔡
function PostExcerpt({ children }: { children: React.ReactNode }) {
  return <p className="text-base text-black">{children}</p>;
}

// 🖼️
function PostIllustration({ illustration }: { illustration?: string }) {
  if (!illustration) return null;
  return (
    <Image
      alt=""
      className={cn("hidden sm:block", "size-12.5 shrink-0 object-contain")}
      height={50}
      src={`/assets/${illustration}`}
      width={50}
    />
  );
}

// 🔢
function Pagination() {
  return <SlidePagination defaultPage={1} pageCount={1} siblingCount={1} />;
}
