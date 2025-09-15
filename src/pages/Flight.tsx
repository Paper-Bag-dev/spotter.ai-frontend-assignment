import { useEffect, useState } from "react";
import Header from "../components/common/Header";
import { Container, Skeleton, Pagination, Box } from "@mui/material";
import SearchFlights from "../components/SearchFlights";
import { useAppContext } from "../context";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import axios from "axios";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
// import { fetchedFlightsData } from "../assets/assetManager";

const Flight = () => {
  const { selectedDate, flyTo, flyFrom, params } = useAppContext();
  const navigate = useNavigate();
  // const [results, setResults] = useState<any[]>(fetchedFlightsData.data.itineraries); // Temp Flight Data
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // Pagination state
  const [page, setPage] = useState(1);
  const flightsPerPage = 20;
  const pageCount = Math.ceil(results.length / flightsPerPage);

  const handlePageChange = (_event: any, value: number) => {
    setPage(value);
  };

  const paginatedResults = results.slice(
    (page - 1) * flightsPerPage,
    page * flightsPerPage
  );

  useEffect(() => {
    if (!flyFrom || !flyTo || !selectedDate) {
      navigate("/");
      return;
    }

    const fetchFlights = async () => {
      try {
        setLoading(true);

        const options = {
          method: "GET",
          url: "https://sky-scrapper.p.rapidapi.com/api/v1/flights/searchFlights",
          params: {
            originSkyId: flyFrom.skyId,
            originEntityId: flyFrom.entityId,
            destinationSkyId: flyTo.skyId,
            destinationEntityId: flyTo.entityId,
            cabinClass: params.cabinClass,
            adults: params.adults,
            ...params,
            date: dayjs(selectedDate).format("YYYY-MM-DD"),
          },
          headers: {
            "x-RapidAPI-Key": `${import.meta.env.VITE_RAPID_API_KEY}`,
            "x-RapidAPI-Host": "sky-scrapper.p.rapidapi.com",
          },
        };

        const { data } = await axios.request(options);
        setResults(data?.data?.itineraries || []);
      } catch (err) {
        console.error("Error fetching flights", err);
      } finally {
        setLoading(false);
      }
    };

    fetchFlights();
  }, [flyFrom, flyTo, selectedDate, navigate]);

  return (
    <>
      <Header />
      <Container sx={{ pb: 3, gap: 4, px: { xs: 2 } }}>
        <SearchFlights paperOff={true} />

        <Box sx={{ mt: { xs: 20, md: 12 } }}>
          {loading ? (
            <Box
              sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 2 }}
            >
              {[1, 2, 3, 4].map((_, idx) => (
                <Skeleton
                  key={idx}
                  variant="rectangular"
                  height={80}
                  sx={{ borderRadius: 2 }}
                />
              ))}
            </Box>
          ) : (
            <>
              {paginatedResults.map((flight: any, idx) => {
                const leg = flight.legs?.[0];
                const airline = leg?.carriers?.marketing?.[0];
                const depTime = dayjs(leg?.departure).format("h:mm A");
                const arrTime = dayjs(leg?.arrival).format("h:mm A");

                return (
                  <Accordion key={idx} sx={{ bgcolor: "background.paper" }}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Box
                        sx={{
                          py: 1,
                          display: "flex",
                          alignItems: "center",
                          gap: { md: 12, xs: 0 },
                          width: "100%",
                        }}
                      >
                        <Box
                          sx={{
                            py: 1,
                            px: 2,
                            display: "flex",
                            alignItems: "center",
                            gap: 4,
                          }}
                        >
                          <img
                            src={airline?.logoUrl}
                            alt={airline?.name}
                            style={{ width: 30, height: 30 }}
                          />
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ minWidth: 80 }}
                          >
                            {depTime} - {arrTime}
                          </Typography>
                        </Box>

                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            minWidth: 80,
                            display: { xs: "none", md: "block" },
                          }}
                        >
                          {leg?.origin?.displayCode} →{" "}
                          {leg?.destination?.displayCode}
                        </Typography>

                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            minWidth: 80,
                            display: { xs: "none", md: "block" },
                          }}
                        >
                          {Math.floor(leg?.durationInMinutes / 60)}h{" "}
                          {leg?.durationInMinutes % 60}m
                        </Typography>

                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            minWidth: 60,
                            display: { xs: "none", md: "block" },
                          }}
                        >
                          {leg?.stopCount === 0
                            ? "Nonstop"
                            : `${leg?.stopCount} stop(s)`}
                        </Typography>

                        <Typography
                          variant="body1"
                          color="text.secondary"
                          sx={{
                            ml: "auto",
                            fontWeight: "bold",
                            fontSize: "1.2rem",
                            mr: 8,
                          }}
                        >
                          {flight.price?.formatted}
                        </Typography>
                      </Box>
                    </AccordionSummary>

                    <AccordionDetails>
                      <Box
                        sx={{
                          display: { xs: "flex", md: "none" },
                          flexDirection: "column",
                          gap: 1,
                        }}
                      >
                        <Typography variant="body2">
                          Duration: {Math.floor(leg?.durationInMinutes / 60)}h{" "}
                          {leg?.durationInMinutes % 60}m
                        </Typography>
                        <Typography variant="body2">
                          Stops: {leg?.stopCount}
                        </Typography>
                        <Typography variant="body2">
                          Airline: {airline?.name}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            minWidth: 80,
                            display: { xs: "none", md: "block" },
                          }}
                        >
                          {leg?.origin?.displayCode} →{" "}
                          {leg?.destination?.displayCode}
                        </Typography>

                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            minWidth: 80,
                            display: { xs: "none", md: "block" },
                          }}
                        >
                          {Math.floor(leg?.durationInMinutes / 60)}h{" "}
                          {leg?.durationInMinutes % 60}m
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            minWidth: 80,
                            display: { xs: "block", md: "none" },
                          }}
                        >
                          {leg?.origin?.displayCode} →{" "}
                          {leg?.destination?.displayCode}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            minWidth: 60,
                            display: { xs: "block", md: "none" },
                          }}
                        >
                          {leg?.stopCount === 0
                            ? "Nonstop"
                            : `${leg?.stopCount} stop(s)`}
                        </Typography>
                      </Box>

                      <Box sx={{ display: { xs: "none", md: "block" } }}>
                        <Typography variant="body2">
                          Duration: {Math.floor(leg?.durationInMinutes / 60)}h{" "}
                          {leg?.durationInMinutes % 60}m
                        </Typography>
                        <Typography variant="body2">
                          Stops: {leg?.stopCount}
                        </Typography>
                        <Typography variant="body2">
                          Airline: {airline?.name}
                        </Typography>
                      </Box>
                    </AccordionDetails>
                  </Accordion>
                );
              })}

              {pageCount > 1 && (
                <Box sx={{ display: "flex", justifyContent: "center", my: 3 }}>
                  <Pagination
                    sx={{
                      "& .MuiPaginationItem-root.Mui-selected": {
                        backgroundColor: "accent.main",
                        color: "black",
                      },
                    }}
                    count={pageCount}
                    page={page}
                    onChange={handlePageChange}
                  />
                </Box>
              )}
            </>
          )}
        </Box>
      </Container>
    </>
  );
};

export default Flight;
