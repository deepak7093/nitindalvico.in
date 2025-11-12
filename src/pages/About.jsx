import React from 'react'
import { Link } from 'react-router-dom'

function About() {
  const timeline = [
    {
      year: '2004',
      title: 'Firm Foundation',
      description: 'Nitin Dalvi & Company was established with a vision to provide unparalleled financial services.',
      icon: 'flag'
    },
    {
      year: '2010',
      title: 'First Major Expansion',
      description: 'Expanded our service offerings and team to meet growing client demands and complexity.',
      icon: 'trending_up'
    },
    {
      year: '2018',
      title: 'Digital Transformation',
      description: 'Embraced cutting-edge technology to enhance efficiency and client collaboration.',
      icon: 'cloud_upload'
    },
    {
      year: '2024',
      title: 'Celebrating 20 Years',
      description: 'Marking two decades of unwavering commitment to our clients\' financial success.',
      icon: 'celebration'
    }
  ]

  const values = [
    {
      icon: 'verified_user',
      title: 'Integrity',
      description: 'We uphold the highest standards of integrity in all of our actions.'
    },
    {
      icon: 'groups',
      title: 'Client-Centricity',
      description: 'Our clients are at the heart of everything we do. We are dedicated to their success.'
    },
    {
      icon: 'workspace_premium',
      title: 'Expertise',
      description: 'Our team of experts brings a wealth of knowledge and experience.'
    },
    {
      icon: 'lightbulb',
      title: 'Innovation',
      description: 'We leverage technology to provide efficient and forward-thinking solutions.'
    }
  ]

  const team = [
    {
      name: 'Nitin Dalvi',
      role: 'Founder & Managing Partner, CPA',
      description: 'With over 20 years of experience, Nitin specializes in corporate finance and strategic tax planning.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCGhHZ1hzEuy5SQRczsvjkKzFsEDYb9AJOmtKczGvC5vrdYRxC2hQXCLUthkmJijW2D2_XRMC-YWTkvW-VRPK_WYKih_GcOUU1fpTb7J4uIf0kRKtmYJ1LGumnKpi7kHFT8gH7-Ufuy-SzKvCQTNehdOdGR5Guqt2sbYeFk2tKodBYcR7_tNBTxX-IkH2E4Ms9Fsxs1OuiD7wDcuOSv_Z2ky0ccNvVrORruodsebYcf-SjTr3RlL65YIX-p4MQ6cZWFw5aRHhjSm4'
    },
    {
      name: 'Priya Sharma',
      role: 'Partner, Audit & Assurance',
      description: 'Priya leads our audit division, ensuring compliance and financial integrity for our diverse clientele.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDD6bLSILP3vvb8gRlEAmMfMyEhRFEUDFJBgNQlcZ4p92ATFxvgCDbAEchI904Een9-xwP-FWWJnF62sy2K1p2Y7Lr6Fcn95al2Q1s9iPGega2rCkc6AJCfTjXuzgvcnymbBN2RtMQz7clFIjUuoRQDVKGY3ora-s8rFvJTdlZ5RUvouuDqP-PRRTNkdpjSyUkhSU9oBuylu2yW6jJHMHub-eP1I13lZ2fUpQIDO2QENSMqk9lKJ8bJWDLLnRWr3Y7JsXmtDsd6dHI'
    },
    {
      name: 'Rohan Gupta',
      role: 'Senior Associate, Tax Advisory',
      description: 'Rohan is an expert in GST and international taxation, helping clients navigate complex tax landscapes.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDoEhMnJrroGMN-lejOXrOjc2chWDvh78I_uIs2fsPQYguTHkdqUHTgRdqskD0wgqqKTzePlM40cX1npVVG-rs4h_ld-q9ls_d3ydVN6AjeYJqNuQ2hFZMpe9U8j470LUnkL-UwRRDOe92s7njuzD3UtGPm1ESBWjOeDUq5Q-hM7dvYrUaBUBJ8Ia1d_ypiiGkfUkpeKZs10L8oP7bvP4uZ4Ew2R8lHa2z5Itap4t-Nj9LfpYRM7Mg143WDZv21KHwRDTtH9tOPt4U'
    }
  ]

  return (
    <div className="w-full flex justify-center">
      <div className="w-full max-w-6xl px-4 sm:px-6 md:px-8">
        <main className="flex flex-col gap-8 sm:gap-12 md:gap-20 py-8 sm:py-10 md:py-16">
          {/* Hero Section */}
          <div className="w-full @container">
            <div className="@[480px]:p-0">
              <div
                className="flex min-h-[320px] sm:min-h-[400px] md:min-h-[480px] flex-col gap-4 sm:gap-6 md:gap-8 bg-cover bg-center bg-no-repeat @[480px]:rounded-xl items-center justify-center p-4 sm:p-6 text-center"
                style={{
                  backgroundImage: `linear-gradient(rgba(28, 61, 90, 0.7) 0%, rgba(28, 61, 90, 0.5) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAL2WI535xrGkIR8wMvIxA0MmRDA_m8o3U5Gsyo7fjVPNHMlqUYBfnq1cQr9U0O2aCB7FyUvw8EucbTH0OZI8cMUf0yaJwDCNFRb4gQOcscmqn2UPmy-CJhy3YRew5bDII3z9sO4e3LppvTbfgqbe_mmIgkhzt6wpxRT6aE7B3oRN9iZZyHwBPuvJe8ng0xdzWdzV4AFah4vi55eyu7ynDu94qIjdYMNdEujAyxIIMOccwdTfQjtla5ydcbLj5_edJEwpFRiKPuyKw")`
                }}
              >
                <div className="flex flex-col gap-2">
                  <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black leading-tight tracking-tighter">
                    About Nitin Dalvi & Company
                  </h1>
                  <h2 className="text-white text-base sm:text-lg md:text-xl font-normal leading-normal">
                    A Legacy of Trust, A Future of Excellence.
                  </h2>
                </div>
              </div>
            </div>
          </div>

          {/* History Section */}
          <section className="grid md:grid-cols-3 gap-6 sm:gap-8 md:gap-12 items-start">
            <div className="md:col-span-1">
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight tracking-tight text-gray-900 dark:text-white">
                Our Journey
              </h2>
              <p className="mt-2 text-sm sm:text-base text-gray-600 dark:text-gray-400">
                Tracing our path from a humble beginning to a hallmark of excellence in chartered accountancy.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="grid grid-cols-[auto_1fr] gap-x-4">
                {timeline.map((item, index) => (
                  <React.Fragment key={index}>
                    <div className="flex flex-col items-center gap-1">
                      <div className="p-2 bg-primary/20 dark:bg-accent/20 rounded-full text-primary dark:text-accent">
                        <span className="material-symbols-outlined">{item.icon}</span>
                      </div>
                      {index < timeline.length - 1 && (
                        <div className="w-[2px] bg-gray-300 dark:bg-gray-600 h-full"></div>
                      )}
                    </div>
                    <div className={`flex flex-1 flex-col ${index < timeline.length - 1 ? 'pb-6 sm:pb-8' : ''}`}>
                      <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm font-medium">{item.year}</p>
                      <p className="text-gray-900 dark:text-white text-base sm:text-lg font-bold">{item.title}</p>
                      <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">{item.description}</p>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </section>

          {/* Mission & Values Section */}
          <section className="flex flex-col gap-6 sm:gap-8 md:gap-10 py-6 sm:py-8 md:py-10 @container">
            <div className="flex flex-col gap-3 sm:gap-4 text-center items-center">
              <h2 className="text-gray-900 dark:text-white tracking-tight text-2xl sm:text-3xl font-bold max-w-2xl px-4">
                Our Mission & Values
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base font-normal leading-relaxed max-w-3xl px-4">
                Our mission is to provide exceptional financial and professional services while maintaining the highest levels of integrity and professionalism. We aim to meet the current and future needs of our clients and help them to cultivate long-term success.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 p-0">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="flex flex-1 gap-3 sm:gap-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-background-dark p-4 sm:p-6 flex-col text-center items-center"
                >
                  <div className="text-accent text-3xl sm:text-4xl">
                    <span className="material-symbols-outlined">{value.icon}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-gray-900 dark:text-white text-base sm:text-lg font-bold">{value.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm font-normal">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Team Section */}
          <section className="flex flex-col gap-6 sm:gap-8 md:gap-10 py-6 sm:py-8 md:py-10">
            <div className="flex flex-col gap-3 sm:gap-4 text-center items-center">
              <h2 className="text-gray-900 dark:text-white tracking-tight text-2xl sm:text-3xl font-bold px-4">
                Our Experts
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base font-normal leading-relaxed max-w-2xl px-4">
                Meet the dedicated professionals who drive our firm's success and are committed to yours.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {team.map((member, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center bg-white dark:bg-gray-800 rounded-xl p-6 sm:p-8 border border-gray-200 dark:border-gray-700"
                >
                  <img
                    className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover mb-3 sm:mb-4 border-4 border-accent"
                    alt={`Professional headshot of ${member.name}`}
                    src={member.image}
                  />
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">{member.name}</h3>
                  <p className="text-primary dark:text-accent font-medium text-xs sm:text-sm mb-2">{member.role}</p>
                  <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm mb-4">{member.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <section className="w-full bg-primary dark:bg-gray-800 rounded-xl p-6 sm:p-8 md:p-10 lg:p-16 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 text-center md:text-left">
            <div className="flex flex-col gap-2">
              <h2 className="text-white text-xl sm:text-2xl md:text-3xl font-bold">
                Ready to Partner with a Firm That Values Your Success?
              </h2>
              <p className="text-gray-200 dark:text-gray-300 text-sm sm:text-base">
                Let's discuss how our expertise can help you achieve your financial goals.
              </p>
            </div>
            <Link
              to="/contact"
              className="flex-shrink-0 w-full sm:w-auto min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 sm:h-12 px-5 sm:px-6 bg-accent text-primary text-sm sm:text-base font-bold tracking-wide hover:bg-opacity-90"
            >
              <span className="truncate">Get in Touch</span>
            </Link>
          </section>
        </main>
      </div>
    </div>
  )
}

export default About

