import { useState } from "react";
const usePasswordVisibility = (defaultPasswordVisible?: boolean) => {
  const [passwordVisible, setPasswordVisible] = useState(
    defaultPasswordVisible || false,
  );
  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };
  return { passwordVisible, togglePasswordVisibility };
};
export default usePasswordVisibility;
