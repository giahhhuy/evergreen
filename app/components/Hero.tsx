"use client"

import { useState, useEffect, useRef } from 'react'

export default function Hero() {
  const [animatedNumbers, setAnimatedNumbers] = useState({
    projects: 0,
    environment: 0,
    support: 0
  })

  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          startCountUp()
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const startCountUp = () => {
    const targets = {
      projects: 50,
      environment: 100,
      support: 24
    }

    const duration = 2000 // 2 seconds
    const steps = 60
    const stepDuration = duration / steps

    let currentStep = 0

    const animate = () => {
      currentStep++
      const progress = currentStep / steps

      setAnimatedNumbers({
        projects: Math.floor(targets.projects * progress),
        environment: Math.floor(targets.environment * progress),
        support: Math.floor(targets.support * progress)
      })

      if (currentStep < steps) {
        setTimeout(animate, stepDuration)
      }
    }

    animate()
  }

  return (
    <section 
      ref={sectionRef}
      className="bg-gradient-to-br from-evergreen-50 to-mint-50 section-padding"
    >
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                Tương lai <span className="text-evergreen-600">Xanh</span> bắt đầu từ hôm nay
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                EverGreen chuyên về các công nghệ xanh và dự án bền vững, 
                mang đến giải pháp thân thiện với môi trường cho thế hệ tương lai.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary text-lg px-8 py-4">
                Khám phá dự án
              </button>
              <button className="btn-secondary text-lg px-8 py-4">
                Tìm hiểu thêm
              </button>
            </div>

            <div className="flex items-center space-x-8 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-evergreen-600">
                  {animatedNumbers.projects}+
                </div>
                <div className="text-gray-600">Dự án hoàn thành</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-evergreen-600">
                  {animatedNumbers.environment}%
                </div>
                <div className="text-gray-600">Thân thiện môi trường</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-evergreen-600">
                  {animatedNumbers.support}/7
                </div>
                <div className="text-gray-600">Hỗ trợ khách hàng</div>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative" data-aos="fade-left" data-aos-duration="1000" data-aos-delay="500">
            <div className="bg-gradient-to-br from-evergreen-50 to-mint-50 rounded-3xl p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                {/* Earth Icon */}
                <div className="relative w-48 h-48 mx-auto mb-6">
                  {/* Main Earth Circle */}
                  <div className="w-full h-full bg-gradient-to-br from-evergreen-400 to-mint-400 rounded-full flex items-center justify-center shadow-2xl">
                    {/* Continents Pattern */}
                    <div className="w-40 h-40 bg-gradient-to-br from-evergreen-300 to-mint-300 rounded-full relative overflow-hidden">
                      {/* Land masses */}
                      <div className="absolute top-8 left-6 w-16 h-8 bg-evergreen-500 rounded-full opacity-80"></div>
                      <div className="absolute top-16 right-8 w-12 h-6 bg-evergreen-500 rounded-full opacity-80"></div>
                      <div className="absolute bottom-12 left-8 w-14 h-7 bg-evergreen-500 rounded-full opacity-80"></div>
                      <div className="absolute bottom-8 right-6 w-10 h-5 bg-evergreen-500 rounded-full opacity-80"></div>
                      
                      {/* Ocean waves */}
                      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-32 h-2 bg-mint-200 rounded-full opacity-60"></div>
                      <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-28 h-2 bg-mint-200 rounded-full opacity-60"></div>
                      <div className="absolute top-20 left-1/2 transform -translate-x-1/2 w-24 h-2 bg-mint-200 rounded-full opacity-60"></div>
                      <div className="absolute top-28 left-1/2 transform -translate-x-1/2 w-20 h-2 bg-mint-200 rounded-full opacity-60"></div>
                      <div className="absolute top-36 left-1/2 transform -translate-x-1/2 w-16 h-2 bg-mint-200 rounded-full opacity-60"></div>
                    </div>
                  </div>
                  
                  {/* Orbit Ring */}
                  <div className="absolute inset-0 border-4 border-evergreen-200 rounded-full opacity-60 animate-spin-slow"></div>
                  
                  {/* Floating Elements */}
                  <div className="absolute -top-4 -right-4 w-8 h-8 bg-evergreen-100 rounded-full flex items-center justify-center animate-bounce" style={{ animationDelay: '0.5s' }}>
                    <span className="text-evergreen-600 text-lg">🌱</span>
                  </div>
                  <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-mint-100 rounded-full flex items-center justify-center animate-bounce" style={{ animationDelay: '1s' }}>
                    <span className="text-evergreen-600 text-lg">🌿</span>
                  </div>
                  <div className="absolute top-1/2 -right-6 w-6 h-6 bg-evergreen-100 rounded-full flex items-center justify-center animate-pulse">
                    <span className="text-evergreen-600 text-sm">🌍</span>
                  </div>
                </div>
                
                <div className="text-center">
                  <h3 className="text-xl font-bold text-evergreen-700 mb-2">
                    Hành tinh xanh
                  </h3>
                  <p className="text-evergreen-600 text-sm">
                    Cùng EverGreen bảo vệ môi trường
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
