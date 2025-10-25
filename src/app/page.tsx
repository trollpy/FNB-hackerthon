import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Cloud, AlertTriangle, Sprout, Bell } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-3xl">🌾</span>
            <span className="text-2xl font-bold text-primary-700">
              ClimateCrop SA
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/sign-in">
              <Button variant="outline">Sign In</Button>
            </Link>
            <Link href="/sign-up">
              <Button>Get Started</Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Smart Farming for
            <span className="text-primary-600"> South Africa</span>
          </h1>
          <p className="text-xl text-gray-700 mb-8">
            Get real-time weather updates, risk alerts, and expert crop advice
            tailored for South African farmers. Make informed decisions to
            protect your crops and maximize your yields.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/sign-up">
              <Button size="lg">Start Free Trial</Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div id="features" className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <Cloud className="w-12 h-12 text-primary-600 mb-4" />
            <h3 className="text-lg font-semibold mb-2">Real-Time Weather</h3>
            <p className="text-gray-600 text-sm">
              7-day forecasts with temperature, rainfall, and wind data specific
              to your province.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <AlertTriangle className="w-12 h-12 text-warning-500 mb-4" />
            <h3 className="text-lg font-semibold mb-2">Risk Alerts</h3>
            <p className="text-gray-600 text-sm">
              Get notified about frost, drought, floods, and other weather
              risks affecting your crops.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <Sprout className="w-12 h-12 text-primary-600 mb-4" />
            <h3 className="text-lg font-semibold mb-2">Crop Advice</h3>
            <p className="text-gray-600 text-sm">
              Expert recommendations for protecting and managing your crops
              during weather events.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <Bell className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-lg font-semibold mb-2">SMS Notifications</h3>
            <p className="text-gray-600 text-sm">
              Receive critical alerts via SMS even when you're out in the field.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-white rounded-lg shadow-xl p-10 mt-20 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to protect your crops?
          </h2>
          <p className="text-gray-600 mb-6">
            Join thousands of South African farmers using ClimateCrop SA
          </p>
          <Link href="/sign-up">
            <Button size="lg">Create Free Account</Button>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 mt-20 border-t border-gray-200">
        <div className="text-center text-gray-600 text-sm">
          <p>© 2024 ClimateCrop SA. All rights reserved.</p>
          <p className="mt-2">Built for South African farmers with ❤️</p>
        </div>
      </footer>
    </div>
  );
}