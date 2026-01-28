import { NextRequest, NextResponse } from 'next/server';

// TTS API 配置
const TTS_CONFIG = {
  baseUrl: 'https://z1.azoy.dpdns.org',
  token: 'VE9LRU4tWlpIMjAyNTA5MjI=',
};

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    // 获取请求参数
    const text = searchParams.get('text');
    const voiceName = searchParams.get('voiceName') || 'zh-CN-XiaoxiaoNeural';
    const rate = searchParams.get('rate') || '1.0';
    const pitch = searchParams.get('pitch') || '0%';
    const volume = searchParams.get('volume') || '80';

    // 验证必需参数
    if (!text) {
      return NextResponse.json(
        { error: '缺少文本参数' },
        { status: 400 }
      );
    }

    // 构建查询字符串
    const queryString = new URLSearchParams({
      text,
      voiceName,
      rate,
      pitch,
      volume,
      token: TTS_CONFIG.token,
    }).toString();

    // 调用 TTS API
    const ttsUrl = `${TTS_CONFIG.baseUrl}/api/synthesis?${queryString}`;

    const response = await fetch(ttsUrl, {
      method: 'GET',
      headers: {
        'Accept': 'audio/mpeg, audio/mp3',
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('TTS API 错误:', errorText);
      return NextResponse.json(
        { error: '语音生成失败', details: errorText },
        { status: response.status }
      );
    }

    // 获取响应内容
    const contentType = response.headers.get('content-type') || '';

    if (contentType.includes('audio')) {
      // 如果返回的是音频文件，直接流式传输
      const audioBlob = await response.blob();
      return new NextResponse(audioBlob, {
        status: 200,
        headers: {
          'Content-Type': contentType,
          'Content-Disposition': `attachment; filename="tts_${Date.now()}.mp3"`,
        },
      });
    } else {
      // 如果返回的是 JSON，提取音频 URL
      const data = await response.json();
      return NextResponse.json(data);
    }
  } catch (error) {
    console.error('TTS API 调用错误:', error);
    return NextResponse.json(
      { error: '服务器错误', details: error instanceof Error ? error.message : '未知错误' },
      { status: 500 }
    );
  }
}
