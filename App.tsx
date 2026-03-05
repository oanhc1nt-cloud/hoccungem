
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { AnalysisResult, Message, Subject, Topic } from './types';
import { analyzeStudentWork, chatWithAI } from './services/geminiService';

const CURRICULUM: Subject[] = [
  {
    id: 'math5',
    name: 'Toán 5',
    icon: '📐',
    color: 'bg-orange-500',
    topics: [
      { id: 'm1', name: 'Ôn tập & Bổ sung về phân số', description: 'Ôn tập khái niệm, tính chất cơ bản và so sánh phân số.' },
      { id: 'm2', name: 'Số thập phân', description: 'Khái niệm, hàng của số thập phân, đọc, viết và so sánh số thập phân.' },
      { id: 'm3', name: 'Các phép tính với số thập phân', description: 'Cộng, trừ, nhân, chia số thập phân và giải toán liên quan.' },
      { id: 'm4', name: 'Hình học & Đo lường lớp 5', description: 'Diện tích hình thang, hình tròn; Thể tích hình hộp chữ nhật, hình lập phương.' },
      { id: 'm5', name: 'Số đo thời gian & Chuyển động đều', description: 'Vận tốc, quãng đường, thời gian và các bài toán chuyển động.' },
      { id: 'm6', name: 'Thống kê & Xác suất lớp 5', description: 'Biểu đồ hình quạt tròn và các bài toán xác suất thực tế.' }
    ]
  },
  {
    id: 'vn5',
    name: 'Tiếng Việt 5',
    icon: '🖋️',
    color: 'bg-blue-500',
    topics: [
      { id: 'v1', name: 'Chủ điểm: Thế giới tuổi thơ', description: 'Đọc hiểu các văn bản về quyền trẻ em và những kỷ niệm đẹp.' },
      { id: 'v2', name: 'Chủ điểm: Gìn giữ hòa bình', description: 'Các bài đọc về tình hữu nghị, đoàn kết quốc tế và bảo vệ hòa bình.' },
      { id: 'v3', name: 'Luyện từ và câu lớp 5', description: 'Từ đồng nghĩa, từ trái nghĩa, từ đồng âm, từ nhiều nghĩa; Đại từ, quan hệ từ.' },
      { id: 'v4', name: 'Viết sáng tạo lớp 5', description: 'Tả người, tả phong cảnh, tả đồ vật; Viết báo cáo công việc và chương trình hoạt động.' }
    ]
  },
  {
    id: 'science5',
    name: 'Khoa học 5',
    icon: '🔬',
    color: 'bg-cyan-500',
    topics: [
      { id: 'sc1', name: 'Sự biến đổi của chất', description: 'Hỗn hợp, dung dịch, sự biến đổi lý học và hóa học của chất.' },
      { id: 'sc2', name: 'Năng lượng', description: 'Năng lượng mặt trời, gió, nước chảy, điện và năng lượng từ chất đốt.' },
      { id: 'sc3', name: 'Thực vật & Động vật sinh sản', description: 'Sự sinh sản của thực vật có hoa, sự nuôi con của động vật.' },
      { id: 'sc4', name: 'Môi trường & Tài nguyên', description: 'Môi trường, tài nguyên thiên nhiên và tác động của con người.' }
    ]
  },
  {
    id: 'hist_geo5',
    name: 'Lịch sử & Địa lý 5',
    icon: '🗺️',
    color: 'bg-amber-600',
    topics: [
      { id: 'hg1', name: 'Địa lý Việt Nam lớp 5', description: 'Địa hình, khí hậu, sông ngòi, vùng biển và các vùng kinh tế trọng điểm.' },
      { id: 'hg2', name: 'Lịch sử Việt Nam (1858 - nay)', description: 'Chống thực dân Pháp, Cách mạng tháng Tám, kháng chiến chống Mỹ và đổi mới.' },
      { id: 'hg3', name: 'Địa lý thế giới', description: 'Tìm hiểu về các châu lục: Châu Á, Châu Âu, Châu Phi, Châu Mỹ, Châu Đại Dương.' }
    ]
  },
  {
    id: 'ethics5',
    name: 'Đạo đức 5',
    icon: '🌟',
    color: 'bg-red-500',
    topics: [
      { id: 'e1', name: 'Biết ơn tổ tiên', description: 'Truyền thống "Uống nước nhớ nguồn" và trách nhiệm của học sinh.' },
      { id: 'e2', name: 'Vượt khó trong học tập', description: 'Rèn luyện ý chí, nghị lực và giúp đỡ bạn bè cùng tiến bộ.' },
      { id: 'e3', name: 'Hợp tác với mọi người', description: 'Kỹ năng làm việc nhóm và chung tay xây dựng cộng đồng.' },
      { id: 'e4', name: 'Bảo vệ tài nguyên & Môi trường', description: 'Hành động cụ thể để giữ gìn Trái Đất xanh.' }
    ]
  },
  {
    id: 'it5',
    name: 'Tin học 5',
    icon: '🖱️',
    color: 'bg-indigo-600',
    topics: [
      { id: 'it1', name: 'Soạn thảo văn bản nâng cao', description: 'Định dạng trang văn bản, chèn bảng, hình ảnh và tạo mục lục.' },
      { id: 'it2', name: 'Trình chiếu đa phương tiện', description: 'Thiết kế slide với hiệu ứng, âm thanh và video sinh động.' },
      { id: 'it3', name: 'Lập trình đơn giản (Scratch)', description: 'Làm quen với tư duy thuật toán và sáng tạo trò chơi đơn giản.' },
      { id: 'it4', name: 'Sử dụng Internet an toàn', description: 'Khai thác thông tin trên mạng và ứng xử văn minh không gian số.' }
    ]
  },
  {
    id: 'tech5',
    name: 'Công nghệ 5',
    icon: '🛠️',
    color: 'bg-slate-600',
    topics: [
      { id: 't1', name: 'Công nghệ và đời sống', description: 'Tìm hiểu về điện thoại, tủ lạnh, máy điều hòa và an toàn sử dụng.' },
      { id: 't2', name: 'Thiết kế mô hình kỹ thuật', description: 'Lắp ráp các mô hình xe, cần cẩu và sáng tạo đồ dùng thủ công.' }
    ]
  },
  {
    id: 'experience5',
    name: 'HĐ Trải nghiệm 5',
    icon: '🎭',
    color: 'bg-purple-500',
    topics: [
      { id: 'ex1', name: 'Tự hào truyền thống trường em', description: 'Các hoạt động chào mừng ngày Nhà giáo Việt Nam và truyền thống trường.' },
      { id: 'ex2', name: 'Xây dựng cộng đồng văn minh', description: 'Giao tiếp có văn hóa, thực hiện quy tắc nơi công cộng.' },
      { id: 'ex3', name: 'Gia đình yêu thương', description: 'Thể hiện sự quan tâm, chăm sóc ông bà, cha mẹ.' },
      { id: 'ex4', name: 'Em và thế giới nghề nghiệp', description: 'Trải nghiệm các nghề nghiệp địa phương và định hướng tương lai.' }
    ]
  }
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'scan' | 'roadmap' | 'chat'>('home');
  const [loading, setLoading] = useState(false);
  const [latestAnalysis, setLatestAnalysis] = useState<AnalysisResult | null>(null);
  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const [userInput, setUserInput] = useState('');
  
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [capturedImages, setCapturedImages] = useState<string[]>([]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file) continue;

      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result;
        if (typeof result === 'string') {
          const base64String = result.split(',')[1];
          setCapturedImages(prev => [...prev, base64String]);
        }
      };
      reader.readAsDataURL(file);
    }
    event.target.value = '';
  };

  const removeImage = (index: number) => {
    setCapturedImages(prev => prev.filter((_, i) => i !== index));
  };

  const startAnalysis = async () => {
    if (capturedImages.length === 0) return;

    setLoading(true);
    try {
      const result = await analyzeStudentWork(capturedImages);
      setLatestAnalysis(result);
      setCapturedImages([]);
      setLoading(false);
      setActiveTab('roadmap');
    } catch (error) {
      console.error("Analysis failed", error);
      alert("Đã có lỗi xảy ra. Hãy chắc chắn em đã chụp ảnh bài làm rõ nét nhé!");
      setLoading(false);
    }
  };

  const handleSendMessage = async () => {
    if (!userInput.trim()) return;
    
    const newMsg: Message = { role: 'user', text: userInput };
    setChatMessages(prev => [...prev, newMsg]);
    setUserInput('');
    setLoading(true);

    try {
      const context = selectedSubject && selectedTopic ? { subject: selectedSubject.name, topic: selectedTopic.name } : undefined;
      const response = await chatWithAI(chatMessages, userInput, context);
      setChatMessages(prev => [...prev, { role: 'model', text: response || "Gia sư đang bận một chút, em hỏi lại nhé!" }]);
    } catch (error) {
      console.error("Chat failed", error);
    } finally {
      setLoading(false);
    }
  };

  const resetChat = () => {
    setSelectedSubject(null);
    setSelectedTopic(null);
    setChatMessages([]);
  };

  return (
    <Layout>
      <div className="flex flex-col gap-6">
        {/* Navigation Tabs */}
        <div className="flex bg-blue-100/50 p-1.5 rounded-2xl overflow-x-auto no-scrollbar shadow-inner sticky top-0 z-30 backdrop-blur-md">
          {[
            { id: 'home', label: 'Cửa Sổ', icon: '🏠' },
            { id: 'scan', label: 'Gửi Bài', icon: '📸' },
            { id: 'roadmap', label: 'Lộ Trình', icon: '🗺️' },
            { id: 'chat', label: 'Hỏi Đáp', icon: '💬' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 min-w-[75px] py-3 px-1 rounded-xl flex flex-col items-center gap-1 transition-all duration-300 ${
                activeTab === tab.id 
                  ? 'bg-white text-blue-600 shadow-md scale-100' 
                  : 'text-blue-400 hover:text-blue-500 scale-95 opacity-80'
              }`}
            >
              <span className="text-xl">{tab.icon}</span>
              <span className="text-[10px] font-black uppercase whitespace-nowrap tracking-tighter">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content: Home */}
        {activeTab === 'home' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200 p-7 rounded-[32px] relative overflow-hidden shadow-sm">
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-yellow-400 text-yellow-950 px-3 py-1 rounded-full text-[10px] font-black uppercase shadow-sm">Lớp 5</span>
                  <span className="text-xs font-bold text-orange-800 animate-pulse-soft">Học tập thật vui cùng EduSpark!</span>
                </div>
                <h2 className="text-2xl font-black text-yellow-900 leading-tight">Chào bạn nhỏ Lớp 5! 👋</h2>
                <p className="text-yellow-800/80 mt-3 text-sm leading-relaxed font-medium">Thầy cô AI luôn sẵn sàng hỗ trợ em học tốt mọi môn học theo sách Kết nối tri thức!</p>
                <div className="flex gap-3 mt-6">
                  <button onClick={() => setActiveTab('scan')} className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-2xl font-black shadow-lg transition-all active:scale-95 text-sm">🚀 Gửi bài tập</button>
                  <button onClick={() => setActiveTab('chat')} className="bg-white text-yellow-700 border-2 border-yellow-200 px-6 py-3 rounded-2xl font-black shadow-sm transition-all active:scale-95 text-sm">💬 Hỏi gia sư</button>
                </div>
              </div>
              <span className="absolute -right-8 -bottom-8 text-[120px] opacity-10 rotate-12 select-none pointer-events-none">🎓</span>
            </div>
          </div>
        )}

        {/* Tab Content: Scan */}
        {activeTab === 'scan' && (
          <div className="flex flex-col p-6 bg-white border-2 border-blue-50 rounded-[40px] min-h-[500px] shadow-sm animate-in fade-in zoom-in-95 duration-500">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-black text-blue-900 tracking-tight">Chấm bài Lớp 5</h2>
              <p className="text-blue-500/70 mt-2 text-sm font-medium">Chụp rõ nét để thầy cô AI hỗ trợ em tốt nhất nhé!</p>
            </div>
            <div className="flex-1 overflow-y-auto mb-6 px-2 min-h-[200px] bg-gray-50/50 rounded-3xl p-4 border-2 border-dashed border-gray-100">
              {capturedImages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-400 opacity-50">
                  <div className="text-6xl mb-4">📸</div>
                  <p className="font-bold text-sm">Chưa có ảnh bài làm nào</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {capturedImages.map((img, idx) => (
                    <div key={idx} className="relative aspect-[3/4] bg-white rounded-xl overflow-hidden shadow-md border-2 border-blue-100">
                      <img src={`data:image/jpeg;base64,${img}`} className="w-full h-full object-cover" alt={`Page ${idx+1}`} />
                      <button onClick={() => removeImage(idx)} className="absolute top-1 right-1 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center shadow-lg active:scale-90">✕</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="flex flex-col gap-4">
              <input type="file" accept="image/*" capture="environment" multiple onChange={handleFileUpload} className="hidden" id="file-upload" />
              <div className="flex gap-3">
                <label htmlFor="file-upload" className="flex-1 bg-white border-2 border-blue-600 text-blue-600 py-4 rounded-2xl font-black text-center cursor-pointer active:scale-95 transition-all">📸 Chụp ảnh bài</label>
                {capturedImages.length > 0 && (
                  <button onClick={startAnalysis} disabled={loading} className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-black shadow-xl active:scale-95 disabled:opacity-50">
                    {loading ? "Đang xử lý..." : "🚀 Bắt đầu chấm"}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tab Content: Roadmap */}
        {activeTab === 'roadmap' && latestAnalysis && (
          <div className="space-y-6 pb-12 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-800 p-8 rounded-[40px] text-white shadow-2xl relative">
              <h2 className="text-3xl font-black tracking-tight relative z-10">Kết quả môn {latestAnalysis.subject}</h2>
              <p className="text-blue-100 text-sm font-bold mt-2 relative z-10">Cố lên {latestAnalysis.studentName}, thầy cô rất tự hào về em!</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-white p-7 rounded-[35px] border-2 border-green-100 shadow-sm">
                <h3 className="text-green-900 font-black text-xs uppercase tracking-widest mb-5">⭐ Ưu điểm</h3>
                <ul className="space-y-4">
                  {latestAnalysis.strengths.map((s, idx) => (
                    <li key={idx} className="flex gap-4 items-start text-sm text-green-800 font-bold leading-relaxed">{s}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-white p-7 rounded-[35px] border-2 border-orange-100 shadow-sm">
                <h3 className="text-orange-900 font-black text-xs uppercase tracking-widest mb-5">💡 Cần lưu ý</h3>
                <ul className="space-y-4">
                  {latestAnalysis.weaknesses.map((w, idx) => (
                    <li key={idx} className="flex gap-4 items-start text-sm text-orange-800 font-bold leading-relaxed">{w}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-black text-gray-900">Lộ trình học tập của em</h3>
              {latestAnalysis.suggestedRoadmap.map((step, idx) => (
                <div key={idx} className="bg-white p-6 rounded-[30px] border-2 border-gray-100 shadow-md flex gap-5">
                   <div className="bg-blue-600 text-white w-10 h-10 rounded-xl flex items-center justify-center font-black shrink-0">{idx + 1}</div>
                   <div>
                    <h4 className="font-black text-gray-800 text-lg mb-2">{step.title}</h4>
                    <p className="text-sm text-gray-500 font-medium leading-relaxed whitespace-pre-wrap">{step.description}</p>
                   </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab Content: Chat */}
        {activeTab === 'chat' && (
          <div className="flex flex-col h-[680px] bg-white rounded-[40px] overflow-hidden border-4 border-blue-50 relative shadow-2xl animate-in slide-in-from-bottom-6 duration-500">
            {(!selectedSubject || !selectedTopic) && (
              <div className="absolute inset-0 z-20 bg-white/95 backdrop-blur-xl p-8 overflow-y-auto no-scrollbar">
                {!selectedSubject ? (
                  <div className="space-y-8">
                    <h3 className="text-3xl font-black text-gray-900 text-center mt-4 leading-tight">Em muốn học môn gì?</h3>
                    <div className="grid grid-cols-2 gap-5 pb-8">
                      {CURRICULUM.map(sub => (
                        <button key={sub.id} onClick={() => setSelectedSubject(sub)} className={`${sub.color} p-7 rounded-[35px] text-white flex flex-col items-center gap-4 hover:scale-105 active:scale-95 transition-all shadow-lg`}>
                          <span className="text-5xl">{sub.icon}</span>
                          <span className="font-black text-sm">{sub.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-8">
                    <div className="flex items-center gap-6">
                      <button onClick={() => setSelectedSubject(null)} className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center text-2xl">←</button>
                      <h3 className="text-3xl font-black text-gray-900">{selectedSubject.name}</h3>
                    </div>
                    <div className="grid gap-4 pb-8">
                      {selectedSubject.topics.map(topic => (
                        <button key={topic.id} onClick={() => setSelectedTopic(topic)} className="w-full text-left bg-white border-2 border-gray-100 p-6 rounded-[28px] hover:border-blue-500 transition-all">
                          <p className="font-black text-gray-800 text-lg">{topic.name}</p>
                          <p className="text-xs text-gray-400 mt-2">{topic.description}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
            <div className="bg-white px-8 py-6 border-b-2 border-gray-50 flex items-center justify-between">
              <h3 className="font-black text-gray-900 text-sm">{selectedTopic ? selectedTopic.name : 'Gia Sư AI EduSpark'}</h3>
              <button onClick={resetChat} className="text-[9px] font-black text-blue-600 bg-blue-50 px-5 py-2.5 rounded-full uppercase">Đổi môn</button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar bg-[#fcfdff]">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[88%] p-6 shadow-sm ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-[28px] rounded-br-none' : 'bg-white border-2 border-gray-100 text-gray-800 rounded-[28px] rounded-bl-none'}`}>
                    <p className="text-sm font-bold leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex gap-2 p-4 bg-blue-50/50 rounded-2xl w-fit">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              )}
            </div>
            <div className="p-8 bg-white border-t-2 border-gray-50 flex gap-4">
              <input type="text" value={userInput} onChange={(e) => setUserInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()} placeholder="Hỏi thầy cô ngay nhé..." className="flex-1 bg-gray-50 border-3 border-transparent focus:border-blue-500 rounded-[22px] px-8 py-5 text-sm font-bold outline-none shadow-inner transition-all" />
              <button onClick={handleSendMessage} disabled={loading || !userInput.trim()} className="bg-blue-600 text-white w-16 h-16 rounded-[22px] flex items-center justify-center shadow-xl active:scale-95 transition-all text-2xl">🚀</button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default App;
