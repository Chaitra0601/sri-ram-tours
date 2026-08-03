import { useState, useEffect, useRef } from "react";
import logo from "./assets/logo.png";

import img1 from "./assets/img1.jpeg";
import img2 from "./assets/img2.jpeg";
import img3 from "./assets/img3.jpeg";
import img4 from "./assets/img4.png";
import img5 from "./assets/img5.jpeg";
import img6 from "./assets/img6.png";
import img7 from "./assets/img7.jpeg";
import img8 from "./assets/img8.jpeg";


const WHATSAPP_NUMBER = "919108994156";
const PHONE_NUMBER = "+919108994156";
const EMAIL = "sriramtravels5835@gmail.com";
const ADDRESS = "Electronic City Phase 2, Near TCS, Bengaluru - 560100, Karnataka";

const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Packages", id: "packages" },
  { label: "Fleet", id: "fleet" },
  
  { label: "Gallery", id: "gallery" },
  { label: "FAQ", id: "faq" },
  { label: "Contact", id: "contact" },
];

const SERVICES = [
  { icon: "🚗", title: "Local City Rides", desc: "Comfortable rides within Bengaluru at affordable rates, available 24/7 for all your local travel needs.", tag: "Enquire Now" },
  { icon: "✈️", title: "Airport Transfers", desc: "Punctual, stress-free airport pickups and drops. Track your flight — we'll be there on time, guaranteed.", tag: "Enquire Now" },
  { icon: "🛣️", title: "Outstation Trips", desc: "One-way or round-trip outstation cabs to any destination across South India with experienced drivers.", tag: "Enquire Now" },
  { icon: "💼", title: "Corporate Travel", desc: "Dedicated corporate accounts, monthly billing, and a premium fleet for business executives and teams.", tag: "Enquire Now" },
  { icon: "🚐", title: "Tempo Traveller", desc: "12–16 seater Tempo Travellers for group outings, family trips, and pilgrimages — fully air-conditioned.", tag: "Enquire Now" },
  { icon: "👨‍👩‍👧‍👦", title: "Family Tours", desc: "Tailored family vacation packages with comfortable vehicles, hotel coordination, and guided itineraries.", tag: "Enquire Now" },
  { icon: "🧳", title: "Group Tours", desc: "Budget-friendly group tour packages for colleges, clubs, and societies with customised routes.", tag: "Enquire Now" },
  { icon: "🛕", title: "Pilgrimage Tours", desc: "Devout journeys to Tirupati, Rameswaram, Madurai, Kashi, and all major pilgrimage sites made easy.", tag: "Enquire Now" },
  { icon: "🗺️", title: "Customized Packages", desc: "Tell us your dream trip and we craft every detail — from accommodation to sightseeing and beyond.", tag: "Enquire Now" },
];

const PACKAGES = [
  {
    name: "Ooty Hill Escape",
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    tag: "Enquire Now",
    duration: "2D / 1N",
    highlights: ["Botanical Garden", "Doddabetta Peak", "Tea Factory", "Boating"],
    includes: ["AC Vehicle", "Sightseeing", "Driver Allowance"],
  },
  {
    name: "Kodaikanal Retreat",
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80",
    tag: "Enquire Now",
    duration: "2D / 1N",
    highlights: ["Coaker's Walk", "Silver Cascade Falls", "Pine Forest", "Lake Boating"],
    includes: ["AC Vehicle", "Sightseeing", "Driver Allowance"],
  },
  {
    name: "Tirupati Darshan",
    img: "https://images.unsplash.com/photo-1531778272849-d1dd22444c06?w=600&q=80",
    tag: "Enquire Now",
    duration: "1D / 1N",
    highlights: ["TTD Darshan", "Tiruchanur", "Kalyanadri", "Akasaganga"],
    includes: ["AC Vehicle", "Sightseeing", "Driver Allowance"],
  },
  {
    name: "Kerala Backwaters",
    img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&q=80",
    tag: "Enquire Now",
    duration: "4D / 3N",
    highlights: ["Alleppey Houseboat", "Munnar Tea Estates", "Athirappilly Falls", "Fort Kochi"],
    includes: ["AC Vehicle", "Hotel Stay", "Sightseeing", "Driver Allowance"],
  },
  {
    name: "Pondicherry Weekend",
    img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&q=80",
    tag: "Enquire Now",
    duration: "2D / 1N",
    highlights: ["French Quarter", "Auroville", "Promenade Beach", "Sri Aurobindo Ashram"],
    includes: ["AC Vehicle", "Sightseeing", "Driver Allowance"],
  },
  {
    name: "Mysore Royal Tour",
    img: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80",
    tag: "Enquire Now",
    duration: "1D",
    highlights: ["Mysore Palace", "Chamundi Hill", "Brindavan Gardens", "Zoo"],
    includes: ["AC Vehicle", "Sightseeing", "Driver Allowance"],
  },
];

const FLEET = [
  { name: "Swift Dzire / Etios", type: "Sedan", seats: 4, img: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=500&q=80", features: ["AC", "Music System", "4 Seats", "Boot Space"], tag: "Enquire Now",  },
  { name: "Toyota Innova Crysta", type: "SUV / MUV", seats: 7, img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500&q=80", features: ["AC", "7 Seats", "Spacious Boot", "USB Charging"], tag: "Enquire Now",  },
  { name: "Innova Crysta Premium", type: "Premium MUV", seats: 7, img: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=500&q=80", features: ["Leather Seats", "7 Seats", "Push Start", "Sunroof"], tag: "Enquire Now",  },
  { name: "Tempo Traveller", type: "Group Vehicle", seats: 12, img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=500&q=80", features: ["AC", "12–16 Seats", "Push-Back Seats", "Music System"], tag: "Enquire Now",  },
  { name: "Fortuner / Scorpio", type: "Luxury SUV", seats: 7, img: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=500&q=80", features: ["Premium AC", "7 Seats", "Leather Seats", "4WD"], tag: "Enquire Now",  },
  { name: "Mini Bus", type: "Large Group", seats: 20, img: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=500&q=80", features: ["AC", "20–26 Seats", "Luggage Space", "PA System"], tag: "Enquire Now",  },
];

const TESTIMONIALS = [
  { name: "Priya Venkataraman", location: "Chennai", rating: 5, text: "Sri Ram Tours arranged our family trip to Ooty flawlessly. The driver was polite, punctual, and very knowledgeable about routes. The Innova was spotlessly clean. Will definitely book again!", avatar: "PV", platform: "Google" },
  { name: "Rajesh Kumar", location: "Bangalore", rating: 5, text: "Used their airport transfer service multiple times. Always on time, never a hassle. The driver tracks flights independently — I've never had to worry about missing a pickup.", avatar: "RK", platform: "Google" },
  { name: "Deepa & Suresh Iyer", location: "Coimbatore", rating: 5, text: "Our Tirupati pilgrimage was so smoothly organised. The team handled everything from dharamshala booking to TTD darshan tickets. Felt like we had a personal travel manager!", avatar: "DS", platform: "Facebook" },
  { name: "Mohammed Farhan", location: "Chennai", rating: 5, text: "Corporate travel has never been easier. Sri Ram manages all our employee travel with prompt service and clean vehicles. Monthly billing makes accounting effortless.", avatar: "MF", platform: "Google" },
  { name: "Kavitha Rajan", location: "Madurai", rating: 5, text: "The Kerala backwaters package was simply magical. Perfect itinerary, great houseboat, and our driver Murugan was wonderful. Best family vacation we've ever had!", avatar: "KR", platform: "Google" },
  { name: "Arjun Sharma", location: "Hyderabad", rating: 5, text: "Booked a Tempo Traveller for our office team outing to Mahabalipuram. Everything was perfect — from the vehicle condition to the driver's local knowledge. Highly recommended!", avatar: "AS", platform: "Facebook" },
];

const GALLERY_ITEMS = [
  { src: img1, alt: "Sri Ram Tours 1" },
  { src: img2, alt: "Sri Ram Tours 2" },
  { src: img3, alt: "Sri Ram Tours 3" },
  { src: img4, alt: "Sri Ram Tours 4" },
  { src: img5, alt: "Sri Ram Tours 5" },
  { src: img6, alt: "Sri Ram Tours 6" },
  { src: img7, alt: "Sri Ram Tours 7" },
  { src: img8, alt: "Sri Ram Tours 8" },
];

const WHY_US = [
  { icon: "🏆", title: "6+ Years Experience", desc: "Trusted by thousands of families and corporates since 2018." },
  { icon: "👨‍✈️", title: "Verified Drivers", desc: "Background-checked, trained, and courteous professional drivers." },
  { icon: "🛡️", title: "Safe & Insured", desc: "All vehicles fully insured. Your safety is our top priority." },
  { icon: "📱", title: "24/7 Support", desc: "Round-the-clock customer support via WhatsApp and phone." },
  { icon: "💰", title: "Transparent Pricing", desc: "What we quote is what you pay. No hidden charges, ever." },
  { icon: "🚘", title: "Well-Maintained Fleet", desc: "Regularly serviced, sanitised vehicles for maximum comfort." },
];

const FAQS = [
  { q: "How do I book a cab with Sri Ram Tours?", a: "You can book via WhatsApp, phone call, or the enquiry form on this page. Share your pickup location, destination, date, and time — we'll confirm within minutes." },
  { q: "Is advance booking required?", a: "For local rides, same-day booking is usually fine. For outstation trips, packages, or Tempo Travellers, we recommend booking at least 24–48 hours in advance to ensure vehicle availability." },
  { q: "Are your prices inclusive of tolls and parking?", a: "Our quoted fares cover the vehicle and driver. Toll charges, parking fees, and inter-state permit fees (if applicable) are billed at actuals and added to the final invoice." },
  { q: "Do you provide GST invoices for corporate clients?", a: "Yes. We issue GST-compliant tax invoices for all corporate bookings. Monthly billing with a detailed trip report is also available for registered corporate accounts." },
  { q: "What vehicles are available for airport transfers?", a: "We offer Sedan (Dzire/Etios), Innova Crysta, and Fortuner for airport transfers depending on group size and preference. All vehicles are GPS-tracked and AC-equipped." },
  { q: "Can I hire a cab for multiple days?", a: "Absolutely. We offer multi-day package rentals with or without a night halt. The driver's bata (allowance), fuel, and toll details are included in your trip quote." },
  { q: "What if my flight is delayed?", a: "Our drivers monitor flight status independently. There is no extra waiting charge for flight delays up to 60 minutes. We will always be there when you land." },
  { q: "Do you cover destinations outside Karnataka?", a: "Yes! We operate across all of South India — Karnataka, Tamil Nadu, Kerala, Andhra Pradesh, and Telangana. North India destinations are also available for special tour packages." },
];

const POPULAR_ROUTES = [
  { from: "Bangalore", to: "Mysore", km: 150, sedan: "₹1,800", innova: "₹2,400", time: "3 hrs" },
  { from: "Bangalore", to: "Ooty", km: 270, sedan: "₹3,240", innova: "₹4,320", time: "6 hrs" },
  { from: "Bangalore", to: "Tirupati", km: 290, sedan: "₹3,480", innova: "₹4,640", time: "5.5 hrs" },
  { from: "Bangalore", to: "Chennai", km: 345, sedan: "₹4,140", innova: "₹5,520", time: "6 hrs" },
  { from: "Bangalore", to: "Kodaikanal", km: 460, sedan: "₹5,520", innova: "₹7,360", time: "9 hrs" },
  { from: "Bangalore", to: "Coorg", km: 250, sedan: "₹3,000", innova: "₹4,000", time: "5 hrs" },
  { from: "Bangalore", to: "Pondicherry", km: 310, sedan: "₹3,720", innova: "₹4,960", time: "6 hrs" },
  { from: "Bangalore", to: "Goa", km: 600, sedan: "₹7,200", innova: "₹9,600", time: "11 hrs" },
];

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function openWhatsApp(msg = "") {
  const text = msg || "Hi Sri Ram Tours! I'd like to book a trip. Please share more details.";
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
}

function StarRating({ count = 5, size = 16 }) {
  return (
    <div style={{ display: "flex", gap: 2 }}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} style={{ color: "#f59e0b", fontSize: size }}>★</span>
      ))}
    </div>
  );
}

function InquiryModal({ open, onClose, packageName = "" }) {
  const [form, setForm] = useState({ name: "", phone: "", email: "", date: "", passengers: "2", msg: packageName ? `Enquiry about: ${packageName}` : "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (packageName) setForm(f => ({ ...f, msg: `Enquiry about: ${packageName}` }));
  }, [packageName]);

  if (!open) return null;

  function handleSubmit(e) {
    e.preventDefault();
    const text = `New Inquiry from Website!\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nDate: ${form.date}\nPassengers: ${form.passengers}\nMessage: ${form.msg}`;
    openWhatsApp(text);
    setSubmitted(true);
  }

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: 20, padding: "36px 32px", maxWidth: 500, width: "100%", position: "relative", maxHeight: "90vh", overflowY: "auto" }}>
        <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, border: "none", background: "rgba(241,245,249,1)", width: 32, height: 32, borderRadius: "50%", fontSize: 18, cursor: "pointer", color: "#64748b", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
        {submitted ? (
          <div style={{ textAlign: "center", padding: "24px 0" }}>
            <div style={{ fontSize: 56 }}>✅</div>
            <h3 style={{ color: "#1e3a5f", margin: "12px 0 8px" }}>Inquiry Sent!</h3>
            <p style={{ color: "#64748b" }}>We've opened WhatsApp with your details. Our team will respond within minutes.</p>
            <button onClick={onClose} style={{ ...btnPrimary, width: "auto", padding: "10px 28px", marginTop: 16 }}>Close</button>
          </div>
        ) : (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: "linear-gradient(135deg, #f97316, #ea580c)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>🗺️</div>
              <div>
                <h2 style={{ color: "#1e3a5f", fontSize: 20, fontWeight: 700 }}>Book Your Journey</h2>
                <p style={{ color: "#64748b", fontSize: 13 }}>We'll respond within minutes via WhatsApp</p>
              </div>
            </div>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <input required placeholder="Your Name *" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} style={inputStyle} />
                <input required placeholder="Phone Number *" type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} style={inputStyle} />
              </div>
              <input placeholder="Email Address (optional)" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} style={inputStyle} />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <input type="date" value={form.date} min={new Date().toISOString().split("T")[0]} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} style={inputStyle} />
                <select value={form.passengers} onChange={e => setForm(f => ({ ...f, passengers: e.target.value }))} style={inputStyle}>
                  {[1,2,3,4,5,6,"7+","10+","15+","20+"].map(n => <option key={n} value={n}>{n} Passengers</option>)}
                </select>
              </div>
              <textarea rows={3} placeholder="Message / Package or destination" value={form.msg} onChange={e => setForm(f => ({ ...f, msg: e.target.value }))} style={{ ...inputStyle, resize: "none" }} />
              <button type="submit" style={btnPrimary}>
                📲 Send Inquiry via WhatsApp
              </button>
              <p style={{ color: "#94a3b8", fontSize: 12, textAlign: "center" }}>By submitting, you agree to be contacted via WhatsApp.</p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

function ContactForm({ onSubmit }) {
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", msg: "" });
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const text = `Website Inquiry:\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nService: ${form.service}\nMessage: ${form.msg}`;
    onSubmit(text);
    setSent(true);
  }

  if (sent) return (
    <div style={{ textAlign: "center", padding: "24px 0" }}>
      <div style={{ fontSize: 48 }}>🎉</div>
      <h4 style={{ color: "#1e3a5f", margin: "12px 0 8px" }}>Message Sent!</h4>
      <p style={{ color: "#64748b", fontSize: 14 }}>WhatsApp opened with your details. We'll respond shortly!</p>
      <button onClick={() => setSent(false)} style={{ ...btnPrimary, width: "auto", padding: "10px 24px", marginTop: 16, fontSize: 14 }}>Send Another</button>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <input required placeholder="Your Name *" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} style={inputStyle} />
      <input required placeholder="Phone Number *" type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} style={inputStyle} />
      <input placeholder="Email Address" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} style={inputStyle} />
      <select value={form.service} onChange={e => setForm(f => ({ ...f, service: e.target.value }))} style={inputStyle}>
        <option value="">Select Service</option>
        {SERVICES.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
      </select>
      <textarea rows={3} placeholder="Your Message or Requirements" value={form.msg} onChange={e => setForm(f => ({ ...f, msg: e.target.value }))} style={{ ...inputStyle, resize: "none" }} />
      <button type="submit" style={btnPrimary}>📲 Send via WhatsApp</button>
    </form>
  );
}

// ─── FARE ESTIMATOR COMPONENT ───
function FareEstimator({ onBook }) {
  const [trip, setTrip] = useState("outstation");
  const [vehicle, setVehicle] = useState("sedan");
  const [km, setKm] = useState(150);
  const [days, setDays] = useState(1);

  const rates = { sedan: 12, innova: 16, premium: 19, tempo: 22, fortuner: 24, minibus: 30 };
  const names = { sedan: "Sedan (Dzire/Etios)", innova: "Innova Crysta", premium: "Innova Premium", tempo: "Tempo Traveller", fortuner: "Fortuner/Scorpio", minibus: "Mini Bus" };
  const minFares = { sedan: 399, innova: 599, premium: 799, tempo: 1499, fortuner: 999, minibus: 2999 };

  const rate = rates[vehicle];
  const base = km * rate;
  const driverAllowance = trip === "outstation" ? days * 300 : 0;
  const total = Math.max(base + driverAllowance, minFares[vehicle]);
  const perKm = rate;

  return (
    <div style={{ background: "#fff", borderRadius: 20, padding: "32px 28px", boxShadow: "0 8px 40px rgba(0,0,0,0.10)" }}>
      <div style={{ display: "flex", gap: 8, marginBottom: 24, background: "#f1f5f9", borderRadius: 10, padding: 4 }}>
        {["outstation", "local", "airport"].map(t => (
          <button key={t} onClick={() => setTrip(t)} style={{ flex: 1, padding: "8px 0", border: "none", borderRadius: 8, background: trip === t ? "#1e3a5f" : "transparent", color: trip === t ? "#fff" : "#64748b", fontWeight: 600, fontSize: 13, cursor: "pointer", transition: "all 0.2s", textTransform: "capitalize" }}>
            {t === "outstation" ? "🛣️ Outstation" : t === "local" ? "🏙️ Local" : "✈️ Airport"}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <div>
          <label style={{ fontSize: 12, fontWeight: 600, color: "#64748b", display: "block", marginBottom: 6 }}>VEHICLE TYPE</label>
          <select value={vehicle} onChange={e => setVehicle(e.target.value)} style={{ ...inputStyle, width: "100%" }}>
            {Object.entries(names).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>
        <div>
          <label style={{ fontSize: 12, fontWeight: 600, color: "#64748b", display: "block", marginBottom: 6 }}>
            DISTANCE: {km} km
          </label>
          <input type="range" min={10} max={800} step={10} value={km} onChange={e => setKm(Number(e.target.value))}
            style={{ width: "100%", accentColor: "#f97316", marginTop: 10 }} />
        </div>
      </div>

      {trip === "outstation" && (
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 12, fontWeight: 600, color: "#64748b", display: "block", marginBottom: 6 }}>NUMBER OF DAYS: {days}</label>
          <input type="range" min={1} max={7} step={1} value={days} onChange={e => setDays(Number(e.target.value))}
            style={{ width: "100%", accentColor: "#f97316" }} />
        </div>
      )}

      <div style={{ background: "linear-gradient(135deg, #0f2448, #1e3a5f)", borderRadius: 14, padding: "20px 24px", color: "#fff", marginBottom: 16 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 11, marginBottom: 4 }}>RATE</div>
            <div style={{ fontWeight: 700, fontSize: 18 }}>₹{perKm}/km</div>
          </div>
          {trip === "outstation" && (
            <div style={{ textAlign: "center" }}>
              <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 11, marginBottom: 4 }}>DRIVER BATA</div>
              <div style={{ fontWeight: 700, fontSize: 18 }}>₹{driverAllowance}</div>
            </div>
          )}
          <div style={{ textAlign: "center", gridColumn: trip !== "outstation" ? "2 / span 2" : "auto" }}>
            <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 11, marginBottom: 4 }}>EST. TOTAL</div>
            <div style={{ fontWeight: 800, fontSize: 28, color: "#f97316" }}>₹{total.toLocaleString("en-IN")}</div>
          </div>
        </div>
        <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 8, padding: "8px 12px", fontSize: 12, color: "rgba(255,255,255,0.65)", textAlign: "center" }}>
          * Estimate only. Tolls, parking & permits billed at actuals. Final quote shared via WhatsApp.
        </div>
      </div>

      <button onClick={() => onBook(`Fare Estimate: ${names[vehicle]}, ${km}km, ${days} day(s) — Est. ₹${total.toLocaleString("en-IN")}`)} style={btnPrimary}>
        📲 Get Exact Quote on WhatsApp
      </button>
    </div>
  );
}

const inputStyle = {
  padding: "12px 14px",
  border: "1.5px solid #e2e8f0",
  borderRadius: 8,
  fontSize: 14,
  outline: "none",
  fontFamily: "inherit",
  color: "#ffffff",
  background: "rgba(255,255,255,0.10)",
  width: "100%",
  transition: "all 0.3s ease",
};
const btnPrimary = { padding: "13px 28px", background: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)", color: "#fff", border: "none", borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: "pointer", width: "100%", marginTop: 4, letterSpacing: 0.3 };
const btnSecondary = { padding: "12px 28px", background: "transparent", color: "#1e3a5f", border: "2px solid #1e3a5f", borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: "pointer", letterSpacing: 0.3 };
const btnWhatsApp = { padding: "13px 28px", background: "linear-gradient(135deg, #25d366 0%, #128c7e 100%)", color: "#fff", border: "none", borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 };

// ─── LIVE CHAT WIDGET ───
function LiveChatWidget() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [messages, setMessages] = useState([
    { from: "bot", text: "👋 Hi there! I'm the Sri Ram Tours assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");

  const quickReplies = [
    "I want to book a cab",
    "Show me tour packages",
    "Airport transfer rates",
    "Check fleet & pricing",
  ];

  function sendMessage(text) {
    const userMsg = text || input;
    if (!userMsg.trim()) return;
    setMessages(m => [...m, { from: "user", text: userMsg }]);
    setInput("");
    setTimeout(() => {
      let reply = "I'll connect you with our team right away. Please click the WhatsApp button below!";
      if (/book|cab|ride/i.test(userMsg)) reply = "Great! To book a cab, just share your pickup location, destination, date & time. Click WhatsApp below and our team will confirm within minutes! 🚗";
      else if (/package|tour|trip/i.test(userMsg)) reply = "We have amazing packages — Ooty, Kodaikanal, Tirupati, Kerala and more! Prices start from ₹2,499. Shall I open the packages section for you?";
      else if (/airport/i.test(userMsg)) reply = "Airport transfers start from ₹799. We track your flight and are always on time! Sedan, Innova or Fortuner — your choice. Want a quote?";
      else if (/price|rate|cost|fare/i.test(userMsg)) reply = "Our fares are fully transparent — Sedan from ₹12/km, Innova from ₹16/km. No hidden charges! Want to use our Fare Estimator?";
      setMessages(m => [...m, { from: "bot", text: reply }]);
    }, 800);
  }

  return (
    <div style={{ position: "fixed", bottom: 100, right: 28, zIndex: 800 }}>
      {open && (
        <div style={{ position: "absolute", bottom: 70, right: 0, width: 320, background: "#fff", borderRadius: 20, boxShadow: "0 8px 40px rgba(0,0,0,0.2)", overflow: "hidden" }}>
          <div style={{ background: "linear-gradient(135deg, #1e3a5f, #0f2448)", padding: "16px 20px", display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg, #f97316, #ea580c)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🚗</div>
            <div>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>Sri Ram Tours Support</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 8, height: 8, background: "#25d366", borderRadius: "50%" }} />
                <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}>Online • Replies in minutes</span>
              </div>
            </div>
            <button onClick={() => setOpen(false)} style={{ marginLeft: "auto", background: "none", border: "none", color: "#fff", fontSize: 20, cursor: "pointer" }}>✕</button>
          </div>

          <div style={{ height: 240, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 10, background: "#f8fafc" }}>
            {messages.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: m.from === "user" ? "flex-end" : "flex-start" }}>
                <div style={{ maxWidth: "80%", background: m.from === "user" ? "linear-gradient(135deg, #f97316, #ea580c)" : "#fff", color: m.from === "user" ? "#fff" : "#1e293b", padding: "10px 14px", borderRadius: m.from === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px", fontSize: 13, lineHeight: 1.5, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div style={{ padding: "8px 12px", borderTop: "1px solid #e2e8f0", display: "flex", flexWrap: "wrap", gap: 6, background: "#fff" }}>
            {quickReplies.map(r => (
              <button key={r} onClick={() => sendMessage(r)} style={{ padding: "4px 10px", background: "#f0f6ff", color: "#1e3a5f", border: "1px solid #dbeafe", borderRadius: 20, fontSize: 11, cursor: "pointer", fontWeight: 500 }}>{r}</button>
            ))}
          </div>

          <div style={{ padding: "12px 16px", background: "#fff", borderTop: "1px solid #f1f5f9", display: "flex", gap: 8 }}>
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendMessage()} placeholder="Type a message..." style={{ ...inputStyle, flex: 1, padding: "8px 12px", fontSize: 13 }} />
            <button onClick={() => sendMessage()} style={{ padding: "8px 14px", background: "linear-gradient(135deg, #f97316, #ea580c)", border: "none", borderRadius: 8, color: "#fff", cursor: "pointer", fontSize: 16 }}>➤</button>
          </div>

          <div style={{ padding: "10px 16px", background: "#f8fafc", borderTop: "1px solid #e2e8f0", textAlign: "center" }}>
            <button onClick={() => openWhatsApp()} style={{ ...btnWhatsApp, justifyContent: "center", fontSize: 13, padding: "10px 16px", borderRadius: 8 }}>
              💬 Continue on WhatsApp
            </button>
          </div>
        </div>
      )}

      <button onClick={() => setOpen(!open)} style={{ width: 52, height: 52, borderRadius: "50%", background: "linear-gradient(135deg, #1e3a5f, #0f2448)", border: "3px solid #fff", cursor: "pointer", fontSize: 22, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 16px rgba(30,58,95,0.4)" }}>
        {open ? "✕" : "💬"}
      </button>
    </div>
  );
}

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState("");
  const [galleryItem, setGalleryItem] = useState(null);
  const [faqOpen, setFaqOpen] = useState(null);
  const [activeTab, setActiveTab] = useState("packages");
  const [routeFilter, setRouteFilter] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function openModal(pkg = "") {
    setSelectedPackage(pkg);
    setModalOpen(true);
  }

  const sectionStyle = (bg = "#fff") => ({ background: bg, padding: "80px 0" });

  const filteredRoutes = POPULAR_ROUTES.filter(r =>
    r.to.toLowerCase().includes(routeFilter.toLowerCase()) ||
    r.from.toLowerCase().includes(routeFilter.toLowerCase())
  );

  return (
    <div style={{ fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif", color: "#1e293b", overflowX: "hidden" }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        body { font-family: 'Plus Jakarta Sans', sans-serif; }
        .display-font { font-family: 'Playfair Display', Georgia, serif; }
        .container { max-width: 1160px; margin: 0 auto; padding: 0 20px; }
        .section-title { font-size: clamp(28px, 4vw, 40px); font-weight: 700; color: #1e3a5f; line-height: 1.2; }
        .section-subtitle { font-size: 16px; color: #64748b; margin-top: 10px; max-width: 560px; line-height: 1.7; }
        .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; }
        .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px; }
        .grid-4 { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; }
        .card { background: #fff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08); transition: transform 0.3s, box-shadow 0.3s; }
        .card:hover { transform: translateY(-6px); box-shadow: 0 12px 40px rgba(0,0,0,0.14); }
        .badge { display: inline-block; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; }
        .fade-in { animation: fadeInUp 0.6s ease both; }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .hero-gradient { background: linear-gradient(135deg, #0f2448 0%, #1e3a5f 40%, #1a4d7c 70%, #0f3460 100%); }
        input:focus, textarea:focus, select:focus { border-color: #f97316 !important; box-shadow: 0 0 0 3px rgba(249,115,22,0.15); }
        input[type="range"] { height: 6px; border-radius: 3px; }
        .ticker-wrap { overflow: hidden; width: 100%; background: linear-gradient(135deg, #f97316, #ea580c); }
        .ticker { display: flex; animation: ticker 30s linear infinite; white-space: nowrap; }
        @keyframes ticker { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @media (max-width: 768px) {
          .grid-2, .grid-3, .grid-4 { grid-template-columns: 1fr; }
          .hero-buttons { flex-direction: column !important; }
          .hide-mobile { display: none !important; }
          .about-grid { grid-template-columns: 1fr !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
          .fare-grid { grid-template-columns: 1fr !important; }
          .nav-links { display: none; }
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>

      {/* ─── ANNOUNCEMENT TICKER ─── */}
      <div className="ticker-wrap" style={{ padding: "8px 0" }}>
        <div className="ticker">
          {[..."🚗 Enquire Now & Get Trip Detailes  ✈️ Airport Transfers  🛣️ Outstation Trips  📞 24/7 Support: +91 9108994156   💬 WhatsApp Us Anytime  🚗 Enquire Now & Get Trip Detailes   ✈️ Airport Transfers   🛣️ Outstation Trips   📞 24/7 Support: +91 9108994156   💬 WhatsApp Us Anytime"].join("")}
          <span style={{ color: "#fff", fontSize: 13, fontWeight: 600, padding: "0 40px" }}>🚗 Enquire Now & Get Trip Detailes &nbsp;&nbsp; ✈️ Airport Transfers &nbsp;&nbsp; 🛣️ Outstation Trips &nbsp;&nbsp; 🏔️ Ooty Package &nbsp;&nbsp; 📞 24/7 Support: +91 9108994156 &nbsp;&nbsp; 💬 WhatsApp Us Anytime &nbsp;&nbsp;</span>
          <span style={{ color: "#fff", fontSize: 13, fontWeight: 600, padding: "0 40px" }}>🚗 Enquire Now & Get Trip Detailes &nbsp;&nbsp; ✈️ Airport Transfers &nbsp;&nbsp; 🛣️ Outstation Trips &nbsp;&nbsp; 🏔️ Ooty Package &nbsp;&nbsp; 📞 24/7 Support: +91 9108994156 &nbsp;&nbsp; 💬 WhatsApp Us Anytime &nbsp;&nbsp;</span>
        </div>
      </div>

      {/* ─── STICKY NAV ─── */}
      <nav style={{
        position: "sticky", top: 0, left: 0, right: 0, zIndex: 900,
        background: "rgba(15,36,72,0.97)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        padding: "0 20px",
      }}>
        <div style={{ maxWidth: 1160, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 66 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <img
  src={logo}
  alt="Sri Ram Tours & Travels"
  style={{
    height: "50px",
    width: "50px",
    objectFit: "contain"
  }}
/>
            <div>
              <div className="display-font" style={{ color: "#fff", fontSize: 18, fontWeight: 700, lineHeight: 1.1 }}>Sri Ram</div>
              <div style={{ color: "#f97316", fontSize: 11, fontWeight: 600, letterSpacing: 2 }}>TOURS & TRAVELS</div>
            </div>
          </div>

          <div className="nav-links" style={{ display: "flex", gap: 20, alignItems: "center" }}>
            {NAV_LINKS.map(l => (
              <a key={l.id} href={`#${l.id}`} onClick={e => { e.preventDefault(); scrollTo(l.id); setNavOpen(false); }}
                style={{ color: "#fff", textDecoration: "none", fontSize: 13, fontWeight: 500, opacity: 0.85, transition: "opacity 0.2s" }}
                onMouseEnter={e => e.target.style.opacity = 1} onMouseLeave={e => e.target.style.opacity = 0.85}>
                {l.label}
              </a>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <a href={`tel:${PHONE_NUMBER}`} className="hide-mobile" style={{ color: "rgba(255,255,255,0.8)", textDecoration: "none", fontSize: 13 }}>📞 +91 9108994156</a>
            <button onClick={() => openModal()} className="hide-mobile" style={{ ...btnPrimary, padding: "9px 20px", width: "auto", marginTop: 0, fontSize: 13, borderRadius: 8 }}>Enquire Now</button>
            <button onClick={() => setNavOpen(!navOpen)} style={{ background: "none", border: "none", color: "#fff", fontSize: 24, cursor: "pointer", display: "none" }} className="show-mobile-btn">☰</button>
          </div>
        </div>
        {navOpen && (
          <div style={{ background: "#0f2448", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 14, borderTop: "1px solid rgba(255,255,255,0.1)" }}>
            {NAV_LINKS.map(l => (
              <a key={l.id} href={`#${l.id}`} onClick={e => { e.preventDefault(); scrollTo(l.id); setNavOpen(false); }} style={{ color: "#fff", textDecoration: "none", fontSize: 16, fontWeight: 500 }}>{l.label}</a>
            ))}
            <button onClick={() => { openModal(); setNavOpen(false); }} style={{ ...btnPrimary, marginTop: 8 }}>📲 Plan Your Journey</button>
          </div>
        )}
      </nav>

      {/* ─── HERO ─── */}
      <section id="home" className="hero-gradient" style={{ minHeight: "92vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", padding: "60px 0 40px" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1400&q=80')", backgroundSize: "cover", backgroundPosition: "center", opacity: 0.15 }} />
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 70% 50%, rgba(249,115,22,0.12) 0%, transparent 60%)" }} />

        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 60, alignItems: "center" }}>
            <div>
              <div className="fade-in" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(249,115,22,0.15)", border: "1px solid rgba(249,115,22,0.4)", borderRadius: 24, padding: "6px 16px", marginBottom: 24 }}>
                <StarRating count={5} size={13} />
                <span style={{ color: "#fb923c", fontSize: 13, fontWeight: 600 }}>Trusted by Hundreds of Happy Customers</span>
              </div>
              <h1 className="display-font fade-in" style={{ color: "#fff", fontSize: "clamp(36px, 5vw, 62px)", lineHeight: 1.1, marginBottom: 20, animationDelay: "0.1s" }}>
                Your Trusted <span style={{ color: "#f97316" }}>Travel Partner</span> Airport Transfers • Outstation Trips • Bangalore City Rides
              </h1>
              <p className="fade-in" style={{ color: "rgba(255,255,255,0.72)", fontSize: 17, lineHeight: 1.8, marginBottom: 32, animationDelay: "0.2s" }}>
                Book reliable Airport Transfers, Bangalore City Rides,
Outstation Cabs and Holiday Tours with Sri Ram Tours & Travels,
Professional drivers, clean vehicles and 24×7 customer support,
Operating since 2018.
              </p>
              <div className="fade-in hero-buttons" style={{ display: "flex", gap: 12, flexWrap: "wrap", animationDelay: "0.3s" }}>
                <button onClick={() => openModal()} style={{ ...btnPrimary, width: "auto", padding: "14px 32px", fontSize: 15, borderRadius: 12, marginTop: 0 }}>🗺️ Plan Your Journey</button>
                <button onClick={() => openWhatsApp()} style={{ ...btnWhatsApp, padding: "14px 28px", fontSize: 15, borderRadius: 12 }}>💬 WhatsApp Us</button>
                <a href={`tel:${PHONE_NUMBER}`} style={{ padding: "14px 24px", fontSize: 15, borderRadius: 12, color: "#fff", border: "2px solid rgba(255,255,255,0.35)", textDecoration: "none", fontWeight: 600 }}>📞 Call Now</a>
              </div>

              <div className="fade-in" style={{ display: "flex", gap: 32, marginTop: 40, animationDelay: "0.4s" }}>
                {[["50K+", "Happy Travellers"], ["6+", "Years"], ["500+", "Packages"], ["24/7", "Support"]].map(([num, label]) => (
                  <div key={label}>
                    <div className="display-font" style={{ color: "#f97316", fontSize: 28, fontWeight: 700 }}>{num}</div>
                    <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, marginTop: 2 }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Booking Card */}
            <div className="fade-in" style={{ animationDelay: "0.3s" }}>
              <div style={{ background: "rgba(255,255,255,0.07)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 20, padding: "28px 24px" }}>
                <h3 style={{ color: "#fff", fontWeight: 700, fontSize: 18, marginBottom: 4 }}>Quick Booking</h3>
                <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, marginBottom: 20 }}>Fill in your details, we'll call back in minutes.</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <input
  placeholder="Enter Your Name"
  id="hero-name"
  style={{
    ...inputStyle,
    background: "rgba(255,255,255,0.10)",
    border: "1.5px solid rgba(255,255,255,0.2)",
    color: "#ffffff",
  }}
/>
<input
  type="tel"
  placeholder="Enter Mobile Number"
  id="hero-phone"
  style={{
    ...inputStyle,
    background: "rgba(255,255,255,0.10)",
    border: "1.5px solid rgba(255,255,255,0.2)",
    color: "#ffffff",
  }}
/>
                 <select style={{ ...inputStyle, background: "rgba(255,255,255,0.1)", border: "1.5px solid rgba(255,255,255,0.2)", color: "#fff" }} id="hero-service">
                    <option value="" disabled>
  Select Service
</option>
                    {SERVICES.map((s) => (
  <option
    key={s.title}
    value={s.title}
    style={{
      background: "#ffffff",
      color: "#1e293b",
    }}
  >
    {s.title}
  </option>
))}
                  </select>
                  <button onClick={() => {
                    const n = document.getElementById("hero-name")?.value;
                    const p = document.getElementById("hero-phone")?.value;
                    const s = document.getElementById("hero-service")?.value;
                    if (n && p) openWhatsApp(`Quick Booking Request!\nName: ${n}\nPhone: ${p}\nService: ${s || "Not specified"}`);
                    else openModal();
                  }} style={{ ...btnPrimary, marginTop: 4 }}>📲 Request Callback</button>
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
                  {["Airport Transfer", "Outstation Trips", "City Rides", "Temple Tours", "Corporate Travel", "Tour Packages"].map(tag => (
                    <span key={tag} onClick={() => openModal(tag)} style={{ background: "rgba(249,115,22,0.2)", color: "#fb923c", borderRadius: 20, padding: "4px 12px", fontSize: 11, fontWeight: 600, cursor: "pointer" }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

 {/* ─── TRUST BAR ─── */}
<section
  style={{
    background: "#ffffff",
    borderBottom: "1px solid #e2e8f0",
    padding: "24px 0",
  }}
>
  <div className="container">
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "20px",
        alignItems: "center",
      }}
    >
      {[
        {
          icon: "⭐",
          title: "19+ Google Reviews",
          sub: "Rated 5.0 by happy customers",
          link: "YOUR_GOOGLE_REVIEW_LINK",
        },
        {
          icon: "🛡️",
          title: "Verified Drivers",
          sub: "Professional & experienced chauffeurs",
        },
        {
          icon: "🚖",
          title: "Clean Vehicles",
          sub: "Well-maintained & sanitized fleet",
        },
        {
          icon: "💳",
          title: "Easy Payments",
          sub: "UPI, Cash & Bank Transfer accepted",
        },
        {
          icon: "📞",
          title: "24×7 Customer Support",
          sub: "Always ready to assist you",
        },
      ].map((item) => (
        <div
          key={item.title}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            background: "#fff",
            padding: "14px 18px",
            borderRadius: "12px",
            border: "1px solid #e2e8f0",
            transition: "0.3s",
            cursor: item.link ? "pointer" : "default",
            boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
          }}
          onClick={() => {
            if (item.link) window.open(item.link, "_blank");
          }}
        >
          <div
            style={{
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              background: "#fff7ed",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              flexShrink: 0,
            }}
          >
            {item.icon}
          </div>

          <div>
            <div
              style={{
                fontWeight: 700,
                fontSize: "15px",
                color: "#1e3a5f",
                marginBottom: "4px",
              }}
            >
              {item.title}
            </div>

            <div
              style={{
                fontSize: "13px",
                color: "#64748b",
                lineHeight: "1.5",
              }}
            >
              {item.sub}
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* ─── ABOUT ─── */}
      <section id="about" style={sectionStyle("#fff")}>
        <div className="container">
          <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
            <div>
              <div style={{ color: "#f97316", fontWeight: 600, fontSize: 13, letterSpacing: 2, marginBottom: 12 }}>ABOUT SRI RAM TOURS</div>
              <h2 className="section-title display-font" style={{ marginBottom: 20 }}>Driving Dreams Since 2018</h2>
              <p style={{ color: "#64748b", lineHeight: 1.8, marginBottom: 16 }}>Sri Ram Tours & Travels was founded with a single vision: to make travel truly enjoyable, safe, and affordable for every family. Over 6 years, we've grown from a small cab service into one of Bengaluru's most trusted travel agencies.</p>
              <p style={{ color: "#64748b", lineHeight: 1.8, marginBottom: 28 }}>From weekend getaways to cross-country corporate trips, we handle every journey with dedication and care. Our well-trained drivers, modern fleet, and responsive support team ensure you travel with complete peace of mind.</p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 32 }}>
                {[["🎯", "Our Mission", "To provide safe, comfortable, and affordable travel experiences that create lifelong memories."],
                  ["👁️", "Our Vision", "To be South India's most trusted travel partner, known for reliability and exceptional service."]].map(([icon, title, desc]) => (
                  <div key={title} style={{ background: "#f8fafc", borderRadius: 12, padding: "16px" }}>
                    <div style={{ fontSize: 24, marginBottom: 8 }}>{icon}</div>
                    <div style={{ fontWeight: 700, color: "#1e3a5f", marginBottom: 6, fontSize: 15 }}>{title}</div>
                    <div style={{ color: "#64748b", fontSize: 13, lineHeight: 1.6 }}>{desc}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", gap: 40, marginBottom: 32 }}>
                {[["200+", "Vehicles in Fleet"], ["15+", "States Covered"], ["98%", "On-Time Rate"]].map(([n, l]) => (
                  <div key={l}>
                    <div className="display-font" style={{ color: "#f97316", fontSize: 30, fontWeight: 700 }}>{n}</div>
                    <div style={{ color: "#64748b", fontSize: 13 }}>{l}</div>
                  </div>
                ))}
              </div>

              <button onClick={() => openModal()} style={{ ...btnPrimary, width: "auto", padding: "13px 32px" }}>Plan Your Journey</button>
            </div>

            <div style={{ position: "relative" }}>
              <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=700&q=80" alt="Travel" style={{ width: "100%", borderRadius: 20, objectFit: "cover", height: 460, boxShadow: "0 20px 60px rgba(0,0,0,0.18)" }} />
              <div style={{ position: "absolute", bottom: -20, left: -20, background: "#1e3a5f", color: "#fff", borderRadius: 16, padding: "20px 24px", boxShadow: "0 8px 32px rgba(30,58,95,0.4)" }}>
                <div className="display-font" style={{ fontSize: 36, color: "#f97316", fontWeight: 700 }}>6+</div>
                <div style={{ fontSize: 14 }}>Years of Excellence</div>
              </div>
              <div style={{ position: "absolute", top: 20, right: -16, background: "#f97316", color: "#fff", borderRadius: 12, padding: "12px 18px", boxShadow: "0 8px 24px rgba(249,115,22,0.4)" }}>
                <div style={{ fontSize: 12, fontWeight: 600 }}>⭐ 4.9 / 5 Rating</div>
                <div style={{ fontSize: 11, opacity: 0.9 }}>1,200+ Google Reviews</div>
              </div>
              <div style={{ position: "absolute", top: "50%", left: -24, transform: "translateY(-50%)", background: "#fff", borderRadius: 12, padding: "12px 16px", boxShadow: "0 4px 20px rgba(0,0,0,0.12)" }}>
                <div style={{ fontSize: 12, color: "#64748b" }}>Happy Travellers</div>
                <div style={{ display: "flex", gap: -6, marginTop: 4 }}>
                  {["#f97316", "#1e3a5f", "#25d366", "#2563eb"].map((c, i) => (
                    <div key={i} style={{ width: 28, height: 28, borderRadius: "50%", background: c, border: "2px solid #fff", marginLeft: i > 0 ? -8 : 0, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 10, fontWeight: 700 }}>
                      {["P", "R", "K", "+"][i]}
                    </div>
                  ))}
                </div>
                <div style={{ fontWeight: 700, color: "#1e3a5f", fontSize: 16, marginTop: 4 }}>50,000+</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHY US ─── */}
      <section style={sectionStyle("#f0f6ff")}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div style={{ color: "#f97316", fontWeight: 600, fontSize: 13, letterSpacing: 2, marginBottom: 10 }}>WHY CHOOSE US</div>
            <h2 className="section-title display-font" style={{ marginBottom: 12 }}>The Sri Ram Difference</h2>
            <p className="section-subtitle" style={{ margin: "0 auto" }}>We don't just move people — we create experiences that make every journey worth remembering.</p>
          </div>
          <div className="grid-3">
            {WHY_US.map((item) => (
              <div key={item.title} className="card" style={{ padding: "28px 24px" }}>
                <div style={{ fontSize: 40, marginBottom: 16 }}>{item.icon}</div>
                <h3 style={{ color: "#1e3a5f", fontWeight: 700, fontSize: 18, marginBottom: 8 }}>{item.title}</h3>
                <p style={{ color: "#64748b", fontSize: 14, lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section id="services" style={sectionStyle("#fff")}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div style={{ color: "#f97316", fontWeight: 600, fontSize: 13, letterSpacing: 2, marginBottom: 10 }}>OUR SERVICES</div>
            <h2 className="section-title display-font" style={{ marginBottom: 12 }}>Everything You Need to Travel</h2>
            <p className="section-subtitle" style={{ margin: "0 auto" }}>Whether it's a 5-km city ride or a 500-km cross-state journey, we've got the perfect vehicle and plan for you.</p>
          </div>
          <div className="grid-3">
            {SERVICES.map((s) => (
              <div key={s.title} className="card" style={{ padding: "28px 24px", cursor: "pointer", border: "1.5px solid transparent", transition: "all 0.3s" }}
                onClick={() => openModal(s.title)}
                onMouseEnter={e => e.currentTarget.style.border = "1.5px solid #f97316"}
                onMouseLeave={e => e.currentTarget.style.border = "1.5px solid transparent"}>
                <div style={{ fontSize: 44, marginBottom: 16 }}>{s.icon}</div>
                <h3 style={{ color: "#1e3a5f", fontWeight: 700, fontSize: 18, marginBottom: 8 }}>{s.title}</h3>
                <p style={{ color: "#64748b", fontSize: 14, lineHeight: 1.7, marginBottom: 14 }}>{s.desc}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ background: "#fff7ed", color: "#f97316", borderRadius: 6, padding: "4px 10px", fontSize: 12, fontWeight: 700, border: "1px solid #fed7aa" }}>{s.price}</span>
                  <span style={{ color: "#f97316", fontWeight: 600, fontSize: 13 }}>Enquire →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PACKAGES ─── */}
      <section id="packages" style={sectionStyle("#f8fafc")}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div style={{ color: "#f97316", fontWeight: 600, fontSize: 13, letterSpacing: 2, marginBottom: 10 }}>TOUR PACKAGES</div>
            <h2 className="section-title display-font" style={{ marginBottom: 12 }}>Curated Journeys, Unbeatable Value</h2>
            <p className="section-subtitle" style={{ margin: "0 auto" }}>Carefully crafted packages combining the best destinations, accommodation, and transport at transparent pricing.</p>
          </div>
          <div className="grid-3">
            {PACKAGES.map((pkg) => (
              <div key={pkg.name} className="card" style={{ position: "relative" }}>
                <div style={{ position: "relative", overflow: "hidden", height: 210 }}>
                  <img src={pkg.img} alt={pkg.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s" }}
                    onMouseEnter={e => e.target.style.transform = "scale(1.07)"}
                    onMouseLeave={e => e.target.style.transform = "scale(1)"} />
                  <div style={{ position: "absolute", top: 12, left: 12 }}>
                    <span className="badge" style={{ background: "#f97316", color: "#fff", fontSize: 11 }}>{pkg.tag}</span>
                  </div>
                  <div style={{ position: "absolute", bottom: 12, right: 12, background: "rgba(0,0,0,0.65)", backdropFilter: "blur(8px)", borderRadius: 8, padding: "4px 10px", color: "#fff", fontSize: 12 }}>
                    🕐 {pkg.duration}
                  </div>
                </div>
                <div style={{ padding: "20px 20px 24px" }}>
                  <h3 style={{ color: "#1e3a5f", fontWeight: 700, fontSize: 20, marginBottom: 10 }}>{pkg.name}</h3>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
                    {pkg.highlights.map(h => <span key={h} style={{ background: "#f0f6ff", color: "#1e3a5f", borderRadius: 6, padding: "3px 10px", fontSize: 11, fontWeight: 500 }}>{h}</span>)}
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 18 }}>
                    {pkg.includes.map(h => <span key={h} style={{ color: "#16a34a", fontSize: 12 }}>✓ {h}</span>)}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
                    <div>
                      <div style={{ fontSize: 12, color: "#94a3b8", textDecoration: "line-through" }}>{pkg.originalPrice}</div>
                      <div className="display-font" style={{ fontSize: 26, color: "#f97316", fontWeight: 700 }}>{pkg.price}<span style={{ fontSize: 12, color: "#64748b", fontWeight: 400, fontFamily: "inherit" }}>/person</span></div>
                    </div>
                    <button onClick={() => openModal(`${pkg.name} Package`)} style={{ ...btnPrimary, width: "auto", padding: "10px 18px", fontSize: 13, marginTop: 0 }}>Enquire Now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <p style={{ color: "#64748b", marginBottom: 16 }}>Don't see what you're looking for? We craft 100% custom packages.</p>
            <button onClick={() => openModal("Custom Package")} style={{ ...btnSecondary, padding: "13px 32px" }}>✏️ Request a Custom Package</button>
          </div>
        </div>
      </section>

      {/* ─── FLEET ─── */}
      <section id="fleet" style={sectionStyle("#fff")}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div style={{ color: "#f97316", fontWeight: 600, fontSize: 13, letterSpacing: 2, marginBottom: 10 }}>OUR FLEET</div>
            <h2 className="section-title display-font" style={{ marginBottom: 12 }}>Modern, Clean & Comfortable Vehicles</h2>
            <p className="section-subtitle" style={{ margin: "0 auto" }}>Every vehicle is regularly maintained, sanitised, and driven by experienced, verified professionals.</p>
          </div>
          <div className="grid-3">
            {FLEET.map((v) => (
              <div key={v.name} className="card">
                <div style={{ position: "relative", overflow: "hidden", height: 180 }}>
                  <img src={v.img} alt={v.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s" }}
                    onMouseEnter={e => e.target.style.transform = "scale(1.07)"}
                    onMouseLeave={e => e.target.style.transform = "scale(1)"} />
                  <div style={{ position: "absolute", top: 12, left: 12 }}>
                    <span className="badge" style={{ background: "#1e3a5f", color: "#fff", fontSize: 11 }}>{v.type}</span>
                  </div>
                  <div style={{ position: "absolute", top: 12, right: 12, background: "#f97316", color: "#fff", borderRadius: 8, padding: "4px 10px", fontSize: 13, fontWeight: 700 }}>{v.price}</div>
                </div>
                <div style={{ padding: "20px 20px 22px" }}>
                  <h3 style={{ color: "#1e3a5f", fontWeight: 700, fontSize: 17, marginBottom: 4 }}>{v.name}</h3>
                  <div style={{ color: "#64748b", fontSize: 13, marginBottom: 12 }}>👥 Up to {v.seats} passengers · {v.minFare}</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
                    {v.features.map(f => <span key={f} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 6, padding: "3px 10px", fontSize: 11, color: "#475569" }}>✓ {f}</span>)}
                  </div>
                  <button onClick={() => openModal(`${v.name} Rental`)} style={{ ...btnPrimary, padding: "10px 0", fontSize: 13, marginTop: 0 }}>Book This Vehicle</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── GALLERY ─── */}
      <section id="gallery" style={sectionStyle("#f8fafc")}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div style={{ color: "#f97316", fontWeight: 600, fontSize: 13, letterSpacing: 2, marginBottom: 10 }}>GALLERY</div>
            <h2 className="section-title display-font" style={{ marginBottom: 12 }}>Moments from Our Journeys</h2>
            <p className="section-subtitle" style={{ margin: "0 auto" }}>A glimpse into the beautiful destinations and happy travellers that make Sri Ram Tours what it is.</p>
          </div>
          <div style={{
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: 16
}}>
            {GALLERY_ITEMS.map((img, i) => (
              <div key={i} style={{ position: "relative", overflow: "hidden", borderRadius: 14, cursor: "pointer", aspectRatio: "4/4" }}
                onClick={() => setGalleryItem(img)}>
                <img src={img.src} alt={img.alt} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s" }}
                  onMouseEnter={e => { e.target.style.transform = "scale(1.08)"; e.target.nextSibling.style.opacity = 1; }}
                  onMouseLeave={e => { e.target.style.transform = "scale(1)"; e.target.nextSibling.style.opacity = 0; }} />
                <div style={{ position: "absolute", inset: 0, background: "rgba(30,58,95,0.5)", display: "flex", alignItems: "center", justifyContent: "center", opacity: 0, transition: "opacity 0.3s" }}>
                  <span style={{ color: "#fff", fontSize: 32 }}>🔍</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {galleryItem && (
        <div onClick={() => setGalleryItem(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <button onClick={() => setGalleryItem(null)} style={{ position: "absolute", top: 20, right: 20, background: "rgba(255,255,255,0.1)", border: "none", color: "#fff", fontSize: 28, cursor: "pointer", width: 44, height: 44, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
          <img src={galleryItem.src} alt={galleryItem.alt} style={{ maxWidth: "90vw", maxHeight: "85vh", borderRadius: 12, objectFit: "contain" }} />
        </div>
      )}

      {/* ─── TESTIMONIALS ─── */}
      <section id="testimonials" style={sectionStyle("#fff")}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div style={{ color: "#f97316", fontWeight: 600, fontSize: 13, letterSpacing: 2, marginBottom: 10 }}>TESTIMONIALS</div>
            <h2 className="section-title display-font" style={{ marginBottom: 12 }}>What Our Travellers Say</h2>
            <p className="section-subtitle" style={{ margin: "0 auto" }}>Over 50,000 happy journeys and counting.</p>
            <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 20, flexWrap: "wrap" }}>
              {[["⭐ 4.9/5", "Google Rating", "#4285f4"], ["👍 4.8/5", "Facebook Rating", "#1877f2"], ["1,200+", "Reviews", "#f97316"]].map(([n, l, c]) => (
                <div key={l} style={{ textAlign: "center" }}>
                  <div style={{ fontWeight: 800, fontSize: 22, color: c }}>{n}</div>
                  <div style={{ fontSize: 12, color: "#94a3b8" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid-3">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="card" style={{ padding: "28px 24px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <StarRating count={t.rating} />
                  <span style={{ background: t.platform === "Google" ? "#4285f420" : "#1877f220", color: t.platform === "Google" ? "#4285f4" : "#1877f2", borderRadius: 6, padding: "2px 8px", fontSize: 11, fontWeight: 600 }}>{t.platform}</span>
                </div>
                <p style={{ color: "#475569", fontSize: 14, lineHeight: 1.8, marginBottom: 20, fontStyle: "italic" }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12, borderTop: "1px solid #f1f5f9", paddingTop: 16 }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg, #1e3a5f, #2563eb)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 15 }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 700, color: "#1e3a5f", fontSize: 15 }}>{t.name}</div>
                    <div style={{ color: "#94a3b8", fontSize: 13 }}>📍 {t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section id="faq" style={sectionStyle("#f0f6ff")}>
        <div className="container">
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 52 }}>
              <div style={{ color: "#f97316", fontWeight: 600, fontSize: 13, letterSpacing: 2, marginBottom: 10 }}>FAQ</div>
              <h2 className="section-title display-font" style={{ marginBottom: 12 }}>Frequently Asked Questions</h2>
              <p className="section-subtitle" style={{ margin: "0 auto" }}>Everything you need to know before you book your trip with us.</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {FAQS.map((faq, i) => (
                <div key={i} style={{ background: "#fff", borderRadius: 14, overflow: "hidden", border: faqOpen === i ? "1.5px solid #f97316" : "1.5px solid #e2e8f0", transition: "all 0.3s" }}>
                  <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 22px", background: "none", border: "none", cursor: "pointer", textAlign: "left", gap: 16 }}>
                    <span style={{ fontWeight: 600, color: "#1e3a5f", fontSize: 15 }}>{faq.q}</span>
                    <span style={{ color: "#f97316", fontSize: 20, flexShrink: 0, transition: "transform 0.3s", transform: faqOpen === i ? "rotate(45deg)" : "rotate(0)" }}>+</span>
                  </button>
                  {faqOpen === i && (
                    <div style={{ padding: "0 22px 18px", color: "#64748b", fontSize: 14, lineHeight: 1.8, borderTop: "1px solid #f1f5f9" }}>
                      <div style={{ paddingTop: 14 }}>{faq.a}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: 32 }}>
              <p style={{ color: "#64748b", marginBottom: 16 }}>Still have questions? We're happy to help!</p>
              <button onClick={() => openWhatsApp("I have a question about Sri Ram Tours")} style={{ ...btnWhatsApp, width: "auto", padding: "13px 32px", margin: "0 auto", justifyContent: "center" }}>
                💬 Ask on WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section style={{ background: "linear-gradient(135deg, #1e3a5f 0%, #0f2448 100%)", padding: "72px 20px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1400&q=80')", backgroundSize: "cover", backgroundPosition: "center", opacity: 0.1 }} />
        <div style={{ position: "relative", maxWidth: 680, margin: "0 auto" }}>
          <div style={{ display: "inline-block", background: "rgba(249,115,22,0.2)", border: "1px solid rgba(249,115,22,0.4)", borderRadius: 24, padding: "6px 16px", marginBottom: 20 }}>
            <span style={{ color: "#fb923c", fontSize: 13, fontWeight: 600 }}>🎁 First Trip Offer: 10% off with code NEWTRIP10</span>
          </div>
          <h2 className="display-font" style={{ color: "#fff", fontSize: "clamp(28px, 4vw, 44px)", marginBottom: 16 }}>Ready to Start Your Next Adventure?</h2>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 17, lineHeight: 1.7, marginBottom: 36 }}>Contact us today for a free quote. Whether it's a family vacation, corporate event, or a quick airport transfer — we're just one message away.</p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => openModal()} style={{ ...btnPrimary, width: "auto", padding: "15px 36px", fontSize: 16, borderRadius: 12 }}>🗺️ Plan Your Journey</button>
            <button onClick={() => openWhatsApp()} style={{ ...btnWhatsApp, padding: "15px 32px", fontSize: 16, borderRadius: 12 }}>💬 WhatsApp Us</button>
          </div>
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section id="contact" style={sectionStyle("#f8fafc")}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div style={{ color: "#f97316", fontWeight: 600, fontSize: 13, letterSpacing: 2, marginBottom: 10 }}>CONTACT US</div>
            <h2 className="section-title display-font" style={{ marginBottom: 12 }}>We're Here When You Need Us</h2>
            <p className="section-subtitle" style={{ margin: "0 auto" }}>Reach out through any channel — we respond within minutes, 24 hours a day, 7 days a week.</p>
          </div>

          <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "start" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { icon: "📞", title: "Call Us", content: PHONE_NUMBER, sub: "Available 24/7", action: () => window.open(`tel:${PHONE_NUMBER}`) },
                { icon: "💬", title: "WhatsApp", content: "Chat with us instantly", sub: "Fastest response", action: () => openWhatsApp() },
                { icon: "📧", title: "Email", content: EMAIL, sub: "For formal enquiries", action: () => window.open(`mailto:${EMAIL}`) },
                { icon: "📍", title: "Office Address", content: ADDRESS, sub: "Visit us in person" },
              ].map(item => (
                <div key={item.title} className="card" style={{ padding: "20px 22px", display: "flex", gap: 16, alignItems: "flex-start", cursor: item.action ? "pointer" : "default" }}
                  onClick={item.action}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: "#f0f6ff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{item.icon}</div>
                  <div>
                    <div style={{ fontWeight: 700, color: "#1e3a5f", marginBottom: 2, fontSize: 15 }}>{item.title}</div>
                    <div style={{ color: "#475569", fontSize: 14, marginBottom: 2 }}>{item.content}</div>
                    <div style={{ color: "#94a3b8", fontSize: 12 }}>{item.sub}</div>
                  </div>
                </div>
              ))}

              <div style={{ display: "flex", gap: 12, marginTop: 4 }}>
                <button onClick={() => openWhatsApp()} style={{ ...btnWhatsApp, flex: 1, justifyContent: "center" }}>💬 WhatsApp Now</button>
                <a href={`tel:${PHONE_NUMBER}`} style={{ ...btnPrimary, flex: 1, textAlign: "center", textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "center", marginTop: 0 }}>📞 Call Now</a>
              </div>
            </div>

            <div className="card" style={{ padding: "32px 28px" }}>
              <h3 style={{ color: "#1e3a5f", fontWeight: 700, fontSize: 20, marginBottom: 6 }}>Send an Inquiry</h3>
              <p style={{ color: "#94a3b8", fontSize: 13, marginBottom: 20 }}>We'll connect you on WhatsApp immediately.</p>
              <ContactForm onSubmit={openWhatsApp} />
            </div>
          </div>

          {/* Map embed */}
          <div style={{ marginTop: 40, borderRadius: 16, overflow: "hidden" }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.994239!2d77.6588!3d12.8457!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDUwJzQ0LjUiTiA3N8KwMzknMzEuNyJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
              width="100%"
              height="300"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              title="Sri Ram Tours Location"
            />
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer style={{ background: "#0f2448", color: "#fff", padding: "60px 20px 28px" }}>
        <div className="container">
          <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 48 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <img
  src={logo}
  alt="Sri Ram Tours & Travels"
  style={{
    height: "50px",
    width: "50px",
    objectFit: "contain"
  }}
/>
                <div>
                  <div className="display-font" style={{ fontSize: 20, fontWeight: 700 }}>Sri Ram</div>
                  <div style={{ color: "#f97316", fontSize: 11, letterSpacing: 2 }}>TOURS & TRAVELS</div>
                </div>
              </div>
              <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, lineHeight: 1.8, maxWidth: 280, marginBottom: 20 }}>Your trusted travel partner since 2018. Making every journey safe, comfortable, and memorable across South India.</p>
              <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
                {[["📘", "Facebook"], ["📸", "Instagram"], ["🐦", "Twitter"], ["▶️", "YouTube"]].map(([icon, name]) => (
                  <div key={name} title={name} style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 16 }}>{icon}</div>
                ))}
              </div>
              <div style={{ background: "rgba(255,255,255,0.07)", borderRadius: 10, padding: "12px 16px", display: "inline-flex", gap: 8, alignItems: "center" }}>
                <span style={{ fontSize: 20 }}>⭐</span>
                <div>
                  <div style={{ color: "#fff", fontSize: 13, fontWeight: 700 }}>4.9/5 Rating</div>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 11 }}>Based on 1,200+ reviews</div>
                </div>
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 700, marginBottom: 16, color: "#f97316" }}>Quick Links</div>
              {NAV_LINKS.map(l => <div key={l.id} onClick={() => scrollTo(l.id)} style={{ color: "rgba(255,255,255,0.65)", fontSize: 14, marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#fff"} onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.65)"}>{l.label}</div>)}
            </div>
            <div>
              <div style={{ fontWeight: 700, marginBottom: 16, color: "#f97316" }}>Services</div>
              {["Airport Transfer", "Outstation Trips", "Tempo Traveller", "Corporate Travel", "Pilgrimage Tours", "Custom Packages"].map(s => (
                <div key={s} style={{ color: "rgba(255,255,255,0.65)", fontSize: 14, marginBottom: 10, cursor: "pointer" }} onClick={() => openModal(s)}>{s}</div>
              ))}
            </div>
            <div>
              <div style={{ fontWeight: 700, marginBottom: 16, color: "#f97316" }}>Contact</div>
              {[[" 📞", PHONE_NUMBER], ["💬", "WhatsApp Support"], ["📧", EMAIL], ["📍", "Electronic City, Bengaluru"]].map(([icon, text]) => (
                <div key={text} style={{ color: "rgba(255,255,255,0.65)", fontSize: 13, marginBottom: 12, display: "flex", gap: 8, lineHeight: 1.5 }}>
                  <span style={{ flexShrink: 0 }}>{icon}</span><span>{text}</span>
                </div>
              ))}
              <div style={{ marginTop: 20 }}>
                <div style={{ fontWeight: 700, marginBottom: 10, color: "#f97316", fontSize: 14 }}>Payment Methods</div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {["UPI", "GPay", "PhonePe", "Card", "Cash"].map(m => (
                    <span key={m} style={{ background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)", borderRadius: 6, padding: "3px 10px", fontSize: 11 }}>{m}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 24, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13 }}>© 2025 Sri Ram Tours & Travels. All rights reserved.</div>
            <div style={{ display: "flex", gap: 20 }}>
              {["Privacy Policy", "Terms of Service", "Refund Policy"].map(p => (
                <span key={p} style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, cursor: "pointer" }}>{p}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* ─── FLOATING WHATSAPP ─── */}
      <button onClick={() => openWhatsApp()} title="Chat on WhatsApp" style={{ position: "fixed", bottom: 28, right: 28, width: 60, height: 60, borderRadius: "50%", background: "linear-gradient(135deg, #25d366, #128c7e)", border: "none", cursor: "pointer", fontSize: 28, zIndex: 800, boxShadow: "0 4px 20px rgba(37,211,102,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        💬
      </button>
      <style>{`@keyframes pulse { 0%,100% { box-shadow: 0 4px 20px rgba(37,211,102,0.5); } 50% { box-shadow: 0 4px 32px rgba(37,211,102,0.8); } }`}</style>

      {/* ─── LIVE CHAT ─── */}
      <LiveChatWidget />

      <InquiryModal open={modalOpen} onClose={() => setModalOpen(false)} packageName={selectedPackage} />
    </div>
  );
}