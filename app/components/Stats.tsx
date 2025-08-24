"use client";

import useCountUp from '../hooks/useCountUp';

export default function Stats() {
  const stats = [
    { value: 150, suffix: "+", label: "Dự án hoàn thành", description: "Các dự án công nghệ xanh đã triển khai thành công" },
    { value: 50, suffix: "+", label: "Khách hàng tin tưởng", description: "Doanh nghiệp đã lựa chọn EverGreen làm đối tác" },
    { value: 30, suffix: "%", label: "Tiết kiệm năng lượng", description: "Trung bình mức tiết kiệm năng lượng cho khách hàng" },
    { value: 1000, suffix: "+", label: "Tấn CO2 giảm", description: "Lượng khí thải CO2 đã giảm thiểu qua các dự án" }
  ];

  return (
    <section className="section-padding" style={{ backgroundColor: '#f0f9f4' }}>
      <div className="container-custom">
        <div className="text-center mb-16" data-aos="fade-up" data-aos-duration="1000">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Thành tựu <span className="text-evergreen-600">EverGreen</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Những con số ấn tượng thể hiện cam kết và thành công của chúng tôi
            trong việc xây dựng một tương lai xanh bền vững.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const { count, ref } = useCountUp({ 
              end: stat.value, 
              duration: 2500, 
              delay: index * 200 
            });
            
            return (
              <div key={index} className="text-center" data-aos="fade-up" data-aos-duration="800" data-aos-delay={index * 200}>
                <div ref={ref} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                  <div className="text-4xl md:text-5xl font-bold text-evergreen-600 mb-2">
                    {count}{stat.suffix}
                  </div>
                  <div className="text-lg font-semibold text-gray-900 mb-2">
                    {stat.label}
                  </div>
                  <div className="text-sm text-gray-600">
                    {stat.description}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-16" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="600">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Bạn có muốn trở thành một phần của câu chuyện thành công này?
            </h3>
            <p className="text-gray-600 mb-6">
              Hãy cùng chúng tôi tạo ra những con số ấn tượng mới trong hành trình phát triển bền vững.
            </p>
            <button className="bg-evergreen-600 text-white hover:bg-evergreen-700 font-medium py-3 px-8 rounded-lg transition-colors duration-200">
              Liên hệ ngay
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
