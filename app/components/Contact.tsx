'use client'

import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    service: 'general'
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Xử lý gửi form ở đây
    console.log('Form submitted:', formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <section id="contact" className="bg-white section-padding">
      <div className="container-custom">
        <div className="text-center mb-16" data-aos="fade-up" data-aos-duration="1000">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Liên hệ <span className="text-evergreen-600">EverGreen</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Sẵn sàng bắt đầu dự án xanh của bạn? 
            Hãy liên hệ với chúng tôi để được tư vấn miễn phí.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8" data-aos="fade-right" data-aos-duration="1000">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Hãy để chúng tôi giúp bạn
              </h3>
              <p className="text-gray-600 leading-relaxed mb-8">
                Đội ngũ chuyên gia của EverGreen sẵn sàng hỗ trợ bạn trong việc 
                lên kế hoạch và triển khai các dự án công nghệ xanh. 
                Hãy để lại thông tin để chúng tôi có thể liên hệ tư vấn chi tiết.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4" data-aos="fade-up" data-aos-duration="800" data-aos-delay="200">
                <div className="w-12 h-12 bg-evergreen-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-evergreen-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Địa chỉ</h4>
                  <p className="text-gray-600">123 Đường Xanh, Quận 1, TP.HCM</p>
                </div>
              </div>

              <div className="flex items-start space-x-4" data-aos="fade-up" data-aos-duration="800" data-aos-delay="400">
                <div className="w-12 h-12 bg-mint-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-mint-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Điện thoại</h4>
                  <p className="text-gray-600">+84 28 1234 5678</p>
                </div>
              </div>

              <div className="flex items-start space-x-4" data-aos="fade-up" data-aos-duration="800" data-aos-delay="600">
                <div className="w-12 h-12 bg-evergreen-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-evergreen-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                  <p className="text-gray-600">info@evergreen.com.vn</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-evergreen-50 to-mint-50 rounded-2xl p-6" data-aos="fade-up" data-aos-duration="800" data-aos-delay="800">
              <h4 className="font-semibold text-gray-900 mb-3">Giờ làm việc</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Thứ 2 - Thứ 6:</span>
                  <span>8:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Thứ 7:</span>
                  <span>8:00 - 12:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Chủ nhật:</span>
                  <span>Nghỉ</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div data-aos="fade-left" data-aos-duration="1000" data-aos-delay="300">
            <div className="bg-evergreen-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Gửi tin nhắn cho chúng tôi
              </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div data-aos="fade-up" data-aos-duration="800" data-aos-delay="400">
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Họ và tên *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-evergreen-500 focus:border-transparent transition-colors"
                    placeholder="Nhập họ và tên"
                  />
                </div>
                
                <div data-aos="fade-up" data-aos-duration="800" data-aos-delay="500">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-evergreen-500 focus:border-transparent transition-colors"
                    placeholder="Nhập email"
                  />
                </div>
              </div>

              <div data-aos="fade-up" data-aos-duration="800" data-aos-delay="600">
                <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                  Công ty/Tổ chức
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-evergreen-500 focus:border-transparent transition-colors"
                  placeholder="Nhập tên công ty"
                />
              </div>

              <div data-aos="fade-up" data-aos-duration="800" data-aos-delay="700">
                <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                  Dịch vụ quan tâm
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-evergreen-500 focus:border-transparent transition-colors"
                >
                  <option value="general">Tư vấn chung</option>
                  <option value="solar">Năng lượng mặt trời</option>
                  <option value="waste">Quản lý chất thải</option>
                  <option value="building">Tòa nhà xanh</option>
                  <option value="monitoring">Giám sát môi trường</option>
                  <option value="consulting">Tư vấn bền vững</option>
                </select>
              </div>

              <div data-aos="fade-up" data-aos-duration="800" data-aos-delay="800">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Tin nhắn *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-evergreen-500 focus:border-transparent transition-colors resize-none"
                  placeholder="Mô tả dự án hoặc yêu cầu của bạn"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full btn-primary text-lg py-4"
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay="900"
              >
                Gửi tin nhắn
              </button>
            </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
