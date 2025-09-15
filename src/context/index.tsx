import type { Dayjs } from "dayjs";
import dayjs from "dayjs";
import React, { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext<any>(null);

export interface Airport {
  skyId: string;
  entityId: string;
  presentation: {
    title: string;
    suggestionTitle: string;
    subtitle: string;
  };
}

export interface Params {
  originSkyId: string;
  destinationSkyId: string;
  originEntityId: string;
  destinationEntityId: string;
  cabinClass: "economy" | "premium_economy" | "business" | "first";
  adults: string;
  sortBy:
    | "best"
    | "price_high"
    | "price_low"
    | "fastest"
    | "outbound_take_off_time"
    | "outbound_landing_time";
  currency: "USD";
  market: "en-US";
  countryCode: "US";
}

export const AppWrapper = ({ children }: { children: React.ReactNode }) => {
  const [selectedDate, setSelectedDate] = React.useState<Dayjs | null>(dayjs());
  const [flyFrom, setFlyFrom] = useState<Airport | null>(null);
  const [flyTo, setFlyTo] = useState<Airport | null>(null);
  const [flightData, setFlightData] = useState(null);
  const [params, setParams] = useState<Params>({
    originSkyId: "",
    destinationSkyId: "",
    originEntityId: "",
    destinationEntityId: "",
    cabinClass: "economy",
    adults: "1",
    sortBy: "best",
    currency: "USD",
    market: "en-US",
    countryCode: "US",
  });

  useEffect(() => {
    setParams((prev) => ({
      ...prev,
      originSkyId: flyFrom?.skyId || "",
      originEntityId: flyFrom?.entityId || "",
      destinationSkyId: flyTo?.skyId || "",
      destinationEntityId: flyTo?.entityId || "",
    }));
  }, [flyFrom, flyTo, selectedDate]);

  return (
    <AppContext.Provider
      value={{
        selectedDate,
        setSelectedDate,
        flyFrom,
        setFlyFrom,
        flyTo,
        setFlyTo,
        flightData,
        setFlightData,
        params,
        setParams,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  return useContext(AppContext);
};
