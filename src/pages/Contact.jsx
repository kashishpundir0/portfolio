import React, { useState } from 'react';
import toast from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", feedback: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return toast.error("Please fill required fields");
    toast.success("Message Sent Successfully! 🚀");
    setFormData({ name: "", email: "", feedback: "" });
  };

  return (
    <div className="container mx-auto px-6 lg:px-20 max-w-3xl">
      <h1 className="text-4xl font-black text-center mb-12 text-white">Get In Touch</h1>

      <div className="bg-neutral-900/80 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/5 shadow-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <input
              className="bg-white/5 border border-white/10 text-white rounded-xl p-4 w-full focus:outline-none focus:border-indigo-500 transition-all"
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <input
              className="bg-white/5 border border-white/10 text-white rounded-xl p-4 w-full focus:outline-none focus:border-indigo-500 transition-all"
              placeholder="Email Address"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <textarea
            className="bg-white/5 border border-white/10 text-white rounded-xl p-4 w-full h-44 focus:outline-none focus:border-indigo-500 transition-all resize-none"
            placeholder="Your Project Idea or Feedback..."
            value={formData.feedback}
            onChange={(e) => setFormData({ ...formData, feedback: e.target.value })}
          />
          <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-xl font-black text-lg transition-all shadow-lg shadow-indigo-600/20">
            Send Message
          </button>
        </form>
      </div>

      <div className="mt-12 flex flex-col items-center gap-4 text-gray-500 font-bold">
        <p>📧 pundirkashish972@gmail.com</p>
        <p>📞 +91 9927906569</p>
      </div>
    </div>
  );
};

export default Contact;