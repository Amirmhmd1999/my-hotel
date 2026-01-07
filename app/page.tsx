import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800">
      {/* Navigation */}
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-blue-600">🏨 هتل سزار</h1>
          <div className="space-x-6 text-right">
            <a href="#" className="text-gray-700 hover:text-blue-600 font-semibold">خانه</a>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-semibold">اتاق‌ها</a>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-semibold">رزرو</a>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-semibold">تماس</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-white py-32 px-4 text-center">
        <h2 className="text-5xl font-bold mb-4">خوش‌آمدید به هتل سزار فرودگاهی</h2>
        <p className="text-2xl mb-8 opacity-90">بهترین اقامتگاه در نیقوسیا</p>
        <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-10 py-4 rounded-lg font-bold text-xl">
          رزرو کنید
        </button>
      </section>

      {/* Rooms Section */}
      <section className="max-w-7xl mx-auto py-20 px-4">
        <h3 className="text-4xl font-bold mb-12 text-center text-white">اتاق‌های ما</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'اتاق استاندارد', price: '۱۵۰,۰۰۰', desc: '۲ تخت، حمام خصوصی' },
            { name: 'اتاق دلوکس', price: '۲۵۰,۰۰۰', desc: '۲ تخت، جکوزی، نیمه رو' },
            { name: 'سوئیت خاکستری', price: '۴۰۰,۰۰۰', desc: '۳ تخت، آشپزخانه، ۲ حمام' },
          ].map((room, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-blue-400 to-blue-600 h-48 flex items-center justify-center text-white text-2xl font-bold">
                اتاق {idx + 1}
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold mb-2">{room.name}</h4>
                <p className="text-gray-600 mb-4">{room.desc}</p>
                <p className="text-3xl font-bold text-blue-600 mb-4">{room.price} تومان</p>
                <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 font-bold">
                  جزئیات بیشتر
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-lg">&copy; ۲۰۲۶ هتل سزار فرودگاهی. تمام حقوق محفوظ است.</p>
          <p className="text-gray-400 mt-2">نیقوسیا، قبرس شمالی</p>
        </div>
      </footer>
    </div>
  );
}
