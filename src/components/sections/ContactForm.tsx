"use client"

import { useState } from "react"

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    inquiry: "Enterprise Product Inquiry",
    message: "",
  })

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    })

    setLoading(false)

    if (res.ok) {
      setSuccess(true)
      setForm({
        name: "",
        email: "",
        inquiry: "Enterprise Product Inquiry",
        message: "",
      })
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">

      {/* ===== ROW 1 ===== */}
      <div className="flex gap-6">

        {/* FULL NAME */}
        <div className="w-full">
          <label className="text-[12px] tracking-[1px] text-[#6B7280] uppercase">
            Full Name
          </label>

          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="John Doe"
            className="mt-2 w-full px-5 py-4 rounded-full bg-[#F3F4F6] text-[14px] text-[#111827] placeholder:text-[#9CA3AF] outline-none"
          />
        </div>

        {/* WORK EMAIL */}
        <div className="w-full">
          <label className="text-[12px] tracking-[1px] text-[#6B7280] uppercase">
            Work Email
          </label>

          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="john@company.com"
            className="mt-2 w-full px-5 py-4 rounded-full bg-[#F3F4F6] text-[14px] text-[#111827] placeholder:text-[#9CA3AF] outline-none"
          />
        </div>

      </div>

      {/* ===== INQUIRY ===== */}
      <div className="mt-6">
        <label className="text-[12px] tracking-[1px] text-[#6B7280] uppercase">
          Inquiry Type
        </label>

        <select
          name="inquiry"
          value={form.inquiry}
          onChange={handleChange}
          className="mt-2 w-full px-5 py-4 rounded-full bg-[#F3F4F6] text-[14px] text-[#111827] outline-none"
        >
          <option>Enterprise Product Inquiry</option>
          <option>General Inquiry</option>
          <option>Partnership</option>
        </select>
      </div>

      {/* ===== MESSAGE ===== */}
      <div className="mt-6">
        <label className="text-[12px] tracking-[1px] text-[#6B7280] uppercase">
          Message
        </label>

        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="How can we help?"
          rows={4}
          className="mt-2 w-full px-5 py-4 rounded-[20px] bg-[#F5F6F8] text-[14px] text-[#111827] placeholder:text-[#9CA3AF] outline-none resize-none"
        />
      </div>

      {/* ===== BUTTON ===== */}
      <button
        type="submit"
        disabled={loading}
        className="mt-8 w-full bg-[var(--primary)] text-white py-4 rounded-full text-[16px] font-medium hover:opacity-90 transition"
      >
        {loading ? "Sending..." : "Submit Request"}
      </button>

      {/* ===== SUCCESS ===== */}
      {success && (
        <p className="mt-4 text-green-600 text-sm">
          Message sent successfully ✅
        </p>
      )}

    </form>
  )
}