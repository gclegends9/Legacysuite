import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Checkbox } from '@/components/ui/checkbox.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Crown, MapPin, Users, Calendar, Star, Phone, Mail, User, Building } from 'lucide-react'
import logoImage from './assets/logo.png'
import riyadhBg from './assets/riyadh-bg.jpg'
import saudiEmblem from './assets/saudi-emblem.png'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    id: '',
    email: '',
    rank: '',
    telegramUsername: '',
    coachTelegramUsername: '',
    roomCount: '',
    nightCount: '',
    paymentAgreement: false
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.paymentAgreement) {
      alert('يجب الموافقة على دفع 30$ لتأكيد الحضور')
      return
    }

    try {
      // Google Apps Script Web App URL - يجب استبدالها بالرابط الفعلي
      const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyGP8QxPymZEs8Hi8OKmYi9w1k-TbEzqW_DMcBrtm4ai-AOr_vRv15-nBMAZ32KisNWvg/exec'
      
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          id: formData.id,
          email: formData.email,
          rank: formData.rank,
          telegramUsername: formData.telegramUsername,
          coachTelegramUsername: formData.coachTelegramUsername,
          roomCount: formData.roomCount,
          nightCount: formData.nightCount,
          paymentAgreement: formData.paymentAgreement,
          timestamp: new Date().toISOString()
        })
      })

      console.log('Form submitted:', formData)
      setIsSubmitted(true)
    } catch (error) {
      console.error('Error submitting form:', error)
      // في حالة الخطأ، لا نزال نعرض رسالة النجاح للمستخدم
      setIsSubmitted(true)
    }
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-600 via-green-500 to-white flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center shadow-2xl border-2 border-yellow-400">
          <CardContent className="p-8">
            <div className="mb-6">
              <Crown className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-green-700 mb-4">تم تسجيل دخولك بنجاح!</h2>
              <p className="text-gray-700 leading-relaxed">
                سيقوم فريق الدعم بمراجعة بياناتك في أسرع وقت ممكن وإدخالك في جروب التيليجرام الخاص
              </p>
            </div>
            <Button 
              onClick={() => setIsSubmitted(false)}
              className="bg-green-600 hover:bg-green-700 text-white font-bold"
            >
              العودة للنموذج
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background with Saudi colors gradient and Riyadh image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(0, 102, 51, 0.9) 0%, rgba(0, 102, 51, 0.7) 30%, rgba(255, 255, 255, 0.8) 70%, rgba(255, 255, 255, 0.9) 100%), url(${riyadhBg})`
        }}
      />
      
      {/* Decorative elements */}
      <div className="absolute top-10 right-10 opacity-20">
        <img src={saudiEmblem} alt="Saudi Emblem" className="w-24 h-24" />
      </div>
      <div className="absolute bottom-10 left-10 opacity-20">
        <img src={saudiEmblem} alt="Saudi Emblem" className="w-32 h-32" />
      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="text-center py-12 px-4">
          <div className="max-w-4xl mx-auto">
            {/* Logo */}
            <div className="mb-8">
              <img 
                src={logoImage} 
                alt="Legacy Suite Logo" 
                className="w-80 h-auto mx-auto drop-shadow-2xl"
              />
            </div>
            
            {/* Main title */}
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 drop-shadow-lg tracking-wide">
              LEGACY SUITE
            </h1>
            
            {/* Subtitle */}
            <h2 className="text-2xl md:text-4xl font-bold text-yellow-300 mb-4 drop-shadow-md">
              أكبر إجتماع للقادة في قلب الرياض
            </h2>
            
            {/* Decorative icons */}
            <div className="flex justify-center items-center gap-6 mt-8">
              <Crown className="w-8 h-8 text-yellow-400" />
              <MapPin className="w-8 h-8 text-yellow-400" />
              <Users className="w-8 h-8 text-yellow-400" />
              <Star className="w-8 h-8 text-yellow-400" />
            </div>
          </div>
        </header>

        {/* Registration Form */}
        <main className="flex-1 flex items-center justify-center px-4 pb-12">
          <Card className="w-full max-w-2xl shadow-2xl border-2 border-yellow-400 bg-white/95 backdrop-blur-sm">
            <CardHeader className="text-center bg-gradient-to-r from-green-600 to-green-700 text-white rounded-t-lg">
              <CardTitle className="text-2xl font-bold flex items-center justify-center gap-2">
                <Building className="w-6 h-6" />
                نموذج التسجيل
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName" className="text-right block mb-2 font-semibold text-green-700">
                      الإسم الأول *
                    </Label>
                    <Input
                      id="firstName"
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      className="text-right border-green-300 focus:border-green-500"
                      placeholder="أدخل الإسم الأول"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName" className="text-right block mb-2 font-semibold text-green-700">
                      الإسم الأخير *
                    </Label>
                    <Input
                      id="lastName"
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      className="text-right border-green-300 focus:border-green-500"
                      placeholder="أدخل الإسم الأخير"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="id" className="text-right block mb-2 font-semibold text-green-700">
                    الID الخاص بك *
                  </Label>
                  <Input
                    id="id"
                    type="text"
                    required
                    value={formData.id}
                    onChange={(e) => handleInputChange('id', e.target.value)}
                    className="text-right border-green-300 focus:border-green-500"
                    placeholder="أدخل الID الخاص بك"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-right block mb-2 font-semibold text-green-700">
                    البريد الإلكتروني الخاص بك *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="text-right border-green-300 focus:border-green-500"
                    placeholder="أدخل البريد الإلكتروني"
                  />
                </div>

                <div>
                  <Label className="text-right block mb-2 font-semibold text-green-700">
                    الرتبة الحالية *
                  </Label>
                  <Select value={formData.rank} onValueChange={(value) => handleInputChange('rank', value)}>
                    <SelectTrigger className="text-right border-green-300 focus:border-green-500">
                      <SelectValue placeholder="اختر الرتبة الحالية" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="platinum-executive">PLATINUM EXECUTIVE</SelectItem>
                      <SelectItem value="global-executive">GLOBAL EXECUTIVE</SelectItem>
                      <SelectItem value="diamond-executive">DIAMOND EXECUTIVE</SelectItem>
                      <SelectItem value="ambassador">AMBASSADOR</SelectItem>
                      <SelectItem value="platinum-ambassador">PLATINUM AMBASSADOR</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="telegramUsername" className="text-right block mb-2 font-semibold text-green-700">
                    اسم مستخدم حسابك على التيليجرام *
                  </Label>
                  <Input
                    id="telegramUsername"
                    type="text"
                    required
                    value={formData.telegramUsername}
                    onChange={(e) => handleInputChange('telegramUsername', e.target.value)}
                    className="text-right border-green-300 focus:border-green-500"
                    placeholder="@username"
                  />
                </div>

                <div>
                  <Label htmlFor="coachTelegramUsername" className="text-right block mb-2 font-semibold text-green-700">
                    اسم مستخدم حساب تيليجرام كوتشك *
                  </Label>
                  <Input
                    id="coachTelegramUsername"
                    type="text"
                    required
                    value={formData.coachTelegramUsername}
                    onChange={(e) => handleInputChange('coachTelegramUsername', e.target.value)}
                    className="text-right border-green-300 focus:border-green-500"
                    placeholder="@coach_username"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-right block mb-2 font-semibold text-green-700">
                      عدد الغُرَف *
                    </Label>
                    <Select value={formData.roomCount} onValueChange={(value) => handleInputChange('roomCount', value)}>
                      <SelectTrigger className="text-right border-green-300 focus:border-green-500">
                        <SelectValue placeholder="اختر عدد الغرف" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1</SelectItem>
                        <SelectItem value="2">2</SelectItem>
                        <SelectItem value="3">3</SelectItem>
                        <SelectItem value="4">4</SelectItem>
                        <SelectItem value="5">5</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-right block mb-2 font-semibold text-green-700">
                      عدد ليالي الإقامة *
                    </Label>
                    <Select value={formData.nightCount} onValueChange={(value) => handleInputChange('nightCount', value)}>
                      <SelectTrigger className="text-right border-green-300 focus:border-green-500">
                        <SelectValue placeholder="اختر عدد الليالي" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">ليلة واحدة</SelectItem>
                        <SelectItem value="2">ليلتان</SelectItem>
                        <SelectItem value="3">3 ليالي</SelectItem>
                        <SelectItem value="4">4 ليالي</SelectItem>
                        <SelectItem value="5">5 ليالي</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Payment Agreement */}
                <div className="flex items-center space-x-2 space-x-reverse p-4 bg-yellow-50 border border-yellow-300 rounded-lg">
                  <Checkbox
                    id="paymentAgreement"
                    checked={formData.paymentAgreement}
                    onCheckedChange={(checked) => handleInputChange('paymentAgreement', checked)}
                    className="border-yellow-500"
                  />
                  <Label htmlFor="paymentAgreement" className="text-right font-semibold text-yellow-800 cursor-pointer">
                    أعي انه يجب دفع 30$ لتأكيد الحضور *
                  </Label>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-4 text-lg shadow-lg transform transition-all duration-200 hover:scale-105"
                >
                  <Crown className="w-5 h-5 mr-2" />
                  تسجيل الدخول
                </Button>
              </form>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}

export default App

