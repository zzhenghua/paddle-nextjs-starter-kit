'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { useUserInfo } from '@/hooks/useUserInfo';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import Header from '@/components/home/header/header';
import { Footer } from '@/components/home/footer/footer';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Volume2, VolumeX, Play, Pause, RotateCcw, Download, Trash2, Settings2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

// API 支持的语音列表
const API_VOICES = [
  // 中文语音
  { name: '中文-晓晓 (Xiaoxiao, 女) - 最常用，声音自然', voiceURI: 'zh-CN-XiaoxiaoNeural', lang: 'zh-CN' },
  { name: '中文-云希 (Yunxi, 男) - 年轻友好', voiceURI: 'zh-CN-YunxiNeural', lang: 'zh-CN' },
  { name: '中文-云健 (Yunjian, 男) - 成熟稳重', voiceURI: 'zh-CN-YunjianNeural', lang: 'zh-CN' },
  { name: '中文-晓芸 (Xiaoyi, 女) - 活泼可爱', voiceURI: 'zh-CN-XiaoyiNeural', lang: 'zh-CN' },
  { name: '中文-晓涵 (Xiaohan, 女) - 温柔知性', voiceURI: 'zh-CN-XiaohanNeural', lang: 'zh-CN' },
  { name: '中文-晓墨 (Xiaomo, 女) - 文艺气息', voiceURI: 'zh-CN-XiaomoNeural', lang: 'zh-CN' },
  { name: '中文-晓颜 (Xiaoyan, 女) - 清亮甜美', voiceURI: 'zh-CN-XiaoyanNeural', lang: 'zh-CN' },
  { name: '中文-晓悠 (Xiaoyou, 女) - 轻柔自然', voiceURI: 'zh-CN-XiaoyouNeural', lang: 'zh-CN' },
  // 中文（台湾）
  { name: '中文(台湾)-晓雨 (HsiaoYu, 女)', voiceURI: 'zh-TW-HsiaoYuNeural', lang: 'zh-TW' },
  // 中文（香港）
  { name: '中文(香港)-晓佳 (HiuGaai, 女) - 粤语', voiceURI: 'zh-HK-HiuGaaiNeural', lang: 'zh-HK' },
  // 英语（美国）
  { name: '英语(美国)-Aria (女) - 清亮动听', voiceURI: 'en-US-AriaNeural', lang: 'en-US' },
  { name: '英语(美国)-Guy (男) - 成熟稳重', voiceURI: 'en-US-GuyNeural', lang: 'en-US' },
  { name: '英语(美国)-Jenny (女) - 活泼开朗', voiceURI: 'en-US-JennyNeural', lang: 'en-US' },
  { name: '英语(美国)-Amber (女) - 柔和温暖', voiceURI: 'en-US-AmberNeural', lang: 'en-US' },
  { name: '英语(美国)-Ana (女) - 清晰明亮', voiceURI: 'en-US-AnaNeural', lang: 'en-US' },
  { name: '英语(美国)-Ava (女) - 自然流畅', voiceURI: 'en-US-AvaNeural', lang: 'en-US' },
  { name: '英语(美国)-Brandon (男) - 坚定自信', voiceURI: 'en-US-BrandonNeural', lang: 'en-US' },
  { name: '英语(美国)-Christopher (男) - 深沉有力', voiceURI: 'en-US-ChristopherNeural', lang: 'en-US' },
  { name: '英语(美国)-Cora (女) - 亲切友好', voiceURI: 'en-US-CoraNeural', lang: 'en-US' },
  { name: '英语(美国)-Davis (男) - 稳重成熟', voiceURI: 'en-US-DavisNeural', lang: 'en-US' },
  { name: '英语(美国)-Elizabeth (女) - 优雅知性', voiceURI: 'en-US-ElizabethNeural', lang: 'en-US' },
  { name: '英语(美国)-Eric (男) - 清澈响亮', voiceURI: 'en-US-EricNeural', lang: 'en-US' },
  { name: '英语(美国)-Jane (女) - 温柔细腻', voiceURI: 'en-US-JaneNeural', lang: 'en-US' },
  { name: '英语(美国)-Jason (男) - 热情洋溢', voiceURI: 'en-US-JasonNeural', lang: 'en-US' },
  { name: '英语(美国)-Michelle (女) - 活力四射', voiceURI: 'en-US-MichelleNeural', lang: 'en-US' },
  { name: '英语(美国)-Roger (男) - 稳重可靠', voiceURI: 'en-US-RogerNeural', lang: 'en-US' },
  { name: '英语(美国)-Sara (女) - 清新自然', voiceURI: 'en-US-SaraNeural', lang: 'en-US' },
  { name: '英语(美国)-Steffan (男) - 稳重大气', voiceURI: 'en-US-SteffanNeural', lang: 'en-US' },
  { name: '英语(美国)-Tony (男) - 亲切温暖', voiceURI: 'en-US-TonyNeural', lang: 'en-US' },
  // 英语（英国）
  { name: '英语(英国)-Mia (女) - 优雅知性', voiceURI: 'en-GB-MiaNeural', lang: 'en-GB' },
  { name: '英语(英国)-Ryan (男) - 温和自然', voiceURI: 'en-GB-RyanNeural', lang: 'en-GB' },
  // 日语
  { name: '日语(日本)-奈奈美 (Nanami, 女) - 温柔甜美', voiceURI: 'ja-JP-NanamiNeural', lang: 'ja-JP' },
  { name: '日语(日本)-健介 (Keita, 男) - 清澈明亮', voiceURI: 'ja-JP-KeitaNeural', lang: 'ja-JP' },
  // 韩语
  { name: '韩语(韩国)-SunHi (女) - 清新自然', voiceURI: 'ko-KR-SunHiNeural', lang: 'ko-KR' },
  { name: '韩语(韩国)-InJoon (男) - 深沉有力', voiceURI: 'ko-KR-InJoonNeural', lang: 'ko-KR' },
  // 法语
  { name: '法语(法国)-Alain (男) - 典雅浪漫', voiceURI: 'fr-FR-AlainNeural', lang: 'fr-FR' },
  { name: '法语(法国)-Denise (女) - 温柔动听', voiceURI: 'fr-FR-DeniseNeural', lang: 'fr-FR' },
  // 德语
  { name: '德语(德国)-Katja (女) - 清晰自然', voiceURI: 'de-DE-KatjaNeural', lang: 'de-DE' },
  { name: '德语(德国)-Conrad (男) - 深沉稳重', voiceURI: 'de-DE-ConradNeural', lang: 'de-DE' },
  // 西班牙语
  { name: '西班牙语(西班牙)-Elvira (女) - 热情洋溢', voiceURI: 'es-ES-ElviraNeural', lang: 'es-ES' },
  { name: '西班牙语(墨西哥)-Jorge (男) - 温暖自然', voiceURI: 'es-MX-JorgeNeural', lang: 'es-MX' },
  // 意大利语
  { name: '意大利语(意大利)-Elsa (女) - 优美动听', voiceURI: 'it-IT-ElsaNeural', lang: 'it-IT' },
  // 俄语
  { name: '俄语(俄罗斯)-Svetlana (女) - 温柔细腻', voiceURI: 'ru-RU-SvetlanaNeural', lang: 'ru-RU' },
];

interface Voice {
  name: string;
  lang: string;
  voiceURI: string;
}

interface HistoryItem {
  id: string;
  text: string;
  time: string;
  voice: string;
  speed: number;
  pitch: number;
  volume: number;
  audioUrl?: string;
}

export default function TextToSpeech() {
  const supabase = createClient();
  const { user } = useUserInfo(supabase);
  const [textContent, setTextContent] = useState('');
  const voices = API_VOICES;
  const [selectedVoice, setSelectedVoice] = useState<string>('zh-CN-XiaoxiaoNeural');
  const [speed, setSpeed] = useState(1.0);
  const [pitch, setPitch] = useState(1.0);
  const [volume, setVolume] = useState(80);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [historyList, setHistoryList] = useState<HistoryItem[]>([]);
  const [playingHistoryIndex, setPlayingHistoryIndex] = useState<number>(-1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentAudioUrl, setCurrentAudioUrl] = useState<string>('');
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const [hasActiveSubscription, setHasActiveSubscription] = useState(false);
  const [dailyUsageCount, setDailyUsageCount] = useState(0);

  const { toast } = useToast();

  // 加载历史记录和使用次数
  useEffect(() => {
    loadHistory();
    checkSubscription();
    loadDailyUsage();
  }, [user]);

  // 检查订阅状态
  const checkSubscription = async () => {
    if (!user?.email) return;

    try {
      // 从 customers 表获取 customer_id
      const { data: customerData } = await supabase
        .from('customers')
        .select('customer_id')
        .eq('email', user.email)
        .single();

      if (!customerData?.customer_id) {
        setHasActiveSubscription(false);
        return;
      }

      // 从 subscriptions 表查询活跃订阅
      const { data: subscriptions } = await supabase
        .from('subscriptions')
        .select('subscription_status')
        .eq('customer_id', customerData.customer_id)
        .in('subscription_status', ['active', 'trialing']);

      setHasActiveSubscription(!!subscriptions && subscriptions.length > 0);
    } catch (error) {
      console.error('检查订阅状态失败', error);
      setHasActiveSubscription(false);
    }
  };

  // 加载今日使用次数
  const loadDailyUsage = async () => {
    if (!user?.id) return;

    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD 格式

    try {
      const { data, error } = await supabase
        .from('tts_usage')
        .select('usage_count')
        .eq('user_id', user.id)
        .eq('usage_date', today)
        .single();

      if (error) {
        if (error.code === 'PGRST116') {
          // 没有记录，初始化为0
          setDailyUsageCount(0);
        } else {
          console.error('加载使用次数失败', error);
          setDailyUsageCount(0);
        }
      } else {
        setDailyUsageCount(data?.usage_count || 0);
      }
    } catch (error) {
      console.error('加载使用次数失败', error);
      setDailyUsageCount(0);
    }
  };

  // 保存今日使用次数
  const saveDailyUsage = async (count: number) => {
    if (!user?.id) return;

    const today = new Date().toISOString().split('T')[0];

    try {
      const { data: existingRecord, error: fetchError } = await supabase
        .from('tts_usage')
        .select('id')
        .eq('user_id', user.id)
        .eq('usage_date', today)
        .single();

      if (fetchError && fetchError.code !== 'PGRST116') {
        console.error('查询使用记录失败', fetchError);
        return;
      }

      if (existingRecord?.id) {
        // 更新现有记录
        const { error: updateError } = await supabase
          .from('tts_usage')
          .update({ usage_count: count, updated_at: new Date().toISOString() })
          .eq('id', existingRecord.id);

        if (updateError) {
          console.error('更新使用次数失败', updateError);
        } else {
          setDailyUsageCount(count);
        }
      } else {
        // 插入新记录
        const { error: insertError } = await supabase
          .from('tts_usage')
          .insert({ user_id: user.id, usage_date: today, usage_count: count });

        if (insertError) {
          console.error('插入使用记录失败', insertError);
        } else {
          setDailyUsageCount(count);
        }
      }
    } catch (error) {
      console.error('保存使用次数失败', error);
    }
  };

  const loadHistory = () => {
    localStorage.removeItem('speechHistory');
    try {
      const saved = localStorage.getItem('speechHistory');
      if (saved) {
        setHistoryList(JSON.parse(saved));
      }
    } catch (e) {
      console.error('加载历史记录失败', e);
    }
  };

  const saveHistory = (history: HistoryItem[]) => {
    try {
      const limitedHistory = history.slice(0, 50);
      localStorage.setItem('speechHistory', JSON.stringify(limitedHistory));
    } catch (e) {
      console.error('保存历史记录失败', e);
    }
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    const maxLength = hasActiveSubscription ? 1500 : 500;
    if (text.length <= maxLength) {
      setTextContent(text);
    }
  };

  const playSpeech = () => {
    if (!textContent.trim()) {
      toast({
        title: '请先输入文本',
        variant: 'destructive',
      });
      return;
    }

    // 检查是否登录
    if (!user) {
      toast({
        title: '请先登录',
        description: '使用语音生成功能需要先登录',
        variant: 'destructive',
      });
      window.location.href = '/login';
      return;
    }

    // 检查使用次数限制
    if (!hasActiveSubscription && dailyUsageCount >= 3) {
      toast({
        title: '今日免费次数已用完',
        description: '每日免费使用3次，订阅后可无限使用',
        variant: 'destructive',
      });
      // 可以跳转到订阅页面
      window.location.href = '/pricing';
      return;
    }

    generateAndPlay();
  };

  const generateSpeech = async (autoPlay: boolean = false) => {
    if (!textContent.trim()) {
      toast({
        title: '请先输入文本',
        variant: 'destructive',
      });
      return;
    }

    // 再次检查使用次数（防止绕过）
    if (!hasActiveSubscription && dailyUsageCount >= 3) {
      toast({
        title: '今日免费次数已用完',
        description: '每日免费使用3次，订阅后可无限使用',
        variant: 'destructive',
      });
      window.location.href = '/pricing';
      return;
    }

    setIsGenerating(true);
    toast({
      title: '生成中...',
      description: '正在生成语音，请稍候',
    });

    try {
      // 计算音调值 (pitch 0.5-1.5 转换为百分比)
      const pitchValue = Math.round((pitch - 1) * 100);
      const pitchStr = `${pitchValue}%`;

      // 构建请求参数
      const params = new URLSearchParams({
        text: textContent,
        voiceName: selectedVoice,
        rate: speed.toString(),
        pitch: pitchStr,
        volume: volume.toString(),
      });

      const response = await fetch(`/api/tts?${params.toString()}`);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || '语音生成失败');
      }

      const contentType = response.headers.get('content-type');

      if (contentType && contentType.includes('audio')) {
        // 返回音频文件
        const blob = await response.blob();
        const audioUrl = URL.createObjectURL(blob);
        setCurrentAudioUrl(audioUrl);

        // 添加到历史记录
        const now = new Date();
        const timeStr = `${now.getMonth() + 1}月${now.getDate()}日 ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
        const newItem: HistoryItem = {
          id: Date.now().toString(),
          text: textContent,
          time: timeStr,
          voice: selectedVoice,
          speed,
          pitch,
          volume,
          audioUrl,
        };

        const newHistory = [newItem, ...historyList];
        setHistoryList(newHistory);
        saveHistory(newHistory);

        toast({
          title: '语音生成成功',
        });

        // 更新使用次数（非订阅用户）
        if (!hasActiveSubscription) {
          saveDailyUsage(dailyUsageCount + 1);
        }

        if (autoPlay) {
          playAudio(audioUrl);
        }
      } else {
        // 返回 URL
        const data = await response.json();
        const audioUrl = data.audioUrl;
        setCurrentAudioUrl(audioUrl);

        // 添加到历史记录
        const now = new Date();
        const timeStr = `${now.getMonth() + 1}月${now.getDate()}日 ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
        const newItem: HistoryItem = {
          id: Date.now().toString(),
          text: textContent,
          time: timeStr,
          voice: selectedVoice,
          speed,
          pitch,
          volume,
          audioUrl,
        };

        const newHistory = [newItem, ...historyList];
        setHistoryList(newHistory);
        saveHistory(newHistory);

        toast({
          title: '语音生成成功',
        });

        // 更新使用次数（非订阅用户）
        if (!hasActiveSubscription) {
          saveDailyUsage(dailyUsageCount + 1);
        }

        if (autoPlay) {
          playAudio(audioUrl);
        }
      }
    } catch (error) {
      console.error('生成语音失败', error);
      toast({
        title: '生成失败',
        description: error instanceof Error ? error.message : '未知错误',
        variant: 'destructive',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const generateAndPlay = () => {
    generateSpeech(true);
  };

  const playAudio = (url: string) => {
    // 停止当前播放
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }

    const newAudio = new Audio(url);
    newAudio.volume = volume / 100;

    newAudio.onplay = () => {
      setIsPlaying(true);
    };

    newAudio.onended = () => {
      setIsPlaying(false);
      setPlayingHistoryIndex(-1);
    };

    newAudio.onerror = () => {
      setIsPlaying(false);
      setPlayingHistoryIndex(-1);
      toast({
        title: '播放失败',
        variant: 'destructive',
      });
    };

    setAudio(newAudio);
    newAudio.play();
  };

  const stopPlayback = () => {
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      setAudio(null);
    }
    setIsPlaying(false);
    setPlayingHistoryIndex(-1);
  };

  const playHistorySpeech = (index: number) => {
    const item = historyList[index];

    if (playingHistoryIndex === index && isPlaying) {
      stopPlayback();
      return;
    }

    // 停止当前播放
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }

    setTextContent(item.text);
    setSelectedVoice(item.voice);
    setSpeed(item.speed);
    setPitch(item.pitch);
    setVolume(item.volume);

    if (item.audioUrl) {
      setCurrentAudioUrl(item.audioUrl);
      setPlayingHistoryIndex(index);
      playAudio(item.audioUrl);
    }
  };

  const deleteHistorySpeech = (index: number) => {
    const newHistory = historyList.filter((_, i) => i !== index);
    setHistoryList(newHistory);
    saveHistory(newHistory);
    toast({
      title: '已删除',
    });
  };

  const clearContent = () => {
    setTextContent('');
    toast({
      title: '内容已清空',
    });
  };

  const downloadSpeech = (audioUrl?: string) => {
    const url = audioUrl || currentAudioUrl;
    if (url) {
      const a = document.createElement('a');
      a.href = url;
      a.download = `tts_${Date.now()}.mp3`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      toast({
        title: '下载已开始',
      });
    } else {
      toast({
        title: '请先生成语音',
        variant: 'destructive',
      });
    }
  };

  const getVoiceName = (voiceURI: string) => {
    const voice = voices.find(v => v.voiceURI === voiceURI);
    return voice ? voice.name : voiceURI;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <Header user={user} />
      <div className="max-w-4xl mx-auto p-6">
          <Card className="p-6 mb-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
              文字转语音
            </h1>
            <div className="text-sm text-slate-600 dark:text-slate-400">
              {hasActiveSubscription ? (
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  已订阅，无限使用
                </span>
              ) : (
                <span>
                  今日免费: {dailyUsageCount}/3
                </span>
              )}
            </div>
          </div>

          {/* 文本输入区域 */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <Label htmlFor="text-input" className="text-lg font-medium">
                输入文本
              </Label>
              <span className="text-sm text-slate-500 dark:text-slate-400">
                {textContent.length}/{hasActiveSubscription ? 1500 : 500}
                {!hasActiveSubscription && (
                  <span className="ml-2 text-xs text-amber-600 dark:text-amber-400">
                    (订阅后可输入1500字)
                  </span>
                )}
              </span>
            </div>
            <textarea
              id="text-input"
              value={textContent}
              onChange={handleTextChange}
              placeholder="请输入要转换的文字内容..."
              className="w-full h-48 px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              maxLength={hasActiveSubscription ? 1500 : 500}
            />
          </div>

          {/* 语音设置区域 */}
          <div className="mb-6">
            <div
              className="flex justify-between items-center mb-4 cursor-pointer"
              onClick={() => setShowSettings(!showSettings)}
            >
              <h2 className="text-lg font-medium flex items-center gap-2">
                <Settings2 className="w-5 h-5" />
                语音设置
              </h2>
              <span className="text-sm text-slate-500 dark:text-slate-400">
                {showSettings ? '收起' : '展开'}
              </span>
            </div>

            <div className={`${showSettings ? 'block' : 'hidden'} space-y-6`}>
              {/* 语音选择 */}
              <div>
                <Label className="mb-2 block">语音类型</Label>
                <Select value={selectedVoice} onValueChange={setSelectedVoice}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="选择语音" />
                  </SelectTrigger>
                  <SelectContent>
                    {voices.map((voice) => (
                      <SelectItem key={voice.voiceURI} value={voice.voiceURI}>
                        {voice.name} ({voice.lang})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* 语速设置 */}
              <div>
                <div className="flex justify-between mb-2">
                  <Label>语速</Label>
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    {speed.toFixed(1)}x (0.5x-2.0x)
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSpeed(Math.max(0.5, speed - 0.1))}
                  >
                    -
                  </Button>
                  <input
                    type="range"
                    min="0.5"
                    max="2.0"
                    step="0.1"
                    value={speed}
                    onChange={(e) => setSpeed(parseFloat(e.target.value))}
                    className="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSpeed(Math.min(2.0, speed + 0.1))}
                  >
                    +
                  </Button>
                </div>
              </div>

              {/* 音调设置 */}
              <div>
                <div className="flex justify-between mb-2">
                  <Label>音调</Label>
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    {pitch.toFixed(1)}x (0.5x-1.5x)
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPitch(Math.max(0.5, pitch - 0.1))}
                  >
                    -
                  </Button>
                  <input
                    type="range"
                    min="0.5"
                    max="1.5"
                    step="0.1"
                    value={pitch}
                    onChange={(e) => setPitch(parseFloat(e.target.value))}
                    className="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPitch(Math.min(1.5, pitch + 0.1))}
                  >
                    +
                  </Button>
                </div>
              </div>

              {/* 音量设置 */}
              <div>
                <div className="flex justify-between mb-2">
                  <Label>音量</Label>
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    {volume}% (建议80)
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setVolume(Math.max(0, volume - 5))}
                  >
                    -
                  </Button>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    value={volume}
                    onChange={(e) => setVolume(parseInt(e.target.value))}
                    className="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setVolume(Math.min(100, volume + 5))}
                  >
                    +
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* 操作按钮 */}
          <div className="flex gap-3 mb-6">
            <Button
              variant="outline"
              onClick={clearContent}
              className="flex-1"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              清空内容
            </Button>
            <Button
              onClick={playSpeech}
              disabled={!textContent.trim() || isGenerating}
              className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
            >
              {isGenerating ? (
                <>
                  <RotateCcw className="w-4 h-4 mr-2 animate-spin" />
                  生成中...
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 mr-2" />
                  生成语音
                </>
              )}
            </Button>
          </div>

          {/* 历史记录 */}
          {historyList.length > 0 && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-medium">
                  历史记录
                  <span className="text-sm text-slate-500 dark:text-slate-400 ml-2">
                    (共{historyList.length}条)
                  </span>
                </h2>
              </div>
              <div className="space-y-3">
                {historyList.slice(0, 5).map((item, index) => (
                  <Card
                    key={item.id}
                    className="p-4 hover:shadow-md transition-shadow"
                  >
                    <p className="text-sm text-slate-600 dark:text-slate-300 mb-2 line-clamp-2">
                      {item.text.length > 50 ? item.text.substring(0, 50) + '...' : item.text}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {item.time} · {getVoiceName(item.voice).substring(0, 20)}
                      </span>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => playHistorySpeech(index)}
                          title={playingHistoryIndex === index && isPlaying ? '停止播放' : '播放'}
                        >
                          {playingHistoryIndex === index && isPlaying ? (
                            <Pause className="w-4 h-4" />
                          ) : (
                            <Play className="w-4 h-4" />
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => downloadSpeech(item.audioUrl)}
                          title="下载"
                        >
                          <Download className="w-4 h-4 text-blue-500" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteHistorySpeech(index)}
                          title="删除"
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </Card>
      </div>
      <Footer />
    </div>
  );
}
