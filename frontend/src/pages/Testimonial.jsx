import React from "react";
import { FaQuoteLeft } from "react-icons/fa";

const testimonials = [
    {
        name: "Anuj Saini",
        position: "Restaurant Owner",
        feedback:
            "Business Machine India Pvt Ltd ne hume sabse best quality food processing machines provide ki. Inka after-sales service bhi bahut accha hai.",
        image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
        name: "Ashish",
        position: "Café Owner",
        feedback:
            "Unke equipment ki durability aur performance outstanding hai. Main unko strongly recommend karti hoon.",
        image: "https://randomuser.me/api/portraits/women/45.jpg",
    },
    {
        name: "Prince Yadav",
        position: "Hotel Manager",
        feedback:
            "Support team bahut responsive hai. Machines ki installation se leke training tak sab smooth process raha.",
        image: "https://randomuser.me/api/portraits/men/50.jpg",
    },
];

export default function Testimonials() {
    return (
        <section className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-3xl md:text-4xl font-bold text-center mb-10 font-[Times_New_Roman]">
                What Our Clients Say
            </h1>

            <div className="grid md:grid-cols-3 gap-8">
                {testimonials.map((t, index) => (
                    <div
                        key={index}
                        className="bg-white shadow-lg rounded-2xl p-6 relative border border-gray-200"
                    >
                        <FaQuoteLeft className="text-blue-600 text-2xl absolute top-4 left-4 opacity-40" />
                        <p className="text-gray-700 italic mb-6">{t.feedback}</p>
                        <div className="flex items-center gap-4">
                            <img
                                src={t.image}
                                alt={t.name}
                                className="w-12 h-12 rounded-full object-cover"
                            />
                            <div>
                                <h3 className="font-semibold">{t.name}</h3>
                                <p className="text-sm text-gray-500">{t.position}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
