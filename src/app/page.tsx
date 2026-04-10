"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import { Star, ShoppingCart, X, User, LogOut, Check, Globe, ChevronDown, Zap, Droplets, RotateCcw, Shield, Leaf, ArrowRight, Menu } from "lucide-react";

// ─── i18n 多语言 ─────────────────────────────────────────────
type TKey = "nav_features"|"nav_specs"|"nav_orders"|"login"|"logout"|"buy_now"|"product_name"|"product_sub"|"product_desc"|"badge"|"save"|"register"|"email"|"password"|"no_account"|"has_account"|"reg_now"|"login_now"|"pay_title"|"product_label"|"qty_label"|"total_label"|"alipay"|"wechat"|"my_orders"|"no_orders"|"order_no"|"login_ok"|"reg_ok"|"logout_ok"|"alipay_ok"|"wechat_ok"|"f1_title"|"f1_desc"|"f2_title"|"f2_desc"|"f3_title"|"f3_desc"|"f4_title"|"f4_desc"|"cta_title"|"cta_sub"|"hero_cta"|"hero_explore"|"spec_power"|"spec_rpm"|"spec_inlet"|"spec_cap"|"spec_material"|"spec_weight";
type LangData = { flag: string; name: string; t: Record<TKey,string> };

const LANGS: Record<string, LangData> = {
  zh: { flag: "🇨🇳", name: "中文", t: { nav_features:"功能特点",nav_specs:"规格参数",nav_orders:"我的订单",login:"登录",logout:"退出",buy_now:"立即购买",product_name:"KitchenAid 离心式榨汁机",product_sub:"快速出汁 · 营养不流失",product_desc:"800W 强劲动力，3 英寸大口径进料，整果放入免切，一键快速榨汁，304 不锈钢机身经久耐用",badge:"热销爆款",save:"省",register:"注册",email:"邮箱",password:"密码",no_account:"还没有账号？",has_account:"已有账号？",reg_now:"立即注册",login_now:"立即登录",pay_title:"选择支付方式",product_label:"商品",qty_label:"数量",total_label:"应付金额",alipay:"支付宝支付",wechat:"微信支付",my_orders:"我的订单",no_orders:"暂无订单",order_no:"订单号：",login_ok:"登录成功！",reg_ok:"注册成功！",logout_ok:"已退出登录",alipay_ok:"支付宝支付成功 🎉",wechat_ok:"微信支付成功 🎉",f1_title:"800W 强劲动力",f1_desc:"高速电机，瞬间粉碎果蔬",f2_title:"大口径设计",f2_desc:"3英寸口径，整果直接放入",f3_title:"双速调节",f3_desc:"软硬食材，精准匹配转速",f4_title:"不锈钢机身",f4_desc:"食品级304材质，安全耐用",cta_title:"享受每一杯新鲜",cta_sub:"限时优惠 · 赠价值¥99清洁刷套装",hero_cta:"立即购买",hero_explore:"探索更多",spec_power:"功率",spec_rpm:"转速",spec_inlet:"进料口径",spec_cap:"容量",spec_material:"材质",spec_weight:"重量" } },
  en: { flag: "🇺🇸", name: "English", t: { nav_features:"Features",nav_specs:"Specs",nav_orders:"My Orders",login:"Login",logout:"Logout",buy_now:"Buy Now",product_name:"KitchenAid Centrifugal Juicer",product_sub:"Fast Juice · Retain Nutrients",product_desc:"800W powerful motor, 3-inch wide feed chute, whole fruit no pre-cut needed, durable 304 stainless steel body",badge:"Best Seller",save:"Save",register:"Sign Up",email:"Email",password:"Password",no_account:"No account?",has_account:"Have account?",reg_now:"Sign Up",login_now:"Login",pay_title:"Choose Payment",product_label:"Product",qty_label:"Qty",total_label:"Total",alipay:"Pay with Alipay",wechat:"Pay with WeChat",my_orders:"My Orders",no_orders:"No orders yet",order_no:"Order #",login_ok:"Logged in!",reg_ok:"Registered!",logout_ok:"Logged out",alipay_ok:"Alipay payment success 🎉",wechat_ok:"WeChat payment success 🎉",f1_title:"800W Motor",f1_desc:"High-speed motor, instant crushing",f2_title:"Wide Feed Chute",f2_desc:"3-inch chute, no pre-cutting needed",f3_title:"Dual Speed",f3_desc:"Two speeds for all produce",f4_title:"Stainless Steel",f4_desc:"Food-grade 304 SS, safe and durable",cta_title:"Fresh Juice Every Day",cta_sub:"Limited Offer · Free Cleaning Kit Worth ¥99",hero_cta:"Buy Now",hero_explore:"Explore",spec_power:"Power",spec_rpm:"Speed",spec_inlet:"Feed Chute",spec_cap:"Capacity",spec_material:"Material",spec_weight:"Weight" } },
  ja: { flag: "🇯🇵", name: "日本語", t: { nav_features:"特徴",nav_specs:"仕様",nav_orders:"注文履歴",login:"ログイン",logout:"ログアウト",buy_now:"今すぐ購入",product_name:"KitchenAid 遠心ジューサー",product_sub:"素早く搾汁 · 栄養を逃さない",product_desc:"800W強力モーター、3インチ大口径投入口、丸ごと投入可能、304ステンレス筐体で耐久性抜群",badge:"大人気",save:"節約",register:"登録",email:"メール",password:"パスワード",no_account:"アカウントなし？",has_account:"アカウントお持ちですか？",reg_now:"登録する",login_now:"ログイン",pay_title:"支払い方法を選択",product_label:"商品",qty_label:"数量",total_label:"合計金額",alipay:"Alipayで支払う",wechat:"WeChat Payで支払う",my_orders:"注文履歴",no_orders:"注文なし",order_no:"注文番号：",login_ok:"ログイン成功！",reg_ok:"登録成功！",logout_ok:"ログアウトしました",alipay_ok:"Alipay決済完了 🎉",wechat_ok:"WeChat Pay決済完了 🎉",f1_title:"800W強力モーター",f1_desc:"高速回転で食材を即座に粉砕",f2_title:"大口径投入口",f2_desc:"3インチ口径、丸ごと投入可能",f3_title:"2段階速度調節",f3_desc:"食材の硬さに合わせて調整",f4_title:"ステンレス筐体",f4_desc:"食品グレード304 SS、安全で耐久性抜群",cta_title:"毎日フレッシュジュースを楽しもう",cta_sub:"期間限定 · ¥99相当クリーニングキット付き",hero_cta:"今すぐ購入",hero_explore:"詳しく見る",spec_power:"出力",spec_rpm:"回転数",spec_inlet:"投入口",spec_cap:"容量",spec_material:"材質",spec_weight:"重量" } },
  ko: { flag: "🇰🇷", name: "한국어", t: { nav_features:"특징",nav_specs:"사양",nav_orders:"내 주문",login:"로그인",logout:"로그아웃",buy_now:"지금 구매",product_name:"KitchenAid 원심 착즙기",product_sub:"빠른 착즙 · 영양 보존",product_desc:"800W 강력 모터, 3인치 대구경 투입구, 통째로 넣어도 OK, 304 스테인리스 내구성 보장",badge:"베스트셀러",save:"절약",register:"회원가입",email:"이메일",password:"비밀번호",no_account:"계정이 없으신가요?",has_account:"이미 계정이 있으신가요?",reg_now:"회원가입",login_now:"로그인",pay_title:"결제 방법 선택",product_label:"상품",qty_label:"수량",total_label:"결제 금액",alipay:"알리페이 결제",wechat:"위챗페이 결제",my_orders:"내 주문",no_orders:"주문 없음",order_no:"주문번호：",login_ok:"로그인 성공!",reg_ok:"가입 성공!",logout_ok:"로그아웃 되었습니다",alipay_ok:"알리페이 결제 완료 🎉",wechat_ok:"위챗페이 결제 완료 🎉",f1_title:"800W 강력 모터",f1_desc:"고속 회전으로 즉시 분쇄",f2_title:"대구경 투입구",f2_desc:"3인치 투입구, 통째로 넣기 가능",f3_title:"2단계 속도 조절",f3_desc:"부드러운/단단한 재료에 맞는 속도 조절",f4_title:"스테인리스 바디",f4_desc:"식품용 304 스테인리스, 안전하고 내구성 우수",cta_title:"매일 신선한 주스를 즐기세요",cta_sub:"한정 특가 · ¥99 상당 세척 키트 증정",hero_cta:"지금 구매",hero_explore:"더 알아보기",spec_power:"전력",spec_rpm:"회전수",spec_inlet:"투입구",spec_cap:"용량",spec_material:"소재",spec_weight:"무게" } },
  fr: { flag: "🇫🇷", name: "Français", t: { nav_features:"Fonctionnalités",nav_specs:"Spécifications",nav_orders:"Mes commandes",login:"Connexion",logout:"Déconnexion",buy_now:"Acheter",product_name:"Centrifugeuse KitchenAid",product_sub:"Jus rapide · Nutriments préservés",product_desc:"Moteur 800W puissant, large goulotte 3 pouces, fruits entiers sans découpe, corps en inox 304 durable",badge:"Best-seller",save:"Économisez",register:"S'inscrire",email:"Email",password:"Mot de passe",no_account:"Pas de compte?",has_account:"Déjà un compte?",reg_now:"S'inscrire",login_now:"Se connecter",pay_title:"Choisir le paiement",product_label:"Produit",qty_label:"Qté",total_label:"Total",alipay:"Payer avec Alipay",wechat:"Payer avec WeChat",my_orders:"Mes commandes",no_orders:"Aucune commande",order_no:"Commande #",login_ok:"Connecté!",reg_ok:"Inscrit!",logout_ok:"Déconnecté",alipay_ok:"Paiement Alipay réussi 🎉",wechat_ok:"Paiement WeChat réussi 🎉",f1_title:"Moteur 800W",f1_desc:"Moteur haute vitesse, broyage instantané",f2_title:"Large Goulotte",f2_desc:"Goulotte 3 pouces, fruits entiers",f3_title:"Double Vitesse",f3_desc:"Deux vitesses pour fruits mous et durs",f4_title:"Corps en Inox",f4_desc:"Inox 304 alimentaire, sûr et durable",cta_title:"Savourez des jus frais chaque jour",cta_sub:"Offre limitée · Kit nettoyage ¥99 offert",hero_cta:"Acheter maintenant",hero_explore:"En savoir plus",spec_power:"Puissance",spec_rpm:"Vitesse",spec_inlet:"Goulotte",spec_cap:"Capacité",spec_material:"Matériau",spec_weight:"Poids" } },
};

// ─── 粒子背景 ─────────────────────────────────────────────────
// 固定种子粒子，避免 SSR hydration 不匹配
const FIXED_PARTICLES = Array.from({ length: 25 }, (_, i) => {
  const s = (i * 137.508 + 42) % 100;
  return { id: i, x: (s * 3.7 + i * 11.3) % 100, y: (s * 5.1 + i * 7.7) % 100, size: 1.5 + (s % 3), duration: 5 + (s % 8), delay: s % 5 };
});

function ParticleField() {
  const particles = FIXED_PARTICLES;
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div key={p.id} className="absolute rounded-full bg-orange-400/15"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{ y: [-15, 15, -15], x: [-8, 8, -8], opacity: [0.1, 0.5, 0.1] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }} />
      ))}
    </div>
  );
}

// ─── 榨汁机 3D SVG ─────────────────────────────────────────────
function JuicerSVG() {
  return (
    <svg viewBox="0 0 420 500" className="w-full h-full drop-shadow-2xl">
      <defs>
        <linearGradient id="gMetal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f3f4f6" /><stop offset="40%" stopColor="#d1d5db" /><stop offset="100%" stopColor="#6b7280" />
        </linearGradient>
        <linearGradient id="gOrange" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fb923c" /><stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
        <linearGradient id="gJuice" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.9" /><stop offset="100%" stopColor="#f97316" stopOpacity="0.75" />
        </linearGradient>
        <radialGradient id="gGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fb923c" stopOpacity="0.35" /><stop offset="100%" stopColor="#fb923c" stopOpacity="0" />
        </radialGradient>
        <filter id="fShadow"><feDropShadow dx="0" dy="12" stdDeviation="18" floodColor="#00000035" /></filter>
        <filter id="fGlow"><feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      {/* 地面投影 */}
      <ellipse cx="210" cy="475" rx="135" ry="16" fill="#00000020" />
      {/* 底座 */}
      <rect x="95" y="395" width="230" height="65" rx="14" fill="url(#gMetal)" filter="url(#fShadow)" />
      <rect x="112" y="402" width="196" height="11" rx="5" fill="#e5e7eb" opacity="0.55" />
      {/* 控制按钮 */}
      <motion.circle cx="172" cy="428" r="15" fill="url(#gOrange)" filter="url(#fGlow)"
        animate={{ opacity: [0.8, 1, 0.8] }} transition={{ duration: 2, repeat: Infinity }} />
      <circle cx="172" cy="428" r="8" fill="#fff" opacity="0.25" />
      <circle cx="210" cy="428" r="10" fill="#374151" />
      <circle cx="248" cy="428" r="10" fill="#374151" />
      {/* 机身 */}
      <path d="M118 185 Q115 395 210 395 Q305 395 302 185 L290 152 Q258 130 210 128 Q162 130 130 152 Z" fill="url(#gMetal)" filter="url(#fShadow)" />
      {/* 高光 */}
      <path d="M138 205 Q135 345 158 370" stroke="white" strokeWidth="3.5" fill="none" opacity="0.35" strokeLinecap="round" />
      {/* 品牌 */}
      <text x="210" y="300" textAnchor="middle" fill="#374151" fontSize="13" fontWeight="800" letterSpacing="1.5" fontFamily="Arial">KitchenAid</text>
      <rect x="153" y="306" width="114" height="1.5" rx="1" fill="#9ca3af" opacity="0.4" />
      {/* 电机/指示 */}
      <circle cx="210" cy="335" r="20" fill="#1f2937" />
      <motion.circle cx="210" cy="335" r="11" fill="url(#gOrange)" filter="url(#fGlow)"
        animate={{ scale: [1, 1.12, 1] }} transition={{ duration: 1.8, repeat: Infinity }} />
      <circle cx="210" cy="335" r="5" fill="#fff" opacity="0.45" />
      {/* 进料平台 */}
      <ellipse cx="210" cy="152" rx="80" ry="24" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="2" />
      <ellipse cx="210" cy="150" rx="68" ry="17" fill="#d1d5db" />
      {/* 进料口 */}
      <rect x="165" y="72" width="90" height="80" rx="9" fill="#f3f4f6" stroke="#d1d5db" strokeWidth="2" />
      <rect x="178" y="85" width="64" height="54" rx="6" fill="#e5e7eb" />
      {/* 顶盖 */}
      <ellipse cx="210" cy="72" rx="45" ry="13" fill="#1f2937" />
      <rect x="198" y="20" width="24" height="55" rx="9" fill="#1f2937" />
      <circle cx="210" cy="16" r="17" fill="#374151" />
      <circle cx="210" cy="16" r="10" fill="url(#gOrange)" opacity="0.9" />
      {/* 出汁臂 */}
      <path d="M298 235 Q336 235 338 258 L338 290 Q338 305 322 307" fill="none" stroke="#9ca3af" strokeWidth="24" strokeLinecap="round" />
      <path d="M298 235 Q336 235 338 258 L338 290 Q338 305 322 307" fill="none" stroke="#c0c8d4" strokeWidth="17" strokeLinecap="round" />
      {/* 果汁流 */}
      <motion.rect x="316" y="307" width="12" height="45" rx="6" fill="url(#gJuice)"
        animate={{ opacity: [0.5, 1, 0.5], height: [35, 48, 35] }} transition={{ duration: 1.6, repeat: Infinity }} />
      {/* 果汁杯 */}
      <path d="M355 292 L408 292 L396 395 L367 395 Z" fill="url(#gJuice)" stroke="#f59e0b" strokeWidth="2" opacity="0.82" />
      <motion.ellipse cx="381" cy="303" rx="24" ry="7" fill="#fbbf24"
        animate={{ scaleX: [1, 1.07, 1], opacity: [0.65, 1, 0.65] }} transition={{ duration: 1.4, repeat: Infinity }} />
      {/* 光晕 */}
      <ellipse cx="210" cy="400" rx="100" ry="14" fill="url(#gGlow)" />
    </svg>
  );
}

// ─── 数据 ─────────────────────────────────────────────────────
const PRICE = 899, ORIG = 1299;

const getFeatures = (t: Record<TKey,string>) => [
  { icon: Zap,       title: t.f1_title, desc: t.f1_desc, grad: "from-yellow-500 to-orange-500" },
  { icon: Droplets,  title: t.f2_title, desc: t.f2_desc, grad: "from-blue-500 to-cyan-400" },
  { icon: RotateCcw, title: t.f3_title, desc: t.f3_desc, grad: "from-purple-500 to-pink-500" },
  { icon: Shield,    title: t.f4_title, desc: t.f4_desc, grad: "from-green-500 to-emerald-400" },
];

const getSpecs = (t: Record<TKey,string>) => [
  { label: t.spec_power,    value: "800 W" },
  { label: t.spec_rpm,      value: "12,000 RPM" },
  { label: t.spec_inlet,    value: '3" / 76 mm' },
  { label: t.spec_cap,      value: "1.2 L" },
  { label: t.spec_material, value: "304 Stainless" },
  { label: t.spec_weight,   value: "4.5 kg" },
];

// ─── 主组件 ──────────────────────────────────────────────────
export default function JuicerPage() {
  const [lang, setLang] = useState<string>("zh");
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [user, setUser] = useState<{ email: string; name: string } | null>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [showOrders, setShowOrders] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [toast, setToast] = useState("");
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [orders, setOrders] = useState<{ id:string;orderNo:string;productName:string;quantity:number;total:number;method:string;date:string }[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const heroY = useTransform(scrollYProgress, [0, 0.4], [0, -90]);

  const t = LANGS[lang].t;

  useEffect(() => {
    const u = localStorage.getItem("jw_user"); if (u) setUser(JSON.parse(u));
    const o = localStorage.getItem("jw_orders"); if (o) setOrders(JSON.parse(o));
  }, []);

  const showMsg = (msg: string) => { setToast(msg); setTimeout(() => setToast(""), 3000); };

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    const u = { email: loginForm.email, name: loginForm.email.split("@")[0] };
    setUser(u); localStorage.setItem("jw_user", JSON.stringify(u));
    setShowLogin(false); showMsg(isLoginMode ? t.login_ok : t.reg_ok);
  };

  const handleLogout = () => { setUser(null); localStorage.removeItem("jw_user"); showMsg(t.logout_ok); };
  const handleBuy = () => user ? setShowPayment(true) : setShowLogin(true);

  const handlePayment = (method: "alipay" | "wechat") => {
    const o = { id: Date.now().toString(), orderNo: "ORD"+Date.now(), productName: t.product_name, quantity, total: PRICE*quantity, method, date: new Date().toLocaleString() };
    const updated = [o, ...orders]; setOrders(updated); localStorage.setItem("jw_orders", JSON.stringify(updated));
    setShowPayment(false); showMsg(method === "alipay" ? t.alipay_ok : t.wechat_ok);
  };

  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setIsMenuOpen(false); };

  return (
    <div className="min-h-screen bg-[#09090f] text-white overflow-x-hidden font-sans">
      {/* 进度条 */}
      <motion.div className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-orange-500 via-amber-400 to-red-500 z-[100] origin-left" style={{ scaleX }} />

      {/* ── 导航 ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-[#09090f]/85 backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <motion.div className="flex items-center gap-2.5 cursor-pointer" whileHover={{ scale: 1.04 }}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Leaf className="w-[18px] h-[18px] text-white" />
            </div>
            <span className="text-[17px] font-bold bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent tracking-tight">FreshJuice</span>
          </motion.div>

          {/* 桌面菜单 */}
          <div className="hidden md:flex items-center gap-7">
            {[{ key: "nav_features", id: "features" }, { key: "nav_specs", id: "specs" }].map(({ key, id }) => (
              <button key={id} onClick={() => scrollTo(id)}
                className="text-[13px] text-gray-400 hover:text-white transition relative group">
                {t[key as TKey]}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-orange-500 group-hover:w-full transition-all duration-300" />
              </button>
            ))}
            {user && (
              <button onClick={() => setShowOrders(true)} className="text-[13px] text-gray-400 hover:text-white transition relative group">
                {t.nav_orders}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-orange-500 group-hover:w-full transition-all duration-300" />
              </button>
            )}
          </div>

          {/* 右侧 */}
          <div className="hidden md:flex items-center gap-2.5">
            {/* 语言 */}
            <div className="relative">
              <button onClick={() => setShowLangMenu(!showLangMenu)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.08] text-[12px] text-gray-300 transition">
                <Globe className="w-3.5 h-3.5" />
                {LANGS[lang].flag} {LANGS[lang].name}
                <ChevronDown className="w-3 h-3 opacity-60" />
              </button>
              <AnimatePresence>
                {showLangMenu && (
                  <motion.div initial={{ opacity: 0, y: 6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    className="absolute right-0 mt-2 w-44 bg-[#13131f] border border-white/[0.09] rounded-2xl shadow-2xl overflow-hidden z-50">
                    {Object.entries(LANGS).map(([code, { flag, name }]) => (
                      <button key={code} onClick={() => { setLang(code); setShowLangMenu(false); }}
                        className={`w-full flex items-center gap-3 px-4 py-2.5 text-[13px] hover:bg-white/[0.06] transition ${lang === code ? "text-orange-400" : "text-gray-300"}`}>
                        <span>{flag}</span> {name}
                        {lang === code && <Check className="w-3.5 h-3.5 ml-auto text-orange-400" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {user ? (
              <div className="flex items-center gap-2">
                <span className="text-[13px] text-gray-400">{user.name}</span>
                <button onClick={handleLogout} className="p-1.5 rounded-lg hover:bg-white/[0.08] transition">
                  <LogOut className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            ) : (
              <button onClick={() => setShowLogin(true)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/[0.05] border border-white/[0.09] hover:bg-white/[0.09] text-[13px] text-gray-300 transition">
                <User className="w-3.5 h-3.5" /> {t.login}
              </button>
            )}

            <motion.button onClick={handleBuy} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              className="px-5 py-2 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-[13px] font-semibold shadow-md shadow-orange-500/25 hover:shadow-orange-500/45 transition">
              {t.buy_now}
            </motion.button>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-white/[0.06] bg-[#0e0e1a]">
              <div className="px-6 py-5 space-y-3">
                <button onClick={() => scrollTo("features")} className="block w-full text-left text-[14px] text-gray-300 py-1">{t.nav_features}</button>
                <button onClick={() => scrollTo("specs")} className="block w-full text-left text-[14px] text-gray-300 py-1">{t.nav_specs}</button>
                {user && <button onClick={() => { setShowOrders(true); setIsMenuOpen(false); }} className="block w-full text-left text-[14px] text-gray-300 py-1">{t.nav_orders}</button>}
                <div className="flex flex-wrap gap-2 py-2">
                  {Object.entries(LANGS).map(([code, { flag, name }]) => (
                    <button key={code} onClick={() => setLang(code)}
                      className={`px-3 py-1 rounded-full text-xs border ${lang === code ? "border-orange-500 text-orange-400" : "border-white/10 text-gray-400"}`}>
                      {flag} {name}
                    </button>
                  ))}
                </div>
                {user ? (
                  <button onClick={handleLogout} className="w-full py-2 text-left text-[14px] text-gray-300">{t.logout}</button>
                ) : (
                  <button onClick={() => { setShowLogin(true); setIsMenuOpen(false); }} className="w-full py-2 text-left text-[14px] text-gray-300">{t.login}</button>
                )}
                <button onClick={handleBuy} className="w-full py-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl font-semibold text-[14px]">{t.buy_now}</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#09090f] via-[#110a14] to-[#0e0909]" />
        <div className="absolute top-1/3 right-1/4 w-[520px] h-[520px] bg-orange-600/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/5 w-96 h-96 bg-red-700/6 rounded-full blur-[100px]" />
        <ParticleField />

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center w-full">
          {/* 文字区 */}
          <motion.div style={{ y: heroY }}>
            <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <motion.span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[12px] font-semibold bg-orange-500/[0.12] border border-orange-500/20 text-orange-300"
                animate={{ scale: [1, 1.03, 1] }} transition={{ duration: 2.5, repeat: Infinity }}>
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-ping" />
                {t.badge}
              </motion.span>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.12 }}
              className="mt-6 text-5xl md:text-[62px] font-black leading-[1.08] tracking-[-0.02em]">
              <span className="bg-gradient-to-br from-white via-gray-100 to-gray-400/80 bg-clip-text text-transparent">{t.product_name}</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.22 }}
              className="mt-3 text-xl font-semibold bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
              {t.product_sub}
            </motion.p>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.32 }}
              className="mt-5 text-gray-400 text-[15px] leading-relaxed max-w-lg">
              {t.product_desc}
            </motion.p>

            {/* 价格 */}
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.42 }}
              className="mt-8 flex items-baseline gap-3">
              <span className="text-[48px] font-black text-white leading-none">¥{PRICE}</span>
              <span className="text-xl text-gray-500 line-through">¥{ORIG}</span>
              <span className="px-2.5 py-0.5 bg-red-500/15 border border-red-500/25 text-red-400 rounded-full text-xs font-bold">
                {t.save} ¥{ORIG - PRICE}
              </span>
            </motion.div>

            {/* 评分 */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
              className="mt-3 flex items-center gap-1.5">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
              <span className="text-gray-500 text-[13px] ml-1">4.9 · 2,847 reviews</span>
            </motion.div>

            {/* CTA 按钮 */}
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.52 }}
              className="mt-8 flex flex-wrap gap-3">
              <motion.button onClick={handleBuy}
                whileHover={{ scale: 1.04, boxShadow: "0 20px 55px rgba(249,115,22,0.42)" }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl font-bold text-[15px] shadow-xl shadow-orange-500/30 transition">
                <ShoppingCart className="w-5 h-5" /> {t.hero_cta}
              </motion.button>
              <motion.button onClick={() => scrollTo("features")}
                whileHover={{ scale: 1.03, borderColor: "rgba(249,115,22,0.5)" }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.09] hover:bg-white/[0.07] transition font-semibold text-[15px]">
                {t.hero_explore} <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>

            {/* 指标数据 */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }}
              className="mt-10 pt-8 border-t border-white/[0.06] flex gap-8">
              {[{ v: "800W", l: "Motor" }, { v: '3"', l: "Feed Chute" }, { v: "304", l: "Stainless" }].map(({ v, l }) => (
                <div key={l}>
                  <div className="text-[26px] font-black text-orange-400 leading-none">{v}</div>
                  <div className="text-[11px] text-gray-500 mt-0.5 uppercase tracking-wider">{l}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* 产品图 */}
          <motion.div initial={{ opacity: 0, x: 60, scale: 0.88 }} animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center">
            <motion.div className="absolute inset-0 rounded-full bg-gradient-to-br from-orange-500/12 to-red-600/6 blur-3xl"
              animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }} transition={{ duration: 5, repeat: Infinity }} />
            <motion.div className="relative w-full max-w-md"
              animate={{ y: [0, -14, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}>
              <JuicerSVG />
            </motion.div>
            {/* 浮动标签 */}
            {[
              { text: "800W Motor", pos: "left-0 top-12" },
              { text: '3" Wide Chute', pos: "right-0 top-1/3" },
              { text: "304 Stainless", pos: "right-2 bottom-1/3" },
            ].map(({ text, pos }, i) => (
              <motion.div key={text} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.7 + i * 0.18 }}
                className={`absolute ${pos} px-3 py-1.5 bg-white/[0.07] backdrop-blur-xl border border-white/[0.09] rounded-full text-[11px] font-semibold text-gray-200 shadow-lg`}>
                {text}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* 滚动提示 */}
        <motion.div className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center pt-2">
            <motion.div className="w-1 h-2 bg-white/35 rounded-full"
              animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.6, repeat: Infinity }} />
          </div>
        </motion.div>
      </section>

      {/* ── 功能特点 ── */}
      <section id="features" className="py-28 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090f] via-[#0d0d1a] to-[#09090f]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-orange-500/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <p className="text-orange-400 text-[11px] font-bold tracking-[0.2em] uppercase mb-3">Why KitchenAid</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">{t.nav_features}</h2>
            <motion.div className="mt-4 w-14 h-[3px] bg-gradient-to-r from-orange-500 to-red-500 rounded-full mx-auto"
              initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} />
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {getFeatures(t).map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                whileHover={{ y: -7, scale: 1.015 }}
                className="relative p-6 rounded-2xl border border-white/[0.06] bg-white/[0.025] backdrop-blur group cursor-default overflow-hidden">
                <motion.div className={`absolute inset-0 bg-gradient-to-br ${f.grad} opacity-0 group-hover:opacity-[0.07] transition-opacity duration-300`} />
                <div className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${f.grad} flex items-center justify-center mb-5 shadow-lg`}>
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="relative text-[15px] font-bold mb-1.5 text-white">{f.title}</h3>
                <p className="relative text-gray-400 text-[13px] leading-relaxed">{f.desc}</p>
                <div className="absolute top-4 right-4 text-white/[0.04] text-6xl font-black select-none">{i + 1}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 规格参数 ── */}
      <section id="specs" className="py-28 relative">
        <div className="absolute inset-0 bg-[#0d0d1a]" />
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-orange-600/5 rounded-full blur-[100px]" />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <p className="text-orange-400 text-[11px] font-bold tracking-[0.2em] uppercase mb-3">Technical</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">{t.nav_specs}</h2>
            <motion.div className="mt-4 w-14 h-[3px] bg-gradient-to-r from-orange-500 to-red-500 rounded-full mx-auto"
              initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} />
          </motion.div>
          <div className="grid md:grid-cols-2 gap-3">
            {getSpecs(t).map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                whileHover={{ scale: 1.02, borderColor: "rgba(249,115,22,0.3)" }}
                className="flex items-center justify-between p-5 rounded-xl bg-white/[0.025] border border-white/[0.06] transition-all cursor-default">
                <span className="text-gray-400 text-[14px]">{s.label}</span>
                <span className="font-bold text-white text-[16px]">{s.value}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#09090f]" />
        <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 30% 50%, rgba(249,115,22,0.07) 0%, transparent 55%), radial-gradient(circle at 70% 50%, rgba(220,38,38,0.05) 0%, transparent 55%)" }} />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-white via-orange-100 to-amber-300 bg-clip-text text-transparent tracking-tight">
              {t.cta_title}
            </h2>
            <p className="text-gray-500 text-[15px] mb-10">{t.cta_sub}</p>
            <motion.button onClick={handleBuy}
              whileHover={{ scale: 1.05, boxShadow: "0 25px 65px rgba(249,115,22,0.48)" }}
              whileTap={{ scale: 0.96 }}
              className="px-14 py-4 bg-gradient-to-r from-orange-500 to-red-500 rounded-full text-[18px] font-black shadow-2xl shadow-orange-500/28 transition">
              {t.buy_now} · ¥{PRICE}
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/[0.05] py-9 bg-[#09090f]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <span className="text-gray-500 font-bold text-[14px]">FreshJuice</span>
          </div>
          <p className="text-gray-700 text-[12px]">© 2026 FreshJuice. All rights reserved.</p>
          <div className="flex gap-1.5">
            {Object.entries(LANGS).map(([code, { flag }]) => (
              <button key={code} onClick={() => setLang(code)}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-[17px] hover:scale-110 transition ${lang === code ? "bg-white/[0.08] ring-1 ring-orange-500/40" : "hover:bg-white/[0.05]"}`}>
                {flag}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* ── 登录弹窗 ── */}
      <AnimatePresence>
        {showLogin && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/55 backdrop-blur-md flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && setShowLogin(false)}>
            <motion.div initial={{ scale: 0.88, opacity: 0, y: 36 }} animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0, y: 36 }} transition={{ type: "spring", stiffness: 280, damping: 26 }}
              className="relative w-full max-w-[400px] bg-[#13131f] border border-white/[0.09] rounded-3xl p-8 shadow-2xl">
              <button onClick={() => setShowLogin(false)} className="absolute top-5 right-5 p-1.5 hover:bg-white/[0.08] rounded-lg transition">
                <X className="w-4 h-4 text-gray-500" />
              </button>
              <div className="flex flex-col items-center mb-7">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mb-4 shadow-lg shadow-orange-500/28">
                  <User className="w-7 h-7 text-white" />
                </div>
                <h2 className="text-[22px] font-black text-white">{isLoginMode ? t.login : t.register}</h2>
              </div>
              <form onSubmit={handleAuth} className="space-y-4">
                {[{ label: t.email, type: "email", key: "email" as const, ph: "you@example.com" },
                  { label: t.password, type: "password", key: "password" as const, ph: "••••••••" }].map(({ label, type, key, ph }) => (
                  <div key={key}>
                    <label className="block text-[12px] font-medium text-gray-400 mb-1.5">{label}</label>
                    <input type={type} value={loginForm[key]} onChange={(e) => setLoginForm({ ...loginForm, [key]: e.target.value })}
                      className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.09] rounded-xl text-white text-[14px] placeholder-gray-600 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/25 transition"
                      placeholder={ph} required />
                  </div>
                ))}
                <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className="w-full py-3.5 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl font-bold text-white text-[14px] shadow-lg shadow-orange-500/22 mt-1">
                  {isLoginMode ? t.login : t.register}
                </motion.button>
              </form>
              <p className="mt-5 text-center text-[13px] text-gray-500">
                {isLoginMode ? t.no_account : t.has_account}
                <button onClick={() => setIsLoginMode(!isLoginMode)} className="ml-1.5 text-orange-400 hover:text-orange-300 font-semibold">
                  {isLoginMode ? t.reg_now : t.login_now}
                </button>
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── 支付弹窗 ── */}
      <AnimatePresence>
        {showPayment && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/55 backdrop-blur-md flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && setShowPayment(false)}>
            <motion.div initial={{ scale: 0.88, opacity: 0, y: 36 }} animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0, y: 36 }} transition={{ type: "spring", stiffness: 280, damping: 26 }}
              className="relative w-full max-w-[420px] bg-[#13131f] border border-white/[0.09] rounded-3xl p-8 shadow-2xl">
              <button onClick={() => setShowPayment(false)} className="absolute top-5 right-5 p-1.5 hover:bg-white/[0.08] rounded-lg transition">
                <X className="w-4 h-4 text-gray-500" />
              </button>
              <h2 className="text-[22px] font-black text-white mb-1">{t.pay_title}</h2>
              <p className="text-gray-600 text-[12px] mb-7">Secure Checkout</p>

              {/* 数量 */}
              <div className="flex items-center gap-4 mb-5">
                <span className="text-gray-400 text-[13px]">{t.qty_label}</span>
                <div className="flex items-center gap-2">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/[0.09] hover:bg-white/[0.09] transition text-white font-bold text-lg flex items-center justify-center">−</button>
                  <span className="text-white font-bold w-5 text-center">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/[0.09] hover:bg-white/[0.09] transition text-white font-bold text-lg flex items-center justify-center">+</button>
                </div>
              </div>

              {/* 订单摘要 */}
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] mb-6 space-y-3">
                <div className="flex justify-between text-[13px]">
                  <span className="text-gray-500">{t.product_label}</span>
                  <span className="text-gray-200">{t.product_name}</span>
                </div>
                <div className="flex justify-between text-[13px]">
                  <span className="text-gray-500">{t.qty_label}</span>
                  <span className="text-gray-200">× {quantity}</span>
                </div>
                <div className="border-t border-white/[0.06] pt-3 flex justify-between items-baseline">
                  <span className="font-bold text-white text-[14px]">{t.total_label}</span>
                  <span className="font-black text-[28px] text-orange-400 leading-none">¥{PRICE * quantity}</span>
                </div>
              </div>

              {/* 支付按钮 */}
              <div className="space-y-3">
                <motion.button onClick={() => handlePayment("alipay")} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#1677FF] to-[#0958d9] font-bold text-white text-[15px] flex items-center justify-center gap-3 shadow-lg shadow-blue-600/20 transition">
                  <svg className="w-6 h-6" viewBox="0 0 40 40" fill="none">
                    <rect width="40" height="40" rx="10" fill="white" fillOpacity="0.15" />
                    <text x="20" y="27" textAnchor="middle" fill="white" fontSize="18" fontWeight="900">支</text>
                  </svg>
                  {t.alipay}
                </motion.button>
                <motion.button onClick={() => handlePayment("wechat")} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#07C160] to-[#059a4a] font-bold text-white text-[15px] flex items-center justify-center gap-3 shadow-lg shadow-green-600/20 transition">
                  <svg className="w-6 h-6" viewBox="0 0 40 40" fill="none">
                    <rect width="40" height="40" rx="10" fill="white" fillOpacity="0.15" />
                    <text x="20" y="27" textAnchor="middle" fill="white" fontSize="18" fontWeight="900">微</text>
                  </svg>
                  {t.wechat}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── 订单弹窗 ── */}
      <AnimatePresence>
        {showOrders && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/55 backdrop-blur-md flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && setShowOrders(false)}>
            <motion.div initial={{ scale: 0.88, opacity: 0, y: 36 }} animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0, y: 36 }} transition={{ type: "spring", stiffness: 280, damping: 26 }}
              className="relative w-full max-w-lg bg-[#13131f] border border-white/[0.09] rounded-3xl p-8 shadow-2xl max-h-[80vh] overflow-auto">
              <button onClick={() => setShowOrders(false)} className="absolute top-5 right-5 p-1.5 hover:bg-white/[0.08] rounded-lg transition">
                <X className="w-4 h-4 text-gray-500" />
              </button>
              <h2 className="text-[22px] font-black text-white mb-6">{t.my_orders}</h2>
              {orders.length === 0 ? (
                <div className="py-16 text-center text-gray-600">
                  <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-25" />
                  <p className="text-[14px]">{t.no_orders}</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map((o, i) => (
                    <motion.div key={o.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}
                      className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                      <div className="flex justify-between mb-2">
                        <span className="text-[11px] text-gray-600">{t.order_no}{o.orderNo}</span>
                        <span className="text-[11px] text-gray-700">{o.date}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-semibold text-white text-[14px]">{o.productName}</p>
                          <p className="text-[12px] text-gray-500 mt-0.5">× {o.quantity}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[24px] font-black text-orange-400 leading-none">¥{o.total}</p>
                          <p className={`text-[12px] mt-0.5 ${o.method === "alipay" ? "text-blue-400" : "text-green-400"}`}>
                            {o.method === "alipay" ? "Alipay" : "WeChat Pay"}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Toast ── */}
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: 70, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 70, scale: 0.9 }} transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[300]">
            <div className="flex items-center gap-2.5 px-5 py-3 bg-[#1e1e2e]/90 border border-white/[0.09] rounded-full shadow-2xl backdrop-blur-xl">
              <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                <Check className="w-3 h-3 text-white" />
              </div>
              <span className="text-white font-semibold text-[13px] whitespace-nowrap">{toast}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
