"use client";

import Link from "next/link";
import Image from "next/image";

export const Footer = ({ widgets }) => {
  if (!widgets) {
    return null;
  }

  return (
    <footer className="w-full bg-secondary text-white">
      <div className="container mx-auto px-5 py-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* About avec logo */}
          {widgets.aboutWidgetWithLogo?.length > 0 && (
            <div>
              {widgets.aboutWidgetWithLogo.map((widget) => (
                <div key={widget.id}>
                  {widget.widgetLogo && (
                    <Link href="/">
                      <Image
                        src={widget.widgetLogo}
                        alt="Blog Magazine"
                        width={180}
                        height={60}
                        className="mb-5 h-auto w-auto max-w-[180px]"
                      />
                    </Link>
                  )}

                  {widget.widgetDescription && (
                    <p className="text-sm leading-6 text-white/70">
                      {widget.widgetDescription}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* About avec titre */}
          {widgets.aboutWidgetWithTitle?.length > 0 && (
            <div>
              {widgets.aboutWidgetWithTitle.map((widget) => (
                <div key={widget.id}>
                  {widget.widgetTitle && (
                    <h2 className="mb-4 text-lg font-bold">
                      {widget.widgetTitle}
                    </h2>
                  )}

                  {widget.widgetDescription && (
                    <p className="text-sm leading-6 text-white/70">
                      {widget.widgetDescription}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Catégories */}
          {widgets.widgetCategories?.length > 0 && (
            <div>
              <h2 className="mb-4 text-lg font-bold">Catégories</h2>

              <ul className="space-y-2">
                {widgets.widgetCategories.map((category) => (
                  <li key={category.id}>
                    <Link
                      href={category.destination || "#"}
                      className="text-sm text-white/70 transition hover:text-white"
                    >
                      {category.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {/* Liens */}
          {widgets.widgetLinks?.length > 0 && (
            <div>
              <h2 className="mb-4 text-lg font-bold">Accès rapides</h2>
              <ul className="space-y-2">
                {widgets.widgetLinks.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={link.destination || "#"}
                      className="text-sm text-white/60 transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Derniers articles */}
          {widgets.widgetLastPosts?.length > 0 && (
            <div>
              <h2 className="mb-4 text-lg font-bold">Derniers articles</h2>

              <ul className="space-y-2">
                {widgets.widgetLastPosts.map((post) => (
                  <li key={post.id}>
                    <Link
                      href={post.destination || "#"}
                      className="text-sm leading-5 text-white/70 transition hover:text-white"
                    >
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Copyright */}
        <div className="mt-6 border-t border-white/10 pt-6 text-center">
          <div className="flex items-center justify-center text-white/60">
            <p className="text-sm">
              Blog Magazine © copyright {new Date().getFullYear()}
            </p>

            <ul className="flex items-center justify-center">
              {widgets.copyrightItems.map((copyright) => (
                <li key={copyright.id}>
                  <Link
                    href={copyright.destination || "#"}
                    className="text-sm leading-5 text-white/60 transition hover:text-white"
                  >
                    <span className="mx-2">|</span>
                    {copyright.label}
                  </Link>
                </li>
              ))}
            </ul>
            <span className="mx-2">|</span>
            <span className="mr-2">développé par</span>
            <span>
              <Link rel="nofollow" href="https://wubik.net/" target="_blank">
                <Image
                  src="https://wubik.net/ads/agency-web.svg"
                  alt="Wubik"
                  width={135}
                  height={40}
                  style={{ width: "135px", height: "auto" }}
                  className="invert"
                />
              </Link>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
