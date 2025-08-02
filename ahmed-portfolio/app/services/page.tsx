import { ProjectModal } from "@/components/project-modal"

export default function ServicesPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* AI Services Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 fade-in">
            AI Services – Submit Your Project
          </h1>
          <p className="text-xl text-gray-600 slide-in-left">Select a category and send your full project details.</p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ProjectModal
              title="AI Agent Submission"
              description="Submit your AI chatbot or voice agent project requirements"
              type="ai-agent"
            />
            <ProjectModal
              title="AI Software Submission"
              description="Custom AI software solutions and integrations"
              type="ai-software"
            />
            <ProjectModal
              title="AI Automation / Workflow Submission"
              description="Automate your business processes with AI-powered workflows"
              type="ai-automation"
            />
          </div>
        </div>
      </section>

      {/* Web Development Services Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Web Development Services</h2>
          <p className="text-xl text-gray-600">Choose the type of website you want and send in your project brief.</p>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ProjectModal
              title="Business Website"
              description="Professional websites for businesses, e-commerce, sports, and marketing"
              type="business"
            />
            <ProjectModal
              title="AI Website"
              description="AI tools on websites (chatbots, voice, APIs)"
              type="ai-website"
            />
            <ProjectModal title="SaaS Project" description="Complete SaaS web application development" type="saas" />
          </div>
        </div>
      </section>

      {/* Pricing Overview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">Pricing Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-4">AI Agents</h3>
              <p className="text-3xl font-bold text-blue-600 mb-4">$200 – $400</p>
              <p className="text-gray-600">Chat & Voice AI solutions</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Websites</h3>
              <p className="text-3xl font-bold text-blue-600 mb-4">$200 – $400</p>
              <p className="text-gray-600">Professional web development</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-4">SaaS Projects</h3>
              <p className="text-3xl font-bold text-blue-600 mb-4">$500+</p>
              <p className="text-gray-600">Complex web applications</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
