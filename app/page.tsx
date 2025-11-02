'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Shield, Search, TrendingDown, CheckCircle, Settings } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

export default function Home() {
  const { isAdmin } = useAuth()

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 text-white">
        <div className="container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Find the Perfect Insurance Plan
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-purple-100">
              Compare quotes from top providers and save up to 40% on your insurance
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/plans">
                <Button size="lg" variant="secondary" className="text-lg px-8">
                  View All Plans
                </Button>
              </Link>
              <Link href="/compare">
                <Button size="lg" variant="outline" className="text-lg px-8 bg-white/10 hover:bg-white/20 text-white border-white/30">
                  Compare Plans
                </Button>
              </Link>
            </div>
            
            {/* Admin Panel Button - Only visible to admins */}
            {isAdmin && (
              <div className="mt-8 pt-8 border-t border-white/20">
                <Link href="/admin/dashboard">
                  <Button 
                    size="lg" 
                    className="text-lg px-8 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-gray-900 font-semibold shadow-lg"
                  >
                    <Settings className="mr-2 h-5 w-5" />
                    Admin Panel
                  </Button>
                </Link>
                <p className="text-sm text-purple-200 mt-3">
                  Manage quotes, plans, and view analytics
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Why Choose AgunaSolutions?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<Shield className="w-12 h-12 text-purple-600" />}
              title="Trusted Providers"
              description="Only partnered with verified and licensed insurance companies"
            />
            <FeatureCard
              icon={<Search className="w-12 h-12 text-purple-600" />}
              title="Easy Comparison"
              description="Compare multiple plans side-by-side to make informed decisions"
            />
            <FeatureCard
              icon={<TrendingDown className="w-12 h-12 text-purple-600" />}
              title="Best Prices"
              description="Get the most competitive rates and exclusive discounts"
            />
            <FeatureCard
              icon={<CheckCircle className="w-12 h-12 text-purple-600" />}
              title="Quick Process"
              description="Simple application and instant policy approval"
            />
          </div>
        </div>
      </section>

      {/* Insurance Types Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Insurance Types We Offer
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <InsuranceTypeCard title="Health Insurance" link="/plans?type=health" />
            <InsuranceTypeCard title="Motor Insurance" link="/plans?type=motor" />
            <InsuranceTypeCard title="Life Insurance" link="/plans?type=life" />
            <InsuranceTypeCard title="Travel Insurance" link="/plans?type=travel" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 text-purple-100">
            Join thousands of satisfied customers who trust AgunaSolutions
          </p>
          <Link href="/signup">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Sign Up Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}

function InsuranceTypeCard({ title, link }: { title: string; link: string }) {
  return (
    <Link href={link}>
      <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-8 rounded-lg border border-purple-200 hover:border-purple-400 hover:shadow-md transition-all cursor-pointer">
        <h3 className="text-xl font-semibold text-purple-900">{title}</h3>
      </div>
    </Link>
  )
}

