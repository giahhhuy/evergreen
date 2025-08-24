export default function WhyChooseUs() {
  const reasons = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Chuyên môn cao",
      description: "Đội ngũ kỹ sư và chuyên gia có hơn 10 năm kinh nghiệm trong lĩnh vực công nghệ xanh và phát triển bền vững."
    },
    {
      icon: (
        <div className="w-8 h-8 relative">
          {/* Lightning bolt CSS */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1.5 h-4 bg-green-400 rounded-full rotate-45"></div>
          <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-1.5 h-4 bg-green-300 rounded-full -rotate-45"></div>
          <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-1.5 h-3 bg-green-200 rounded-full rotate-45"></div>
        </div>
      ),
      title: "Giải pháp tối ưu",
      description: "Cung cấp các giải pháp công nghệ xanh hiệu quả, tiết kiệm chi phí và thân thiện với môi trường."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Hỗ trợ 24/7",
      description: "Dịch vụ hỗ trợ khách hàng 24/7, đảm bảo hệ thống luôn hoạt động ổn định và hiệu quả."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: "Kết quả đo lường được",
      description: "Cam kết mang lại kết quả cụ thể, có thể đo lường được về hiệu quả năng lượng và bảo vệ môi trường."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: "Đối tác tin cậy",
      description: "Đã hợp tác với hơn 100+ doanh nghiệp lớn nhỏ, được đánh giá cao về chất lượng và uy tín."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      title: "Tâm huyết với môi trường",
      description: "Sứ mệnh vì một tương lai xanh, cam kết đóng góp tích cực cho sự phát triển bền vững của Việt Nam."
    }
  ]

  return (
    <section id="why-choose-us" className="section-padding" style={{ backgroundColor: '#ffffff' }}>
      <div className="container-custom">
        <div className="text-center mb-16" data-aos="fade-up" data-aos-duration="1000">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Tại sao chọn <span className="text-evergreen-600">EverGreen</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Chúng tôi không chỉ cung cấp giải pháp công nghệ xanh, 
            mà còn là đối tác tin cậy trong hành trình phát triển bền vững của bạn.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="bg-evergreen-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300" data-aos="fade-up" data-aos-duration="800" data-aos-delay={index * 200}>
              <div className="w-16 h-16 bg-evergreen-100 rounded-2xl flex items-center justify-center text-evergreen-600 mb-6">
                {reason.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {reason.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="600">
          <div className="bg-evergreen-50 rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Sẵn sàng bắt đầu dự án xanh của bạn?
            </h3>
            <p className="text-gray-600 mb-6">
              Hãy để chúng tôi giúp bạn xây dựng một tương lai bền vững với công nghệ xanh tiên tiến.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Liên hệ tư vấn
              </button>
              <button className="btn-secondary">
                Xem dự án mẫu
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
