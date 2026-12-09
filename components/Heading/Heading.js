import React from "react"
import { getFontSizeForHedaing, getTextAlign } from "utils/fonts"

export const Heading = ({ textAlign, content, textColor, level = 2 }) => {
    const tag = React.createElement(`h${level}`, {
        dangerouslySetInnerHTML: { __html: content },
        className: ` font-heading font-heading container mx-auto my-5 ${getFontSizeForHedaing(level)} ${getTextAlign(textAlign)}`,
        style: {
            color: textColor
        }
    });

    return tag;
}