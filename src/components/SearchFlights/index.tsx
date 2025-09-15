import { Box, ButtonBase, Paper, useMediaQuery, useTheme } from "@mui/material";
import OptionMenu from "../common/OptionMenu";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import SwapInputs from "./SwapInputs";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import DatePickerInp from "./PopoverInputs/DatePickerInp";
import SearchIcon from "@mui/icons-material/Search";
import { useAppContext } from "../../context";
import dayjs from "dayjs";
import { useNavigate, type Params } from "react-router-dom";

const optionsMenu1Itms = ["One Way"];

const optionsMenu2Itms = ["1", "2", "3"];

const optionsMenu3Itms = [ "economy" ,"Premium Economy", "Business", "First"];

interface Props {
  paperOff?: boolean;
}

const SearchFlights = ({ paperOff = false }: Props) => {
  const { selectedDate, flyFrom, flyTo, params, setParams } = useAppContext();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up("md"));
  const elevation = paperOff ? 0 : isMdUp ? 5 : 0; 

  const optionsMenu1Btn = [<ArrowRightAltIcon />, "One way"];
  const optionsMenu2Btn = [
    <PersonOutlineIcon sx={{ fontSize: 20, marginRight: 1 }} />,
    `${params.adults}`,
  ];
  const optionsMenu3Btn = [`${params.cabinClass}`];
  const clickHandler = () => {
    if (!flyFrom || flyFrom.length === 0) {
      alert("Please enter the departure location");
      return;
    }
    if (!flyTo || flyTo.length === 0) {
      alert("Please enter the arrival location");
      return;
    }
    if (!selectedDate || !dayjs(selectedDate).isValid()) {
      alert("Please select a valid date");
      return;
    }

    const today = dayjs();
    const oneYearLater = today.add(1, "year");

    if (dayjs(selectedDate).isBefore(today, "day")) {
      alert("Date cannot be before today");
      return;
    }

    if (dayjs(selectedDate).isAfter(oneYearLater, "day")) {
      alert("We don't support booking more than 1 year ahead");
      return;
    }

    navigate("/flight");
  };

  return (
    <Paper
      sx={{
        bgcolor: {md : paperOff ? "" : "secondary.main", xs: ""},
        height: 140,
        mt: 7,
        mb: 5,
        mx: {md:12, xs:0},
        position: "relative",
      }}
      elevation={elevation}
    >
      <div style={{ padding: "0.4rem 0.6rem 0.4rem 0.6rem", display: "flex" }}>
        <OptionMenu buttonCmps={optionsMenu1Btn} items={optionsMenu1Itms} />
        <OptionMenu
          buttonCmps={optionsMenu2Btn}
          items={optionsMenu2Itms}
          fn={(item) => {
            return setParams((prev: Params) => ({
              ...prev,
              adults: item as Params["adults"],
            }));
          }}
        />

        <OptionMenu 
          buttonCmps={optionsMenu3Btn} 
          items={optionsMenu3Itms} 
          fn={(item) => {
            return setParams((prev: Params) => ({
              ...prev,
              cabinClass: item as Params["cabinClass"],
            }));
          }}
          />
      </div>
      <Box sx={{ px: {md:2, xs: 0}, display: "flex", flexDirection: {xs: "column", md: "row"}, gap: {xs: 0, md: 2} }}>
        <SwapInputs paperOff={paperOff} />
        <DatePickerInp  />
      </Box>
      <ButtonBase
        onClick={clickHandler}
        sx={{
          bgcolor: "accent.main",
          color: "black",
          py: 1,
          px: 2,
          borderRadius: {md:8, xs: 1},
          position: "absolute",
          bottom: {md: -25, sm:-100, xs: -110},
          left: "50%",
          width: {xs: "100%", md: 100},
          transform: "translateX(-50%)",
        }}
      >
        <SearchIcon /> Explore
      </ButtonBase>
    </Paper>
  );
};

export default SearchFlights;
