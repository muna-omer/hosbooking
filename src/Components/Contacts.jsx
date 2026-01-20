import React, { useState } from 'react';

const Contacts = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
    honeypot: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Simple validation
  const validate = () => {
    if (!form.name.trim()) return 'Please enter your name.';
    if (!form.email.trim()) return 'Please enter your email.';
    const re = /^\S+@\S+\.\S+$/;
    if (!re.test(form.email)) return 'Please enter a valid email.';
    if (!form.message.trim()) return 'Please enter a message.';
    if (form.honeypot) return 'Bot detected.';
    return '';
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const v = validate();
    if (v) {
      setError(v);
      return;
    }

    setSubmitting(true);
    try {
      // Replace this with your real API call
      await new Promise((r) => setTimeout(r, 900));

      setSuccess(true);
      setForm({ name: '', email: '', message: '', honeypot: '' });
    } catch (err) {
      console.error(err);
      setError('Submission failed. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="w-full max-w-md mx-auto p-8 bg-white rounded-2xl shadow-lg">
        <h3 className="text-xl font-semibold mb-2 text-center text-indigo-600">
          Thanks — we received your message
        </h3>
        <p className="text-sm text-gray-700 text-center">
          We will get back to you shortly.
        </p>
        <div className="flex justify-center">
          <button
            onClick={() => {
              setSuccess(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="mt-6 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-400 transition"
          >
            Send another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto p-8 bg-white rounded-2xl shadow-lg">
      {/* Page Title */}
      <h2 className="text-2xl font-bold mb-6 text-center text-indigo-600">
        Contact Us
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        {/* Honeypot field */}
        <input
          type="text"
          name="honeypot"
          value={form.honeypot}
          onChange={handleChange}
          className="hidden"
          autoComplete="off"
          aria-hidden="true"
        />

        {/* Name */}
        <div>
          <label htmlFor="name" className="sr-only">
            Your Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full px-6 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-200 transition duration-300"
            aria-invalid={!!error && !form.name}
            required
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="sr-only">
            Your Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            className="w-full px-6 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-200 transition duration-300"
            aria-invalid={!!error && !form.email}
            required
          />
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="sr-only">
            Your Message
          </label>
          <textarea
            id="message"
            name="message"
            placeholder="Your Message"
            rows={4}
            value={form.message}
            onChange={handleChange}
            className="w-full px-6 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-200 transition duration-300"
            aria-invalid={!!error && !form.message}
            required
          />
        </div>

        {/* Error */}
        {error && <p className="text-sm text-red-600">{error}</p>}

        {/* Submit Button */}
        <div className="flex justify-center">
          <button
            type="submit"
            disabled={submitting}
            className={`px-8 py-2 rounded-lg shadow-xl text-white bg-indigo-500 hover:bg-indigo-400 transition duration-300 ${
              submitting ? 'opacity-60 cursor-not-allowed' : ''
            }`}
          >
            {submitting ? 'Sending...' : 'Submit'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Contacts;
