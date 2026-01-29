'use client';

import { useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { useUserInfo } from '@/hooks/useUserInfo';
import { useToast } from '@/components/ui/use-toast';
import { useLocale } from '@/lib/locale-context';
import Header from '@/components/home/header/header';
import { Footer } from '@/components/home/footer/footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Volume2, Mic, Zap, Shield, Globe, Clock, Languages } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Locale } from '@/locales';

export default function NewHomePage() {
  const supabase = createClient();
  const { user } = useUserInfo(supabase);
  const { toast } = useToast();
  const { locale, setLocale, t } = useLocale();
  const router = useRouter();

  const handleStartUsing = () => {
    if (!user) {
      toast({
        title: t.tts.toast.pleaseLogin,
        description: t.tts.toast.pleaseLoginDesc,
        variant: 'destructive',
      });
      router.push('/login');
      return;
    }
    router.push('/text-to-speech');
  };

  const handleLocaleChange = (newLocale: Locale) => {
    setLocale(newLocale);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <Header user={user} />
      {/* Language Switcher */}
      <div className="fixed top-20 right-6 z-50">
        <Select value={locale} onValueChange={(value) => handleLocaleChange(value as Locale)}>
          <SelectTrigger className="w-[140px]">
            <Languages className="w-4 h-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="zh">中文</SelectItem>
            <SelectItem value="en">English</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-slate-100 mb-6">
            {t.home.heroTitle}
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
            {t.home.heroSubtitle}
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-6" onClick={handleStartUsing}>
              <Volume2 className="w-5 h-5 mr-2" />
              开始使用
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6">
              <Link href="/pricing">
                查看价格
              </Link>
            </Button>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
              <Volume2 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">多种语音</h3>
            <p className="text-slate-600 dark:text-slate-400">
              支持 8 种不同的中文语音，包括男声和女声，满足不同场景需求。
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">快速生成</h3>
            <p className="text-slate-600 dark:text-slate-400">
              基于 AI 技术快速生成高质量语音，无需长时间等待。
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-4">
              <Mic className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">参数调节</h3>
            <p className="text-slate-600 dark:text-slate-400">
              灵活调节语速、音调和音量，打造个性化的语音效果。
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">历史记录</h3>
            <p className="text-slate-600 dark:text-slate-400">
              自动保存生成历史，随时回看和下载之前的语音文件。
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900 rounded-lg flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">安全可靠</h3>
            <p className="text-slate-600 dark:text-slate-400">
              所有数据安全处理，保护您的隐私和内容安全。
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900 rounded-lg flex items-center justify-center mb-4">
              <Globe className="w-6 h-6 text-pink-600 dark:text-pink-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">跨平台</h3>
            <p className="text-slate-600 dark:text-slate-400">
              支持浏览器直接访问，无需下载安装，随时随地使用。
            </p>
          </Card>
        </div>

        {/* CTA Section */}
        <Card className="p-12 text-center bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
          <h2 className="text-3xl font-bold mb-4">准备好开始了吗？</h2>
          <p className="text-xl mb-8 opacity-90">
            立即体验强大的文字转语音功能，让您的文字"发声"
          </p>
          <Button size="lg" className="text-lg px-8 py-6 bg-white text-blue-600 hover:bg-slate-100" onClick={handleStartUsing}>
            免费开始使用
          </Button>
        </Card>
      </div>
      <Footer />
    </div>
  );
}
