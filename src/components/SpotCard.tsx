import React from "react";
import RatingStars from "./RatingStars";

type Spot = {
    id: number;
    name: string;
    description: string;
    rating: number;
    reviews: number;
};

type Props = {
    spot: Spot;
};

const SpotCard: React.FC<Props> = ({ spot }) => {
    return (
        <div className="bg-white rounded-xl shadow-lg p-4 hover:shadow-2xl transition-shadow duration-300">
            <h3 className="text-lg font-semibold mb-2">{spot.name}</h3>
            <p className="text-gray-600 mb-2">{spot.description}</p>
            <div className="flex items-center">
                <RatingStars rating={spot.rating} />
                <span className="ml-2 text-gray-500 text-sm">口コミ {spot.reviews}件</span>
            </div>
        </div>
    );
};

export default SpotCard;
