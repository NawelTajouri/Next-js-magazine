import { RenderBlock } from "components/RenderBlock";
import { getPage } from "utils/getPage";
import { getSeo } from "utils/getSeo";

export default async function HomePage() {
  const data = await getPage("/");

  if (!data) {
    notFound();
  }

  
  return (
    <main>
      <RenderBlock blocks={data.blocks} title={data.title} content={data.content} />
    </main>
  );
}

export async function generateMetadata() {
    const seo = await getSeo('/');
    return {
        title: seo?.title || "",
        description: seo?.metaDesc || "",
    }
}
