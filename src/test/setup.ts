import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";
import React from "react";
vi.mock("@mui/icons-material", () => {
  return new Proxy(
    {},
    {
      get: function (_, prop) {
        return function DummyIcon(props: any) {
          return React.createElement("svg", {
            ...props,
            "data-testid": `mock-${String(prop)}`,
          });
        };
      },
    },
  );
});
