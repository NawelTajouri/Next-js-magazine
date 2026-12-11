import AdvancedBreadcrumbs from "components/AdvancedBreadcrumbs/AdvancedBreadcrumbs";
import { Column } from "components/Column";
import { Columns } from "components/Columns";
import { Cover } from "components/Cover";
import { Heading } from "components/Heading";
import { LastPostsBlock } from "components/LastPostsBlock";
import { Paragraph } from "components/Paragraph";
import { PostsBlock } from "components/PostsBlock";
import { PostsLoopByCategory } from "components/PostsLoopByCategory";
import { theme } from "theme";
import Image from "next/image";
import Link from "next/link";
import { Gallery } from "components/Gallery";
import { getFormID } from "utils/getFormID";
import { ManageCookiesButton } from "components/Cookies";
import ContactFormSection from "components/ContactFormSection/ContactFormSection";

export const RenderBlock = async ({ blocks, title, content, bodyClasses }) => {
  console.log("CONTENT:", content);
  const isPolicyPage = bodyClasses?.includes("policy-page");

  if (!blocks?.length) {
    return null;
  }
  return (
    <>
      {blocks.map((block) => {
        switch (block.name) {
          /*
           * --------------------------------
           * HEADING
           * --------------------------------
           */
          case "core/heading":
          case "core/post-title":
            return (
              <Heading
                key={block.id}
                content={block.attributes?.content || post?.title || ""}
                level={block.attributes?.level || 2}
                textAlign={block.attributes?.style?.typography?.textAlign}
                textColor={
                  block.attributes.style?.color?.text ||
                  theme[block.attributes.textColor]
                }
              />
            );

          /*
           * --------------------------------
           * PARAGRAPH
           * --------------------------------
           */
          case "core/paragraph":
            return (
              <Paragraph
                key={block.id}
                textAlign={block.attributes?.style?.typography?.textAlign}
                textColor={
                  theme[block.attributes.textColor] ||
                  block.attributes.style?.color?.text
                }
                content={block.attributes?.content || ""}
              />
            );

          /*
           * --------------------------------
           * COLUMNS
           * --------------------------------
           */
          case "core/columns": {
           
            return (
              <Columns
                key={block.id}
                isStackedOnMobile={block.attributes.isStackedOnMobile}
                textColor={
                  theme[block.attributes.textColor] ||
                  block.attributes.style?.color?.text
                }
                backgroundColor={
                  theme[block.attributes.backgroundColor] ||
                  block.attributes.style?.color?.background
                }
                verticalAlignment={block.attributes.verticalAlignment}
                borderRadius={block.attributes.style?.border?.radius}
                padding={block.attributes.style?.spacing?.padding}
              >
                <RenderBlock blocks={block.innerBlocks} title={title} />
              </Columns>
            );
          }

          /*
           * --------------------------------
           * COLUMN
           * --------------------------------
           */
          case "core/column": {
            const backgroundColor =
              theme?.[block.attributes?.backgroundColor] ||
              block.attributes?.style?.color?.background;
            const textColor =
              theme[block.attributes?.textColor] ||
              block.attributes?.style?.color?.text;
            return (
              <Column
                key={block.id}
                width={block.attributes?.width}
                backgroundColor={backgroundColor}
                textColor={textColor}
              >
                <RenderBlock blocks={block.innerBlocks} title={title} />
              </Column>
            );
          }

          case "core/cover": {
            return (
              <Cover key={block.id} background={block.attributes.url}>
                <RenderBlock blocks={block.innerBlocks} title={title} />
              </Cover>
            );
          }
          case "acf/posts-loop":
            return (
              <LastPostsBlock key={block.id} attributes={block.attributes} />
            );
          case "acf/posts-loop-by-category":
            return (
              <PostsLoopByCategory
                key={block.id}
                attributes={block.attributes}
              />
            );
          case "acf/advanced-breadcrumbs":
            return (
              <AdvancedBreadcrumbs data={block.attributes} title={title} />
            );
          case "core/gallery": {
            
            return (
              <Gallery
                key={block.id}
                columns={block.attributes.columns || 3}
                cropImages={block.attributes.imageCrop}
                items={block.innerBlocks}
              />
            );
          }
          case "core/list": {
            
            const { ordered, reversed, start, values } = block.attributes || {};

            const ListTag = ordered ? "ol" : "ul";
            
            return (
              <ListTag
                key={block.id}
                start={ordered ? start :  undefined}
                reversed={ordered && reversed ? true : undefined}
                className={`my-4 pl-6 ${
        ordered ? "list-decimal" : "list-disc"
      }`}
              >
                <RenderBlock blocks={block.innerBlocks} title={title} />
              </ListTag>
            );
          }

          case "core/list-item": {
            const { content } = block.attributes || {};

            return <li key={block.id} className="my-3">{content}</li>;
          }
          case "core/image": {
            const { attributes } = block;

            return (
              <figure
                className={`wp-block-image flex justify-${attributes.align}`}
              >
                <Image
                  src={attributes.url}
                  alt={attributes.alt || ""}
                  width={attributes.width || 600}
                  height={attributes.height || 600}
                />
              </figure>
            );
          }
          case "core/buttons": {
            const layout = block.attributes?.layout || {};

            const justifyContent = {
              left: "justify-start",
              center: "justify-center",
              right: "justify-end",
              spaceBetween: "justify-between",
            };

            return (
              <div
                key={block.id}
                className={`wp-block-buttons flex flex-wrap gap-4 ${
                  justifyContent[layout.justifyContent] || ""
                }`}
              >
                <RenderBlock blocks={block.innerBlocks} title={title} />
              </div>
            );
          }

          case "core/button": {
            const {
              url,
              content,
              linkTarget,
              backgroundColor,
              textColor,
              style,
            } = block.attributes || {};

            const buttonBackgroundColor =
              theme?.[backgroundColor] || style?.color?.background;

            const buttonTextColor = theme?.[textColor] || style?.color?.text;

            return (
              <Link
                key={block.id}
                href={url || "#"}
                target={linkTarget || undefined}
                className="inline-flex items-center justify-center rounded-md px-6 py-3"
                style={{
                  backgroundColor: buttonBackgroundColor,
                  color: buttonTextColor,
                }}
              >
                {content}
              </Link>
            );
          }

          case "acf/contact-form": {
  const formId = getFormID(block);
  // return <ContactForm key={block.id} formId={formId} />;
  return <ContactFormSection key={block.id} formId={formId}/>
}
          /*
           * --------------------------------
           * DEFAULT
           * --------------------------------
           */
          default:
            console.log("UNKNOWN: ", block);
            return null;
        }
      })}


      {isPolicyPage && (
        <div className="container mx-auto my-10 policy-content">
          <div
            dangerouslySetInnerHTML={{
              __html: (content || "").replace(
                /Vous avez charg[ée] la politique de cookies sans le support de javascript\.[\s\S]*?en bas de la page\./gi,
                ""
              ),
            }}
          />
          <div className="mt-6">
            <ManageCookiesButton className="inline-flex items-center justify-center rounded-md bg-black px-5 py-2.5 text-sm text-white" />
          </div>
        </div>
      )}
    </>
  );
};
