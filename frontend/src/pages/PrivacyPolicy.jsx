import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-10 font-[Times_New_Roman] text-gray-800 leading-relaxed">
      <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
      <p className="mb-4">
        At <strong>Techbro24</strong>, we value your privacy and are committed to protecting your
        personal information. This Privacy Policy explains how we collect, use, and safeguard your
        data when you use our website, products, or services.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">1. Information We Collect</h2>
      <ul className="list-disc pl-6 mb-4">
        <li>Personal details such as name, email address, phone number, etc.</li>
        <li>Account login information if you register with us.</li>
        <li>Browsing activity, device information, and IP address.</li>
        <li>Payment details (processed securely via third-party payment gateways).</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">2. How We Use Your Information</h2>
      <ul className="list-disc pl-6 mb-4">
        <li>To provide and improve our products and services.</li>
        <li>To process transactions and send order confirmations.</li>
        <li>To send updates, promotional offers, or important notices.</li>
        <li>To enhance website security and prevent fraud.</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">3. Sharing Your Information</h2>
      <p className="mb-4">
        We do not sell your personal information. However, we may share it with trusted third-party
        service providers who help us operate our website and deliver services. These providers are
        bound by confidentiality agreements.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">4. Cookies</h2>
      <p className="mb-4">
        Our website uses cookies to enhance your browsing experience. Cookies are small files stored
        on your device that help us remember your preferences and improve site performance. You can
        disable cookies through your browser settings.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">5. Data Security</h2>
      <p className="mb-4">
        We use industry-standard encryption and security measures to protect your personal data from
        unauthorized access, alteration, or disclosure.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">6. Your Rights</h2>
      <ul className="list-disc pl-6 mb-4">
        <li>Request access to the personal data we hold about you.</li>
        <li>Request corrections or updates to your personal data.</li>
        <li>Request deletion of your personal data, subject to legal requirements.</li>
        <li>Opt out of marketing communications at any time.</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">7. Changes to This Policy</h2>
      <p className="mb-4">
        We may update this Privacy Policy from time to time. Any changes will be posted on this page
        with an updated "Last Updated" date.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">8. Contact Us</h2>
      <p>
        If you have any questions or concerns about this Privacy Policy, please contact us at:
      </p>
      <p className="mt-2">
        <strong>Email:</strong> support@techbro24.com <br />
        <strong>Phone:</strong> +91-9876543210 <br />
        <strong>Address:</strong> Techbro24 Pvt Ltd, New Delhi, India
      </p>

      <p className="mt-6 text-gray-600 text-sm">
        <em>Last Updated: {new Date().toLocaleDateString()}</em>
      </p>
    </div>
  );
}
