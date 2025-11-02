import Link from 'next/link'
import { Shield } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                AgunaSolutions
              </span>
            </Link>
            <p className="text-sm text-gray-600">
              Your trusted insurance aggregator for finding the best coverage at competitive rates.
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold mb-4">Insurance Types</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/plans?type=health" className="hover:text-purple-600 transition-colors">
                  Health Insurance
                </Link>
              </li>
              <li>
                <Link href="/plans?type=motor" className="hover:text-purple-600 transition-colors">
                  Motor Insurance
                </Link>
              </li>
              <li>
                <Link href="/plans?type=life" className="hover:text-purple-600 transition-colors">
                  Life Insurance
                </Link>
              </li>
              <li>
                <Link href="/plans?type=travel" className="hover:text-purple-600 transition-colors">
                  Travel Insurance
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/about" className="hover:text-purple-600 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-purple-600 transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-purple-600 transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/privacy" className="hover:text-purple-600 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-purple-600 transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-purple-600 transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-gray-600">
          <p>&copy; {new Date().getFullYear()} AgunaSolutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

