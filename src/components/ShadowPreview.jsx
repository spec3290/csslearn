import { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";

export default function ShadowPreview({ html, userCss, shadowRootRef }) {
  const hostRef = useRef(null);
  const [shadowRoot, setShadowRoot] = useState(null);

  useEffect(() => {
    if (!hostRef.current) return;

    const root =
      hostRef.current.shadowRoot ??
      hostRef.current.attachShadow({ mode: "open" });

    shadowRootRef.current = root;
    setShadowRoot(root);

    return () => {
      if (shadowRootRef.current === root) {
        shadowRootRef.current = null;
      }
    };
  }, [shadowRootRef]);

  return (
    <div
      ref={hostRef}
      style={{
        display: "block",
        width: "100%",
        height: "100%",
        padding: "1rem",
        fontFamily: "monospace",
        fontSize: "14px",
      }}
    >
      {shadowRoot &&
        createPortal(
          <>
            <style>{"* { box-sizing: border-box; }"}</style>
            <style>{userCss}</style>
            <div dangerouslySetInnerHTML={{ __html: html }} />
          </>,
          shadowRoot,
        )}
    </div>
  );
}
