import React from "react";

type Props = {
    rating: number; // 0〜5
};

const RatingStars: React.FC<Props> = ({ rating }) => {
    const stars = Array.from({ length: 5 }, (_, i) =>
        i < rating ? "★" : "☆"
    );
    return <span className="text-yellow-400">{stars.join("")}</span>;
};

export default RatingStars;
