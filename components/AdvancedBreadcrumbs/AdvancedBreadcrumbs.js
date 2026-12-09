import Link from "next/link";

export default function AdvancedBreadcrumbs({ data, title }) {
    const fields = data?.data || {};

    console.log("PAGETITLE",title)

    const {
        alignement = "left",
        separateur = "›",
        afficher_accueil = "1",
        texte_du_lien_accueil = "Accueil",
        afficher_la_page_courante = "1",
        taille_du_texte = "medium",
        couleur_du_lien = "#2563eb",
        couleur_du_texte = "#1f2937",
        couleur_du_separateur = "#1f2937",
    } = fields;

    const alignmentClasses = {
        left: "justify-start",
        center: "justify-center",
        right: "justify-end",
    };

    const textSizeClasses = {
        small: "text-sm",
        medium: "text-base",
        large: "text-lg",
    };

    const showHome = afficher_accueil === "1";
    const showCurrent = afficher_la_page_courante === "1";

    return (
        <nav
            aria-label="Fil d’Ariane"
            className={`flex w-full mt-5 ${alignmentClasses[alignement] || "justify-start"} ${textSizeClasses[taille_du_texte] || "text-base"}`}
        >
            <ol className="flex flex-wrap items-center gap-2">

                {showHome && (
                    <li>
                        <Link
                            href="/"
                            className="transition-opacity hover:opacity-70"
                            style={{
                                color: couleur_du_lien,
                            }}
                        >
                            {texte_du_lien_accueil}
                        </Link>
                    </li>
                )}

                {showHome && showCurrent && (
                    <li
                        aria-hidden="true"
                        style={{
                            color: couleur_du_separateur,
                        }}
                    >
                        {separateur}
                    </li>
                )}

                {showCurrent && (
                    <li
                        aria-current="page"
                        style={{
                            color: couleur_du_texte,
                        }}
                    >
                        {title}
                    </li>
                )}

            </ol>
        </nav>
    );
}