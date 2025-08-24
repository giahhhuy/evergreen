import Link from 'next/link'

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Hệ thống Năng lượng Mặt trời",
      category: "Năng lượng Tái tạo",
      description: "Lắp đặt hệ thống năng lượng mặt trời 500kW cho khu công nghiệp xanh, giúp giảm 30% chi phí điện năng.",
      image: "/api/placeholder/400/300",
      stats: {
        capacity: "500kW",
        savings: "30%",
        co2: "200 tấn/năm"
      },
      color: "evergreen"
    },
    {
      id: 2,
      title: "Nhà máy Xử lý Rác thải Thông minh",
      category: "Quản lý Chất thải",
      description: "Xây dựng nhà máy xử lý rác thải công nghệ cao, tái chế 85% rác thải thành nguyên liệu có ích.",
      image: "/api/placeholder/400/300",
      stats: {
        capacity: "100 tấn/ngày",
        recycling: "85%",
        efficiency: "95%"
      },
      color: "mint"
    },
    {
      id: 3,
      title: "Tòa nhà Xanh Zero Carbon",
      category: "Hiệu quả Năng lượng",
      description: "Thiết kế và xây dựng tòa nhà văn phòng đạt chuẩn LEED Platinum với hệ thống tiết kiệm năng lượng.",
      image: "/api/placeholder/400/300",
      stats: {
        leed: "Platinum",
        energy: "-60%",
        water: "-40%"
      },
      color: "evergreen"
    },
    {
      id: 4,
      title: "Hệ thống Giám sát Môi trường",
      category: "IoT & Giám sát",
      description: "Triển khai mạng lưới cảm biến giám sát chất lượng không khí và nước tại 50 điểm trong thành phố.",
      image: "/api/placeholder/400/300",
      stats: {
        sensors: "200+",
        coverage: "50 điểm",
        realtime: "24/7"
      },
      color: "mint"
    }
  ]

  return (
    <section id="projects" className="bg-white section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Dự án <span className="text-evergreen-600">EverGreen</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Khám phá những dự án tiêu biểu của chúng tôi, 
            thể hiện cam kết về công nghệ xanh và phát triển bền vững.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative">
                <div className={`w-full h-48 bg-gradient-to-br ${
                  project.color === 'evergreen' 
                    ? 'from-evergreen-200 to-evergreen-300' 
                    : 'from-mint-200 to-mint-300'
                } flex items-center justify-center`}>
                  <div className={`text-6xl font-bold ${
                    project.color === 'evergreen' ? 'text-evergreen-600' : 'text-mint-600'
                  } opacity-20`}>
                    {index + 1}
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    project.color === 'evergreen' 
                      ? 'bg-evergreen-100 text-evergreen-700' 
                      : 'bg-mint-100 text-mint-700'
                  }`}>
                    {project.category}
                  </span>
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {project.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {project.description}
                </p>
                
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {Object.entries(project.stats).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className={`text-2xl font-bold ${
                        project.color === 'evergreen' ? 'text-evergreen-600' : 'text-mint-600'
                      }`}>
                        {value}
                      </div>
                      <div className="text-xs text-gray-500 uppercase tracking-wide">
                        {key === 'capacity' && 'Công suất'}
                        {key === 'savings' && 'Tiết kiệm'}
                        {key === 'co2' && 'Giảm CO2'}
                        {key === 'recycling' && 'Tái chế'}
                        {key === 'efficiency' && 'Hiệu suất'}
                        {key === 'leed' && 'Chứng chỉ'}
                        {key === 'energy' && 'Năng lượng'}
                        {key === 'water' && 'Nước'}
                        {key === 'sensors' && 'Cảm biến'}
                        {key === 'coverage' && 'Phủ sóng'}
                        {key === 'realtime' && 'Thời gian thực'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
