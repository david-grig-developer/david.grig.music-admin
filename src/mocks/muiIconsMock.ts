import React from "react";
const createMockIcon = (name: string) => {
  const DummyIcon = (props: any) =>
    React.createElement("svg", { ...props, "data-testid": `mock-${name}` });
  DummyIcon.displayName = name;
  return DummyIcon;
};
const MockIcons = new Proxy(createMockIcon("Icon"), {
  get: function (target, prop) {
    const iconName = String(prop);
    if (iconName === "default" || iconName === "__esModule") {
      return target;
    }
    return createMockIcon(iconName);
  },
});
export default MockIcons;
