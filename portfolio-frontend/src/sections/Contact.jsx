import { useState } from "react";
import emailjs from "@emailjs/browser";
import Container from "../components/ui/Container";
import SectionHeader from "../components/ui/SectionHeader";
import Reveal from "../components/common/Reveal";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setStatus("Please fill all fields.");
      return;
    }

    try {
      setLoading(true);

      await emailjs.send(
        "service_61dug2u",
        "template_lk7egqh",
        {
          from_name: form.name,
          reply_to: form.email,
          message: form.message,
        },
        "yIB48Kocc4jW_SWb1"
      );

      setStatus("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("Failed to send message. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-10 bg-gradient-to-br from-brand-50 via-brand-100 to-brand-200"
    >
      <Container>
        <SectionHeader
          title="Get In"
          highlight="Touch"
          subtitle="Let’s collaborate and build something impactful together"
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-stretch">
          
          {/* LEFT INFO */}
          <Reveal>
            <div className="relative h-full rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 md:p-10 shadow-sm flex flex-col justify-between">
              
              {/* TOP */}
              <div>
                <h3 className="text-2xl font-semibold text-slate-900">
                  Let’s Work Together
                </h3>

                <p className="mt-2 text-slate-600 leading-relaxed">
                  Whether you have a project in mind, need technical guidance,
                  or want to collaborate — I’m always open to meaningful
                  conversations and long-term partnerships.
                </p>
              </div>

              {/* CONTACT BLOCKS */}
              <div className="mt-2 space-y-5">
                <div className="flex items-center gap-3 sm:gap-4 rounded-xl border border-slate-300 p-2">
                  <div className="shrink-0 p-2 rounded-lg bg-indigo-50 text-indigo-600">
                    <Mail size={20} />
                  </div>
                  <span className="min-w-0 break-all text-sm sm:text-base text-slate-700 font-medium">
                    anjaneyuluravi64@gmail.com
                  </span>
                </div>

                <div className="flex items-center gap-3 sm:gap-4 rounded-xl border border-slate-300 p-2">
                  <div className="shrink-0 p-2 rounded-lg bg-indigo-50 text-indigo-600">
                    <Phone size={20} />
                  </div>
                  <span className="min-w-0 break-words text-sm sm:text-base text-slate-700 font-medium">
                    +91 63019 32501
                  </span>
                </div>

                <div className="flex items-center gap-3 sm:gap-4 rounded-xl border border-slate-300 p-2">
                  <div className="shrink-0 p-2 rounded-lg bg-indigo-50 text-indigo-600">
                    <MapPin size={20} />
                  </div>
                  <span className="min-w-0 break-words text-sm sm:text-base text-slate-700 font-medium">
                    India
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* RIGHT FORM */}
          <Reveal>
            <form
              onSubmit={handleSubmit}
              className="h-full rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 md:p-10 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-5">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={handleChange}
                  className="
                    w-full rounded-xl border border-slate-200
                    px-4 py-3 text-sm
                    focus:outline-none focus:ring-2 focus:ring-indigo-500
                  "
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={form.email}
                  onChange={handleChange}
                  className="
                    w-full rounded-xl border border-slate-200
                    px-4 py-3 text-sm
                    focus:outline-none focus:ring-2 focus:ring-indigo-500
                  "
                />

                <textarea
                  name="message"
                  rows="5"
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={handleChange}
                  className="
                    w-full rounded-xl border border-slate-200
                    px-4 py-3 text-sm resize-none
                    focus:outline-none focus:ring-2 focus:ring-indigo-500
                  "
                />
              </div>

              {/* CTA */}
              <div className="mt-8">
                <button
                  type="submit"
                  disabled={loading}
                  className="
                    w-full rounded-xl
                    bg-indigo-600
                    py-3 text-sm font-semibold text-white
                    transition-all
                    hover:bg-indigo-700
                    disabled:opacity-70
                  "
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>

                {status && (
                  <p className="mt-3 text-sm text-center text-green-600">
                    {status}
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
