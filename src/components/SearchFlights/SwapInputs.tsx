import { Box } from "@mui/material";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import WhereFromInp from "./PopoverInputs/WhereFromInp";
import WhereToInp from "./PopoverInputs/WhereToInp";
import { useAppContext } from "../../context";

interface Props {
  paperOff?: boolean;
}

export default function SwapInputs({ paperOff = false }: Props) {
  const { flyFrom, flyTo, setFlyFrom, setFlyTo } = useAppContext();
  const swapInputs = () => {
    const from = flyFrom;
    const to = flyTo;
    setFlyFrom(to);
    setFlyTo(from);
  };
  return (
    <Box sx={{ position: "relative", display: "flex", flex: 1, gap: 1 }}>
      <WhereFromInp />
      <WhereToInp />

      {/* Floating Circle */}
      <Box
        sx={{
          position: "absolute",
          top: 12,
          left: "50%",
          transform: "translateX(-40%)",
          borderRadius: "50%",
          border: "1px solid #a3a8ae",
          width: "2rem",
          height: "2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: {md: paperOff ? "primary.main" : "secondary.main", xs: "primary.main"},
          zIndex: 5,
        }}
      >
        {/* overlay div over circle */}
        <Box
          sx={{
            position: "absolute",
            top: "-20%",
            left: "28%",
            width: "50%",
            height: "140%",
            bgcolor: {md: paperOff ? "primary.main" : "secondary.main", xs: "primary.main"},
            zIndex: 6,
          }}
        />

        {/* Icon at top */}
        <SwapHorizIcon
          fontSize="small"
          onClick={swapInputs}
          sx={{
            position: "relative",
            zIndex: 7,
            ":hover": { cursor: "pointer" },
          }}
        />
      </Box>
    </Box>
  );
}
