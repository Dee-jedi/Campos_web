import React from 'react';

const Privacy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-900">
        Privacy Policy for Campos
      </h1>

      <p className="mt-4 text-gray-600 leading-relaxed">
        Campos is an educational mobile application developed and operated by
        <strong> Divine Monday</strong>. Your privacy is important to us. This
        Privacy Policy explains how Campos collects, uses, and protects your
        information when you use the Campos app and related services.
      </p>

      {/* Section 1 */}
      <h2 className="mt-8 text-xl font-semibold text-gray-800">
        1. Information We Collect
      </h2>
      <ul className="list-disc list-inside mt-2 text-gray-600 space-y-2">
        <li>
          <strong>Account Information:</strong> Name, email address, and profile
          picture (including Google Sign-In data if you choose that option).
        </li>
        <li>
          <strong>Study Materials:</strong> Download and access activity for
          PDFs and Past Questions (PQs).
        </li>
        <li>
          <strong>Marketplace Data:</strong> Listing details such as
          descriptions, prices, and images uploaded by users.
        </li>
        <li>
          <strong>Leaderboard & Gamification:</strong> Progress data including
          study streaks, quiz scores, and achievements.
        </li>
        <li>
          <strong>Payments:</strong> If you act as a merchant, payment
          processing is handled securely by Paystack. Campos does not collect or
          store card details.
        </li>
        <li>
          <strong>Device & Usage Data:</strong> App version, device type, and
          general usage analytics for performance and security.
        </li>
      </ul>

      {/* Section 2 */}
      <h2 className="mt-8 text-xl font-semibold text-gray-800">
        2. How We Use Your Information
      </h2>
      <ul className="list-disc list-inside mt-2 text-gray-600 space-y-2">
        <li>Provide access to educational materials (PDFs and PQs).</li>
        <li>Authenticate and manage user accounts via Firebase.</li>
        <li>Operate leaderboards and gamified study features.</li>
        <li>Display and manage marketplace listings.</li>
        <li>Process merchant payments securely through Paystack.</li>
        <li>Send notifications and updates (only if you opt in).</li>
        <li>Improve app performance, security, and reliability.</li>
      </ul>

      {/* Section 3 */}
      <h2 className="mt-8 text-xl font-semibold text-gray-800">
        3. Sharing of Information
      </h2>
      <ul className="list-disc list-inside mt-2 text-gray-600 space-y-2">
        <li>
          With trusted third-party services (such as Firebase and Paystack)
          strictly to operate and maintain Campos.
        </li>
        <li>When required by law or valid legal processes.</li>
        <li>
          To protect the rights, safety, and security of users and the app.
        </li>
      </ul>

      {/* Section 4 */}
      <h2 className="mt-8 text-xl font-semibold text-gray-800">
        4. Study Materials Disclaimer
      </h2>
      <p className="mt-2 text-gray-600 leading-relaxed">
        PDFs and Past Questions (PQs) are aggregated from publicly available or
        freely shared educational sources and are provided for learning purposes
        only. If you are a rights holder and wish to request content removal,
        please contact us at{' '}
        <a
          href="mailto:divinedigitallabs@gmail.com"
          className="text-purple-600 hover:underline"
        >
          divinedigitallabs@gmail.com
        </a>
        .
      </p>

      {/* Section 5 */}
      <h2 className="mt-8 text-xl font-semibold text-gray-800">
        5. Data Storage and Security
      </h2>
      <p className="mt-2 text-gray-600 leading-relaxed">
        Campos uses Firebase Authentication, Firestore, and Cloud Storage to
        manage user data. Payments are processed securely by Paystack. While
        reasonable security measures are in place, no system can be guaranteed
        to be completely secure.
      </p>

      {/* Section 6 */}
      <h2 className="mt-8 text-xl font-semibold text-gray-800">
        6. Account Deletion
      </h2>
      <p className="mt-2 text-gray-600 leading-relaxed">
        Campos allows users to request deletion of their account and associated
        data at any time. Visit our{' '}
        <a href="/account" className="text-purple-600 hover:underline">
          Account Deletion page
        </a>{' '}
        for instructions on permanently removing your Campos account.
      </p>

      {/* Section 7 */}
      <h2 className="mt-8 text-xl font-semibold text-gray-800">
        7. Changes to This Policy
      </h2>
      <p className="mt-2 text-gray-600 leading-relaxed">
        This Privacy Policy may be updated from time to time. Continued use of
        Campos after updates means you accept the revised policy.
      </p>

      {/* Section 8 */}
      <h2 className="mt-8 text-xl font-semibold text-gray-800">
        8. Contact Us
      </h2>
      <p className="mt-2 text-gray-600 leading-relaxed">
        If you have questions about this Privacy Policy or data practices,
        contact us at{' '}
        <a
          href="mailto:divinedigitallabs@gmail.com"
          className="text-purple-600 hover:underline"
        >
          divinedigitallabs@gmail.com
        </a>
        .
      </p>

      {/* Section 9 */}
      <h2 className="mt-8 text-xl font-semibold text-gray-800">
        9. Camera Access
      </h2>
      <p className="mt-2 text-gray-600 leading-relaxed">
        The Campos app may request access to your device’s camera for features
        such as uploading profile pictures or marketplace images. Camera access
        is optional and can be revoked at any time via your device settings.
        Images are not shared with third parties without user action.
      </p>
    </div>
  );
};

export default Privacy;
