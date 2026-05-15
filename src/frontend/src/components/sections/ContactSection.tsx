import GlassCard from "@/components/ui/GlassCard";
import GradientText from "@/components/ui/GradientText";
import { contactInfo } from "@/constants/siteData";
import {
  fadeInLeft,
  fadeInRight,
  fadeInUp,
  staggerContainer,
} from "@/utils/animations";
import { CheckCircle, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";

const contactCards = [
  {
    icon: Mail,
    label: "Email Us",
    value: contactInfo.email,
    href: `mailto:${contactInfo.email}`,
    color: "#6366f1",
  },
  {
    icon: Phone,
    label: "Call Us",
    value: contactInfo.phone,
    href: `tel:${contactInfo.phone.replace(/\D/g, "")}`,
    color: "#8b5cf6",
  },
  {
    icon: MapPin,
    label: "Visit Us",
    value: "San Francisco, CA",
    href: "#",
    color: "#ec4899",
  },
];

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FloatingLabelInputProps {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  required?: boolean;
  multiline?: boolean;
  ocid: string;
}

function FloatingLabelInput({
  id,
  label,
  type = "text",
  value,
  onChange,
  required = false,
  multiline = false,
  ocid,
}: FloatingLabelInputProps) {
  const [focused, setFocused] = useState(false);
  const isFloating = focused || value.length > 0;

  const baseClass =
    "w-full bg-white/5 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-white placeholder-transparent focus:outline-none focus:border-indigo-500/60 focus:bg-white/[0.07] transition-all duration-300 text-sm resize-none";

  return (
    <div className="relative">
      {multiline ? (
        <textarea
          id={id}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          required={required}
          rows={5}
          placeholder={label}
          className={`${baseClass} leading-relaxed`}
          data-ocid={ocid}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          required={required}
          placeholder={label}
          className={baseClass}
          data-ocid={ocid}
        />
      )}
      <label
        htmlFor={id}
        className={`absolute left-4 transition-all duration-300 pointer-events-none ${
          isFloating
            ? "top-2 text-[10px] font-semibold tracking-wider uppercase text-indigo-400"
            : multiline
              ? "top-4 text-sm text-white/40"
              : "top-1/2 -translate-y-1/2 text-sm text-white/40"
        }`}
      >
        {label}
      </label>
      <div
        className={`absolute bottom-0 left-0 h-px bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-500 rounded-b-xl ${
          focused ? "w-full opacity-100" : "w-0 opacity-0"
        }`}
      />
    </div>
  );
}

export default function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Enter a valid email";
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange =
    (field: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1800));
    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-16"
        >
          <motion.p
            variants={fadeInUp}
            className="text-indigo-400 text-sm font-semibold uppercase tracking-[0.2em] mb-4"
          >
            Get In Touch
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6"
          >
            Let&apos;s Build Something <GradientText>Amazing</GradientText>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-white/50 text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Ready to transform your vision into reality? Reach out and
            let&apos;s create something extraordinary together.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* LEFT: Contact info + map */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-6"
          >
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4"
            >
              {contactCards.map((card, i) => (
                <motion.a
                  key={card.label}
                  variants={fadeInUp}
                  href={card.href}
                  className="block group"
                  data-ocid={`contact.info.item.${i + 1}`}
                >
                  <GlassCard hover className="p-5">
                    <div className="flex items-center gap-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                        style={{
                          background: `${card.color}20`,
                          boxShadow: `0 0 20px ${card.color}30`,
                        }}
                      >
                        <card.icon size={20} style={{ color: card.color }} />
                      </div>
                      <div>
                        <p className="text-white/40 text-xs uppercase tracking-wider mb-0.5">
                          {card.label}
                        </p>
                        <p className="text-white font-semibold text-sm">
                          {card.value}
                        </p>
                      </div>
                      <div
                        className="ml-auto w-2 h-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ background: card.color }}
                      />
                    </div>
                  </GlassCard>
                </motion.a>
              ))}
            </motion.div>

            {/* Map placeholder */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <GlassCard className="overflow-hidden">
                <div className="relative h-52">
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(99,102,241,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.08) 1px, transparent 1px)",
                      backgroundSize: "32px 32px",
                    }}
                  />
                  <svg
                    className="absolute inset-0 w-full h-full opacity-10"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <title>Map grid</title>
                    <line
                      x1="0"
                      y1="80"
                      x2="100%"
                      y2="80"
                      stroke="#6366f1"
                      strokeWidth="2"
                    />
                    <line
                      x1="0"
                      y1="140"
                      x2="100%"
                      y2="140"
                      stroke="#8b5cf6"
                      strokeWidth="1"
                    />
                    <line
                      x1="30%"
                      y1="0"
                      x2="30%"
                      y2="100%"
                      stroke="#6366f1"
                      strokeWidth="2"
                    />
                    <line
                      x1="70%"
                      y1="0"
                      x2="70%"
                      y2="100%"
                      stroke="#8b5cf6"
                      strokeWidth="1"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-[0_0_24px_rgba(99,102,241,0.5)]">
                      <MapPin size={20} className="text-white" />
                    </div>
                    <div className="text-center">
                      <p className="text-white font-semibold text-sm">
                        Eterve Technologies HQ
                      </p>
                      <p className="text-white/40 text-xs mt-1">
                        340 Pine Street, Suite 800
                      </p>
                      <p className="text-white/40 text-xs">
                        San Francisco, CA 94104
                      </p>
                    </div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <motion.div
                      className="w-20 h-20 rounded-full border border-indigo-500/30"
                      animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
                      transition={{
                        duration: 2.5,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                      }}
                    />
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>

          {/* RIGHT: Contact form */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <GlassCard glow className="p-8">
              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                  data-ocid="contact.success_state"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                    <CheckCircle size={28} className="text-emerald-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-white/50">
                    Thank you for reaching out. We&apos;ll get back to you
                    within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  noValidate
                >
                  <h3 className="text-xl font-bold text-white mb-6">
                    Send Us a Message
                  </h3>

                  <div>
                    <FloatingLabelInput
                      id="contact-name"
                      label="Your Name"
                      value={formData.name}
                      onChange={handleChange("name")}
                      required
                      ocid="contact.name_input"
                    />
                    {errors.name && (
                      <p
                        className="mt-1.5 text-xs text-pink-400"
                        data-ocid="contact.name.field_error"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <FloatingLabelInput
                      id="contact-email"
                      label="Email Address"
                      type="email"
                      value={formData.email}
                      onChange={handleChange("email")}
                      required
                      ocid="contact.email_input"
                    />
                    {errors.email && (
                      <p
                        className="mt-1.5 text-xs text-pink-400"
                        data-ocid="contact.email.field_error"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <FloatingLabelInput
                      id="contact-subject"
                      label="Subject"
                      value={formData.subject}
                      onChange={handleChange("subject")}
                      required
                      ocid="contact.subject_input"
                    />
                    {errors.subject && (
                      <p
                        className="mt-1.5 text-xs text-pink-400"
                        data-ocid="contact.subject.field_error"
                      >
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <FloatingLabelInput
                      id="contact-message"
                      label="Your Message"
                      value={formData.message}
                      onChange={handleChange("message")}
                      required
                      multiline
                      ocid="contact.message_textarea"
                    />
                    {errors.message && (
                      <p
                        className="mt-1.5 text-xs text-pink-400"
                        data-ocid="contact.message.field_error"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                    whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                    className="w-full relative flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-white text-sm transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden"
                    style={{
                      background:
                        "linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899)",
                      boxShadow: isSubmitting
                        ? "none"
                        : "0 0 30px rgba(99,102,241,0.4)",
                    }}
                    data-ocid="contact.submit_button"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>Sending...</span>
                        <span
                          data-ocid="contact.loading_state"
                          className="sr-only"
                        >
                          Loading
                        </span>
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        <span>Send Message</span>
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
