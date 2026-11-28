import { useState } from "react";
const useMenu = () => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleCloseMenu = () => {
    setAnchorEl(null);
  };
  return { open: Boolean(anchorEl), anchorEl, handleClick, handleCloseMenu };
};
export default useMenu;
