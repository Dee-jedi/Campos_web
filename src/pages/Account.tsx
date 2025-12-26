import React from 'react';

const Account: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-900">
        Account Deletion for Campos
      </h1>

      <p className="mt-4 text-gray-600 leading-relaxed">
        Campos is an educational mobile application developed and operated by
        <strong> Divine Monday</strong>. We respect your right to control your
        personal data. If you choose to stop using Campos, you may request
        permanent deletion of your account and associated data.
      </p>

      {/* Section 1 */}
      <h2 className="mt-8 text-xl font-semibold text-gray-800">
        1. How to Request Account Deletion
      </h2>
      <p className="mt-2 text-gray-600 leading-relaxed">
        Currently, Campos account deletion requests are handled via email.
        Please send your request from the email address associated with your
        Campos account to:
      </p>

      <p className="mt-4 text-gray-600 leading-relaxed">
        📧{' '}
        <a
          href="mailto:divinedigitallabs@gmail.com"
          className="text-purple-600 hover:underline"
        >
          divinedigitallabs@gmail.com
        </a>
      </p>

      <p className="mt-4 text-gray-600 leading-relaxed">
        In your email, please include:
      </p>
      <ul className="list-disc list-inside mt-2 text-gray-600 space-y-2">
        <li>Your full name</li>
        <li>The email address linked to your Campos account</li>
        <li>A clear request for account deletion</li>
      </ul>

      {/* Section 2 */}
      <h2 className="mt-8 text-xl font-semibold text-gray-800">
        2. What Happens After Deletion
      </h2>
      <ul className="list-disc list-inside mt-2 text-gray-600 space-y-2">
        <li>
          Your Campos account and personal data will be permanently deleted from
          our systems within 7 days after verification.
        </li>
        <li>
          Study progress, marketplace listings, and saved data will be removed.
        </li>
        <li>
          Campos does not retain personal data after deletion unless required by
          applicable law.
        </li>
      </ul>

      {/* Section 3 */}
      <h2 className="mt-8 text-xl font-semibold text-gray-800">
        3. Need Help?
      </h2>
      <p className="mt-2 text-gray-600 leading-relaxed">
        If you need confirmation or assistance regarding your deletion request,
        please contact us at{' '}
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

export default Account;
