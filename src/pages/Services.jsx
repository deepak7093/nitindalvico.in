import { useState } from 'react'
import { Link } from 'react-router-dom'

function Services() {
  const [selectedFilter, setSelectedFilter] = useState('All')

  const filters = ['All', 'Audit & Assurance', 'Taxation', 'Accounting', 'Company Setup', 'Advisory']

  const services = [
    {
      category: 'Audit & Assurance',
      icon: 'verified_user',
      title: 'Audit & Assurance',
      description: `Statutory Audits: Ensuring regulatory compliance and accurate financial reporting.
Internal Audits: Focused on improving processes and managing risk.
Management Audits: Enhancing operational efficiency and effectiveness.`
    },
    {
      category: 'Taxation',
      icon: 'receipt_long',
      title: 'Taxation',
      description: `Direct & Indirect Tax: Comprehensive services for compliance, planning, and advisory to optimize your tax position.
International Tax & Transfer Pricing: Expert guidance on cross-border transactions and compliance with global standards.`
    },
    {
      category: 'Accounting',
      icon: 'account_balance_wallet',
      title: 'Accounting & Book-keeping',
      description: `Precise maintenance of financial records, preparation of financial statements, and reliable outsourced accounting services to keep your business on track.`
    },
    {
      category: 'Company Setup',
      icon: 'business_center',
      title: 'Company Setup & Regulatory Compliance',
      description: `Streamlined services for incorporation of companies and LLPs, various business registrations, and ensuring full compliance under the Companies Act, including ROC filings.`
    },
    {
      category: 'Advisory',
      icon: 'query_stats',
      title: 'Advisory & Consultancy',
      description: `Strategic advisory services including costing, management accounting, business valuation, and insightful advice to drive growth and profitability.`
    }
  ]

  const filteredServices = selectedFilter === 'All'
    ? services
    : services.filter(service => service.category === selectedFilter)

  return (
    <main className="flex flex-1 justify-center py-5">
      <div className="layout-content-container flex flex-col w-full max-w-5xl flex-1 px-4 md:px-10">
        {/* Hero Section */}
        <div className="w-full @container py-8 sm:py-10 md:py-16">
          <div className="flex flex-col items-center gap-4 sm:gap-6 px-4 text-center">
            <h1 className="text-text-light dark:text-text-dark text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black leading-tight tracking-[-0.033em]">
              Comprehensive Financial & Business Advisory Services
            </h1>
            <h2 className="text-secondary dark:text-gray-300 text-sm sm:text-base md:text-lg font-normal leading-normal max-w-3xl px-4">
              Helping clients achieve compliance and strategic growth through expert financial guidance and tailored business solutions.
            </h2>
          </div>
        </div>

        {/* Services Section */}
        <main>
          <h2 className="text-text-light dark:text-text-dark text-lg sm:text-xl md:text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">
            Our Services
          </h2>
          
          {/* Filter Chips */}
          <div className="flex gap-2 p-3 flex-wrap pr-4 overflow-x-auto">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`flex h-8 sm:h-9 shrink-0 cursor-pointer items-center justify-center gap-x-2 rounded-full pl-3 sm:pl-4 pr-3 sm:pr-4 transition-colors ${
                  selectedFilter === filter
                    ? 'bg-primary/20 dark:bg-primary/30'
                    : 'bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark'
                }`}
              >
                <p
                  className={`text-xs sm:text-sm font-medium leading-normal whitespace-nowrap ${
                    selectedFilter === filter
                      ? 'text-primary dark:text-white font-bold'
                      : 'text-secondary dark:text-gray-300'
                  }`}
                >
                  {filter}
                </p>
              </button>
            ))}
          </div>

          {/* Service Accordions */}
          <div className="flex flex-col p-2 sm:p-4 gap-2 sm:gap-3">
            {filteredServices.map((service, index) => (
              <details
                key={index}
                className="flex flex-col rounded-lg border border-border-light dark:border-border-dark bg-white dark:bg-background-dark px-3 sm:px-[15px] py-2 sm:py-[7px] group"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 sm:gap-6 py-2">
                  <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
                    <span className="material-symbols-outlined text-accent text-xl sm:text-2xl shrink-0">
                      {service.icon}
                    </span>
                    <p className="text-text-light dark:text-text-dark text-sm sm:text-base font-bold leading-normal truncate">
                      {service.title}
                    </p>
                  </div>
                  <div className="text-text-light dark:text-text-dark transition-transform duration-200 group-open:rotate-180 shrink-0">
                    <span className="material-symbols-outlined">expand_more</span>
                  </div>
                </summary>
                <p className="text-secondary dark:text-gray-300 text-xs sm:text-sm font-normal leading-normal pb-2 pl-8 sm:pl-10 whitespace-pre-line">
                  {service.description}
                </p>
              </details>
            ))}
          </div>
        </main>

        {/* CTA Block */}
        <section className="my-8 sm:my-12 md:my-16 mx-4 p-6 sm:p-8 md:p-12 bg-primary/10 dark:bg-primary/20 rounded-xl flex flex-col items-center text-center">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-primary dark:text-white mb-3 sm:mb-4 px-4">
            Partner with Experts for Your Financial Success.
          </h3>
          <p className="text-secondary dark:text-gray-300 mb-6 sm:mb-8 max-w-2xl text-sm sm:text-base px-4">
            Let us handle the complexities of finance and compliance, so you can focus on what you do best—growing your business.
          </p>
          <Link
            to="/contact"
            className="flex w-full sm:w-auto min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 sm:h-12 px-5 sm:px-6 bg-accent text-white text-sm sm:text-base font-bold leading-normal tracking-[0.015em]"
          >
            <span className="truncate">Request a Consultation</span>
          </Link>
        </section>
      </div>
    </main>
  )
}

export default Services

