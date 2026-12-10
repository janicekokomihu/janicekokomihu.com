import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import PageIntro from "@/components/PageIntro";
import { getRooms } from "@/data/photography";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/photography">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return { title: (await getDictionary(lang)).photography.metaTitle };
}

export default async function PhotographyPage({
  params,
}: PageProps<"/[lang]/photography">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { photography } = await getDictionary(lang);
  const rooms = getRooms(lang);

  return (
    <div className="flex flex-col gap-12">
      <PageIntro title={photography.title} description={photography.description} />

      {rooms.map((room) => (
        <section key={room.id} id={room.id} className="scroll-mt-8">
          <h2 className="border-b border-foreground/10 pb-2 text-xl font-semibold tracking-tight">
            {room.name}
            <span className="ml-3 text-sm font-normal text-foreground/60">
              {room.year} · {room.note}
            </span>
          </h2>

          <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {room.photos.map((ph) => (
              <li key={ph.id}>
                <figure>
                  {/* 有照片就顯示照片；還沒放照片時，用這個系列的色調當佔位 */}
                  <div
                    className="relative aspect-[4/3] overflow-hidden rounded"
                    style={{
                      background: `linear-gradient(${room.palette.sky[0]}, ${room.palette.sky[1]})`,
                    }}
                  >
                    {ph.src && (
                      <Image
                        src={ph.src}
                        alt={ph.title}
                        fill
                        sizes="(min-width: 640px) 33vw, 50vw"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <figcaption className="mt-1.5 text-sm text-foreground/70">
                    {ph.title}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
