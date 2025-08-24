"use client"

import { useState, useEffect, useRef } from 'react'

export default function Gallery() {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = useState('all')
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

  const categories = [
    { id: 'all', name: 'Tất cả', count: 24 },
    { id: 'community-projects', name: 'Dự án cộng đồng', count: 8 },
    { id: 'volunteer-activities', name: 'Hoạt động tình nguyện', count: 6 },
    { id: 'environmental-education', name: 'Giáo dục môi trường', count: 5 },
    { id: 'green-initiatives', name: 'Sáng kiến xanh', count: 5 }
  ]

  const galleryImages = [
    // Dự án cộng đồng
    {
      id: 1,
      src: "/images/gallery/community-garden.jpg",
      alt: "Vườn cộng đồng xanh",
      category: "community-projects",
      title: "Vườn cộng đồng tại phường 5, Quận 3",
      description: "Cộng đồng cùng xây dựng vườn rau sạch, tạo không gian xanh",
      date: "Tháng 3, 2024"
    },
    {
      id: 2,
      src: "/images/gallery/neighborhood-cleanup.jpg",
      alt: "Dọn dẹp khu phố",
      category: "community-projects",
      title: "Chiến dịch dọn dẹp khu phố sạch đẹp",
      description: "Hơn 200 người dân tham gia dọn dẹp 10 tuyến phố",
      date: "Tháng 2, 2024"
    },
    {
      id: 3,
      src: "/images/gallery/eco-village.jpg",
      alt: "Làng sinh thái",
      category: "community-projects",
      title: "Xây dựng làng sinh thái tại Bến Tre",
      description: "Chuyển đổi 3 làng truyền thống thành làng sinh thái",
      date: "Tháng 1, 2024"
    },
    {
      id: 4,
      src: "/images/gallery/community-garden.jpg",
      alt: "Nông nghiệp đô thị",
      category: "community-projects",
      title: "Dự án nông nghiệp đô thị",
      description: "Trồng rau sạch trên sân thượng tại 50 hộ gia đình",
      date: "Tháng 12, 2023"
    },
    {
      id: 5,
      src: "/images/gallery/community-garden.jpg",
      alt: "Tái chế cộng đồng",
      category: "community-projects",
      title: "Hệ thống tái chế cộng đồng",
      description: "Thiết lập 20 điểm thu gom rác tái chế tại các khu dân cư",
      date: "Tháng 11, 2023"
    },
    {
      id: 6,
      src: "/images/gallery/community-garden.jpg",
      alt: "Cộng đồng xanh",
      category: "community-projects",
      title: "Xây dựng cộng đồng xanh",
      description: "Chuyển đổi 5 khu dân cư thành cộng đồng thân thiện môi trường",
      date: "Tháng 10, 2023"
    },
    {
      id: 7,
      src: "/images/gallery/community-garden.jpg",
      alt: "Năng lượng cộng đồng",
      category: "community-projects",
      title: "Dự án năng lượng cộng đồng",
      description: "Lắp đặt pin năng lượng mặt trời cho 100 hộ gia đình",
      date: "Tháng 9, 2023"
    },
    {
      id: 8,
      src: "/images/gallery/community-garden.jpg",
      alt: "Bảo vệ nguồn nước",
      category: "community-projects",
      title: "Bảo vệ nguồn nước cộng đồng",
      description: "Khôi phục và bảo vệ 3 hồ nước tại khu dân cư",
      date: "Tháng 8, 2023"
    },

    // Hoạt động tình nguyện
    {
      id: 9,
      src: "/images/gallery/community-garden.jpg",
      alt: "Dọn dẹp bãi biển",
      category: "volunteer-activities",
      title: "Dọn dẹp bãi biển Vũng Tàu",
      description: "500 tình nguyện viên thu gom 2 tấn rác thải nhựa",
      date: "Tháng 7, 2023"
    },
    {
      id: 10,
      src: "/images/gallery/community-garden.jpg",
      alt: "Dọn dẹp sông",
      category: "volunteer-activities",
      title: "Dọn dẹp sông Sài Gòn",
      description: "300 tình nguyện viên làm sạch 5km bờ sông",
      date: "Tháng 6, 2023"
    },
    {
      id: 11,
      src: "/images/gallery/community-garden.jpg",
      alt: "Bảo vệ rừng",
      category: "volunteer-activities",
      title: "Bảo vệ rừng ngập mặn Cần Giờ",
      description: "Trồng và chăm sóc 10,000 cây đước mới",
      date: "Tháng 5, 2023"
    },
    {
      id: 12,
      src: "/images/gallery/community-garden.jpg",
      alt: "Dọn dẹp đô thị",
      category: "volunteer-activities",
      title: "Dọn dẹp công viên đô thị",
      description: "Làm sạch 15 công viên tại TP.HCM",
      date: "Tháng 4, 2023"
    },
    {
      id: 13,
      src: "/images/gallery/community-garden.jpg",
      alt: "Dọn dẹp núi",
      category: "volunteer-activities",
      title: "Dọn dẹp núi Bà Đen",
      description: "Thu gom rác thải và trồng cây xanh",
      date: "Tháng 3, 2023"
    },
    {
      id: 14,
      src: "/images/gallery/community-garden.jpg",
      alt: "Dọn dẹp hồ",
      category: "volunteer-activities",
      title: "Làm sạch hồ Tây",
      description: "Bảo vệ môi trường hồ nước lớn nhất Hà Nội",
      date: "Tháng 2, 2023"
    },

    // Giáo dục môi trường
    {
      id: 15,
      src: "/images/gallery/community-garden.jpg",
      alt: "Giáo dục tại trường học",
      category: "environmental-education",
      title: "Chương trình giáo dục môi trường",
      description: "Đào tạo 50,000 học sinh về bảo vệ môi trường",
      date: "Tháng 1, 2023"
    },
    {
      id: 16,
      src: "/images/gallery/community-garden.jpg",
      alt: "Hội thảo cộng đồng",
      category: "environmental-education",
      title: "Hội thảo môi trường cộng đồng",
      description: "Tổ chức 100 hội thảo tại các khu dân cư",
      date: "Tháng 12, 2023"
    },
    {
      id: 17,
      src: "/images/gallery/community-garden.jpg",
      alt: "Đào tạo thanh niên",
      category: "environmental-education",
      title: "Đào tạo thanh niên về môi trường",
      description: "Đào tạo 5,000 thanh niên làm tình nguyện viên",
      date: "Tháng 11, 2023"
    },
    {
      id: 18,
      src: "/images/gallery/community-garden.jpg",
      alt: "Giáo dục gia đình",
      category: "environmental-education",
      title: "Giáo dục môi trường gia đình",
      description: "Hướng dẫn 10,000 gia đình thực hành xanh",
      date: "Tháng 10, 2023"
    },
    {
      id: 19,
      src: "/images/gallery/community-garden.jpg",
      alt: "Giáo dục trực tuyến",
      category: "environmental-education",
      title: "Khóa học môi trường trực tuyến",
      description: "Cung cấp kiến thức cho 100,000 người dân",
      date: "Tháng 9, 2023"
    },

    // Sáng kiến xanh
    {
      id: 20,
      src: "/images/gallery/green-innovation.jpg",
      alt: "Sáng kiến xanh",
      category: "green-initiatives",
      title: "Sáng kiến xanh cộng đồng",
      description: "Thu thập và thực hiện 500 ý tưởng xanh",
      date: "Tháng 8, 2023"
    },
    {
      id: 21,
      src: "/images/gallery/eco-friendly-products.jpg",
      alt: "Sản phẩm thân thiện môi trường",
      category: "green-initiatives",
      title: "Phát triển sản phẩm xanh",
      description: "Hỗ trợ 100 hộ gia đình sản xuất sản phẩm xanh",
      date: "Tháng 7, 2023"
    },
    {
      id: 22,
      src: "/images/gallery/green-technology.jpg",
      alt: "Công nghệ xanh",
      category: "green-initiatives",
      title: "Ứng dụng công nghệ xanh",
      description: "Triển khai 20 dự án công nghệ xanh cộng đồng",
      date: "Tháng 6, 2023"
    },
    {
      id: 23,
      src: "/images/gallery/sustainable-living.jpg",
      alt: "Lối sống bền vững",
      category: "green-initiatives",
      title: "Khuyến khích lối sống bền vững",
      description: "Hướng dẫn 1,000 hộ gia đình sống xanh",
      date: "Tháng 5, 2023"
    },
    {
      id: 24,
      src: "/images/gallery/community-awards.jpg",
      alt: "Giải thưởng cộng đồng",
      category: "green-initiatives",
      title: "Giải thưởng cộng đồng xanh",
      description: "Vinh danh 50 cá nhân và tổ chức xuất sắc",
      date: "Tháng 4, 2023"
    }
  ]

  const filteredImages = selectedCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory)

  const openModal = (imageSrc: string) => {
    setSelectedImage(imageSrc)
  }

  const closeModal = () => {
    setSelectedImage(null)
  }

  return (
    <section 
      ref={sectionRef}
      id="gallery" 
      className={`bg-white section-padding transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="container-custom">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 delay-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Kho ảnh <span className="text-evergreen-600">Cộng đồng</span> giúp ích môi trường
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Những khoảnh khắc đáng nhớ về hoạt động bảo vệ môi trường của cộng đồng, 
            thể hiện tinh thần đoàn kết và trách nhiệm vì một tương lai xanh bền vững.
          </p>
        </div>

        {/* Category Filter */}
        <div className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-evergreen-600 text-white shadow-lg'
                  : 'bg-evergreen-50 text-evergreen-700 hover:bg-evergreen-100'
              }`}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className={`grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {filteredImages.map((image, index) => (
            <div 
              key={image.id}
              className={`group cursor-pointer transition-all duration-500 delay-${(index % 8) * 100} ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
              onClick={() => openModal(image.src)}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="aspect-square bg-evergreen-100 flex items-center justify-center">
                  <img 
                    src={image.src} 
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      // 如果图片加载失败，显示默认内容
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.innerHTML = `
                          <div class="w-full h-full bg-evergreen-100 flex items-center justify-center">
                            <div class="text-center">
                              <div class="w-16 h-16 bg-evergreen-200 rounded-full flex items-center justify-center mb-3 mx-auto">
                                <span class="text-evergreen-600 text-2xl">🌱</span>
                              </div>
                              <span class="text-evergreen-700 font-medium text-sm block">${image.title}</span>
                            </div>
                          </div>
                        `;
                      }
                    }}
                  />
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="font-bold text-sm mb-1">{image.title}</h3>
                    <p className="text-xs opacity-90 mb-2">{image.description}</p>
                    <p className="text-xs opacity-75">{image.date}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredImages.length === 0 && (
          <div className={`text-center py-16 transition-all duration-1000 delay-800 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="w-24 h-24 bg-evergreen-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-evergreen-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Không có ảnh nào</h3>
            <p className="text-gray-600">Danh mục này chưa có ảnh nào được thêm vào.</p>
          </div>
        )}
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div className="relative max-w-4xl max-h-full">
            <img 
              src={selectedImage} 
              alt="Gallery Image"
              className="w-full h-auto rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
