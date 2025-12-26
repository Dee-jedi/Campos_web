import React from 'react';

const Terms: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-900">
        Terms of Service for Campos
      </h1>

      <p className="mt-4 text-gray-600 leading-relaxed">
        Campos is an educational mobile application developed and operated by{' '}
        <strong>Divine Monday</strong>. By accessing or using the Campos app,
        you agree to comply with and be bound by these Terms of Service. Please
        read them carefully before using the app.
      </p>

      {/* Section 1 */}
      <h2 className="mt-8 text-xl font-semibold text-gray-800">
        1. Use of the App
      </h2>
      <p className="mt-2 text-gray-600 leading-relaxed">
        Campos provides students with educational study materials, a news feed,
        a gamified leaderboard, and a marketplace. You agree to use these
        features responsibly and solely for lawful, educational, and personal
        purposes.
      </p>

      {/* Section 2 */}
      <h2 className="mt-8 text-xl font-semibold text-gray-800">
        2. Study Materials (PDFs & PQs)
      </h2>
      <p className="mt-2 text-gray-600 leading-relaxed">
        The PDFs and Past Questions (PQs) available in Campos are aggregated
        from publicly available or freely shared educational sources. Campos
        does not claim ownership of these materials and provides them strictly
        for educational purposes.
      </p>
      <p className="mt-2 text-gray-600 leading-relaxed">
        If you are a copyright holder and believe your material has been shared
        improperly, please contact us at{' '}
        <a
          href="mailto:divinedigitallabs@gmail.com"
          className="text-purple-600 hover:underline"
        >
          divinedigitallabs@gmail.com
        </a>{' '}
        and the content will be reviewed and removed where appropriate.
      </p>

      {/* Section 3 */}
      <h2 className="mt-8 text-xl font-semibold text-gray-800">
        3. Marketplace
      </h2>
      <p className="mt-2 text-gray-600 leading-relaxed">
        The Campos marketplace allows users to list accommodations, products,
        and services. Campos does not verify, endorse, or guarantee the
        accuracy, quality, or safety of listings. All transactions occur
        directly between buyers and sellers.
      </p>

      {/* Section 4 */}
      <h2 className="mt-8 text-xl font-semibold text-gray-800">
        4. Payments & Merchants
      </h2>
      <p className="mt-2 text-gray-600 leading-relaxed">
        Users who choose to operate as merchants may be required to pay
        applicable fees. All payments are securely processed through{' '}
        <a
          href="https://paystack.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-purple-600 hover:underline"
        >
          Paystack
        </a>
        . Campos does not collect or store payment card details. Payment
        disputes, chargebacks, and refunds are governed by Paystack’s policies.
      </p>
      <p className="mt-2 text-gray-600 leading-relaxed">
        By becoming a merchant, you agree to provide accurate information and
        acknowledge that Campos is not responsible for payment processing
        errors, delivery issues, or disputes between merchants and buyers.
      </p>

      {/* Section 5 */}
      <h2 className="mt-8 text-xl font-semibold text-gray-800">
        5. User Conduct
      </h2>
      <p className="mt-2 text-gray-600 leading-relaxed">
        You agree not to misuse Campos by posting or sharing harmful, illegal,
        misleading, or inappropriate content. Campos reserves the right to
        suspend or terminate accounts that violate these Terms.
      </p>

      {/* Section 6 */}
      <h2 className="mt-8 text-xl font-semibold text-gray-800">6. Privacy</h2>
      <p className="mt-2 text-gray-600 leading-relaxed">
        Your use of Campos is governed by our{' '}
        <a href="/privacy" className="text-purple-600 hover:underline">
          Privacy Policy
        </a>
        , which explains how user data is collected, used, and protected.
      </p>

      {/* Section 7 */}
      <h2 className="mt-8 text-xl font-semibold text-gray-800">
        7. Disclaimer of Liability
      </h2>
      <p className="mt-2 text-gray-600 leading-relaxed">
        Campos is provided on an “as is” and “as available” basis. We make no
        warranties regarding accuracy, reliability, or availability. Use of the
        app is at your own risk.
      </p>

      {/* Section 8 */}
      <h2 className="mt-8 text-xl font-semibold text-gray-800">
        8. Changes to These Terms
      </h2>
      <p className="mt-2 text-gray-600 leading-relaxed">
        These Terms may be updated from time to time. Continued use of Campos
        after updates constitutes acceptance of the revised Terms.
      </p>

      {/* Section 9 */}
      <h2 className="mt-8 text-xl font-semibold text-gray-800">
        9. Contact Us
      </h2>
      <p className="mt-2 text-gray-600 leading-relaxed">
        If you have questions about these Terms of Service, contact us at{' '}
        <a
          href="mailto:divinedigitallabs@gmail.com"
          className="text-purple-600 hover:underline"
        >
          divinedigitallabs@gmail.com
        </a>
        .
      </p>

      <p className="mt-8 text-gray-500 text-sm">Last updated: March 2025</p>
    </div>
  );
};

export default Terms;
