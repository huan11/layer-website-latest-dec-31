import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { Bell } from 'lucide-react';

const notices = [
  "系统通知：本周六凌晨 2:00 进行系统维护升级",
  "待办提醒：您有 3 个案件即将在本周开庭",
  "新消息：王法官更新了 (2024) 京01民初123号 案件状态",
  "法律法规：最高法发布新的民事诉讼解释，请及时查阅",
];

export function NoticeBar() {
  const [emblaRef] = useEmblaCarousel(
    { axis: 'y', loop: true },
    [Autoplay({ delay: 4000 })]
  );

  return (
    <div className="hidden md:flex items-center gap-3 bg-white px-5 py-2.5 rounded-full border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] max-w-lg transition-transform hover:-translate-y-0.5">
      <Bell className="w-4 h-4 text-black" />
      <div className="overflow-hidden h-5 w-[320px]" ref={emblaRef}>
        <div className="flex flex-col h-full">
          {notices.map((notice, index) => (
            <div key={index} className="flex-[0_0_100%] min-h-0 flex items-center">
              <span className="text-sm text-black font-medium truncate cursor-default">
                {notice}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
