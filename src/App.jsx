import React, { useState, useEffect } from "react";

export default function App() {
  const [inputUrl, setInputUrl] = useState("");
  const [outputUrl, setOutputUrl] = useState("");

  const handleConvert = (url) => {
    if (!url) {
      setOutputUrl("");
      return;
    }
    try {
      const parsed = new URL(url);
      const year = parsed.searchParams.get("lct_year");
      const cd = parsed.searchParams.get("lct_cd");
      const lang = parsed.searchParams.get("langMode") || "1";
      if (year && cd) {
        setOutputUrl(
          `https://gakumu.academic.hokudai.ac.jp/Portal/Public/Syllabus/DetailMain.aspx?lct_year=${year}&lct_cd=${cd}&je_cd=${lang}`,
        );
      } else {
        setOutputUrl("エラー: URLに必要なパラメータが含まれていません");
      }
    } catch (e) {
      setOutputUrl("エラー: 無効なURLです");
    }
  };

  useEffect(() => {
    handleConvert(inputUrl);
  }, [inputUrl]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const year = params.get("year");
    const id = params.get("id");
    const lang = params.get("lang") || "1";

    if (year && id) {
      const autoUrl =
        `http://syllabus01.academic.hokudai.ac.jp/Syllabi/Public/Syllabus/SylDetail.aspx` +
        `?lct_year=${year}&lct_cd=${id}&langMode=${lang}`;

      setInputUrl(autoUrl);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#fcfcfc] text-[#001C0C]">
      {/* ヘッダー */}
      <header className="bg-gradient-to-r from-[#1F8C32] to-[#156d25] p-6 md:p-10 text-white shadow-md">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl md:text-4xl font-bold tracking-tight">
            北大シラバス-リダイレクト
          </h1>
          <p className="mt-1 opacity-90 text-xs md:text-sm">
            Hokudai Syllabus Redirect System
          </p>
        </div>
      </header>
      {/* メイン:PC版で画面中央・レスポンシブ */}
      <main className="flex-grow w-full max-w-3xl mx-auto p-4 md:p-8">
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-[#d1e6d5]">
          <label className="block text-lg font-bold mb-4 text-[#1F8C32]">
            旧シラバスURLを入力
          </label>
          <input
            type="text"
            className="w-full p-4 border-2 border-[#1F8C32] rounded-lg focus:ring-4 focus:ring-[#1F8C32]/20 outline-none transition text-[#001C0C]"
            placeholder="http://syllabus01.academic.hokudai.ac.jp/..."
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
          />

          {outputUrl && (
            <div className="mt-8 pt-8 border-t border-gray-100 animate-in fade-in">
              <p className="font-bold text-gray-700 mb-2">変換結果</p>
              <div className="bg-[#f5faf6] p-4 rounded-lg border border-[#d1e6d5] mb-6">
                <p className="text-sm font-mono text-[#1F8C32] break-all">
                  {outputUrl}
                </p>
              </div>
              {!outputUrl.startsWith("エラー") && (
                <a
                  href={outputUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block w-full text-center bg-[#1F8C32] text-white font-bold py-4 rounded-lg hover:bg-[#156d25] transition shadow-lg">
                  新シラバスへ移動
                </a>
              )}
            </div>
          )}
        </div>
      </main>
      {/* フッター */}
      <footer className="py-12 px-6 text-center border-t border-gray-100 bg-[#f8f9f8]">
        <div className="max-w-2xl mx-auto space-y-4">
          <p className="text-sm text-gray-600 leading-relaxed">
            このツールは個人開発の非公式リダイレクトサイトです。
            <br />
            学務システムの仕様変更により動作しなくなる場合があります。
            <br />
            利用は個人の責任において行ってください。
          </p>

          <div className="flex justify-center gap-8 text-[#1F8C32] font-bold text-sm pt-4">
            <a
              href="https://github.com/usata-ro/hokudai-syllabus-redirect"
              className="flex items-center gap-2 hover:underline"
              target="_blank"
              rel="noopener noreferrer">
              <img src="/icon-github.svg" alt="GitHub" className="w-5 h-5" />{" "}
              GitHub
            </a>
            <a
              href="https://chromewebstore.google.com/detail/okaeri-syllabus-in-hokuda/bgihpefkaacjgjjoehbiiekkmkcidacp?authuser=0&hl=ja"
              className="flex items-center gap-2 hover:underline"
              target="_blank"
              rel="noopener noreferrer">
              <img src="/icon-chrome.png" alt="Chrome" className="w-5 h-5" />{" "}
              北大シラバス向けChrome拡張機能
            </a>
          </div>

          <p className="mt-6 text-gray-400 text-xs font-mono">
            © 2026 usata - Hokudai Syllabus Redirect
          </p>
        </div>
      </footer>
    </div>
  );
}
