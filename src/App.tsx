/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Zap, 
  ChevronRight, 
  ExternalLink,
  Sparkles,
  Lightbulb,
  FileText,
  Table,
  CheckCircle2,
  Smartphone,
  MousePointer2,
  Save,
  Rocket,
  Briefcase,
  TrendingUp,
  Award,
  Code2,
  ArrowLeftRight,
  ClipboardCheck,
  FileSearch,
  Mail,
  Layout,
  MessageSquareText,
  SearchCode,
  Scale,
  Globe,
  Database,
  Presentation,
  Users,
  BarChart3,
  ShieldCheck,
  Plus,
  Minus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SectionTitle = ({ children, subtitle }: { children: React.ReactNode, subtitle?: string }) => (
  <div className="mb-8">
    <h2 className="text-2xl font-black tracking-tight text-zinc-900 mb-2">{children}</h2>
    {subtitle && <p className="text-zinc-500 text-sm">{subtitle}</p>}
  </div>
);

const StepCard = ({ number, title, description, icon: Icon }: { number: string, title: string, description: string, icon: any }) => (
  <div className="relative pl-12 mb-10 last:mb-0">
    <div className="absolute left-0 top-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-black text-sm shadow-lg shadow-blue-200">
      {number}
    </div>
    <div className="bg-white p-5 rounded-2xl border border-zinc-100 shadow-sm">
      <div className="flex items-center gap-2 mb-2">
        <Icon size={16} className="text-blue-600" />
        <h3 className="font-bold text-zinc-900">{title}</h3>
      </div>
      <p className="text-zinc-600 text-sm leading-relaxed">{description}</p>
    </div>
  </div>
);

const UseCase = ({ title, example }: { title: string, example: string }) => (
  <div className="bg-zinc-50 p-5 rounded-2xl border border-zinc-100 mb-4">
    <h4 className="font-bold text-sm mb-2 text-zinc-800 flex items-center gap-2">
      <CheckCircle2 size={14} className="text-emerald-500" /> {title}
    </h4>
    <div className="bg-white p-3 rounded-xl border border-zinc-200 text-xs text-zinc-500 italic leading-relaxed">
      "{example}"
    </div>
  </div>
);

const LevelCard = ({ level, title, items, icon: Icon, colorClass }: { level: string, title: string, items: string[], icon: any, colorClass: string }) => (
  <div className={`p-6 rounded-3xl border ${colorClass} mb-6`}>
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        <Icon size={20} />
        <span className="text-xs font-black uppercase tracking-widest">{level}</span>
      </div>
      <Award size={16} className="opacity-20" />
    </div>
    <h3 className="text-xl font-black mb-4">{title}</h3>
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2 text-sm leading-relaxed">
          <CheckCircle2 size={14} className="mt-1 flex-shrink-0 opacity-50" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

const ExampleCard = ({ title, category, description, icon: Icon }: { title: string, category: string, description: string, icon: any, key?: any }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white p-5 rounded-2xl border border-zinc-100 shadow-sm mb-4"
  >
    <div className="flex items-center gap-3 mb-3">
      <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
        <Icon size={20} />
      </div>
      <div>
        <span className="text-[10px] font-bold text-blue-500 uppercase tracking-wider">{category}</span>
        <h3 className="font-bold text-zinc-900">{title}</h3>
      </div>
    </div>
    <p className="text-zinc-500 text-xs leading-relaxed">{description}</p>
  </motion.div>
);

const EXAMPLES = [
  {
    category: "Customer Support",
    title: "自社専用カスタマーサポートBot",
    description: "自社のマニュアルや過去のQ&Aをすべて読み込ませ、24時間正確に回答するチャットボット。顧客対応の負担を大幅に軽減します。",
    icon: MessageSquareText
  },
  {
    category: "Marketing",
    title: "SNS・広告コピー自動生成ツール",
    description: "ターゲットや商品の特徴を入力するだけで、InstagramやXに最適な投稿文を10パターン同時生成。クリエイティブ制作を高速化します。",
    icon: Layout
  },
  {
    category: "Legal / HR",
    title: "契約書・規約チェックアシスタント",
    description: "数十ページの契約書をアップロードし、自社にとってリスクのある条項を瞬時に特定。法務確認の一次チェックを自動化します。",
    icon: Scale
  },
  {
    category: "Engineering",
    title: "社内コードレビュー・デバッグ支援",
    description: "チームのコーディング規約を学習させ、書いたコードにバグがないか、規約に沿っているかを自動でレビューするツール。",
    icon: SearchCode
  },
  {
    category: "Sales",
    title: "営業メール・提案書パーソナライズ",
    description: "顧客のWebサイト情報を読み込み、その企業に特化した課題解決の提案文を自動作成。返信率を劇的に向上させます。",
    icon: Mail
  },
  {
    category: "Data Analysis",
    title: "アンケート自由記述の自動分類",
    description: "数千件のアンケート回答を読み込み、ポジティブ・ネガティブや要望の種類ごとに自動でタグ付け・集計。分析時間を9割削減します。",
    icon: BarChart3
  },
  {
    category: "Education",
    title: "多言語学習教材ジェネレーター",
    description: "日本語のテキストから、英語・中国語・韓国語の練習問題と解説を自動生成。学習者のレベルに合わせた難易度調整も可能です。",
    icon: Globe
  },
  {
    category: "IT Operations",
    title: "社内FAQ・ナレッジ検索エンジン",
    description: "散らばった社内ドキュメントを一括検索し、質問に対して「どの資料のどこに書いてあるか」を回答付きで提示します。",
    icon: Database
  },
  {
    category: "Management",
    title: "プロジェクト進捗・リスク予測",
    description: "日報やチャットのやり取りから、遅延の兆候があるタスクを早期発見。炎上前にアラートを出すマネジメント支援ツール。",
    icon: ShieldCheck
  },
  {
    category: "Creative",
    title: "プレゼン資料の構成・下書き作成",
    description: "テーマを伝えるだけで、スライドごとの構成、話す内容（スクリプト）、挿入すべき図解のアイデアをセットで提案します。",
    icon: Presentation
  }
];

export default function App() {
  const [showAll, setShowAll] = React.useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-zinc-900 selection:bg-blue-100 pb-10">
      {/* Mobile Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-zinc-100 sticky top-0 z-50 px-5 h-14 flex items-center justify-between">
        <div className="flex items-center gap-1.5 font-black text-lg">
          <Sparkles className="text-blue-600" size={20} />
          <span>AI Studio 入門</span>
        </div>
        <div className="w-8 h-8 bg-zinc-100 rounded-full flex items-center justify-center">
          <Smartphone size={16} className="text-zinc-400" />
        </div>
      </header>

      <main className="px-5">
        {/* Hero Section */}
        <section className="py-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold rounded-full mb-4 uppercase tracking-wider">
              <Rocket size={12} /> For Students
            </div>
            <h1 className="text-4xl font-black leading-[1.1] tracking-tighter mb-6">
              AI を、<br />
              <span className="text-blue-600">自分専用の道具</span>に。<br />
              プログラミング不要。
            </h1>
            <p className="text-zinc-600 text-base leading-relaxed mb-8">
              Google AI Studio は、Google の最新 AI を「Notion」や「スプレッドシート」のように使いこなせる無料ツールです。
            </p>
            <a 
              href="https://aistudio.google.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-zinc-900 text-white w-full py-4 rounded-2xl font-bold shadow-xl shadow-zinc-200 active:scale-[0.98] transition-all"
            >
              今すぐ AI Studio を開く <ExternalLink size={18} />
            </a>
          </motion.div>
        </section>

        {/* What is AI Studio? */}
        <section className="py-10 border-t border-zinc-50">
          <SectionTitle subtitle="Notion やスプシが使えるなら大丈夫">AI Studio って何？</SectionTitle>
          
          <div className="space-y-4">
            <div className="bg-blue-50/50 p-6 rounded-3xl border border-blue-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Save size={20} className="text-blue-600" />
                </div>
                <h3 className="font-bold text-blue-900">指示を「保存」できる</h3>
              </div>
              <p className="text-blue-800/70 text-sm leading-relaxed">
                普通のチャットAIと違い、良い指示（プロンプト）を保存して、いつでも呼び出せる「自分専用のアプリ」のように使えます。
              </p>
            </div>

            <div className="bg-zinc-900 p-6 rounded-3xl text-white">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                  <FileText size={20} className="text-blue-400" />
                </div>
                <h3 className="font-bold">大量の資料を読み込める</h3>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed">
                PDFや長い文章を一度に読み込ませるのが得意。レポートの参考文献をまとめて要約させるのも一瞬です。
              </p>
            </div>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="py-10 border-t border-zinc-50">
          <SectionTitle subtitle="なぜ普通のチャットじゃダメなの？">Gemini / ChatGPT との違い</SectionTitle>
          
          <div className="bg-zinc-50 rounded-3xl overflow-hidden border border-zinc-100">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-zinc-100">
                  <th className="p-4 font-black">機能</th>
                  <th className="p-4 font-black text-zinc-400">一般チャット</th>
                  <th className="p-4 font-black text-blue-600">AI Studio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                <tr>
                  <td className="p-4 font-bold">指示の固定</td>
                  <td className="p-4 text-zinc-400">毎回入力が必要</td>
                  <td className="p-4 text-blue-700 font-medium">保存・再利用OK</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold">読み込み量</td>
                  <td className="p-4 text-zinc-400">数ページ程度</td>
                  <td className="p-4 text-blue-700 font-medium">本100冊分以上</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold">性格の設定</td>
                  <td className="p-4 text-zinc-400">会話で指示</td>
                  <td className="p-4 text-blue-700 font-medium">システム指示で固定</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold">開発・連携</td>
                  <td className="p-4 text-zinc-400">不可</td>
                  <td className="p-4 text-blue-700 font-medium">API・コード出力可</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[10px] text-zinc-400 leading-relaxed">
            ※AI Studio は「AI を使ったツールを作るための作業場」なので、一度作った指示を何度も使い回す事務作業に最適です。
          </p>
        </section>

        {/* 3 Steps */}
        <section className="py-10">
          <SectionTitle subtitle="たったこれだけで始められます">使い方の 3 ステップ</SectionTitle>
          
          <div className="relative">
            <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-zinc-100" />
            
            <StepCard 
              number="1"
              title="Google アカウントでログイン"
              description="公式サイトにアクセスしてログインするだけ。特別な登録は不要です。"
              icon={MousePointer2}
            />
            <StepCard 
              number="2"
              title="プロンプトを入力"
              description="「Create New」から、AI への指示を入力します。Notion のページを作る感覚で OK。"
              icon={FileText}
            />
            <StepCard 
              number="3"
              title="結果を確認・調整"
              description="右側の「Run」ボタンを押すと AI が回答します。納得いくまで指示を書き直せます。"
              icon={Zap}
            />
          </div>
        </section>

        {/* Routine Task Automation */}
        <section className="py-10 border-t border-zinc-50">
          <SectionTitle subtitle="「いつもの作業」を AI に任せる">事務作業の効率化レシピ</SectionTitle>
          
          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 bg-zinc-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Mail size={18} className="text-zinc-600" />
              </div>
              <div>
                <h4 className="font-bold text-sm mb-1">箇条書きからメール作成</h4>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  「来週の打ち合わせ、14時、場所はオンライン」と打つだけで、相手に合わせた丁寧なメール文面を生成。
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 bg-zinc-100 rounded-full flex items-center justify-center flex-shrink-0">
                <FileSearch size={18} className="text-zinc-600" />
              </div>
              <div>
                <h4 className="font-bold text-sm mb-1">領収書・名刺のデータ化</h4>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  写真をアップロードして「日付、金額、店名を抽出して」と指示。手入力の時間をゼロにします。
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 bg-zinc-100 rounded-full flex items-center justify-center flex-shrink-0">
                <ClipboardCheck size={18} className="text-zinc-600" />
              </div>
              <div>
                <h4 className="font-bold text-sm mb-1">表記ゆれの統一</h4>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  バラバラな住所や商品名のリストを投げ、「この形式に揃えて」と指示するだけで一括クレンジング。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Work & Career Section */}
        <section className="py-10 border-t border-zinc-50">
          <SectionTitle subtitle="学生から社会人まで、差がつく活用術">仕事・キャリアへの活かし方</SectionTitle>
          
          <LevelCard 
            level="Beginner"
            title="まずは「時短」から始める"
            icon={TrendingUp}
            colorClass="bg-emerald-50 border-emerald-100 text-emerald-900"
            items={[
              "メールの添削：失礼のない丁寧な文章に直してもらう",
              "議事録の要約：長い会議のメモを3つのポイントにまとめる",
              "アイデア出し：企画の切り口を5パターン提案してもらう",
              "翻訳：自然なビジネス英語に翻訳・ニュアンス調整"
            ]}
          />

          <LevelCard 
            level="Advanced"
            title="AI を「専門職」として使い倒す"
            icon={Code2}
            colorClass="bg-purple-50 border-purple-100 text-purple-900"
            items={[
              "システム指示の活用：特定の専門家（弁護士、マーケター等）として振る舞わせる",
              "大量データの分析：100枚以上のPDFや1時間の動画から特定の情報を抽出",
              "コード生成：スプシの自動化スクリプト（GAS）を書いてもらう",
              "API連携：作成したプロンプトを自分のシステムに組み込む"
            ]}
          />
        </section>

        {/* Real-world Examples Section */}
        <section className="py-10 border-t border-zinc-50">
          <SectionTitle subtitle="AI Studio で実際に作られているもの">開発ツールの活用事例</SectionTitle>
          
          <div className="relative">
            <AnimatePresence>
              {(showAll ? EXAMPLES : EXAMPLES.slice(0, 4)).map((example, index) => (
                <ExampleCard 
                  key={index}
                  category={example.category}
                  title={example.title}
                  description={example.description}
                  icon={example.icon}
                />
              ))}
            </AnimatePresence>

            <button 
              onClick={() => setShowAll(!showAll)}
              className="mt-4 w-full py-4 rounded-2xl border-2 border-blue-100 text-blue-600 font-bold flex items-center justify-center gap-2 active:bg-blue-50 transition-colors"
            >
              {showAll ? (
                <>閉じる <Minus size={18} /></>
              ) : (
                <>もっと事例を見る <Plus size={18} /></>
              )}
            </button>
          </div>
        </section>

        {/* Prompting Tips */}
        <section className="py-10 bg-zinc-50 -mx-5 px-5 border-y border-zinc-100">
          <SectionTitle subtitle="AI を賢く動かす魔法の言葉">プロンプトの 3 つのコツ</SectionTitle>
          
          <div className="grid gap-4">
            <div className="bg-white p-5 rounded-2xl border border-zinc-200">
              <div className="flex items-center gap-2 mb-2 text-blue-600">
                <Lightbulb size={18} />
                <h4 className="font-bold">1. 役割を与える</h4>
              </div>
              <p className="text-zinc-500 text-xs leading-relaxed mb-3">
                「あなたは大学の教授です」のように、AI の立場を決めると回答が専門的になります。
              </p>
              <div className="bg-zinc-50 p-3 rounded-xl text-[10px] font-mono text-zinc-400">
                System Instruction に入力
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-zinc-200">
              <div className="flex items-center gap-2 mb-2 text-blue-600">
                <Table size={18} />
                <h4 className="font-bold">2. 出力形式を指定する</h4>
              </div>
              <p className="text-zinc-500 text-xs leading-relaxed mb-3">
                「箇条書きで」「表形式で」「Notion に貼り付けられる形式で」と指定しましょう。
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-zinc-200">
              <div className="flex items-center gap-2 mb-2 text-blue-600">
                <CheckCircle2 size={18} />
                <h4 className="font-bold">3. 例（サンプル）を見せる</h4>
              </div>
              <p className="text-zinc-500 text-xs leading-relaxed mb-3">
                「こんな感じで答えて」と 1 つ例を見せるだけで、AI はあなたの好みを理解します。
              </p>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-12">
          <SectionTitle subtitle="学生生活での活用シーン">こんな時に使おう！</SectionTitle>
          
          <UseCase 
            title="レポートの構成案" 
            example="日本の少子化について、序論・本論・結論の構成案を 1000 字レポート用に作って"
          />
          <UseCase 
            title="スプシの関数作成" 
            example="A列の日付が今日より前の時、B列に『期限切れ』と表示する関数を教えて"
          />
          <UseCase 
            title="難しい論文の要約" 
            example="この PDF の内容を、高校生でもわかるように 3 つのポイントで要約して"
          />
        </section>

        {/* Final CTA */}
        <section className="py-12 text-center bg-blue-600 -mx-5 px-5 rounded-t-[40px] text-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-black mb-4">さあ、AI を味方に。</h2>
            <p className="text-blue-100 text-sm mb-8 leading-relaxed">
              Google AI Studio は、あなたの学習を<br />
              劇的に効率化する最強のパートナーです。
            </p>
            <a 
              href="https://aistudio.google.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-white text-blue-600 w-full py-5 rounded-2xl font-black shadow-2xl active:scale-[0.98] transition-all"
            >
              無料で AI Studio を始める <ChevronRight size={20} />
            </a>
            <p className="mt-6 text-blue-200 text-[10px]">
              ※ Google アカウントがあればすぐに使えます
            </p>
          </motion.div>
        </section>
      </main>

      <footer className="pt-10 px-5 text-center">
        <div className="flex items-center justify-center gap-1.5 font-bold text-zinc-300 mb-2">
          <Sparkles size={14} />
          <span className="text-xs">AI Studio 入門ガイド</span>
        </div>
        <p className="text-[10px] text-zinc-400">
          Built for students to master the future of AI.
        </p>
      </footer>
    </div>
  );
}
