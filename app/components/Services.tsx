export default function Services() {
  const services = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Năng lượng Tái tạo",
      description: "Thiết kế và triển khai các hệ thống năng lượng mặt trời, gió và thủy điện quy mô nhỏ."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Tư vấn Bền vững",
      description: "Tư vấn chiến lược phát triển bền vững và chuyển đổi xanh cho doanh nghiệp."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      ),
      title: "Quản lý Chất thải",
      description: "Giải pháp xử lý và tái chế chất thải thông minh, giảm thiểu tác động môi trường."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: "Giám sát Môi trường",
      description: "Hệ thống IoT giám sát chất lượng không khí, nước và đất theo thời gian thực."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Hiệu quả Năng lượng",
      description: "Tối ưu hóa sử dụng năng lượng trong tòa nhà và quy trình sản xuất."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      title: "Đào tạo & Giáo dục",
      description: "Chương trình đào tạo về công nghệ xanh và phát triển bền vững cho doanh nghiệp."
    }
  ]

  return (
    <section id="services" className="section-padding" style={{ backgroundColor: '#f0f9f4' }}>
      <div className="container-custom">
        <div className="text-center mb-16" data-aos="fade-up" data-aos-duration="1000">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Dịch vụ <span className="text-evergreen-600">Chuyên nghiệp</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            EverGreen cung cấp các giải pháp công nghệ xanh toàn diện, 
            giúp doanh nghiệp phát triển bền vững và thân thiện với môi trường.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300" data-aos="fade-up" data-aos-duration="800" data-aos-delay={index * 200}>
              <div className="w-16 h-16 bg-evergreen-100 rounded-2xl flex items-center justify-center text-evergreen-600 mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="600">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Bạn cần tư vấn về dịch vụ nào?
            </h3>
            <p className="text-gray-600 mb-6">
              Hãy để chúng tôi giúp bạn lựa chọn giải pháp phù hợp nhất cho dự án của bạn.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Tư vấn miễn phí
              </button>
              <button className="btn-secondary">
                Xem thêm dịch vụ
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
