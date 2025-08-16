// import React from "react";
// import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

// export default function Contactus() {
//     return (
//         <section className="max-w-7xl mx-auto px-4 py-10">
//             <h1 className="text-3xl font-semibold font-[Times_New_Roman] text-center mb-8">Contact Us</h1>
//             <div className="grid grid-cols-1 md:grid-cols-2 font-[Times_New_Roman] gap-8">
//                 <div className="bg-white p-6 rounded border border-gray-200">
//                     <h2 className="text-xl font-semibold mb-4">Get in Touch</h2>
//                     <p className="text-gray-600 mb-4">
//                         We’d love to hear from you! Fill out the form or reach us at:
//                     </p>
//                     <ul className="space-y-4 text-gray-700">
//                         <li className="flex items-center">
//                             <FaMapMarkerAlt className="text-blue-600 text-xl" />
//                             <span className="ml-3">123 Business Street, New Delhi, India</span>
//                         </li>
//                         <li className="flex items-center">
//                             <FaPhoneAlt className="text-blue-600 text-xl" />
//                             <span className="ml-3">+91 98765 43210</span>
//                         </li>
//                         <li className="flex items-center">
//                             <FaEnvelope className="text-blue-600 text-xl" />
//                             <span className="ml-3">info@yourcompany.com</span>
//                         </li>
//                     </ul>
//                 </div>
//                 <div className="bg-white p-6 rounded border border-gray-200">
//                     <h2 className="text-xl font-semibold mb-4">Send a Message</h2>
//                     <form className="space-y-4">
//                         <input
//                             type="text"
//                             placeholder="Your Name"
//                             className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none"
//                         />
//                         <input
//                             type="email"
//                             placeholder="Your Email"
//                             className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none"
//                         />
//                         <textarea
//                             placeholder="Your Message"
//                             rows="4"
//                             className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none"
//                         ></textarea>
//                         <button
//                             type="submit"
//                             className="bg-blue-600 cursor-pointer text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-300"
//                         >
//                             Send Message
//                         </button>
//                     </form>
//                 </div>
//             </div>
//         </section>
//     );
// }
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function Contactus() {
    const form = useRef();
    const [status, setStatus] = useState("");

    const sendEmail = (e) => {
        e.preventDefault();
        setStatus("Sending...");

        emailjs
            .sendForm(
                "service_8rk08bp",     // ✅ apna Service ID
                "template_qef5srb",     // ✅ apna Template ID
                form.current,
                "YssNJVt9JSDjhjgYj"     // ✅ apna Public Key
            )
            .then(
                () => {
                    setStatus("✅ Message sent successfully!");
                    form.current.reset();
                },
                (error) => {
                    setStatus("❌ Failed to send: " + error.text);
                }
            );
    };

    return (
        <section className="max-w-7xl mx-auto px-4 py-10">
            <h1 className="text-3xl font-semibold font-[Times_New_Roman] text-center mb-8">
                Contact Us
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 font-[Times_New_Roman] gap-8">

                {/* Left Side - Contact Info */}
                <div className="bg-white p-6 rounded border border-gray-200">
                    <h2 className="text-xl font-semibold mb-4">Get in Touch</h2>
                    <p className="text-gray-600 mb-4">
                        We’d love to hear from you! Fill out the form or reach us at:
                    </p>
                    <ul className="space-y-4 text-gray-700">
                        <li className="flex items-center">
                            <FaMapMarkerAlt className="text-blue-600 text-xl" />
                            <span className="ml-3">123 Business Street, New Delhi, India</span>
                        </li>
                        <li className="flex items-center">
                            <FaPhoneAlt className="text-blue-600 text-xl" />
                            <span className="ml-3">+91 98765 43210</span>
                        </li>
                        <li className="flex items-center">
                            <FaEnvelope className="text-blue-600 text-xl" />
                            <span className="ml-3">info@yourcompany.com</span>
                        </li>
                    </ul>
                </div>

                {/* Right Side - Contact Form */}
                <div className="bg-white p-6 rounded border border-gray-200">
                    <h2 className="text-xl font-semibold mb-4">Send a Message</h2>
                    <form ref={form} onSubmit={sendEmail} className="space-y-4">
                        <input
                            type="text"
                            name="user_name"
                            placeholder="Your Name"
                            required
                            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none"
                        />
                        <input
                            type="email"
                            name="user_email"
                            placeholder="Your Email"
                            required
                            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none"
                        />
                        <textarea
                            name="message"
                            placeholder="Your Message"
                            rows="4"
                            required
                            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none"
                        ></textarea>
                        <button
                            type="submit"
                            className="bg-blue-600 cursor-pointer text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-300"
                        >
                            Send Message
                        </button>
                    </form>
                    {status && <p className="mt-4 text-gray-600">{status}</p>}
                </div>
            </div>
        </section>
    );
}
