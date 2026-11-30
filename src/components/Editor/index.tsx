import { type ComponentConfig, FieldLabel } from "@puckeditor/core";
import { Editor as TinyMCE } from "@tinymce/tinymce-react";

export type EditorProps = {
  text?: string;
};

export const Editor = {
  fields: {
    text: {
      type: "custom",
      render: ({ value, onChange }) => {
        return (
          <FieldLabel label="Editor">
            <TinyMCE
              licenseKey="gpl"
              tinymceScriptSrc="https://cdnjs.cloudflare.com/ajax/libs/tinymce/8.1.2/tinymce.min.js"
              init={{
                minHeight: 200,
                menubar: false,
                statusbar: false,
                branding: false,
                plugins: "lists table advlist",
                toolbar: "fontsize bold italic align bullist numlist table",
                toolbar_mode: "wrap",
              }}
              initialValue={value}
              onBlur={(_, editor) => {
                onChange(editor.getContent());
              }}
            />
          </FieldLabel>
        );
      },
    },
  },
  defaultProps: {
    text: "",
  },
  render: ({ text }) => <div dangerouslySetInnerHTML={{ __html: text ?? "" }} />,
} satisfies ComponentConfig<EditorProps>;
