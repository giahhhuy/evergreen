"use client"

import { useState, useEffect, useRef } from 'react'

export default function About() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section 
      ref={sectionRef}
      className={`bg-white section-padding transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Về <span className="text-evergreen-600">EverGreen</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Tiên phong trong đổi mới công nghệ xanh
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6" data-aos="fade-right" data-aos-duration="1000" data-aos-delay="300">
            <p className="text-lg text-gray-700 leading-relaxed">
              EverGreen là công ty tiên phong chuyên phát triển các công nghệ xanh bền vững và giải pháp môi trường. Chúng tôi kết hợp đổi mới tiên tiến với trách nhiệm môi trường để tạo ra tương lai tốt đẹp hơn cho hành tinh.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Với đội ngũ chuyên gia giàu kinh nghiệm và công nghệ tiên tiến, chúng tôi cam kết mang đến những giải pháp hiệu quả và bền vững cho các thách thức môi trường hiện tại.
            </p>
          </div>

          {/* Visual Element */}
          <div className="relative" data-aos="fade-left" data-aos-duration="1000" data-aos-delay="500">
            <div className="bg-gradient-to-br from-evergreen-50 to-mint-50 rounded-3xl p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                {/* Microchip/Circuit Board Icon */}
                <div className="relative w-48 h-48 mx-auto mb-6">
                  {/* Main Circuit Board */}
                  <div className="w-full h-full bg-gradient-to-br from-evergreen-400 to-mint-400 rounded-2xl flex items-center justify-center shadow-2xl relative overflow-hidden">
                    {/* Circuit Lines */}
                    <div className="absolute inset-0 opacity-80">
                      {/* Horizontal Lines */}
                      <div className="absolute top-6 left-4 right-4 h-1 bg-evergreen-200 rounded-full"></div>
                      <div className="absolute top-16 left-4 right-4 h-1 bg-evergreen-200 rounded-full"></div>
                      <div className="absolute top-26 left-4 right-4 h-1 bg-evergreen-200 rounded-full"></div>
                      <div className="absolute top-36 left-4 right-4 h-1 bg-evergreen-200 rounded-full"></div>
                      <div className="absolute top-46 left-4 right-4 h-1 bg-evergreen-200 rounded-full"></div>
                      
                      {/* Vertical Lines */}
                      <div className="absolute left-6 top-4 bottom-4 w-1 bg-evergreen-200 rounded-full"></div>
                      <div className="absolute left-16 top-4 bottom-4 w-1 bg-evergreen-200 rounded-full"></div>
                      <div className="absolute left-26 top-4 bottom-4 w-1 bg-evergreen-200 rounded-full"></div>
                      <div className="absolute left-36 top-4 bottom-4 w-1 bg-evergreen-200 rounded-full"></div>
                      <div className="absolute left-46 top-4 bottom-4 w-1 bg-evergreen-200 rounded-full"></div>
                      
                      {/* Connection Points */}
                      <div className="absolute top-6 left-6 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                      <div className="absolute top-6 left-16 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                      <div className="absolute top-6 left-26 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                      <div className="absolute top-6 left-36 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                      <div className="absolute top-6 left-46 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                      
                      <div className="absolute top-16 left-6 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                      <div className="absolute top-16 left-16 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                      <div className="absolute top-16 left-26 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                      <div className="absolute top-16 left-36 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                      <div className="absolute top-16 left-46 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                      
                      <div className="absolute top-26 left-6 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                      <div className="absolute top-26 left-16 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                      <div className="absolute top-26 left-26 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                      <div className="absolute top-26 left-36 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                      <div className="absolute top-26 left-46 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                      
                      <div className="absolute top-36 left-6 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                      <div className="absolute top-36 left-16 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                      <div className="absolute top-36 left-26 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                      <div className="absolute top-36 left-36 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                      <div className="absolute top-36 left-46 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                      
                      <div className="absolute top-46 left-6 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                      <div className="absolute top-46 left-16 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                      <div className="absolute top-46 left-26 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                      <div className="absolute top-46 left-36 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                      <div className="absolute top-46 left-46 w-3 h-3 bg-evergreen-300 rounded-full"></div>
                    </div>
                    
                    {/* Central Microchip */}
                    <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center shadow-lg relative z-10 border-2 border-evergreen-300">
                      {/* Chip Details */}
                      <div className="w-16 h-16 bg-evergreen-100 rounded-md flex items-center justify-center">
                        <div className="w-12 h-12 bg-evergreen-200 rounded-sm flex items-center justify-center">
                          <div className="w-8 h-8 bg-evergreen-300 rounded-sm flex items-center justify-center">
                            <div className="w-4 h-4 bg-evergreen-400 rounded-sm"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Floating Tech Elements */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-evergreen-100 rounded-2xl flex items-center justify-center shadow-lg animate-bounce" style={{ animationDelay: '0.5s' }}>
                    <svg className="w-6 h-6 text-evergreen-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                    </svg>
                  </div>
                  
                  <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-mint-100 rounded-2xl flex items-center justify-center shadow-lg animate-bounce" style={{ animationDelay: '1s' }}>
                    <svg className="w-6 h-6 text-mint-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  
                  <div className="absolute top-1/2 -right-8 w-10 h-10 bg-evergreen-100 rounded-2xl flex items-center justify-center shadow-lg animate-pulse">
                    <svg className="w-5 h-5 text-evergreen-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                </div>
                
                <div className="text-center">
                  <h3 className="text-xl font-bold text-evergreen-700 mb-2">
                    Công nghệ vi mạch xanh
                  </h3>
                  <p className="text-evergreen-600 text-sm">
                    Vi mạch thông minh cho tương lai bền vững
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vision & Mission Section */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12" data-aos="fade-up" data-aos-duration="1000">
          <span className="text-evergreen-600">Tầm nhìn</span> và <span className="text-evergreen-600">Sứ mệnh</span>
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-evergreen-50 p-8 rounded-2xl" data-aos="fade-right" data-aos-duration="1000" data-aos-delay="300">
              <h4 className="text-2xl font-bold text-evergreen-700 mb-4">Tầm nhìn</h4>
              <p className="text-gray-700 leading-relaxed">
                Trở thành công ty công nghệ xanh hàng đầu, tạo ra các giải pháp bền vững cho tương lai tốt đẹp hơn
              </p>
            </div>
            <div className="bg-mint-50 p-8 rounded-2xl" data-aos="fade-left" data-aos-duration="1000" data-aos-delay="500">
              <h4 className="text-2xl font-bold text-mint-700 mb-4">Sứ mệnh</h4>
              <p className="text-gray-700 leading-relaxed">
                Cung cấp các giải pháp công nghệ xanh sáng tạo để bảo vệ môi trường và thúc đẩy phát triển bền vững
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
