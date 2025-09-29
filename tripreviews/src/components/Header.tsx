import React from "react";

const Header = () => {
    return (
        <header className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md p-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold tracking-wide">TripReviews</h1>
            <nav className="space-x-4">
                <button className="hover:underline">Home</button>
                <button className="hover:underline">Login</button>
                <button className="hover:underline">Profile</button>
            </nav>
        </header>
    );
};

export default Header;
