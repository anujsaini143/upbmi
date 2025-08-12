import React from 'react';
import Container from '../components/Container';

export default function AboutUs() {
    return (
        <div className='p-5'>
            <Container>
                {/* Heading */}
                <h1 className="text-4xl font-bold mb-6 text-center text-blue-900">About Business Machine India Pvt. Ltd.</h1>

                {/* Company Overview */}
                <p className="text-gray-700 mb-6 text-lg text-center max-w-4xl mx-auto">
                    <strong>Business Machine India Pvt Ltd</strong> is a reputed manufacturer, exporter, and supplier of food processing and commercial kitchen equipment in India. With over <strong>25+ years of legacy</strong>, we deliver innovative and efficient solutions to food businesses of all sizes.
                </p>

                {/* Vision & Mission */}
                <div className="grid md:grid-cols-2 gap-8 mb-10">
                    <div>
                        <h2 className="text-2xl font-semibold mb-2 text-blue-800">Our Vision</h2>
                        <p className="text-gray-700">
                            To be the most trusted and innovative food equipment brand that empowers businesses to serve quality food efficiently, sustainably, and profitably.
                        </p>
                    </div>
                    <div>
                        <h2 className="text-2xl font-semibold mb-2 text-blue-800">Our Mission</h2>
                        <p className="text-gray-700">
                            To manufacture high-performance, user-friendly machines that meet the evolving needs of restaurants, cafés, cloud kitchens, and food industries across the globe.
                        </p>
                    </div>
                </div>

                {/* What We Offer */}
                <h2 className="text-2xl font-semibold mb-2 text-blue-800">Our Product Range</h2>
                <ul className="list-disc ml-6 text-gray-700 mb-6">
                    <li>Ice Cream, Kulfi, and Cold Beverage Machines</li>
                    <li>Dough Kneaders, Pulverizers, & Grinders</li>
                    <li>Vegetable Cutting, Peeling & Washing Systems</li>
                    <li>Bakery Equipment – Ovens, Mixers, Proofers</li>
                    <li>Juice, Milkshake, & Smoothie Makers</li>
                    <li>Customized Food Processing Lines</li>
                </ul>

                {/* Why Choose Us */}
                <h2 className="text-2xl font-semibold mb-2 text-blue-800">What Sets Us Apart?</h2>
                <ul className="list-disc ml-6 text-gray-700 mb-6">
                    <li>10000+ Happy Clients Across India</li>
                    <li>Fully Equipped In-House Manufacturing Facility</li>
                    <li>Latest CNC Machines & Precision Tools</li>
                    <li>ISO Certified & CE Marked Equipment</li>
                    <li>24x7 Customer Support & Warranty Coverage</li>
                    <li>Customization Options Based on Your Business Model</li>
                </ul>

                {/* Infrastructure */}
                <h2 className="text-2xl font-semibold mb-2 text-blue-800">Our Infrastructure</h2>
                <p className="text-gray-700 mb-6">
                    Our production unit in Delhi NCR is equipped with modern fabrication machinery, R&D testing labs, and product design teams. We follow strict quality control at every stage – from raw material procurement to final dispatch.
                </p>

                {/* Industries We Serve */}
                <h2 className="text-2xl font-semibold mb-2 text-blue-800">Industries We Serve</h2>
                <ul className="list-disc ml-6 text-gray-700 mb-6">
                    <li>Restaurants & Cafes</li>
                    <li>Cloud Kitchens</li>
                    <li>Hotels & Catering Services</li>
                    <li>Sweet & Namkeen Manufacturers</li>
                    <li>Ice Cream Parlors & Dessert Shops</li>
                    <li>Food Startups & Export Units</li>
                </ul>

                {/* Support & Service */}
                <h2 className="text-2xl font-semibold mb-2 text-blue-800">After-Sales Support</h2>
                <p className="text-gray-700 mb-6">
                    We offer reliable warranty service, on-site installation, training for machine operation, and prompt maintenance support through our PAN India technician network.
                </p>

                {/* Optional: Testimonials */}
                <h2 className="text-2xl font-semibold mb-2 text-blue-800">Client Testimonials</h2>
                <p className="text-gray-700 mb-6 italic">“One of the best decisions we made was choosing BMI equipment for our café. The quality and performance are unmatched.” – Rajat Verma, Cloud Kitchen Owner</p>

                {/* Contact Details */}
                <h2 className="text-2xl font-semibold mt-10 mb-2 text-blue-800">Get in Touch</h2>
                <p className="text-gray-700 mb-2">📍 Head Office: New Delhi, India</p>
                <p className="text-gray-700 mb-2">📞 Call Us: +91-9229928258</p>
                <p className="text-gray-700 mb-2">🌐 Website: www.businessmachineindia.com</p>
                <p className="text-gray-700 mb-10">📧 Email: support@bmiindia.com</p>
            </Container>
        </div>
    );
}
