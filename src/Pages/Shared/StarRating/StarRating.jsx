import React from "react";
import { FaRegStar, FaStar } from "react-icons/fa";

const StarRating = ({ value = 0, max = 5 }) => {
  const clamped = Math.max(0, Math.min(max, Number(value) || 0));

  return (
    <span
      className="d-inline-flex align-items-center"
      role="img"
      aria-label={`Rating: ${clamped} out of ${max} stars`}
    >
      {Array.from({ length: max }, (_, index) => {
        const fillPercent = Math.max(0, Math.min(1, clamped - index)) * 100;
        return (
          <span
            key={index}
            style={{ position: "relative", display: "inline-flex" }}
          >
            <FaRegStar />
            {fillPercent > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: `${fillPercent}%`,
                  overflow: "hidden",
                  display: "inline-flex",
                }}
              >
                <FaStar className="text-warning" />
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
};

export default StarRating;
