// components/TestSupabaseAuth.js
'use client';
import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';

export default function TestSupabaseAuth() {
  // 数据库/客户端连通状态
  const [connStatus, setConnStatus] = useState('测试中...');
  const [connError, setConnError] = useState('');
  // 注册测试状态
  const [registerStatus, setRegisterStatus] = useState('未测试');
  const [registerError, setRegisterError] = useState('');
  // 测试用唯一账号
  const testEmail = `1257049723@qq.com`;
  const testPassword = 'Test123456!';

  // 初始化 Supabase 客户端
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  useEffect(() => {
    // 第一步：测试 Supabase 客户端连通（改用 auth 接口，不查 public.users 表）
    const testConnection = async () => {
      try {
        // 不用查 public.users，改用 auth 接口验证连通性（更贴合注册场景）
        // 调用 auth 的轻量接口（获取当前会话，无权限也不会报错，仅验证连接）
        const { error } = await supabase.auth.getSession();
        
        if (error) throw error;
        setConnStatus('✅ Supabase 客户端连通成功！');
        setConnError('');
        // 连通成功后测试注册
        await testRegister();
      } catch (err) {
        setConnStatus('❌ Supabase 客户端连通失败！');
        setConnError(`错误：${err.message}`);
        setRegisterStatus('❌ 注册测试未执行（客户端连通失败）');
        console.error('客户端连接错误：', err);
      }
    };

    // 第二步：测试用户注册
    const testRegister = async () => {
      try {
        setRegisterStatus('测试注册中...');
        const { data, error } = await supabase.auth.signUp({
          email: testEmail,
          password: testPassword,
        });

        if (error) throw error;

        setRegisterStatus('✅ 注册请求发送成功！');
        setRegisterError(
          data.user 
            ? '✅ 用户已创建（无需邮箱验证）' 
            : '⚠️ 注册请求已发送（需验证邮箱后登录）'
        );
        console.log('注册结果：', data);
      } catch (err) {
        setRegisterStatus('❌ 注册失败！');
        setRegisterError(`错误：${err.message}`);
        console.error('注册错误：', err);
      }
    };

    testConnection();
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial', maxWidth: '600px' }}>
      <h3>Supabase 注册测试</h3>
      <div style={{ margin: '10px 0' }}>
        <p style={{ color: connStatus.includes('✅') ? 'green' : 'red' }}>
          客户端连通：{connStatus}
        </p>
        {connError && <p style={{ color: 'red', fontSize: '14px' }}>{connError}</p>}
      </div>
      <div style={{ margin: '10px 0' }}>
        <p style={{ color: registerStatus.includes('✅') ? 'green' : 'red' }}>
          用户注册：{registerStatus}
        </p>
        {registerError && <p style={{ fontSize: '14px', color: registerError.includes('✅') ? 'green' : 'orange' }}>
          {registerError}
        </p>}
      </div>
      <div style={{ marginTop: '20px', fontSize: '14px', color: '#666' }}>
        <p>测试邮箱：{testEmail}</p>
        <p>测试密码：{testPassword}</p>
        <p style={{ color: 'orange' }}>提示：密码仅用于测试，请勿在生产环境使用！</p>
      </div>
    </div>
  );
}