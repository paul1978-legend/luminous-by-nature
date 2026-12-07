export const metadata = {
  title: "Refund Policy | Luminous By Nature",
};

export default function RefundPolicy() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-20 text-[#1C1C1C]">

      <h1 className="text-4xl font-serif mb-10">
        Refund Policy
      </h1>

      <div className="space-y-8 leading-relaxed text-gray-700">

        <div>
          <h2 className="text-2xl font-serif mb-3">
            Workshops
          </h2>

          <p>
            You can cancel or reschedule a workshop booking yourself up until 14 days before the session. Bookings are made and managed through ClassBento, so use the link in your booking confirmation.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-serif mb-3">
            Questions
          </h2>

          <p>
            If you need a hand changing a booking, get in touch via our Contact page and we can cancel or reschedule it for you.
          </p>
        </div>

      </div>

    </main>
  );
}