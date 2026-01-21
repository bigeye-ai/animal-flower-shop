import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown, Flower2 } from 'lucide-react';

/**
 * 设计哲学：温暖治愈的绘本风格
 * - 采用竖向滚动故事线
 * - 每个故事段落占据一个视口高度
 * - 使用淡入淡出和缓慢滚动的过渡效果
 * - 色系：森林绿 + 柔和粉 + 木质色
 */

interface Character {
  id: string;
  name: string;
  image: string;
  story: string;
  bouquet: string;
  message: string;
}

const characters: Character[] = [
  {
    id: 'chichi',
    name: '小松鼠奇奇',
    image: '/images/chichi_the_squirrel.png',
    story: '小松鼠奇奇刚搬到森林的新地方，想给新邻居送一份温暖的礼物，表达友善和欢迎。',
    bouquet: '/images/bouquet_welcome.png',
    message: '🌻 欢迎新朋友 🌻\n愿这束花朵带去森林最温暖的祝福，希望我们成为最好的朋友！'
  },
  {
    id: 'luna',
    name: '小狐狸露娜',
    image: '/images/luna_the_fox.png',
    story: '小狐狸露娜和好朋友闹了一些小矛盾，想通过一束特殊的花束来表达歉意和修复友谊。',
    bouquet: '/images/bouquet_apology.png',
    message: '💙 真诚的道歉 💙\n对不起，我珍视我们的友谊。这束花代表我的真心悔意和永恒的友谊。'
  }
];

export default function Home() {
  const [currentStep, setCurrentStep] = useState<'start' | 'select' | 'story' | 'result'>('start');
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);

  const handleSelectCharacter = (character: Character) => {
    setSelectedCharacter(character);
    setCurrentStep('story');
  };

  const handleViewBouquet = () => {
    setCurrentStep('result');
  };

  const handleReset = () => {
    setCurrentStep('start');
    setSelectedCharacter(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFFBF0] via-[#FFF8F3] to-[#F5D5E3]/20">
      {/* 开场 - 花店门口 */}
      {currentStep === 'start' && (
        <section className="min-h-screen flex flex-col items-center justify-center px-4 animate-fade-in-up">
          <div className="max-w-2xl text-center space-y-8">
            <img 
              src="/images/flower_shop_exterior.png" 
              alt="治愈之森花店" 
              className="w-full max-w-md mx-auto rounded-2xl shadow-lg animate-gentle-float"
            />
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-[#4A3728]">
                治愈之森
              </h1>
              <p className="text-xl md:text-2xl text-[#6B9E6F] font-serif">
                一家特殊的花店
              </p>
              <p className="text-base md:text-lg text-[#8B7355] leading-relaxed">
                在森林的深处，有一家名为"治愈之森"的小花店。店长是一只温和的老兔子布鲁斯，它不仅卖花，还听每一个客人的故事，并根据故事为他们定制独一无二的花束。
              </p>
            </div>
            <Button
              onClick={() => setCurrentStep('select')}
              className="bg-[#6B9E6F] hover:bg-[#5a8a5f] text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all"
            >
              进入花店
              <ChevronDown className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </section>
      )}

      {/* 客人选择 */}
      {currentStep === 'select' && (
        <section className="min-h-screen flex flex-col items-center justify-center px-4 py-16 animate-fade-in-up">
          <div className="max-w-4xl w-full space-y-12">
            <div className="text-center space-y-2">
              <h2 className="text-4xl md:text-5xl font-bold text-[#4A3728]">
                今天有谁来了？
              </h2>
              <p className="text-lg text-[#8B7355]">
                选择一个故事，听听他们的心愿
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {characters.map((character) => (
                <div
                  key={character.id}
                  className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all hover:scale-105 cursor-pointer group"
                  onClick={() => handleSelectCharacter(character)}
                >
                  <div className="space-y-6">
                    <img
                      src={character.image}
                      alt={character.name}
                      className="w-full h-64 object-cover rounded-xl group-hover:scale-110 transition-transform"
                    />
                    <div className="space-y-3">
                      <h3 className="text-2xl font-bold text-[#4A3728]">
                        {character.name}
                      </h3>
                      <p className="text-base text-[#8B7355] leading-relaxed">
                        {character.story}
                      </p>
                    </div>
                    <Button
                      className="w-full bg-[#E8697A] hover:bg-[#d85568] text-white rounded-full py-3"
                    >
                      听听 {character.name} 的故事
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 故事讲述 & 制作过程 */}
      {currentStep === 'story' && selectedCharacter && (
        <section className="min-h-screen flex flex-col items-center justify-center px-4 py-16 animate-fade-in-up">
          <div className="max-w-3xl w-full space-y-12">
            <div className="flex items-center justify-center gap-4">
              <img
                src="/images/bruce_the_rabbit.png"
                alt="老兔子布鲁斯"
                className="w-24 h-24 rounded-full shadow-lg"
              />
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-[#4A3728]">
                  老兔子布鲁斯
                </h2>
                <p className="text-[#8B7355]">花店店长</p>
              </div>
            </div>

            <div className="bg-[#FFF8F3] rounded-2xl p-8 shadow-md space-y-6 border-2 border-[#E8D5C4]">
              <p className="text-lg text-[#4A3728] leading-relaxed">
                "啊，欢迎来到治愈之森！我听到了 {selectedCharacter.name} 的故事..."
              </p>
              <p className="text-lg text-[#8B7355] leading-relaxed italic">
                "{selectedCharacter.story}"
              </p>
              <p className="text-lg text-[#4A3728] leading-relaxed">
                "这是一个美好的心愿。让我为你精心挑选每一朵花，让这束花束传递你最真诚的情感。"
              </p>
            </div>

            <div className="bg-gradient-to-r from-[#F5D5E3] to-[#E8D5C4] rounded-2xl p-8 text-center space-y-4">
              <Flower2 className="w-16 h-16 mx-auto text-[#6B9E6F] animate-gentle-float" />
              <p className="text-xl font-bold text-[#4A3728]">
                正在精心制作花束...
              </p>
              <div className="flex justify-center gap-2">
                <div className="w-3 h-3 bg-[#E8697A] rounded-full animate-bounce"></div>
                <div className="w-3 h-3 bg-[#6B9E6F] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-3 h-3 bg-[#D4A574] rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>

            <Button
              onClick={handleViewBouquet}
              className="w-full bg-[#6B9E6F] hover:bg-[#5a8a5f] text-white px-8 py-6 text-lg rounded-full shadow-lg"
            >
              查看成品花束
              <ChevronDown className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </section>
      )}

      {/* 成品展示 */}
      {currentStep === 'result' && selectedCharacter && (
        <section className="min-h-screen flex flex-col items-center justify-center px-4 py-16 animate-fade-in-up">
          <div className="max-w-3xl w-full space-y-12">
            <div className="text-center space-y-3">
              <h2 className="text-4xl md:text-5xl font-bold text-[#4A3728]">
                完成了！
              </h2>
              <p className="text-lg text-[#8B7355]">
                一束承载心意的花束
              </p>
            </div>

            <div className="bg-gradient-to-b from-[#FFF8F3] to-[#F5D5E3]/30 rounded-2xl p-12 shadow-xl">
              <img
                src={selectedCharacter.bouquet}
                alt="精美花束"
                className="w-full max-w-sm mx-auto rounded-xl shadow-lg animate-gentle-float"
              />
            </div>

            <div className="bg-[#FFF8F3] rounded-2xl p-8 space-y-6 border-2 border-[#E8D5C4]">
              <h3 className="text-2xl font-bold text-[#4A3728] text-center">
                {selectedCharacter.name} 的寄语
              </h3>
              <p className="text-lg text-[#4A3728] leading-relaxed whitespace-pre-line text-center">
                {selectedCharacter.message}
              </p>
            </div>

            <div className="space-y-4">
              <Button
                onClick={handleReset}
                className="w-full bg-[#6B9E6F] hover:bg-[#5a8a5f] text-white px-8 py-6 text-lg rounded-full shadow-lg"
              >
                回到花店
              </Button>
              <p className="text-center text-sm text-[#8B7355]">
                ✨ 感谢来到治愈之森 ✨
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 页脚 */}
      <footer className="bg-[#6B9E6F] text-white py-8 text-center">
        <p className="text-lg">🌸 治愈之森花店 🌸</p>
        <p className="text-sm mt-2 opacity-90">
          每一束花都承载一个故事，每个故事都值得被珍视
        </p>
      </footer>
    </div>
  );
}
