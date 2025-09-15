import {useState, useRef, useCallback, useEffect, type MouseEvent} from "react";
import Popover from "@mui/material/Popover";
import {
  Box,
  InputAdornment,
  OutlinedInput,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import TripOriginIcon from "@mui/icons-material/TripOrigin";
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

export default function WhereFromInp() {
  const { flyFrom, setFlyFrom } = useAppContext();
  const [anchorEl, setAnchorEl] = useState<HTMLDivElement | null>(null);
  const innerInputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Airport[]>([]);

  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setResults([]);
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
            "x-rapidapi-key":
              `${import.meta.env.VITE_RAPID_API_KEY}`,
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
        placeholder={"Where from?"}
        value={flyFrom ? flyFrom.presentation.suggestionTitle : ""}
        startAdornment={
          <InputAdornment position="start">
            <TripOriginIcon sx={{ fontSize: 16, color: "text.secondary" }} />
          </InputAdornment>
        }
        sx={{ height: 55, flex: 1 }}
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
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          <OutlinedInput
            placeholder={"Where from?"}
            inputRef={innerInputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            startAdornment={
              <InputAdornment position="start">
                <TripOriginIcon
                  sx={{ fontSize: 16, color: "text.secondary" }}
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
                    setFlyFrom(airport);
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
