import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronRight, Heart, Camera, Film, BookOpen, Calendar, Clock, Shield } from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-100 to-teal-100">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-lg bg-blue-100/80 border-b border-blue-200">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/Memento.webp" alt="" width={50} height={50}/>
            <span className="bg-gradient-to-r from-blue-800 via-teal-500 to-emerald-400 bg-clip-text text-transparent font-bold text-xl">
              Memento
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="#features" className="text-blue-800 hover:text-teal-500 transition-colors font-medium">
              Features
            </Link>
            <Link href="#how-it-works" className="text-blue-800 hover:text-teal-500 transition-colors font-medium">
              How It Works
            </Link>
            <Link href="#testimonials" className="text-blue-800 hover:text-teal-500 transition-colors font-medium">
              Testimonials
            </Link>
            <Link href="#pricing" className="text-blue-800 hover:text-teal-500 transition-colors font-medium">
              Pricing
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" className="text-blue-800 hover:text-teal-500 hover:bg-teal-50">
                Log in
              </Button>
            </Link>
            <Link href="/signup">
              <Button className="bg-gradient-to-r from-blue-700 to-teal-500 hover:from-blue-800 hover:to-teal-600 text-white">
                Get started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero section */}
      <section className="relative overflow-hidden pt-20 pb-32 bg-gradient-to-b from-blue-100 to-blue-200">
        {/* Background decoration */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full bg-teal-400/30 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-blue-500/20 blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-emerald-300/30 blur-3xl"></div>
          <div className="absolute w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDMzNjYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PHBhdGggZD0iTTM2IDM0djZoNnYtNmgtNnptNiA2djZoNnYtNmgtNnptLTEyIDBoNnY2aC02di02em0xMiAwaDZ2NmgtNnYtNnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              {/* Left side */}
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-block mb-4 px-4 py-1 bg-gradient-to-r from-blue-700/10 to-teal-500/10 rounded-full text-blue-800 text-sm font-medium">
                  Preserve what matters most
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 bg-gradient-to-r from-blue-800 via-teal-500 to-emerald-400 bg-clip-text text-transparent">
                  Your memories, <br />
                  beautifully preserved
                </h1>
                <p className="text-lg md:text-xl text-slate-700 mb-8 max-w-xl mx-auto lg:mx-0">
                  Capture, organize, and relive your most precious moments in a secure digital vault that tells your
                  story for generations.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Link href="/signup">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-blue-700 to-teal-500 hover:from-blue-800 hover:to-teal-600 text-white px-8"
                    >
                      Start free trial
                    </Button>
                  </Link>
                  <Link href="#how-it-works">
                    <Button size="lg" variant="outline" className="border-teal-200 text-blue-800 hover:bg-teal-50">
                      See how it works
                    </Button>
                  </Link>
                </div>
                <div className="mt-8 text-sm text-slate-500 flex items-center justify-center lg:justify-start">
                  <Shield className="h-4 w-4 mr-2 text-teal-500" />
                  <span>Your memories are protected with end-to-end encryption</span>
                </div>
              </div>

              {/* Right side - Hero image */}
              <div className="flex-1 w-full max-w-2xl">
                <div className="relative">
                  {/* Decorative elements */}
                  <div className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-br from-blue-600 to-teal-400 rounded-lg opacity-20 blur-lg"></div>
                  <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br from-teal-400 to-emerald-300 rounded-lg opacity-20 blur-lg"></div>

                  {/* Main image with grid of photos */}
                  <div className="relative rounded-xl overflow-hidden shadow-2xl border border-teal-100 bg-white">
                    <div className="grid grid-cols-3 gap-1 p-1 aspect-[5/3]">
                      {[...Array(9)].map((_, i) => (
                        <div key={i} className="relative rounded overflow-hidden">
                          <Image
                            src={`/placeholder.svg?height=300&width=300&text=Memory ${i + 1}`}
                            alt={`Memory collage photo ${i + 1}`}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>

                    {/* Interactive UI elements overlay */}
                    <div className="absolute top-2 right-2 flex space-x-1">
                      <div className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm">
                        <Heart className="h-4 w-4 text-pink-500" />
                      </div>
                      <div className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm">
                        <ArrowRight className="h-4 w-4 text-blue-800" />
                      </div>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-900/70 via-blue-900/40 to-transparent p-4 pt-12">
                      <h3 className="text-white font-bold">Family Beach Vacation 2023</h3>
                      <p className="text-white/80 text-sm">43 memories • Last edited 2 days ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Brands / Trust indicators */}
            <div className="mt-24 text-center">
              <p className="text-sm text-slate-500 mb-6">TRUSTED BY THOUSANDS OF FAMILIES WORLDWIDE</p>
              <div className="flex flex-wrap justify-center gap-x-12 gap-y-8">
                {["Brand 1", "Brand 2", "Brand 3", "Brand 4", "Brand 5"].map((brand, i) => (
                  <div key={i} className="h-8 text-slate-400">
                    <span className="text-xl font-bold">{brand}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features section */}
      <section id="features" className="py-24 bg-gradient-to-br from-teal-100 via-teal-50 to-blue-100 relative">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDMzNjYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PHBhdGggZD0iTTM2IDM0djZoNnYtNmgtNnptNiA2djZoNnYtNmgtNnptLTEyIDBoNnY2aC02di02em0xMiAwaDZ2NmgtNnYtNnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-blue-800 via-teal-500 to-emerald-400 bg-clip-text text-transparent">
              Every memory has a home
            </h2>
            <p className="text-lg text-slate-700">
              Our platform is designed to preserve what matters most—your memories, stories, and moments that define
              your journey.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Camera className="h-10 w-10 text-white" />,
                title: "Photo Collections",
                description: "Upload, organize and tag your photos with powerful AI assistance.",
                gradient: "from-blue-700 to-teal-500",
              },
              {
                icon: <Film className="h-10 w-10 text-white" />,
                title: "Video Stories",
                description: "Preserve video memories with captions and timestamps.",
                gradient: "from-teal-500 to-emerald-400",
              },
              {
                icon: <BookOpen className="h-10 w-10 text-white" />,
                title: "Memory Journals",
                description: "Document the stories behind your photos and videos.",
                gradient: "from-emerald-400 to-green-400",
              },
              {
                icon: <Calendar className="h-10 w-10 text-white" />,
                title: "Timeline View",
                description: "Browse your memories chronologically with our interactive timeline.",
                gradient: "from-blue-700 to-teal-500",
              },
              {
                icon: <Heart className="h-10 w-10 text-white" />,
                title: "Family Sharing",
                description: "Share memories with loved ones and collaborate on albums.",
                gradient: "from-teal-500 to-emerald-400",
              },
              {
                icon: <Clock className="h-10 w-10 text-white" />,
                title: "Memory Reminders",
                description: "Get notified about memories from the past on special anniversaries.",
                gradient: "from-emerald-400 to-green-400",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-teal-100"
              >
                <div className="p-8">
                  <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${feature.gradient}`}></div>
                  <div
                    className={`inline-flex items-center justify-center rounded-full p-3 mb-5 bg-gradient-to-r ${feature.gradient}`}
                  >
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-blue-800 mb-3">{feature.title}</h3>
                  <p className="text-slate-600">{feature.description}</p>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-teal-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 bg-gradient-to-br from-blue-200 via-teal-100 to-emerald-100 relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-blue-800 via-teal-500 to-emerald-400 bg-clip-text text-transparent">
              How Memento works
            </h2>
            <p className="text-lg text-slate-700">We've made preserving your memories simple, secure, and meaningful</p>
          </div>

          <div className="relative">
            {/* Steps */}
            <div className="hidden lg:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[70%] h-1 bg-gradient-to-r from-blue-700 via-teal-500 to-emerald-400"></div>

            <div className="grid md:grid-cols-3 gap-10 relative">
              {[
                {
                  number: "01",
                  title: "Upload your memories",
                  description: "Import photos and videos from your devices, social media, or cloud storage.",
                  image: "/placeholder.svg?height=200&width=300&text=Upload",
                },
                {
                  number: "02",
                  title: "Organize & enhance",
                  description: "Create albums, add descriptions, tag people, and let our AI enhance your photos.",
                  image: "/placeholder.svg?height=200&width=300&text=Organize",
                },
                {
                  number: "03",
                  title: "Share & preserve",
                  description: "Share with family members or keep private. All memories are preserved for generations.",
                  image: "/placeholder.svg?height=200&width=300&text=Share",
                },
              ].map((step, i) => (
                <div key={i} className="relative flex flex-col items-center">
                  <div className="relative z-10 mb-6 w-16 h-16 rounded-full bg-gradient-to-r from-blue-700 via-teal-500 to-emerald-400 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                    {step.number}
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-blue-800 mb-3">{step.title}</h3>
                    <p className="text-slate-600 mb-6">{step.description}</p>
                    <div className="relative mx-auto w-full max-w-[300px] h-[200px] rounded-lg overflow-hidden shadow-lg border border-teal-100">
                      <Image src={step.image || "/placeholder.svg"} alt={step.title} fill className="object-cover" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 text-center">
            <Link href="/signup">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-700 to-teal-500 hover:from-blue-800 hover:to-teal-600 text-white px-8"
              >
                Get started for free <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        id="testimonials"
        className="py-24 bg-gradient-to-b from-emerald-100 to-teal-50 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDMzNjYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PHBhdGggZD0iTTM2IDM0djZoNnYtNmgtNnptNiA2djZoNnYtNmgtNnptLTEyIDBoNnY2aC02di02em0xMiAwaDZ2NmgtNnYtNnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-teal-400/10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-blue-500/10 blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-blue-800 via-teal-500 to-emerald-400 bg-clip-text text-transparent">
              What our users are saying
            </h2>
            <p className="text-lg text-slate-700">
              Join thousands of families who trust Memento to preserve their most precious memories
            </p>
          </div>

          <div className="relative">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  quote:
                    "Memento has been life-changing for our family. We digitized old photo albums and added stories that would have been lost. Now our grandchildren can experience our history.",
                  name: "Sarah Johnson",
                  title: "Family Historian",
                  stars: 5,
                },
                {
                  quote:
                    "After losing photos in a computer crash years ago, I was hesitant to trust digital storage. Memento's backup system gives me peace of mind that our memories are safe.",
                  name: "Michael Chen",
                  title: "Father of Three",
                  stars: 5,
                },
                {
                  quote:
                    "The timeline feature is incredible. Being able to see how our family has grown and changed over the years brings tears to my eyes. These are memories I'll cherish forever.",
                  name: "Emma Rodriguez",
                  title: "New Grandmother",
                  stars: 5,
                },
                {
                  quote:
                    "As someone who travels frequently, Memento helps me keep track of all my adventures. The location tagging and journal features help me remember not just photos, but feelings.",
                  name: "James Wilson",
                  title: "World Traveler",
                  stars: 5,
                },
                {
                  quote:
                    "The AI features that help organize and enhance old photos are incredible. Pictures from the 80s and 90s look amazing now!",
                  name: "Patricia Greene",
                  title: "Photography Enthusiast",
                  stars: 5,
                },
                {
                  quote:
                    "I love how easy it is to share specific albums with extended family while keeping other memories private. The privacy controls are excellent.",
                  name: "David Kim",
                  title: "Privacy Advocate",
                  stars: 5,
                },
              ].map((testimonial, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-lg border border-teal-100">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.stars)].map((_, i) => (
                      <svg
                        key={i}
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="text-yellow-400"
                      >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-slate-700 mb-6">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-700 to-teal-500"></div>
                    <div>
                      <p className="font-medium text-blue-800">{testimonial.name}</p>
                      <p className="text-sm text-slate-500">{testimonial.title}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing section */}
      <section id="pricing" className="py-24 bg-gradient-to-br from-teal-50 to-blue-200 relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-blue-800 via-teal-500 to-emerald-400 bg-clip-text text-transparent">
              Simple, transparent pricing
            </h2>
            <p className="text-lg text-slate-700">Start for free, upgrade when you need more storage or features</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Free",
                price: "$0",
                description: "Perfect for getting started",
                features: [
                  "Store up to 200 photos",
                  "5 video memories",
                  "3 journal entries",
                  "Share with 3 family members",
                  "Basic photo enhancement",
                ],
                cta: "Get started",
                popular: false,
                gradient: "from-slate-100 to-slate-200",
              },
              {
                name: "Premium",
                price: "$9.99",
                period: "/month",
                description: "Most popular for families",
                features: [
                  "Store up to 10,000 photos",
                  "100 video memories",
                  "Unlimited journal entries",
                  "Share with 10 family members",
                  "Advanced AI photo enhancement",
                  "Automatic organization",
                  "Create custom timelines",
                ],
                cta: "Start free trial",
                popular: true,
                gradient: "from-blue-700 to-teal-500",
              },
              {
                name: "Family Legacy",
                price: "$19.99",
                period: "/month",
                description: "For preserving generations of memories",
                features: [
                  "Unlimited photo storage",
                  "Unlimited video memories",
                  "Unlimited journal entries",
                  "Share with unlimited family members",
                  "Premium AI photo enhancement",
                  "Family tree integration",
                  "Legacy planning tools",
                  "24/7 priority support",
                ],
                cta: "Start free trial",
                popular: false,
                gradient: "from-teal-500 to-emerald-400",
              },
            ].map((plan, i) => (
              <div
                key={i}
                className={`relative rounded-2xl overflow-hidden ${plan.popular ? "shadow-xl ring-4 ring-blue-500/20 scale-105 md:-my-4" : "shadow-lg border border-teal-100"}`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-blue-700 to-teal-500 text-white text-center text-sm font-medium py-1.5">
                    MOST POPULAR
                  </div>
                )}
                <div className={`p-8 ${plan.popular ? "pt-12" : ""} bg-white`}>
                  <h3 className="text-xl font-bold text-blue-800 mb-2">{plan.name}</h3>
                  <div className="flex items-baseline mb-5">
                    <span className="text-4xl font-bold text-blue-800">{plan.price}</span>
                    {plan.period && <span className="text-slate-500">{plan.period}</span>}
                  </div>
                  <p className="text-slate-600 mb-6">{plan.description}</p>

                  <div className="mb-8">
                    <ul className="space-y-3">
                      {plan.features.map((feature, j) => (
                        <li key={j} className="flex items-start">
                          <svg
                            className="h-5 w-5 text-teal-500 mr-2 mt-0.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-slate-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    size="lg"
                    className={`w-full ${plan.popular ? "bg-gradient-to-r from-blue-700 to-teal-500 hover:from-blue-800 hover:to-teal-600 text-white" : "bg-gradient-to-r from-slate-100 to-slate-200 text-blue-800 hover:from-slate-200 hover:to-slate-300"}`}
                  >
                    {plan.cta}
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-slate-600 mb-4">All plans include a 14-day free trial. No credit card required.</p>
            <Link href="/pricing">
              <Button variant="link" className="text-blue-800 hover:text-teal-500">
                Compare all features <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-20 bg-gradient-to-r from-blue-700 via-teal-500 to-emerald-400 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzR2Nmg2di02aC02em02IDZ2Nmg2di02aC02em0tMTIgMGg2djZoLTZ2LTZ6bTEyIDBoNnY2aC02di02eiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-white rounded-full mix-blend-soft-light filter blur-3xl opacity-20"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-white rounded-full mix-blend-soft-light filter blur-3xl opacity-20"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Start preserving your memories today</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join thousands of families who trust Memento to preserve their most precious moments for generations to
              come.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup">
                <Button size="lg" className="bg-white text-blue-800 hover:bg-blue-50 px-8">
                  Start your free trial
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                  Contact our team
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-100 border-t border-blue-200">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <Link href="/" className="flex items-center gap-2 mb-4">
                <svg viewBox="0 0 100 100" width="32" height="32" className="text-teal-500">
                  <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="4" />
                  <path d="M30,35 C40,25 50,45 60,35 C70,25 80,45 90,35" stroke="#003366" strokeWidth="6" fill="none" />
                  <path d="M30,65 C40,55 50,75 60,65 C70,55 80,75 90,65" stroke="#00b3b3" strokeWidth="6" fill="none" />
                </svg>
                <span className="bg-gradient-to-r from-blue-800 via-teal-500 to-emerald-400 bg-clip-text text-transparent font-bold text-xl">
                  Memento
                </span>
              </Link>
              <p className="text-slate-600 mb-4 max-w-xs">
                Your memories deserve to be preserved. We make it simple, secure, and beautiful.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-slate-400 hover:text-teal-500">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path>
                  </svg>
                </a>
                <a href="#" className="text-slate-400 hover:text-teal-500">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path>
                  </svg>
                </a>
                <a href="#" className="text-slate-400 hover:text-teal-500">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path>
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-blue-800 mb-4">Product</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#features" className="text-slate-600 hover:text-teal-500">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="text-slate-600 hover:text-teal-500">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="/security" className="text-slate-600 hover:text-teal-500">
                    Security
                  </a>
                </li>
                <li>
                  <a href="/integrations" className="text-slate-600 hover:text-teal-500">
                    Integrations
                  </a>
                </li>
                <li>
                  <a href="/updates" className="text-slate-600 hover:text-teal-500">
                    Updates
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-blue-800 mb-4">Company</h3>
              <ul className="space-y-2">
                <li>
                  <a href="/about" className="text-slate-600 hover:text-teal-500">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="/blog" className="text-slate-600 hover:text-teal-500">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="/careers" className="text-slate-600 hover:text-teal-500">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="/press" className="text-slate-600 hover:text-teal-500">
                    Press
                  </a>
                </li>
                <li>
                  <a href="/contact" className="text-slate-600 hover:text-teal-500">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-blue-800 mb-4">Legal</h3>
              <ul className="space-y-2">
                <li>
                  <a href="/terms" className="text-slate-600 hover:text-teal-500">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="/privacy" className="text-slate-600 hover:text-teal-500">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="/cookies" className="text-slate-600 hover:text-teal-500">
                    Cookie Policy
                  </a>
                </li>
                <li>
                  <a href="/gdpr" className="text-slate-600 hover:text-teal-500">
                    GDPR Compliance
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-blue-200 flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-500 text-sm">&copy; {new Date().getFullYear()} Memento. All rights reserved.</p>
            <div className="mt-4 md:mt-0">
              <Button variant="link" className="text-slate-500 hover:text-teal-500 text-sm">
                English (US)
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

