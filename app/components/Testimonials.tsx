"use client"

import { useRef, useEffect } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

export default function Testimonials() {
  const swiperRef = useRef<any>(null)

  const testimonials = [
    {
      name: "Nguyễn Văn An",
      position: "CEO, TechGreen Solutions",
      content: "EverGreen đã giúp chúng tôi chuyển đổi sang năng lượng tái tạo một cách hiệu quả. Dự án tiết kiệm được 40% chi phí năng lượng và giảm 60% lượng khí thải CO2.",
      avatar: "/images/avatars/nguyen-van-an.png"
    },
    {
      name: "Trần Thị Bình",
      position: "Giám đốc, EcoFarm",
      content: "Công nghệ nông nghiệp thông minh của EverGreen đã tăng năng suất cây trồng lên 35% và giảm 50% lượng nước tưới. Thực sự là giải pháp bền vững tuyệt vời!",
      avatar: "/images/avatars/nguyen-van-an.png"
    },
    {
      name: "Lê Minh Cường",
      position: "Chủ tịch, GreenCity Development",
      content: "EverGreen không chỉ cung cấp giải pháp công nghệ mà còn tư vấn chiến lược phát triển bền vững. Họ thực sự hiểu về môi trường và tương lai.",
      avatar: "/images/avatars/nguyen-van-an.png"
    },
    {
      name: "Phạm Thu Hà",
      position: "Quản lý, SolarTech",
      content: "Hệ thống năng lượng mặt trời của EverGreen hoạt động ổn định và hiệu quả. Khách hàng rất hài lòng với hiệu suất và dịch vụ hỗ trợ 24/7.",
      avatar: "/images/avatars/nguyen-van-an.png"
    }
  ]

  const partnerLogos = [
    { name: "TechGreen Solutions", image: "/images/partners/techgreen-logo.png" },
    { name: "EcoFarm", image: "/images/partners/ecofarm-logo.png" },
    { name: "GreenCity Development", image: "/images/partners/greencity-logo.png" },
    { name: "SolarTech", image: "/images/partners/solartech-logo.png" },
    { name: "EcoBuild", image: "/images/partners/ecobuild-logo.png" },
    { name: "GreenEnergy", image: "/images/partners/greenenergy-logo.png" },
    { name: "SustainableTech", image: "/images/partners/techgreen-logo.png" },
    { name: "EcoSolutions", image: "/images/partners/ecosolutions-logo.png" },
    { name: "GreenInnovation", image: "/images/partners/greeninnovation-logo.png" },
    { name: "EcoPartners", image: "/images/partners/ecopartners-logo.png" },
    { name: "SustainableFuture", image: "/images/partners/sustainablefuture-logo.png" },
    { name: "GreenTech", image: "/images/partners/greentech-logo.png" }
  ]

  const handlePrev = () => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slidePrev()
    }
  }

  const handleNext = () => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slideNext()
    }
  }

  return (
    <section className="bg-white section-padding">
      <div className="container-custom">
        {/* Testimonials Section */}
        <div className="text-center mb-16" data-aos="fade-up" data-aos-duration="1000">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Khách hàng <span className="text-evergreen-600">nói gì</span> về chúng tôi
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Những phản hồi tích cực từ khách hàng đã tin tưởng và hợp tác với EverGreen 
            trong hành trình phát triển bền vững.
          </p>
        </div>

        {/* Swiper Testimonials */}
        <div className="mb-20 relative" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">
          <Swiper
            ref={swiperRef}
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            navigation={false}
            loop={true}
            className="testimonials-swiper"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <div className="bg-evergreen-50 rounded-2xl p-8 h-full">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 rounded-full overflow-hidden mr-4 flex-shrink-0">
                      <img 
                        src={testimonial.avatar} 
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          // 如果图片加载失败，显示默认头像
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          const parent = target.parentElement;
                          if (parent) {
                            parent.innerHTML = `
                              <div class="w-full h-full bg-evergreen-100 rounded-full flex items-center justify-center">
                                <span class="text-evergreen-600 text-2xl font-bold">${testimonial.name.charAt(0)}</span>
                              </div>
                            `;
                          }
                        }}
                      />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">
                        {testimonial.name}
                      </h3>
                      <p className="text-evergreen-600 font-medium">
                        {testimonial.position}
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed italic">
                    "{testimonial.content}"
                  </p>
                  <div className="flex mt-6">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          
          {/* Custom Navigation Buttons */}
          <div className="absolute -bottom-8 right-4 flex space-x-3 z-10">
            <button 
              onClick={handlePrev}
              className="swiper-button-prev-custom w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-evergreen-50 transition-colors duration-200"
            >
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button 
              onClick={handleNext}
              className="swiper-button-next-custom w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-evergreen-50 transition-colors duration-200"
            >
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Partner Logos Section */}
        <div className="text-center mb-12" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="600">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Đối tác tin tưởng
          </h3>
          <p className="text-gray-600">
            Hợp tác với các công ty hàng đầu trong lĩnh vực công nghệ xanh
          </p>
        </div>

        {/* Scrolling Logos */}
        <div className="relative overflow-hidden bg-evergreen-50 rounded-2xl py-4" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="800">
          <div className="flex space-x-3 whitespace-nowrap animate-scroll">
            {[...partnerLogos, ...partnerLogos].map((logo, index) => (
              <div 
                key={index} 
                className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 min-w-[140px] min-h-[50px] overflow-hidden"
              >
                <img 
                  src={logo.image} 
                  alt={logo.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // 如果图片加载失败，显示公司名称
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent) {
                      parent.innerHTML = `
                        <div class="w-full h-full flex items-center justify-center bg-evergreen-50">
                          <div class="text-center">
                            <div class="w-4 h-4 bg-evergreen-100 rounded-full flex items-center justify-center mb-1 mx-auto">
                              <span class="text-evergreen-600 text-xs">🌱</span>
                            </div>
                            <span class="font-bold text-gray-800 text-xs block">${logo.name}</span>
                          </div>
                        </div>
                      `;
                    }
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
