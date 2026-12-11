import "@styles/base.css";
import { toChildArray } from "preact";
import { Document, DotLine, type ComponentProps } from "zefpdf-lab/ui";

export function DocSheet({
  children,
  hideLine,
}: ComponentProps & { hideLine?: boolean }) {
  return (
    <Document style={{ page: "blank" }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-evenly",
          height: "100vh",
        }}
      >
        {toChildArray(children).map((e, k) => (
          <>
            {!hideLine && k > 0 && (
              <DotLine lineHeight={0} lineStyle="dashed" />
            )}
            {e}
          </>
        ))}
      </div>
    </Document>
  );
}
