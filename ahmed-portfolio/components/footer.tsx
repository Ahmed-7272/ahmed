import Link from "next/link"
import { Linkedin, Instagram, ExternalLink } from "lucide-react"

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/ahmed-ur-rehman-02325b361",
    icon: Linkedin,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/ahmed_nova_extention",
    icon: Instagram,
  },
  {
    name: "Fiverr",
    href: "https://www.fiverr.com/s/vv66lpW",
    icon: ExternalLink,
  },
  {
    name: "Upwork",
    href: "https://www.upwork.com/services/product/development-it-a-24-7-ai-voice-agent-with-twilio-vapi-relevance-ai-gpt-1943637173559449587",
    icon: ExternalLink,
  },
]

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-8 md:mb-0">
            <h3 className="text-2xl font-bold mb-2">Ahmed</h3>
            <p className="text-gray-400">AI Agent Engineer & Full-Stack Developer</p>
          </div>

          <div className="flex space-x-6">
            {socialLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-300 transform hover:scale-110"
              >
                <link.icon className="h-6 w-6" />
                <span className="sr-only">{link.name}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>&copy; 2024 Ahmed. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
