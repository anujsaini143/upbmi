import axios from "axios";
import React, { useEffect, useState } from "react";

export default function Gallery() {
    const [product, setProducts] = useState([]);
    useEffect(() => {
        const fetchApi = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/product?category=Gallery`);
                setProducts(res.data)
            } catch (err) {
                console.log("error", err.message)
            }
        }
        fetchApi();
    }, [])
    return (
        <section className="max-w-7xl mx-auto px-4 py-10">
            {/* Title */}
            <h1 className="text-3xl font-semibold text-center mb-8">Our Gallery</h1>

            {/* Image Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

                {
                    product.map((img) => (
                        <div className="overflow-hidden rounded-lg shadow-lg group">
                            <img
                                src={`http://localhost:5000/uploads/${img.image}`}
                                alt="Gallery 1"
                                className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-300"
                            />
                        </div>
                    ))
                }

            </div>
        </section>
    );
}
