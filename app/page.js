import { RenderBlock } from "components/RenderBlock";
import { getPage } from "utils/getPage";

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
