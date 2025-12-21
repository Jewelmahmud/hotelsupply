import { useState } from 'react';
import {
  HelpCircle,
  Search,
  Book,
  MessageCircle,
  Mail,
  Phone,
  Video,
  FileText,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  CheckCircle,
  AlertCircle,
  Info,
  Lightbulb
} from 'lucide-react';

const Help = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqCategories = [
    {
      category: 'শুরু করা',
      icon: Lightbulb,
      questions: [
        {
          question: 'কিভাবে একটি নতুন রিজার্ভেশন তৈরি করব?',
          answer: 'রিজার্ভেশন পেজে যান এবং "নতুন রিজার্ভেশন" বাটনে ক্লিক করুন। অতিথির তথ্য, রুম নির্বাচন, এবং তারিখ নির্ধারণ করুন। তারপর "সংরক্ষণ করুন" বাটনে ক্লিক করুন।'
        },
        {
          question: 'কিভাবে একটি রুমের অবস্থা পরিবর্তন করব?',
          answer: 'রুম পেজে যান, যে রুমের অবস্থা পরিবর্তন করতে চান তার উপর ক্লিক করুন। "সম্পাদনা" বাটনে ক্লিক করুন এবং নতুন অবস্থা নির্বাচন করুন।'
        },
        {
          question: 'কিভাবে ইনভেন্টরি আইটেম যোগ করব?',
          answer: 'ইনভেন্টরি পেজে যান এবং "নতুন আইটেম যোগ করুন" বাটনে ক্লিক করুন। আইটেমের নাম, বিভাগ, পরিমাণ, এবং মূল্য লিখুন।'
        },
      ]
    },
    {
      category: 'রিজার্ভেশন',
      icon: Book,
      questions: [
        {
          question: 'কিভাবে একটি রিজার্ভেশন বাতিল করব?',
          answer: 'রিজার্ভেশন পেজে যান, যে রিজার্ভেশন বাতিল করতে চান সেটি খুঁজুন। "সম্পাদনা" বাটনে ক্লিক করুন এবং অবস্থা "বাতিল" এ পরিবর্তন করুন।'
        },
        {
          question: 'কিভাবে চেক-ইন প্রক্রিয়া সম্পন্ন করব?',
          answer: 'রিজার্ভেশন পেজে যান এবং চেক-ইন করতে চাওয়া রিজার্ভেশন নির্বাচন করুন। "চেক-ইন" বাটনে ক্লিক করুন এবং অতিথির তথ্য যাচাই করুন।'
        },
        {
          question: 'কিভাবে পেমেন্ট রেকর্ড করব?',
          answer: 'রিজার্ভেশন বিবরণ পেজে যান এবং "পেমেন্ট" ট্যাবে ক্লিক করুন। পেমেন্ট পরিমাণ এবং পদ্ধতি নির্বাচন করুন।'
        },
      ]
    },
    {
      category: 'হাউজকিপিং',
      icon: CheckCircle,
      questions: [
        {
          question: 'কিভাবে একটি রুম পরিষ্কারের জন্য চিহ্নিত করব?',
          answer: 'হাউজকিপিং পেজে যান, রুম নির্বাচন করুন এবং "নতুন টাস্ক" বাটনে ক্লিক করুন। টাস্কের ধরন এবং অগ্রাধিকার নির্বাচন করুন।'
        },
        {
          question: 'কিভাবে পরিষ্কারের সময়সূচী দেখব?',
          answer: 'হাউজকিপিং পেজে "আজকের সময়সূচী" সেকশনে আপনি সব পরিকল্পিত পরিষ্কারের কাজ দেখতে পাবেন।'
        },
        {
          question: 'কিভাবে একটি রুম পরিদর্শন সম্পন্ন করব?',
          answer: 'হাউজকিপিং পেজে, যে রুম পরিদর্শন করতে চান সেটি নির্বাচন করুন। "পরিদর্শন সম্পন্ন করুন" বাটনে ক্লিক করুন এবং ফলাফল লিখুন।'
        },
      ]
    },
    {
      category: 'ইনভেন্টরি',
      icon: FileText,
      questions: [
        {
          question: 'কিভাবে কম স্টক সতর্কতা পাব?',
          answer: 'ইনভেন্টরি পেজে, কম স্টক আইটেমগুলি লাল রঙে দেখানো হবে। আপনি "কম স্টক সতর্কতা" সেকশনে সব কম স্টক আইটেম দেখতে পাবেন।'
        },
        {
          question: 'কিভাবে একটি ক্রয় আদেশ তৈরি করব?',
          answer: 'ইনভেন্টরি পেজে "ক্রয় আদেশ" বাটনে ক্লিক করুন। যে আইটেম ক্রয় করতে চান সেগুলি নির্বাচন করুন এবং সরবরাহকারী নির্বাচন করুন।'
        },
        {
          question: 'কিভাবে স্টক আপডেট করব?',
          answer: 'ইনভেন্টরি আইটেমের "সম্পাদনা" বাটনে ক্লিক করুন। নতুন স্টক পরিমাণ লিখুন এবং "সংরক্ষণ করুন" বাটনে ক্লিক করুন।'
        },
      ]
    },
    {
      category: 'রিপোর্ট',
      icon: Book,
      questions: [
        {
          question: 'কিভাবে আয় রিপোর্ট দেখব?',
          answer: 'রিপোর্ট পেজে যান এবং "আয়" ট্যাব নির্বাচন করুন। আপনি মাসিক, ত্রৈমাসিক, বা বার্ষিক আয় দেখতে পারবেন।'
        },
        {
          question: 'কিভাবে রিপোর্ট ডাউনলোড করব?',
          answer: 'রিপোর্ট পেজে "রিপোর্ট ডাউনলোড করুন" বাটনে ক্লিক করুন। আপনি PDF বা Excel ফরম্যাটে ডাউনলোড করতে পারবেন।'
        },
        {
          question: 'কিভাবে কাস্টম রিপোর্ট তৈরি করব?',
          answer: 'রিপোর্ট পেজে "কাস্টম রিপোর্ট" বাটনে ক্লিক করুন। তারিখ পরিসর, বিভাগ, এবং অন্যান্য ফিল্টার নির্বাচন করুন।'
        },
      ]
    },
  ];

  const supportOptions = [
    {
      title: 'ইমেইল সাপোর্ট',
      description: 'আমাদের ইমেইল করুন',
      icon: Mail,
      contact: 'support@hotel.com',
      action: 'mailto:support@hotel.com'
    },
    {
      title: 'ফোন সাপোর্ট',
      description: 'আমাদের কল করুন',
      icon: Phone,
      contact: '+880 1712-345678',
      action: 'tel:+8801712345678'
    },
    {
      title: 'লাইভ চ্যাট',
      description: 'আমাদের সাথে চ্যাট করুন',
      icon: MessageCircle,
      contact: '২৪/৭ এ্যভেইলেবল',
      action: '#'
    },
    {
      title: 'ভিডিও টিউটোরিয়াল',
      description: 'ভিডিও গাইড দেখুন',
      icon: Video,
      contact: '১০+ ভিডিও',
      action: '#'
    },
  ];

  const quickLinks = [
    { title: 'ব্যবহারকারী গাইড', icon: Book, link: '#' },
    { title: 'API ডকুমেন্টেশন', icon: FileText, link: '#' },
    { title: 'ভিডিও টিউটোরিয়াল', icon: Video, link: '#' },
    { title: 'সাম্প্রতিক আপডেট', icon: Info, link: '#' },
  ];

  const filteredFaqs = faqCategories.map(category => ({
    ...category,
    questions: category.questions.filter(q =>
      q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="p-8 max-w-[2200px] mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2" style={{
          background: 'linear-gradient(135deg, #134E31 0%, #5EBD94 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          সাহায্য ও সহায়তা
        </h1>
        <p className="text-gray-500 text-lg">
          প্রশ্নের উত্তর খুঁজুন বা আমাদের সাথে যোগাযোগ করুন
        </p>
      </div>

      {/* Search */}
      <div className="mb-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: '#8FB8A8' }} />
          <input
            type="text"
            placeholder="আপনার প্রশ্ন লিখুন..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 text-base font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
            style={{ borderRadius: '6px', color: '#134E31' }}
          />
        </div>
      </div>

      {/* Support Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {supportOptions.map((option, index) => {
          const IconComponent = option.icon;
          return (
            <a
              key={index}
              href={option.action}
              className="bg-white p-6 shadow-lg border-2 border-gray-100 transition-all duration-200 hover:shadow-xl hover:-translate-y-1"
              style={{ borderRadius: '6px', borderColor: 'rgba(94, 189, 148, 0.2)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#5EBD94';
                e.currentTarget.style.backgroundColor = 'rgba(94, 189, 148, 0.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(94, 189, 148, 0.2)';
                e.currentTarget.style.backgroundColor = 'white';
              }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 flex items-center justify-center"
                  style={{
                    borderRadius: '6px',
                    backgroundColor: '#13452D'
                  }}
                >
                  <IconComponent className="w-6 h-6" style={{ color: 'white' }} />
                </div>
                <div>
                  <h3 className="font-bold text-sm" style={{ color: '#134E31' }}>{option.title}</h3>
                  <p className="text-xs text-gray-500">{option.description}</p>
                </div>
              </div>
              <div className="text-sm font-semibold" style={{ color: '#5EBD94' }}>
                {option.contact}
              </div>
            </a>
          );
        })}
      </div>

      {/* Quick Links */}
      <div className="bg-white p-6 shadow-lg border border-gray-100 mb-8" style={{ borderRadius: '6px' }}>
        <h2 className="text-xl font-bold mb-4" style={{ color: '#134E31' }}>দ্রুত লিংক</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickLinks.map((link, index) => {
            const IconComponent = link.icon;
            return (
              <a
                key={index}
                href={link.link}
                className="flex items-center gap-3 p-4 border transition-all duration-200 hover:shadow-md"
                style={{
                  borderRadius: '6px',
                  borderColor: 'rgba(94, 189, 148, 0.2)',
                  backgroundColor: 'rgba(94, 189, 148, 0.05)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#5EBD94';
                  e.currentTarget.style.backgroundColor = 'rgba(94, 189, 148, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(94, 189, 148, 0.2)';
                  e.currentTarget.style.backgroundColor = 'rgba(94, 189, 148, 0.05)';
                }}
              >
                <IconComponent className="w-5 h-5" style={{ color: '#5EBD94' }} />
                <span className="font-semibold text-sm" style={{ color: '#134E31' }}>{link.title}</span>
                <ExternalLink className="w-4 h-4 ml-auto" style={{ color: '#8FB8A8' }} />
              </a>
            );
          })}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-6" style={{ color: '#134E31' }}>প্রায়শই জিজ্ঞাসিত প্রশ্ন</h2>
        <div className="space-y-4">
          {filteredFaqs.map((category, categoryIndex) => {
            const CategoryIcon = category.icon;
            return (
              <div key={categoryIndex} className="bg-white shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
                <div className="p-4 border-b border-gray-200" style={{ backgroundColor: 'rgba(94, 189, 148, 0.05)' }}>
                  <div className="flex items-center gap-3">
                    <CategoryIcon className="w-5 h-5" style={{ color: '#5EBD94' }} />
                    <h3 className="font-bold text-lg" style={{ color: '#134E31' }}>{category.category}</h3>
                  </div>
                </div>
                <div className="divide-y divide-gray-100">
                  {category.questions.map((faq, faqIndex) => {
                    const globalIndex = categoryIndex * 100 + faqIndex;
                    const isOpen = openFaq === globalIndex;
                    return (
                      <div key={faqIndex}>
                        <button
                          onClick={() => toggleFaq(globalIndex)}
                          className="w-full flex items-center justify-between p-4 text-left transition-all duration-200 hover:bg-gray-50"
                        >
                          <span className="font-semibold text-sm flex-1" style={{ color: '#134E31' }}>
                            {faq.question}
                          </span>
                          {isOpen ? (
                            <ChevronUp className="w-5 h-5 ml-4" style={{ color: '#5EBD94' }} />
                          ) : (
                            <ChevronDown className="w-5 h-5 ml-4" style={{ color: '#8FB8A8' }} />
                          )}
                        </button>
                        {isOpen && (
                          <div className="p-4 pt-0" style={{ backgroundColor: 'rgba(94, 189, 148, 0.02)' }}>
                            <p className="text-sm text-gray-700 leading-relaxed">{faq.answer}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Contact Support */}
      {filteredFaqs.length === 0 && searchTerm && (
        <div className="bg-white p-8 shadow-lg border border-gray-100 text-center" style={{ borderRadius: '6px' }}>
          <AlertCircle className="w-12 h-12 mx-auto mb-4" style={{ color: '#8FB8A8' }} />
          <h3 className="text-lg font-bold mb-2" style={{ color: '#134E31' }}>
            কোন ফলাফল পাওয়া যায়নি
          </h3>
          <p className="text-gray-500 text-sm mb-4">
            আপনার অনুসন্ধানের সাথে মিলে এমন কোন FAQ পাওয়া যায়নি
          </p>
          <a
            href="mailto:support@hotel.com"
            className="inline-flex items-center gap-2 px-6 py-3 font-bold text-sm transition-all duration-300 hover:-translate-y-1"
            style={{
              borderRadius: '6px',
              backgroundColor: '#13452D',
              color: 'white',
              boxShadow: '0 10px 25px -5px rgba(19, 69, 45, 0.3)'
            }}
          >
            <Mail className="w-5 h-5" />
            আমাদের সাথে যোগাযোগ করুন
          </a>
        </div>
      )}

      {/* Help Tips */}
      <div className="bg-white p-6 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
        <h2 className="text-xl font-bold mb-4" style={{ color: '#134E31' }}>সহায়ক টিপস</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 border" style={{ borderRadius: '6px', borderColor: 'rgba(94, 189, 148, 0.2)', backgroundColor: 'rgba(94, 189, 148, 0.05)' }}>
            <Info className="w-5 h-5 mb-2" style={{ color: '#5EBD94' }} />
            <h4 className="font-bold text-sm mb-1" style={{ color: '#134E31' }}>দ্রুত অনুসন্ধান</h4>
            <p className="text-xs text-gray-600">Ctrl+F বা Cmd+F চাপুন দ্রুত অনুসন্ধান করতে</p>
          </div>
          <div className="p-4 border" style={{ borderRadius: '6px', borderColor: 'rgba(94, 189, 148, 0.2)', backgroundColor: 'rgba(94, 189, 148, 0.05)' }}>
            <Lightbulb className="w-5 h-5 mb-2" style={{ color: '#5EBD94' }} />
            <h4 className="font-bold text-sm mb-1" style={{ color: '#134E31' }}>কিবোর্ড শর্টকাট</h4>
            <p className="text-xs text-gray-600">কিবোর্ড শর্টকাট ব্যবহার করে দ্রুত কাজ করুন</p>
          </div>
          <div className="p-4 border" style={{ borderRadius: '6px', borderColor: 'rgba(94, 189, 148, 0.2)', backgroundColor: 'rgba(94, 189, 148, 0.05)' }}>
            <Book className="w-5 h-5 mb-2" style={{ color: '#5EBD94' }} />
            <h4 className="font-bold text-sm mb-1" style={{ color: '#134E31' }}>ডকুমেন্টেশন</h4>
            <p className="text-xs text-gray-600">সম্পূর্ণ গাইডের জন্য ডকুমেন্টেশন দেখুন</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Help;

