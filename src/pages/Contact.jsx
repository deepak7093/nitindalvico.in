import { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    'full-name': '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({
      'full-name': '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    })
  }

  return (
    <main className="flex-grow container mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16 lg:py-24">
      <div className="flex flex-col lg:flex-row gap-8 sm:gap-12 md:gap-16 lg:gap-24">
        {/* Left Column: Info & Map */}
        <div className="w-full lg:w-2/5 flex flex-col gap-8 sm:gap-10 md:gap-12">
          <div className="flex flex-col gap-2 sm:gap-3">
            <h1 className="text-primary dark:text-white text-2xl sm:text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">
              Contact Our Expert Team
            </h1>
            <p className="text-[#333333] dark:text-gray-300 text-sm sm:text-base font-normal leading-normal">
              We're here to help. Reach out for consultations or inquiries, and our expert team will get back to you promptly.
            </p>
          </div>

          {/* Contact Info List */}
          <div className="flex flex-col gap-4 sm:gap-6">
            <div className="flex items-start sm:items-center gap-3 sm:gap-4">
              <div className="text-accent flex items-center justify-center rounded-full bg-primary/10 dark:bg-primary/20 shrink-0 size-10 sm:size-12">
                <span className="material-symbols-outlined text-lg sm:text-xl">location_on</span>
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-primary dark:text-white text-sm sm:text-base font-medium leading-normal line-clamp-1">
                  Office Address
                </p>
                <p className="text-[#333333] dark:text-gray-300 text-xs sm:text-sm font-normal leading-normal line-clamp-2">
                  123 Finance Street, Suite 456, Business Bay, Mumbai, 400001
                </p>
              </div>
            </div>

            <div className="flex items-start sm:items-center gap-3 sm:gap-4">
              <div className="text-accent flex items-center justify-center rounded-full bg-primary/10 dark:bg-primary/20 shrink-0 size-10 sm:size-12">
                <span className="material-symbols-outlined text-lg sm:text-xl">call</span>
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-primary dark:text-white text-sm sm:text-base font-medium leading-normal line-clamp-1">
                  Phone Number
                </p>
                <a
                  className="text-[#333333] dark:text-gray-300 text-xs sm:text-sm font-normal leading-normal line-clamp-2 hover:underline"
                  href="tel:+912212345678"
                >
                  +91 22 1234 5678
                </a>
              </div>
            </div>

            <div className="flex items-start sm:items-center gap-3 sm:gap-4">
              <div className="text-accent flex items-center justify-center rounded-full bg-primary/10 dark:bg-primary/20 shrink-0 size-10 sm:size-12">
                <span className="material-symbols-outlined text-lg sm:text-xl">mail</span>
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-primary dark:text-white text-sm sm:text-base font-medium leading-normal line-clamp-1">
                  Email Address
                </p>
                <a
                  className="text-[#333333] dark:text-gray-300 text-xs sm:text-sm font-normal leading-normal line-clamp-2 hover:underline break-all"
                  href="mailto:inquiries@nitindalvi.com"
                >
                  inquiries@nitindalvi.com
                </a>
              </div>
            </div>
          </div>

          {/* Embedded Map */}
          <div className="w-full h-64 sm:h-80 rounded-xl overflow-hidden shadow-sm">
            <iframe
              allowFullScreen
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.745558117976!2d72.8310006153926!3d19.030958987114093!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ce825b42d25d%3A0x1d3f3f5f5f5f5f5f!2sMumbai%2C%20Maharashtra%2C%20India!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
              title="Office location map for Nitin Dalvi and Company"
            />
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="w-full lg:w-3/5">
          <div className="bg-[#F4F7F6] dark:bg-gray-800/50 p-6 sm:p-8 md:p-12 rounded-xl shadow-lg h-full">
            <h2 className="text-xl sm:text-2xl font-bold text-primary dark:text-white mb-6 sm:mb-8">
              Send Us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  htmlFor="full-name"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="full-name"
                  name="full-name"
                  value={formData['full-name']}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                  className="block w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-primary focus:ring-primary sm:text-sm h-12"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  htmlFor="email"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  className="block w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-primary focus:ring-primary sm:text-sm h-12"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  htmlFor="phone"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  className="block w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-primary focus:ring-primary sm:text-sm h-12"
                  placeholder="+91 000-000-0000"
                />
              </div>
              <div>
                <label
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  htmlFor="subject"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="block w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-primary focus:ring-primary sm:text-sm h-12"
                  placeholder="e.g., Tax Consultation"
                />
              </div>
              <div>
                <label
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  htmlFor="message"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="block w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-primary focus:ring-primary sm:text-sm"
                  placeholder="Please describe your inquiry here..."
                />
              </div>
              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-primary hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Contact

