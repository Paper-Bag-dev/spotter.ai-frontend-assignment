import { CardMedia, Container, Typography } from "@mui/material";
import Header from "../components/common/Header";
import { FlightHeaderImg } from "../assets/assetManager";
import SearchFlights from "../components/SearchFlights";

const Home = () => {
  return (
    <>
      <Header />
      <Container sx={{ bgcolor: "#202124", height: "100vh", color: "text.primary" }}>
        <CardMedia component="img" alt="header img" height={300} image={FlightHeaderImg} />
        <Typography variant="h2" sx={{ textAlign: "center", mt: -10}}>Flights</Typography>
        <SearchFlights />
      </Container>
    </>
  );
};

export default Home;
