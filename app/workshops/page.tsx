import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Stained Glass Workshops Sunshine Coast & Brisbane",
  description:
    "Small-group copper foil stained glass workshops on the Sunshine Coast and in Brisbane. No experience needed. Maximum 8 people, and you take your piece home.",
};

const expect = [
  {
    title: "No Experience Needed",
    text: "Every workshop is designed for complete beginners. We guide you through each step.",
  },
  {
    title: "Small Groups",
    text: "A maximum of 8 people, so you get plenty of hands-on help.",
  },
  {
    title: "Take Your Piece Home",
    text: "You finish with a handmade piece of copper foil stained glass.",
  },
  {
    title: "Everything Provided",
    text: "Glass, tools, materials and light refreshments are included. Just turn up.",
  },
];

const faqs = [
  {
    q: "Do I need any experience?",
    a: "No. Our workshops are made for beginners, and we show you every step.",
  },
  {
    q: "What technique will I learn?",
    a: "Copper foil (Tiffany method). This is the technique we teach in every workshop.",
  },
  {
    q: "How many people are in a workshop?",
    a: "A maximum of 8, so everyone gets personal guidance.",
  },
  {
    q: "What do I need to bring?",
    a: "Nothing. Materials and equipment are provided.",
  },
  {
    q: "Can I book a workshop for my own group?",
    a: "Yes. See our Private Workshops page. We can also bring a mobile workshop to a venue of your choice.",
  },
  {
    q: "Can I cancel or reschedule?",
    a: "Yes. You can do it yourself through your ClassBento booking up until 14 days before the session. See our Refund Policy for details.",
  },
  {
    q: "Is there an age limit?",
    a: "Our workshops are for ages 13 and up. Ages 13 to 17 need to come with a paying parent or guardian. Full-day classes, workshop boxes and tutorial videos are 18 and over.",
  },
  {
    q: "Can't make a date?",
    a: "Get in touch through our Contact page and let us know what suits you.",
  },
];

const quotes = [
  {
    name: "Riley G.",
    text: "This class was so amazing! The instructor was so kind and knowledgeable, and he took the time to explain every step well and taught us lots about his craft. We love our creations and can't wait to do this again someday soon.",
  },
  {
    name: "Casey H.",
    text: "Wonderful inspiring morning of learning & creating at the pressed glass flower workshop, followed by a delicious morning tea. Paul was a great teacher who showed great patience and knowledge. Highly recommend.",
  },
  {
    name: "Audrey H.",
    text: "I've done a number of workshops with Paul and enjoyed every one of them. I learned different skills at each, and am loving my new glass hobby. Paul is a patient teacher and workshops have a warm friendly vibe.",
  },
];

const online = [
  {
    title: "Heart Workshop Box",
    text: "Learn copper foiling at home with a recorded video class and a kit posted to you, with everything you need to make your own stained glass heart. You can ask us questions along the way. Free shipping within Australia.",
    href: "https://classbento.com.au/w/m3n8",
    cta: "View on ClassBento",
  },
  {
    title: "Stemmed Flower Workshop Box",
    text: "The same easy online class, with a kit posted to you, to make your own pair of stained glass stemmed flowers at home. Beginners welcome.",
    href: "https://classbento.com.au/stained-glass-stemmed-flower-workshop",
    cta: "View on ClassBento",
  },
  {
    title: "Tutorial Videos",
    text: "Already have your own tools and glass? Follow along with a recorded tutorial, step by step, at your own pace.",
    href: "https://classbento.com.au/w/btyg",
    cta: "Heart Tutorial",
    href2: "https://classbento.com.au/w/xywt",
    cta2: "Stemmed Flower Tutorial",
  },
];

export default function Workshops() {
  return (
    <main className="bg-[#F5F1E8] text-[#1C1C1C] px-6 py-20 text-center">

      <div className="w-12 h-[2px] bg-[#D4A017] mx-auto mb-6"></div>

      <h1 className="text-4xl font-serif mb-6">Workshops</h1>

      <p className="mb-12 max-w-xl mx-auto leading-relaxed">
        Join us for a relaxed, hands-on stained glass experience on the
        Sunshine Coast and in Brisbane. Learn the copper foil method and
        make something beautiful to take home.
      </p>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-20">
        <Image src="/images/workshop1.jpg" alt="Guests soldering stained glass pieces around a table while their host helps" width={600} height={400} className="glow rounded-xl h-64 w-full object-cover"/>
        <Image src="/images/workshop2.jpg" alt="Workshop tables set up with soldering stations, work boards and copper foil, ready for guests" width={600} height={400} className="glow rounded-xl h-64 w-full object-cover"/>
        <Image src="/images/workshop3.jpg" alt="Six handmade stained glass stemmed flowers in red, white, green, blue, yellow and plum" width={600} height={400} className="glow rounded-xl h-64 w-full object-cover"/>
      </div>

      <h2 className="text-3xl font-serif mb-10">What To Expect</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-20">
        {expect.map((item) => (
          <div key={item.title} className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="text-xl font-serif mb-3">{item.title}</h3>
            <p className="text-gray-700 leading-relaxed">{item.text}</p>
          </div>
        ))}
      </div>

      <h2 className="text-3xl font-serif mb-4">Book A Public Workshop</h2>
      <p className="mb-8 max-w-xl mx-auto text-gray-700">
        Choose a date below. Bookings are handled securely through ClassBento.
      </p>
      <div className="max-w-5xl mx-auto mb-20">
        <iframe
          title="Workshop dates and booking"
          src="https://classbento.com.au/9qcw2228p4au-date-widget?wtn=9qcw2228p4au&is_preview=1"
          style={{ width: "100%", height: "1400px", border: "none" }}
        />
      </div>

      <h2 className="text-3xl font-serif mb-4">Stained Glass At Home</h2>
      <p className="mb-10 max-w-xl mx-auto text-gray-700">
        Can&apos;t get to a class? Create at home with an online workshop box or a tutorial video.
      </p>
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-20 text-left">
        {online.map((item) => (
          <div key={item.title} className="bg-white rounded-xl p-8 shadow-sm">
            <h3 className="text-2xl font-serif mb-3">{item.title}</h3>
            <p className="text-gray-700 leading-relaxed mb-6">{item.text}</p>
            <div className="flex flex-wrap gap-3">
              <a href={item.href} target="_blank" rel="noopener noreferrer" className="btn-primary">{item.cta}</a>
              {item.href2 && (
                <a href={item.href2} target="_blank" rel="noopener noreferrer" className="btn-primary">{item.cta2}</a>
              )}
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-3xl font-serif mb-4">Give The Gift Of Glass</h2>
      <p className="mb-8 max-w-xl mx-auto text-gray-700">
        Gift cards can be used on any of our workshops.
      </p>
      <div className="max-w-3xl mx-auto mb-20">
        <iframe
          title="Gift cards"
          allow="payment *"
          src="https://classbento.com.au/9qcw2228p4au-gift-widget?open_in_new=1"
          style={{ width: "100%", height: "700px", border: "none" }}
        />
      </div>

      <h2 className="text-3xl font-serif mb-4">What Guests Say</h2>
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-10 text-left">
        {quotes.map((q) => (
          <blockquote key={q.name} className="bg-white rounded-xl p-6 shadow-sm text-gray-700 italic leading-relaxed">
            &ldquo;{q.text}&rdquo;
            <footer className="mt-3 not-italic text-sm">{q.name}, Google review</footer>
          </blockquote>
        ))}
      </div>
      <div className="max-w-4xl mx-auto mb-6">
        <iframe
          title="Reviews from ClassBento"
          src="https://classbento.com.au/9qcw2228p4au-review-widget?succinct=1&only_5_star=0"
          style={{ width: "100%", height: "750px", border: "none" }}
        />
      </div>
      <p className="mb-20">
        <a href="https://classbento.com.au/luminous-by-nature#reviews" target="_blank" rel="noopener noreferrer" className="underline">
          Read all reviews on ClassBento
        </a>
      </p>

      <h2 className="text-3xl font-serif mb-10">Questions</h2>
      <div className="max-w-3xl mx-auto mb-20 text-left space-y-6">
        {faqs.map((f) => (
          <div key={f.q}>
            <h3 className="text-xl font-serif mb-1">{f.q}</h3>
            <p className="text-gray-700 leading-relaxed">{f.a}</p>
          </div>
        ))}
      </div>

      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-serif mb-4">Have A Group In Mind?</h2>
        <p className="mb-8 text-gray-700">
          Birthdays, hens parties, team days and catch-ups with friends.
        </p>
        <Link href="/private-workshops" className="btn-primary">Private Workshops</Link>
      </div>

    </main>
  );
}
