import type { ComponentConfig } from "@puckeditor/core";

export type HeadingProps = {
  align: "left" | "center" | "right";
  text?: string;
  level?: "1" | "2" | "3" | "4" | "5" | "6";
  size: "xxxl" | "xxl" | "xl" | "l" | "m" | "s" | "xs";
};

export const Heading = {
  label: "Heading",
  fields: {
    text: {
      type: "textarea",
      label: "Text",
      contentEditable: true,
    },
    size: {
      type: "select",
      label: "Size",
      options: [
        { value: "xxxl", label: "XXXL" },
        { value: "xxl", label: "XXL" },
        { value: "xl", label: "XL" },
        { value: "l", label: "L" },
        { value: "m", label: "M" },
        { value: "s", label: "S" },
        { value: "xs", label: "XS" },
      ],
    },
    level: {
      type: "select",
      label: "Level",
      options: [
        { label: "1", value: "1" },
        { label: "2", value: "2" },
        { label: "3", value: "3" },
        { label: "4", value: "4" },
        { label: "5", value: "5" },
        { label: "6", value: "6" },
      ],
    },
    align: {
      type: "radio",
      label: "Align",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" },
      ],
    },
  },
  defaultProps: {
    align: "left",
    text: "Heading",
    size: "m",
    level: "1",
  },
  render: ({ id, align, text = "", size = "m", level = "1" }) => {
    const Tag = `h${level}` as "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

    const sizeStyles = {
      xxxl: {
        fontSize: "48px",
        letterSpacing: "-0.025em",
        lineHeight: 1.08,
      },
      xxl: {
        fontSize: "40px",
        letterSpacing: "-0.025em",
      },
      xl: {
        fontSize: "32px",
      },
      l: {
        fontSize: "28px",
      },
      m: {
        fontSize: "20px",
      },
      s: {
        fontSize: "18px",
      },
      xs: {
        fontSize: "16px",
      },
    };

    return (
      <Tag
        id={`heading-${id}`}
        style={{
          scrollMarginTop: "6rem",
          display: "block",
          fontWeight: 700,
          letterSpacing: "-0.02em",
          lineHeight: 1.15,
          margin: 0,
          textWrap: "balance",
          textAlign: align,
          ...sizeStyles[size],
        }}
      >
        {text}
      </Tag>
    );
  },
} satisfies ComponentConfig<HeadingProps>;
