import { getProjects } from "@/lib/content";
import Link from "next/link";

interface Props {
  completedAt: string;
}

export default async function ProjectNavigation({ completedAt }: Props) {
  const projects = await getProjects();
  const previous = projects.find((p) => p.completedAt < completedAt);

  const next = [...projects].reverse().find((p) => p.completedAt > completedAt);

  return (
    <section className="mt-24 flex flex-col gap-8 border-t pt-10 md:flex-row md:justify-between">
      <div>
        {previous && (
          <>
            <p className="text-sm opacity-70">Previous Project</p>

            <Link
              href={`/projects/${previous.slug.current}`}
              className="mt-2 block text-xl font-semibold hover:underline"
            >
              ← {previous.title}
            </Link>
          </>
        )}
      </div>

      <div className="text-right">
        {next && (
          <>
            <p className="text-sm opacity-70">Next Project</p>

            <Link
              href={`/projects/${next.slug.current}`}
              className="mt-2 block text-xl font-semibold hover:underline"
            >
              {next.title} →
            </Link>
          </>
        )}
      </div>
    </section>
  );
}
