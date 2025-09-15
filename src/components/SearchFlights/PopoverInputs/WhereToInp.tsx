import {
  useState,
  useRef,
  useCallback,
  useEffect,
  type MouseEvent,
} from "react";
import Popover from "@mui/material/Popover";
import { Box, InputAdornment, List, ListItemButton, ListItemText, OutlinedInput } from "@mui/material";
import LocationPinIcon from "@mui/icons-material/LocationPin";
import { useAppContext } from "../../../context";
import axios from "axios";
import debounce from "lodash.debounce";

interface Airport {
  skyId: string;
  entityId: string;
  presentation: {
    title: string;
    suggestionTitle: string;
    subtitle: string;
  };
}

export default function WhereToInp() {
  const [anchorEl, setAnchorEl] = useState<HTMLDivElement | null>(null);
  const { flyTo, setFlyTo } = useAppContext();
  const innerInputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Airport[]>([]);

  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

    const fetchAirports = useCallback(
    debounce(async (search: string) => {
      if (!search) return;
      console.log("search", search);
      try {
        const options = {
          method: "GET",
          url: "https://sky-scrapper.p.rapidapi.com/api/v1/flights/searchAirport",
          params: {
            query: search,
            locale: "en-US",
          },
          headers: {
            "x-rapidapi-key":`${import.meta.env.VITE_RAPID_API_KEY}`,
            "x-rapidapi-host": "sky-scrapper.p.rapidapi.com",
          },
        };

        const { data } = await axios.request(options);
        setResults(data.data || []);
        // console.log("Result Set: ", data);
      } catch (err) {
        console.error(err);
      }
    }, 1000),
    []
  );

  useEffect(() => {
    fetchAirports(query);
  }, [query, fetchAirports]);

  return (
    <div style={{ display: "flex", flex: 1 }}>
      <OutlinedInput
        aria-describedby={id}
        onClick={handleClick}
        placeholder={"Where To?"}
        value={flyTo ? flyTo.presentation.suggestionTitle : ""}
        startAdornment={
          <InputAdornment position="start">
            <LocationPinIcon sx={{ fontSize: 20, color: "text.secondary" }} />
          </InputAdornment>
        }
        sx={{ height: 55, ml: 1, flex: 1 }}
        fullWidth
        readOnly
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
          <OutlinedInput
            placeholder={"Where To?"}
            inputRef={innerInputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            startAdornment={
              <InputAdornment position="start">
                <LocationPinIcon
                  sx={{ fontSize: 20, color: "text.secondary" }}
                />
              </InputAdornment>
            }
            sx={{ height: 55 }}
            fullWidth
            required
          />

            {results.length > 0 && (
            <List>
              {results.map((airport) => (
                <ListItemButton
                  key={airport.skyId}
                  onClick={() => {
                    setFlyTo(airport);
                    setQuery("");
                    handleClose();
                  }}
                >
                  <ListItemText
                    primary={airport.presentation.suggestionTitle}
                    secondary={airport.presentation.subtitle}
                  />
                </ListItemButton>
              ))}
            </List>
          )}
        </Box>
      </Popover>
    </div>
  );
}
