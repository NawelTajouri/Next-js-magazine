import { getPage } from "utils/getPage";
import { notFound } from "next/navigation";
// import { getSeo } from "utils/getSeo";
import { RenderBlock } from "components/RenderBlock";

export default async function Page({params}) {
    const data = await getPage(params.slug.join("/"));
    // console.log("DATAPAGE", JSON.stringify(data, null, 2));
    if(!data) {
            notFound()
        }
    return (
        <RenderBlock blocks={data.blocks} title={data.title} content={data.content} bodyClasses={data.bodyClasses}/>
    )
}

// export async function generateMetadata({params}) {
//     const seo = await getSeo(params.slug.join("/"));
//     // slug name of folder [...slug] if floder name is [...jim] use params.jim.join("/")
//     return {
//         title: seo?.title || "",
//         description: seo?.metaDesc || "",
//     }
// }