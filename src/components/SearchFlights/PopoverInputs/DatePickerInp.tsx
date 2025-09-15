import * as React from "react";
import Popover from "@mui/material/Popover";
import { Box, InputAdornment, OutlinedInput } from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import dayjs, { Dayjs } from "dayjs";
import { useAppContext } from "../../../context";

export default function DatePickerInp() {
  const [anchorEl, setAnchorEl] = React.useState<HTMLDivElement | null>(null);
  const innerInputRef = React.useRef<HTMLInputElement>(null);

  const { selectedDate, setSelectedDate } = useAppContext();
  const [innerValue, setInnerValue] = React.useState(
    selectedDate ? selectedDate.format("MM/DD/YYYY") : ""
  );
  const [isError, setIsError] = React.useState(false);

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  const handleInnerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInnerValue(value);

    const parsed = dayjs(value, ["MM/DD/YYYY", "YYYY-MM-DD"], true);
    if (parsed.isValid()) {
      setSelectedDate(parsed);
      setIsError(false);
    } else {
      setIsError(true);
    }
  };

  const handleCalendarChange = (newValue: Dayjs | null) => {
    if (newValue) {
      setSelectedDate(newValue);
      setInnerValue(newValue.format("MM/DD/YYYY"));
      setIsError(false);
      handleClose();
    }
  };

  return (
    <Box
      sx={{
        width: {
          xs: "100%",
          md: "18rem",
        },
        mr: 1,
      }}
    >
      {/* Outer input */}
      <OutlinedInput
        aria-describedby={id}
        onClick={handleClick}
        placeholder={"Select date"}
        fullWidth
        value={selectedDate ? selectedDate.format("MM/DD/YYYY") : ""}
        readOnly
        startAdornment={
          <InputAdornment position="start">
            <CalendarMonthIcon sx={{ fontSize: 16, color: "text.secondary" }} />
          </InputAdornment>
        }
        sx={{
          height: 55,
          mt:{md:0, xs:2},
          flex: {
            xs: 1,
            md: "initial",
          },
          flexGrow: {
            xs: 1,
            md: 0,
          },
          width: "100%"
        }}
      />

      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
        slotProps={{
          paper: {
            sx: {
              minWidth: anchorEl?.offsetWidth || 0,
              p: 1,
              bgcolor: "secondary.main",
            },
          },
          transition: {
            onEntered: () => innerInputRef.current?.focus(),
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 1,
            bgcolor: "secondary.main",
          }}
        >
          {/* Inner editable input */}
          <OutlinedInput
            placeholder={"Enter date (MM/DD/YYYY)"}
            fullWidth
            inputRef={innerInputRef}
            value={innerValue}
            onChange={handleInnerChange}
            error={isError}
            startAdornment={
              <InputAdornment position="start">
                <CalendarMonthIcon
                  sx={{ fontSize: 16, color: "text.secondary" }}
                />
              </InputAdornment>
            }
            sx={{ height: 55 }}
          />

          {/* Calendar */}
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DateCalendar
              value={selectedDate}
              onChange={handleCalendarChange}
              sx={{
                "& .MuiPickersDay-root.Mui-selected": {
                  bgcolor: "accent.main",
                  color: "black",
                },
                "& .MuiPickersArrowSwitcher-button": {
                  color: "primary.main",
                },
                "& .MuiPickersArrowSwitcher-root .MuiIconButton-root": {
                  color: "text.primary",
                },
                "& .MuiPickersYear-yearButton": {
                  color: "secondary.main",
                },
                "& .MuiPickersMonth-root": {
                  color: "secondary.main",
                },
              }}
            />
          </LocalizationProvider>
        </Box>
      </Popover>
    </Box>
  );
}
