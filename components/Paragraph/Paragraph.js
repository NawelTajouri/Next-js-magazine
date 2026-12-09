import { getTextAlign } from "utils/fonts"
import { relativeToAbsoluteUrls } from "utils/relativeToAbsoluteUrls"

export const Paragraph = ({ textAlign = "left", content, textColor }) => {
    return <p 
        className={ `container mx-auto mb-4 ${getTextAlign(textAlign)}`  }
        style={{ color: textColor}}
        dangerouslySetInnerHTML={{ __html: relativeToAbsoluteUrls(content) }} />
}