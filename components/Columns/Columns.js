export const Columns = ({
  isStackedOnMobile,
  children,
  textColor,
  backgroundColor,
  verticalAlignment,
  borderRadius,
  padding
}) => {
  const textColorStyle = textColor ? { color: textColor } : {};
  const backgroundColorStyle = backgroundColor ? { backgroundColor } : {};
  const verticalAlignmentClasses = {
    top: "items-start",
    center: "items-center",
    bottom: "items-end",
  };
  const verticalAlignmentClass =
    verticalAlignmentClasses[verticalAlignment] || "";

const borderRadiusStyle = borderRadius
    ? {
        borderTopLeftRadius: borderRadius.topLeft,
        borderTopRightRadius: borderRadius.topRight,
        borderBottomLeftRadius: borderRadius.bottomLeft,
        borderBottomRightRadius: borderRadius.bottomRight,
      }
    : {};

    const paddingStyle = padding
  ? {
      paddingTop: padding.top,
      paddingBottom: padding.bottom,
      paddingLeft: padding.left,
      paddingRight: padding.right,
    }
  : {};
  return (
    <div
      className="container mx-auto my-10"
      style={{ ...textColorStyle, ...backgroundColorStyle, ...borderRadiusStyle, ...paddingStyle }}
    >
      <div
        className={` ${isStackedOnMobile ? "block md:flex" : "flex"} ${verticalAlignmentClass} `}
      >
        {children}
      </div>
    </div>
  );
};
