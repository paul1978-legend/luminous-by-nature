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
            You can cancel or reschedule a workshop booking up until 14 days before the session. Bookings are made and managed through ClassBento.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-serif mb-3">
            Questions
          </h2>

          <p>
            If you need to change a booking and your session is less than 14 days away, please get in touch via our Contact page as early as you can.
          </p>
        </div>

      </div>

    </main>
  );
}