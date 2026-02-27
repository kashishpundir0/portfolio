import React, { useState } from 'react';
import toast from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", feedback: "" });
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Message Sent Successfully! 🚀");
    setFormData({ name: "", email: "", feedback: "" });
  };

  return (
    <div className="container mx-auto px-6 max-w-3xl">
      <h1 className="text-4xl font-black text-center mb-12">Get In Touch</h1>

      <div className="bg-neutral-900/80 p-10 rounded-[2rem] border border-white/5">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <input
              className="bg-neutral-800/50 border border-white/10 rounded-xl p-4 w-full focus:outline-none focus:border-indigo-500"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <input
              className="bg-neutral-800/50 border border-white/10 rounded-xl p-4 w-full focus:outline-none focus:border-indigo-500"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <textarea
            className="bg-neutral-800/50 border border-white/10 rounded-xl p-4 w-full h-40 focus:outline-none focus:border-indigo-500"
            placeholder="Your Message..."
            value={formData.feedback}
            onChange={(e) => setFormData({ ...formData, feedback: e.target.value })}
          />
          <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 py-4 rounded-xl font-black text-lg transition-all">
            Send Feedback
          </button>
        </form>
      </div>

      <div className="flex justify-center gap-10 mt-12 text-gray-400 font-medium">
        <span>📧 pundirkashish972@gmail.com</span>
        <span>📞 9927906569</span>
      </div>
    </div>
  );
};
export default Contact;