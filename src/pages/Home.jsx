import { Link } from 'react-router-dom'

function Home() {
  const services = [
    {
      icon: 'verified',
      title: 'Audit & Assurance',
      description: 'Ensuring accuracy and compliance with thorough, independent financial statement examinations.'
    },
    {
      icon: 'receipt_long',
      title: 'Taxation',
      description: 'Strategic tax planning and compliance to optimize your financial position and minimize liabilities.'
    },
    {
      icon: 'book',
      title: 'Accounting & Book-keeping',
      description: 'Meticulous record-keeping and financial reporting to keep your business running smoothly.'
    },
    {
      icon: 'business_center',
      title: 'Company/Business Setup',
      description: 'Navigating regulatory compliance and setup procedures for a seamless business launch.'
    },
    {
      icon: 'support_agent',
      title: 'Advisory & Consultancy',
      description: 'Providing expert insights and strategic advice to guide your business growth and decisions.'
    }
  ]

  const testimonials = [
    {
      quote: "Their team's expertise in taxation has been invaluable to our business growth. Highly professional and always responsive.",
      author: "Aarav Sharma",
      role: "CEO, Tech Solutions Inc."
    },
    {
      quote: "Nitin Dalvi and Company streamlined our accounting processes, saving us time and money. A truly reliable partner.",
      author: "Priya Mehta",
      role: "Founder, Creative Designs Co."
    }
  ]

  const clientLogos = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAODRHIUA-eRuo7ke-MtDI1CcDm-ibRcQdcyCks9rKJUJ45_rR4J8oHp6Tszod-TfVd7uAFGcM0TF2vpwgek3lTIJMyvvVzA98At8VEmjfpVCufYMfP0NU3x5OPZLIRWbeNjjeoBZIZswkUgU0Tp_aejnxiiyczON4DF_ytJ45Ns3KLO7BSjgDepXUjxYI_z0rBToszViJGt_L15JtTUawjpVu0n-ixiVrL-iZuoMXPti6pV7Q26qgBpfi1ueINvKaeJBTbaUOHwMg",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAPh1GEiqIKsSaJKlSk9Co9rZJYBWxqp77t8tk3ac66iMI_JGshdTycpMgv45BTppT3iSrhdDV27Q5Gy_z0vS9D2OLtMAIlYdaMliC8UcbnpLSVeowSGcdNnXNqtuvmcJ4n9f-ntnULu97gn1Lje0KM5Kjcw6ix-6jHbHXxwiqeDbRxGF8yTBg_3at1kUjUkAZy-7xZLC7x21YZ25xszPx4M9qKS1CFDUylrpCkpf98rVBLoH3k7cgV21okE7J9dOnZRIgLYXT3Uj4",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBqpiW6zVDE3GI2d1nI9nWIPLi2NVRgSAR1ph-hrAt-I_IGnUZsDBsYfz3WaEmJSqNE7nt7wcSQSBic9hF_nT0svs6Awmh7JhApv2fPMxfPSh8DSW58-pUYDyoTI59ayRSCT4totIc3M3QABzlqURfXprmRGdnbe4vxEW-yXu-ptVaWK_qMTXEgKM9DKxQP7hbDbSYN6fuxpbmQK2MJar0zY9iJZgrAvzR7hQ0A8mz9IDYLr3Y3yuouUZ7Afg5tCJX1qbIKO7oXnis",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDurEkjk0cW2jjWa_G849g6D3S1AFpBOKsNO_ZMTVdJSn16TUrRPWAebZqkkLK6oZHUTqw9r5G5Yhl9et1O6ePRLjPGxAodFYPH3_UUBFhVlE1S3vp_apmGxk82VsXZeJCnxHC59-xG1PlW3WyJ5u7KTHyprlZPQmAI-FPTYKK__OTu1dp9Qv8cWHIekQtwEgbIuTNj5q2FIrCfHJpgszPHVyNDDyJmbOGdiy6w6lxXPl7wM0IoQ3nEjX0K1CSFarTfSeyN3ZRMX4w",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCQVKXU4QdTkH7Fz4zSwD9-hbsrzO_WPe-FnadsixqnYYCdp-hP9oGGd-BNZVAJm9y0xd6Jwog2W9SdQS0TbJr_mzMcbaNGv0GzSL6nr0lIf0183hfV8h4gM_2Evq9vO1ZKF67bkZBlpkGTIp25rg2Y5P8FKsEOUowGWDqA1vtMWBRp8TLFkm48kdAc6CimyCebmHHQHsA512JVTt6f9hdttJBGTGJoWfRuPC7NoOki-1OSGBv8l0Z7W7x_HyKMJFovaNxJTNNOef0"
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="w-full @container">
        <div className="p-4">
          <div
            className="flex min-h-[320px] sm:min-h-[400px] md:min-h-[480px] flex-col gap-4 sm:gap-6 bg-cover bg-center bg-no-repeat rounded-lg items-start justify-center text-left px-4 sm:px-6 md:px-10 py-8 sm:py-12"
            style={{
              backgroundImage: `linear-gradient(rgba(10, 35, 66, 0.7) 0%, rgba(10, 35, 66, 0.5) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAkLCvXb9u-oNjQhaGy2u7zZwKi2lmb85e_8x-c3Q8s2iNpNFOf04v2w11F4gXK9u2bAKWwyyBEFUvYZzZVjEa2cyy35uUrPNhvx3ShW0xLjUTx-vYdR6cr5Cclyp-jKEsxgeQfaDWZRLwGBdzefD6I_m-Re8fw0N1Hz5DSECMLmUnznmqqUpt3bpE3TjqhnuxYiZq5nyjsGI12JlY1oc1P7Ot-Ag-8wV_lG9KX-xAqnqT96sx2u7y0-J_HGxKK4x4P0LXY3v8PF7w")`
            }}
          >
            <div className="flex flex-col gap-3 sm:gap-4 max-w-2xl">
              <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black leading-tight tracking-[-0.033em]">
                Navigating Your Financial Future with Confidence
              </h1>
              <h2 className="text-gray-200 text-sm sm:text-base md:text-lg font-normal leading-normal">
                Expert chartered accountancy services providing clarity and strategic guidance to help your business thrive.
              </h2>
            </div>
            <Link
              to="/contact"
              className="flex w-full sm:w-auto min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 sm:h-12 px-4 sm:px-5 bg-primary text-white text-sm sm:text-base font-bold leading-normal tracking-[0.015em] hover:bg-opacity-90 transition-opacity border-2 border-primary hover:bg-transparent hover:text-white mt-2"
            >
              <span className="truncate">Schedule a Consultation</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-light-gray py-8 sm:py-12 md:py-16">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <h2 className="text-primary text-2xl sm:text-3xl font-bold leading-tight tracking-[-0.015em]">
              Our Core Services
            </h2>
            <p className="text-dark-text mt-2 text-sm sm:text-base">
              Comprehensive financial solutions tailored for your success.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="flex flex-col gap-3 sm:gap-4 rounded-lg bg-background-light p-4 sm:p-6 text-center items-center shadow-sm hover:shadow-lg transition-shadow"
              >
                <span className={`material-symbols-outlined text-3xl sm:text-4xl text-secondary`}>
                  {service.icon}
                </span>
                <div>
                  <p className="text-dark-text text-base sm:text-lg font-bold leading-normal">
                    {service.title}
                  </p>
                  <p className="text-gray-600 text-xs sm:text-sm font-normal leading-normal mt-1">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Logos Section */}
      <section className="py-8 sm:py-12 md:py-16">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <h2 className="text-primary text-2xl sm:text-3xl font-bold leading-tight tracking-[-0.015em]">
              Trusted by Leading Businesses
            </h2>
            <p className="text-dark-text mt-2 text-sm sm:text-base">
              We are proud to partner with a diverse range of clients.
            </p>
          </div>
          <div className="relative w-full overflow-hidden">
            <div className="flex w-max animate-marquee">
              {[...clientLogos, ...clientLogos].map((logo, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center flex-shrink-0 w-48 sm:w-64 h-20 sm:h-24"
                >
                  <img
                    alt={`Client logo ${index + 1}`}
                    className="max-h-10 sm:max-h-12 w-auto object-contain px-4"
                    src={logo}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Partner Section */}
      <section className="py-8 sm:py-12 md:py-16">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6">
          <div className="flex flex-col gap-6 sm:gap-8 md:gap-10 @container">
            <div className="text-center">
              <h1 className="text-primary tracking-light text-2xl sm:text-3xl font-bold leading-tight">
                Your Trusted Financial Partner
              </h1>
              <p className="text-dark-text text-sm sm:text-base font-normal leading-normal mt-3 sm:mt-4 max-w-3xl mx-auto px-4">
                We are committed to providing personalized and reliable financial services. Our experienced team works closely with you to understand your unique needs and deliver solutions that drive success.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              <div className="flex flex-1 gap-3 sm:gap-4 rounded-lg border border-gray-200 bg-background-light p-4 sm:p-6 flex-col items-center text-center">
                <div className="text-secondary">
                  <span className="material-symbols-outlined text-3xl sm:text-4xl">workspace_premium</span>
                </div>
                <div className="flex flex-col gap-1">
                  <h2 className="text-dark-text text-base sm:text-lg font-bold leading-tight">
                    Decades of Experience
                  </h2>
                  <p className="text-gray-600 text-xs sm:text-sm font-normal leading-normal">
                    Leveraging extensive industry knowledge to provide insightful and effective financial strategies.
                  </p>
                </div>
              </div>
              <div className="flex flex-1 gap-3 sm:gap-4 rounded-lg border border-gray-200 bg-background-light p-4 sm:p-6 flex-col items-center text-center">
                <div className="text-secondary">
                  <span className="material-symbols-outlined text-3xl sm:text-4xl">groups</span>
                </div>
                <div className="flex flex-col gap-1">
                  <h2 className="text-dark-text text-base sm:text-lg font-bold leading-tight">
                    Client-Centric Approach
                  </h2>
                  <p className="text-gray-600 text-xs sm:text-sm font-normal leading-normal">
                    Your success is our priority. We offer tailored solutions and dedicated support to meet your goals.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-light-gray py-8 sm:py-12 md:py-16">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <h2 className="text-primary text-2xl sm:text-3xl font-bold leading-tight tracking-[-0.015em]">
              What Our Clients Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-background-light p-6 sm:p-8 rounded-lg shadow-sm">
                <p className="text-gray-600 italic text-sm sm:text-base">
                  "{testimonial.quote}"
                </p>
                <div className="mt-4">
                  <p className="font-bold text-dark-text text-sm sm:text-base">{testimonial.author}</p>
                  <p className="text-xs sm:text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Home

