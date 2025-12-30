import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    CozeWebSDK: {
      WebChatClient: new (config: {
        config: {
          bot_id: string;
        };
        componentProps?: {
          title?: string;
        };
        auth: {
          type: string;
          token: string;
          onRefreshToken?: () => string;
        };
      }) => void;
    };
  }
}

interface CozeChatProps {
  botId: string;
  token: string;
  title?: string;
}

const CozeChat = ({ botId, token, title = '律师助理' }: CozeChatProps) => {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;

    const initCoze = () => {
      if (window.CozeWebSDK) {
        new window.CozeWebSDK.WebChatClient({
          config: {
            bot_id: botId,
          },
          componentProps: {
            title: title,
          },
          auth: {
            type: 'token',
            token: token,
            onRefreshToken: () => token,
          },
        });
        initialized.current = true;
      }
    };

    // 检查 SDK 是否已加载
    if (window.CozeWebSDK) {
      initCoze();
    } else {
      // 等待 SDK 加载完成
      const checkSDK = setInterval(() => {
        if (window.CozeWebSDK) {
          clearInterval(checkSDK);
          initCoze();
        }
      }, 100);

      // 10秒后停止检查
      setTimeout(() => clearInterval(checkSDK), 10000);
    }
  }, [botId, token, title]);

  return null;
};

export default CozeChat;
