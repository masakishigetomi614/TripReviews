import React from "react";
import SpotCard from "../components/SpotCard";

const spots = [
    { id: 1, name: "東京タワー", description: "夜景が美しい観光スポット。", rating: 4, reviews: 12 },
    { id: 2, name: "浅草寺", description: "歴史ある寺院でおみくじも楽しめます。", rating: 5, reviews: 8 },
    { id: 3, name: "渋谷スクランブル交差点", description: "世界でも有名な交差点。写真スポットに最適。", rating: 3, reviews: 20 },
];

const Home = () => {
    return (
        <main className="container mx-auto py-8">
            <h2 className="text-3xl font-bold mb-6">人気スポット</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {spots.map((spot) => (
                    <SpotCard key={spot.id} spot={spot} />
                ))}
            </div>
        </main>
    );
};

export default Home;
