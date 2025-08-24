"use client"

import { useState, useEffect, useRef } from 'react'

export default function Team() {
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

  const teamMembers = [
    {
      name: "Nguyễn Văn Minh",
      position: "CEO & Founder",
      expertise: "Công nghệ xanh & Phát triển bền vững",
      experience: "15+ năm kinh nghiệm",
      avatar: "/images/team/nguyen-van-an.png",
      description: "Chuyên gia hàng đầu về công nghệ xanh với hơn 15 năm kinh nghiệm trong lĩnh vực năng lượng tái tạo và phát triển bền vững."
    },
    {
      name: "Trần Thị Lan",
      position: "CTO",
      expertise: "Công nghệ IoT & AI",
      experience: "12+ năm kinh nghiệm",
      avatar: "/images/team/nguyen-van-an.png",
      description: "Chuyên gia về công nghệ IoT và trí tuệ nhân tạo, đã phát triển nhiều hệ thống giám sát môi trường thông minh."
    },
    {
      name: "Lê Hoàng Nam",
      position: "Head of Engineering",
      expertise: "Hệ thống năng lượng",
      experience: "10+ năm kinh nghiệm",
      avatar: "/images/team/nguyen-van-an.png",
      description: "Kỹ sư trưởng chuyên về thiết kế và triển khai các hệ thống năng lượng tái tạo quy mô lớn."
    },
    {
      name: "Phạm Thu Hương",
      position: "Head of Sustainability",
      expertise: "Tư vấn bền vững",
      experience: "8+ năm kinh nghiệm",
      avatar: "/images/team/nguyen-van-an.png",
      description: "Chuyên gia tư vấn chiến lược phát triển bền vững, giúp doanh nghiệp chuyển đổi xanh hiệu quả."
    },
    {
      name: "Vũ Đức Anh",
      position: "Senior Developer",
      expertise: "Phát triển phần mềm",
      experience: "6+ năm kinh nghiệm",
      avatar: "/images/team/nguyen-van-an.png",
      description: "Lập trình viên cao cấp chuyên về phát triển các ứng dụng công nghệ xanh và hệ thống quản lý môi trường."
    },
    {
      name: "Hoàng Thị Mai",
      position: "Environmental Specialist",
      expertise: "Khoa học môi trường",
      experience: "5+ năm kinh nghiệm",
      avatar: "/images/team/nguyen-van-an.png",
      description: "Chuyên gia khoa học môi trường, chuyên về đánh giá tác động môi trường và đề xuất giải pháp bảo vệ."
    }
  ]

  const stats = [
    { number: "25+", label: "Thành viên" },
    { number: "150+", label: "Dự án thành công" },
    { number: "50+", label: "Khách hàng" },
    { number: "10+", label: "Năm kinh nghiệm" }
  ]

  return (
    <section 
      ref={sectionRef}
      id="team" 
      className="bg-evergreen-50 section-padding"
    >
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16" data-aos="fade-up" data-aos-duration="1000">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Đội ngũ <span className="text-evergreen-600">Chuyên nghiệp</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Đội ngũ chuyên gia giàu kinh nghiệm và tâm huyết, 
            cam kết mang đến những giải pháp công nghệ xanh chất lượng cao.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center" data-aos="fade-up" data-aos-duration="800" data-aos-delay={index * 200}>
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="text-3xl font-bold text-evergreen-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Team Members */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-500"
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay={index * 200}
            >
              <div className="text-center mb-6">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden bg-evergreen-100 flex items-center justify-center">
                  <img 
                    src={member.avatar} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // 如果图片加载失败，显示默认头像
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.innerHTML = `
                          <div class="w-full h-full bg-evergreen-100 rounded-full flex items-center justify-center">
                            <span class="text-evergreen-600 text-3xl font-bold">${member.name.charAt(0)}</span>
                          </div>
                        `;
                      }
                    }}
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <div className="mb-3">
                  <span className="inline-block px-3 py-1.5 bg-gradient-to-r from-evergreen-100 to-mint-100 text-evergreen-700 font-medium rounded-full border border-evergreen-200 hover:border-evergreen-300 hover:from-evergreen-200 hover:to-mint-200 transition-all duration-300 shadow-sm text-sm">
                    {member.position}
                  </span>
                </div>
                <p className="text-gray-500 text-sm mb-2">
                  {member.expertise}
                </p>
                <p className="text-evergreen-500 text-sm font-medium">
                  {member.experience}
                </p>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed text-center">
                {member.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
