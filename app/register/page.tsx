'use client';

import { useState } from 'react';

// 1. 落とし物データの「型（設計図）」を定義
interface LostItem {
  id: number;
  name: string;
  location: string;
  date: string;
  status: '保管中' | '返却済' | '警察提出済';
  description?: string;
}

export default function Home() {
  // 2. 最初から表示しておくサンプルデータ（状態管理）
  const [items, setItems] = useState<LostItem[]>([
    {
      id: 1,
      name: '黒いワイヤレスイヤホン',
      location: '2F 講義室A',
      date: '2026-07-06',
      status: '保管中',
      description: 'ケースに少し擦り傷があります。',
    },
    {
      id: 2,
      name: '青いクリアファイル',
      location: '体育館 通路',
      date: '2026-07-07',
      status: '返却済',
      description: '中にプリントが数枚入っていました。',
    },
  ]);

  // 3. 入力フォームの文字を覚えておくための状態（State）
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');

  // 4. 「登録する」ボタンを押した時の処理
  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault(); // 画面の勝手なリロードを防ぐ
    if (!name || !location || !date) return;

    const newItem: LostItem = {
      id: Date.now(), // 被らないIDを自動生成
      name,
      location,
      date,
      status: '保管中',
      description,
    };

    setItems([newItem, ...items]); // 新しいデータを先頭に追加
    
    // フォームを空っぽにする
    setName('');
    setLocation('');
    setDate('');
    setDescription('');
  };

  // 5. ステータス（保管中 ➔ 返却済 ➔ 警察提出済）を切り替える処理
  const toggleStatus = (id: number) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const nextStatus: Record<LostItem['status'], LostItem['status']> = {
          '保管中': '返却済',
          '返却済': '警察提出済',
          '警察提出済': '保管中'
        };
        return { ...item, status: nextStatus[item.status] };
      }
      return item;
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        
        {/* ヘッダー部分 */}
        <header className="mb-8 border-b border-slate-200 pb-4">
          <h1 className="text-3xl font-bold text-blue-600">落とし物管理システム</h1>
          <p className="text-slate-500 mt-1">施設内の落とし物をリアルタイムに記録・管理します</p>
        </header>

        {/* メインコンテンツ（2カラムレイアウト） */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* 左側：新規登録フォーム */}
          <div className="bg-white p-6 rounded-2xl shadow-xs border border-slate-200 h-fit">
            <h2 className="text-xl font-semibold mb-4 text-slate-700">📥 新規登録</h2>
            <form onSubmit={handleAddItem} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">品名 *</label>
                <input
                  type="text"
                  required
                  placeholder="例: 白い傘、鍵"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">発見場所 *</label>
                <input
                  type="text"
                  required
                  placeholder="例: 食堂、中庭"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">発見日時 *</label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">特徴・メモ</label>
                <textarea
                  placeholder="色、メーカー、状態など"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors cursor-pointer"
              >
                登録する
              </button>
            </form>
          </div>

          {/* 右側：落とし物の一覧表示 */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-semibold mb-4 text-slate-700">
              📋 登録済みの落とし物 ({items.length}件)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {items.map((item) => (
                <div key={item.id} className="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between hover:shadow-md transition-shadow">
                  <div>
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-bold text-lg text-slate-800">{item.name}</h3>
                      {/* ステータスボタン */}
                      <button
                        type="button"
                        onClick={() => toggleStatus(item.id)}
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
                          item.status === '保管中' ? 'bg-amber-100 text-amber-800 hover:bg-amber-200' :
                          item.status === '返却済' ? 'bg-green-100 text-green-800 hover:bg-green-200' :
                          'bg-slate-100 text-slate-800 hover:bg-slate-200'
                        }`}
                      >
                        {item.status}
                      </button>
                    </div>
                    
                    {/* 詳細テキスト */}
                    <div className="space-y-1 text-sm text-slate-600 mb-3">
                      <p><span className="font-medium text-slate-400">📍 場所:</span> {item.location}</p>
                      <p><span className="font-medium text-slate-400">📅 日付:</span> {item.date}</p>
                      {item.description && (
                        <p className="mt-2 bg-slate-50 p-2 rounded-lg text-xs text-slate-500 italic">
                          「{item.description}」
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="text-right border-t border-slate-100 pt-2 mt-2">
                    <span className="text-xs text-slate-400">ID: {item.id}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}