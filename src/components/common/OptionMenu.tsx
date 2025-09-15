import * as React from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

interface Props{
  buttonCmps: React.ReactNode[],
  items: string[],
  fn?: (item: string) => void;
}

export default function OptionMenu({buttonCmps,items, fn = () => {}}: Props) {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => { setAnchorEl(null); };
  const setParamCloser = (item?: string) => {
  if (item && fn) fn(item);
  setAnchorEl(null);
  };


  return (
    <div>
      <Button
        id="basic-button"
        aria-controls={open ? 'basic-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
        disableRipple
        sx={{
            textTransform: "none",
            color: "text.secondary",
            bgcolor: open ? "#4d5767" : undefined,
            borderBottomLeftRadius: 0,
            borderBottomRightRadius: 0,
            borderBottom: open ? 3 : 0,
            borderColor: "accent.main",
        }}
      >
        {buttonCmps.map((comp, ind) => {
          return <div key={ind}>
            {comp}
          </div>
        })}
        <ArrowDropDownIcon style={{
                fontSize: 16,
                marginLeft: 12,
                transition: "transform 0.3s ease",
                transform: open ? "rotate(180deg)" : "rotate(0deg)",
            }} />
      </Button>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          list: {
            'aria-labelledby': 'basic-button',
          },
        }}
        sx={{
            color: "text.secondary",
        }}
      >
  {items.map((item, ind) => (
    <MenuItem key={ind} onClick={() => setParamCloser(item)}>
      {item}
    </MenuItem>
  ))}

      </Menu>
    </div>
  );
}
