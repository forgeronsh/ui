import { RatingPicker } from "@forgeron/ui";
import { useState } from "react";

export default function Default() {
  const [rating, setRating] = useState(3);
  return (
    <>
      <RatingPicker value={rating} onChange={setRating} />
      <RatingPicker defaultValue={5} markOnly />
    </>
  );
}
