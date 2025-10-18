import React, { useState } from "react";
import EmptyState from "../components/EmptyState";
import Watchlist from "../components/Watchlist";

function FavoritePage() {
  const [fav, setfavee] = useState(true);

  if (!fav) {
    return <EmptyState />;
  }
  return (
    <div>
      <Watchlist />
    </div>
  );
}

export default FavoritePage;
