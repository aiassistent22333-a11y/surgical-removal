import React, { useState, useEffect } from "react";
import {
  Scissors,
  Monitor,
  Trash2,
  Brain,
  Mic,
  Layout,
  FileText,
  Zap,
  ShieldAlert,
  Target,
  Sparkles,
  ChevronRight,
  Copy,
  Clock,
  CheckCircle2
} from "lucide-react";

const App = () => {
  // --- НАСТРОЙКИ ССЫЛОК ---
  const LINKS = {
    telegramChannel: "https://t.me/protocol_genesis",
    personalMessage: "https://t.me/vershinaKR",
    activateClone: "https://t.me/tribute/app?startapp=ptNu", // Ссылка на покупку обновлена
  };

  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59,
  });

  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0)
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0)
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLinkClick = (url) => {
    if (url && url !== "#") {
      window.open(url, '_blank');
    }
  };

  const copyToClipboard = (text) => {
    const el = document.createElement("textarea");
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand("copy");
    document.body.removeChild(el);
    
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#0a0a0a] text-white font-sans selection:bg-purple-500/30">
      {/* Styles for gold and custom fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&family=Inter:wght@300;400;600&display=swap');
        
        .font-header { font-family: 'Montserrat', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        
        .gold-text {
          background: linear-gradient(to bottom, #fde68a, #d97706, #fde68a);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .gold-border {
          border-image: linear-gradient(to right, #d97706, #fde68a, #d97706) 1;
        }

        .gold-button {
          background: linear-gradient(135deg, #fde68a 0%, #d97706 50%, #fef3c7 100%);
          box-shadow: 0 0 20px rgba(217, 119, 6, 0.3);
          transition: all 0.3s ease;
        }

        .gold-button:hover {
          box-shadow: 0 0 30px rgba(217, 119, 6, 0.5);
          transform: translateY(-2px);
        }

        .purple-glow {
          box-shadow: 0 0 40px rgba(124, 58, 237, 0.2);
        }

        .glass-card {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }
      `}</style>

      {/* BLOCK 1: Hero */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(124,58,237,0.1),transparent_70%)]" />

        {/* Visual Asset: Scalpel/Laser Graphic */}
        <div className="mb-12 relative">
          <div className="w-1 h-32 bg-gradient-to-b from-transparent via-purple-500 to-transparent absolute left-1/2 -translate-x-1/2 blur-sm" />
          <div className="w-64 h-64 border border-white/5 rounded-full flex items-center justify-center relative">
            <div className="absolute w-full h-full border border-purple-500/20 rounded-full animate-pulse" />
            <Scissors className="w-16 h-16 text-amber-500 transform -rotate-45" />
            {/* Floating faded icons being 'cut' */}
            <div className="absolute top-0 left-0 opacity-20">
              <Monitor className="w-6 h-6" />
            </div>
            <div className="absolute bottom-10 right-0 opacity-20">
              <Trash2 className="w-6 h-6" />
            </div>
            {/* 3 Bright dots in center */}
            <div className="flex gap-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full shadow-[0_0_10px_#7c3aed]" />
              <div className="w-3 h-3 bg-purple-500 rounded-full shadow-[0_0_10px_#7c3aed]" />
              <div className="w-3 h-3 bg-purple-500 rounded-full shadow-[0_0_10px_#7c3aed]" />
            </div>
          </div>
        </div>

        <h1 className="text-4xl md:text-7xl font-header font-extrabold gold-text uppercase leading-tight mb-6 tracking-tighter">
          ХИРУРГИЧЕСКОЕ УДАЛЕНИЕ ЛИШНЕГО
        </h1>
        <p className="text-xl md:text-2xl font-body text-purple-400 max-w-2xl font-light">
          Как оставить 3 ИИ-сервиса, закрыть 50 вкладок и наконец-то начать
          продавать.
        </p>
        <div className="mt-20 animate-bounce">
          <div className="w-px h-12 bg-gradient-to-b from-amber-500 to-transparent mx-auto" />
        </div>
      </section>

      {/* BLOCK 2: Intro */}
      <section className="py-24 px-6 max-w-4xl mx-auto border-t border-white/5">
        <h2 className="text-2xl md:text-4xl font-header font-bold mb-12 uppercase tracking-wide">
          ВВЕДЕНИЕ: ПРИЗНАЙ, ЧТО ТЫ{" "}
          <span className="text-purple-500">ЗАВИС</span>
        </h2>
        <div className="space-y-6 text-lg md:text-xl font-body leading-relaxed text-gray-300">
          <p>
            Слушай, давай честно. Если ты сейчас читаешь этот текст, значит, ты
            в{" "}
            <span className="text-purple-400">ловушке «вечного студента»</span>.
          </p>
          <p>
            У тебя открыто 50 вкладок с курсами, промптами и обзорами новых
            нейросетей. Ты знаешь о GPT-5, Sora и Claude больше, чем их
            разработчики, но твой доход всё еще меньше, чем у курьера из
            соседнего двора.
          </p>
          <p className="bg-purple-500/10 p-4 border-l-2 border-purple-500 italic">
            Проблема не в том, что ты мало знаешь. Проблема в том, что ты{" "}
            <span className="text-purple-400">имитируешь деятельность</span>.
          </p>
          <p>
            Ты скупаешь курсы, чтобы успокоить своего «самозванца», думая: «Вот
            доучусь и тогда запущусь». Но «тогда» не наступает. Этот чек-лист —
            твоя хирургическая операция.
          </p>
          <p>
            Мы не будем добавлять новые знания. Мы отсечем всё лишнее, что
            мешает тебе сделать первый чек. За 15 минут мы превратим твой хаос в
            твердую систему из 3-х инструментов.
          </p>
        </div>
      </section>

      {/* BLOCK 3: Step 1 */}
      <section className="py-24 px-6 bg-black/50">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl md:text-5xl font-header font-bold gold-text mb-8 uppercase">
            ШАГ 1: АУДИТ «ВКЛАДОЧНОГО АДА»
          </h3>
          <p className="text-xl font-body text-gray-400 mb-12">
            Твой мозг плавится от избытка выбора. Когда инструментов слишком
            много, ты не работаешь, ты «выбираешь, как поработать».
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="glass-card p-8 rounded-2xl">
              <Trash2 className="w-10 h-10 text-purple-500 mb-4" />
              <h4 className="text-xl font-bold mb-3 uppercase tracking-wider">
                Закрой всё, что «на потом»
              </h4>
              <p className="text-gray-400">
                Если вкладка висит дольше 3 дней — жми крестик. Это
                информационный жир. Он делает тебя тяжелым и неповоротливым.
              </p>
            </div>
            <div className="glass-card p-8 rounded-2xl">
              <Zap className="w-10 h-10 text-purple-500 mb-4" />
              <h4 className="text-xl font-bold mb-3 uppercase tracking-wider">
                Удали мусорные нейронки
              </h4>
              <p className="text-gray-400">
                90% сервисов — это просто красивая обертка над ChatGPT. Тебе не
                нужно 10 генераторов текста. Тебе нужен один процесс.
              </p>
            </div>
          </div>

          <div className="bg-purple-900/20 border border-purple-500/30 p-8 rounded-2xl mb-12">
            <h5 className="text-purple-400 font-bold uppercase mb-2">
              Пример:
            </h5>
            <p className="text-gray-300 italic">
              Фрилансер Макс тратил по 2 часа в день на чтение новостей ИИ, но
              не мог написать один пост в Reels. Как только он отписался от 15
              ТГ-каналов про нейросети, у него наконец-то появилось время на
              клиентов.
            </p>
          </div>

          <div className="p-6 border-2 border-dashed border-amber-500/50 rounded-2xl text-center">
            <span className="text-amber-500 font-bold uppercase tracking-widest block mb-2">
              Что делаем:
            </span>
            <p className="text-xl">
              Закрываем все вкладки в браузере прямо сейчас. Оставляем только
              этот чек-лист.
            </p>
          </div>
        </div>
      </section>

      {/* BLOCK 4: Step 2 */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl md:text-5xl font-header font-bold gold-text mb-8 uppercase text-center">
            ШАГ 2: СБОРКА «ЗОЛОТОГО СТЕКА»
          </h3>
          <p className="text-xl font-body text-gray-400 mb-16 text-center max-w-3xl mx-auto">
            Для того чтобы упаковать бизнес и начать продавать, не нужен штат
            сотрудников или 20 подписок. Тебе нужны 3 «базовых» инструмента.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "МОЗГ",
                subtitle: "ChatGPT / Claude",
                desc: "Твой стратег, копирайтер и методолог. Он пишет логику продукта и офферы.",
                action:
                  "Перестань «болтать» с ним. Используй его как станок для производства смыслов.",
                icon: <Brain className="w-12 h-12" />,
              },
              {
                title: "ГОЛОС",
                subtitle: "Perplexity",
                desc: "Забудь про Google. Мгновенно находит пруфы, статистику и боли аудитории.",
                action: "Используй его для глубокого анализа рынка за 5 минут.",
                icon: <Mic className="w-12 h-12" />,
              },
              {
                title: "ЛИЦО",
                subtitle: "Gamma / Canva",
                desc: "Хватит часами двигать пиксели. Gamma соберет тебе лендинг за один промпт.",
                action:
                  "Упаковывай мысли в визуальный продукт за 10 минут, а не за 2 дня.",
                icon: <Layout className="w-12 h-12" />,
              },
            ].map((item, idx) => (
              <div key={idx} className="relative group">
                <div className="absolute inset-0 bg-amber-500/5 group-hover:bg-amber-500/10 transition-colors rounded-2xl" />
                <div className="relative p-8 border border-amber-500/30 rounded-2xl h-full flex flex-col">
                  <div className="text-amber-500 mb-6 group-hover:scale-110 transition-transform duration-500">
                    {item.icon}
                  </div>
                  <h4 className="text-2xl font-header font-bold gold-text mb-1 uppercase tracking-tighter">
                    {item.title}
                  </h4>
                  <p className="text-purple-400 font-bold mb-4 uppercase text-sm">
                    {item.subtitle}
                  </p>
                  <p className="text-gray-300 mb-6 flex-grow">{item.desc}</p>
                  <div className="pt-4 border-t border-white/10 mt-auto">
                    <span className="text-xs uppercase text-amber-500/60 font-bold block mb-2">
                      Действие:
                    </span>
                    <p className="text-sm italic text-gray-400">
                      {item.action}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="inline-block px-8 py-4 border border-amber-500/50 rounded-full bg-amber-500/5">
              <span className="text-white/80 font-body">
                Что делаем: Регистрируемся в этих трех сервисах. Остальные
                закладки удаляем.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK 5: Step 3 */}
      <section className="py-24 px-6 bg-[#121212]">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl md:text-5xl font-header font-bold gold-text mb-8 uppercase">
            ШАГ 3: РАСПАКОВКА «ТВЕРДОГО»
          </h3>
          <p className="text-xl font-body text-gray-400 mb-12 leading-relaxed">
            Главная причина твоего страха — отсутствие структуры. Тебе страшно
            называть цену, потому что ты сам не понимаешь, за что тебе платят.
            Давай превратим «кашу» в продукт.
          </p>

          <div className="space-y-4 font-body">
            {[
              {
                label: "Ниша:",
                value:
                  "Кому именно ты помогаешь? (Пример: не «всем», а «психологам внедрять ИИ»).",
              },
              {
                label: "Боль:",
                value:
                  "Какую конкретную дыру ты закрываешь? (Пример: «Они тратят 10 часов на контент, я сделаю так, чтобы тратили 30 минут»).",
              },
              {
                label: "Оффер:",
                value:
                  "Что ты продаешь? (Пример: «Система авто-постинга на базе ИИ под ключ»).",
              },
              {
                label: "Цена:",
                value:
                  "Напиши цифру, от которой тебе чуть-чуть страшно. Пусть это будет 40.000 – 60.000 рублей.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-black p-6 rounded-xl border border-white/5 group hover:border-purple-500/50 transition-colors"
              >
                <span className="text-amber-500 font-bold block mb-1 uppercase text-sm tracking-widest">
                  {item.label}
                </span>
                <div className="text-lg text-gray-400 group-hover:text-white transition-colors">
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-purple-900/10 border-l-4 border-purple-500 rounded-r-2xl">
            <span className="text-purple-400 font-bold uppercase block mb-2">
              Что делаем:
            </span>
            <p className="text-xl text-gray-200">
              Заполняем эти 4 пункта. Пока их нет — у тебя нет бизнеса, есть
              только хобби.
            </p>
          </div>
        </div>
      </section>

      {/* BLOCK 6: Step 4 */}
      <section className="py-24 px-6 relative overflow-hidden">
        {/* Decorative diagonal lines */}
        <div className="absolute top-0 right-0 w-64 h-full bg-gradient-to-l from-purple-500/5 to-transparent skew-x-12 transform translate-x-32" />

        <div className="max-w-4xl mx-auto relative">
          <h3 className="text-3xl md:text-5xl font-header font-bold gold-text mb-8 uppercase">
            ШАГ 4: АЛГОРИТМ «БЫСТРЫЕ ДЕНЬГИ»
          </h3>
          <p className="text-xl font-body text-gray-400 mb-12">
            Хватит имитировать блог. Посты «ни о чем» не приносят денег. Тебе
            нужна{" "}
            <span className="text-amber-500 font-bold underline decoration-amber-500/30">
              одна прямая дорожка к продаже
            </span>
            .
          </p>

          <div className="space-y-8 mb-16">
            <div className="flex gap-6 items-start">
              <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 text-purple-500 font-bold border border-purple-500/30">
                1
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2 uppercase tracking-wide">
                  Используй ИИ для оффера
                </h4>
                <p className="text-gray-400">
                  Не пиши из головы. Дай ChatGPT свои данные из Шага 3 и
                  попроси: «Напиши пост в стиле прямого маркетинга, который бьет
                  в боль [целевая аудитория] и предлагает решение через мою
                  систему».
                </p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 text-purple-500 font-bold border border-purple-500/30">
                2
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2 uppercase tracking-wide">
                  Скрипт «Без страха»
                </h4>
                <p className="text-gray-400">
                  Когда тебе напишут «Сколько стоит?», не мямли. Подготовь
                  скрипт: «Мое решение экономит вам X часов и приносит Y заявок.
                  Стоит 50к. Готовы обсудить внедрение?»
                </p>
              </div>
            </div>
          </div>

          <div className="glass-card p-10 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Target className="w-20 h-20" />
            </div>
            <h5 className="text-purple-400 font-bold uppercase mb-4 tracking-widest">
              Пример:
            </h5>
            <p className="text-lg italic text-gray-300 leading-relaxed">
              Кирилл неделю думал над оформлением шапки профиля. Мы удалили всё
              лишнее, собрали оффер в Notion за 15 минут, и он просто разослал
              его по знакомым. Результат — первый чек на 30к через 2 часа.
            </p>
          </div>

          <div className="mt-12 text-center bg-gradient-to-r from-amber-500/10 via-amber-500/20 to-amber-500/10 p-8 rounded-2xl border border-amber-500/30">
            <span className="text-amber-500 font-bold uppercase block mb-3 tracking-widest">
              Что делаем:
            </span>
            <p className="text-xl font-header font-bold uppercase">
              Генерируем один продающий пост и выкладываем его везде прямо
              сейчас.
            </p>
          </div>
        </div>
      </section>

      {/* BLOCK 7: Conclusion & Bonus */}
      <section className="py-24 px-6 bg-[#0c0c0c] border-y border-white/5">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-header font-bold mb-10 uppercase tracking-tighter">
            ЗАКЛЮЧЕНИЕ: ЧТО ДАЛЬШЕ?
          </h2>
          <div className="space-y-6 text-lg md:text-xl text-gray-300 font-body mb-16">
            <p>
              Поздравляю, операция прошла успешно. Ты только что удалил 90% шума
              и оставил 10% действий, которые приносят деньги. У тебя есть стек,
              есть оффер и есть понимание, что делать.
            </p>
            <p>
              Но я знаю твой главный страх.{" "}
              <span className="text-purple-400 italic">
                «А что, если я продам, но не справлюсь?»
              </span>
            </p>
            <p>
              Ты боишься ответственности. Ты боишься, что твоя система сломается
              на первом же клиенте. Это нормально — никому не хочется
              облажаться.
            </p>
            <p className="text-white font-bold text-2xl uppercase tracking-widest mt-12 gold-text">
              Именно поэтому я создал «Protocol Genesis».
            </p>
            <p>
              Это не курс, где тебе дадут еще 100 уроков. Это готовая
              бизнес-система на базе ИИ, которую я собираю под твой проект «под
              ключ» за 4 дня. Тебе не нужно быть технарем — ты получаешь готовый
              станок для печати результата.
            </p>
          </div>

          {/* BONUS CODE BLOCK */}
          <div className="bg-black rounded-2xl border border-purple-500/50 overflow-hidden shadow-[0_0_50px_rgba(124,58,237,0.15)]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-purple-500/20 bg-purple-500/5">
              <span className="text-sm font-bold text-purple-400 uppercase tracking-widest flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> 🎁 БОНУС: ПРОМПТ-ДЕКОНСТРУКТОР
              </span>
              <button
                onClick={() => {
                  copyToClipboard(
                    `"["Я занимаюсь [твоя сфера]. Мои знания: [перечисли 2-3 навыка]. Я хочу заработать 100.000 рублей за месяц. Напиши мне честный, жесткий план из 5 шагов, что мне нужно сделать, используя только 3 ИИ-инструмента, чтобы получить этот результат. Убери всю воду и обучение. Только продажи и внедрение."]" `
                  );
                }}
                className="text-xs text-white/50 hover:text-white flex items-center gap-1 transition-colors uppercase tracking-widest"
              >
                {copied ? <CheckCircle2 className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
                {copied ? "Скопировано" : "Копировать"}
              </button>
            </div>
            <div className="p-8 font-mono text-sm md:text-base leading-relaxed text-purple-200/90 whitespace-pre-wrap break-words italic">
              {`"["Я занимаюсь [твоя сфера]. Мои знания: [перечисли 2-3 навыка]. Я хочу заработать 100.000 рублей за месяц. Напиши мне честный, жесткий план из 5 шагов, что мне нужно сделать, используя только 3 ИИ-инструмента, чтобы получить этот результат. Убери всю воду и обучение. Только продажи и внедрение."]" `}
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK 8: Victory Fixation */}
      <section className="py-32 px-6 bg-gradient-to-b from-black to-purple-900/20 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-header font-bold gold-text mb-8 uppercase tracking-tighter">
            Поздравляю! Теперь у тебя есть фундамент.
          </h2>
          <p className="text-xl md:text-2xl text-white font-light font-body mb-16">
            Мы закрыли 50 вкладок, выбрали 3 сервиса и упаковали твой оффер. Ты
            уже обошел 90% рынка, которые продолжают «коллекционировать»
            нейронки.
          </p>

          <div className="relative max-w-2xl mx-auto glass-card rounded-2xl p-4 md:p-8 shadow-2xl border border-white/10">
            <div className="w-full aspect-video bg-black/40 rounded-lg flex items-center justify-center border border-white/5 overflow-hidden">
              {/* Visual: Clean Notion Mockup */}
              <div className="w-full h-full p-4 text-left font-body">
                <div className="w-1/3 h-4 bg-purple-500/20 rounded mb-4" />
                <div className="w-full h-px bg-white/10 mb-6" />
                <div className="space-y-3">
                  <div className="w-2/3 h-3 bg-amber-500/20 rounded" />
                  <div className="w-3/4 h-3 bg-white/5 rounded" />
                  <div className="w-1/2 h-3 bg-white/5 rounded" />
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 bg-purple-500 text-black px-4 py-1 font-bold text-xs rounded-full shadow-lg animate-pulse">
              ФОКУС: 100%
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK 9: The Pit */}
      <section className="py-32 px-6 bg-[#050505] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(124,58,237,0.05),transparent_60%)]" />
        <div className="max-w-4xl mx-auto relative text-center">
          <h2 className="text-3xl md:text-5xl font-header font-bold text-purple-500 mb-10 uppercase tracking-wide">
            Но есть одна проблема, которая сольет всё...
          </h2>
          <div className="text-lg md:text-2xl font-body text-gray-300 space-y-8 leading-relaxed">
            <p>
              У тебя есть мощный инструмент (ChatGPT), но он тебя не знает. Без
              правильных команд он будет выдавать серый, «пластиковый» контент,
              на который твоя аудитория не среагирует.
            </p>
            <div className="p-8 border border-purple-500/20 bg-purple-900/5 rounded-2xl">
              <p className="text-purple-400 font-bold text-2xl uppercase tracking-tighter">
                «Ты снова начнешь имитировать деятельность, потому что ИИ выдает
                фигню, и ты решишь, что система не работает».
              </p>
            </div>
          </div>

          {/* Visual: Exhausted hand/Grey dust */}
          <div className="mt-16 flex justify-center opacity-30 grayscale">
            <div className="relative">
              <Monitor className="w-32 h-32 text-gray-700" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent blur-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK 10: The Bridge */}
      <section className="py-32 px-6 bg-black text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-6xl font-header font-bold gold-text mb-10 uppercase tracking-tighter leading-none">
            Как заставить ИИ думать и писать в твоем стиле?
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 font-body mb-16 leading-relaxed">
            Чтобы ИИ стал твоим цифровым двойником, а не просто чат-ботом, в
            него нужно «загрузить» твое мышление, твои ценности и твой голос.
          </p>

          <div className="mb-12">
            <span className="text-gray-500 uppercase tracking-widest text-sm block mb-4">
              Решение:
            </span>
            <div className="text-5xl md:text-8xl font-header font-black text-purple-500 drop-shadow-[0_0_20px_#7c3aed] animate-pulse">
              АКТИВАЦИЯ КЛОНА
            </div>
          </div>

          {/* Visual: Data flow */}
          <div className="flex items-center justify-center gap-4 py-8">
            <div className="w-16 h-16 rounded-full border border-amber-500/50 flex items-center justify-center">
              <Target className="text-amber-500" />
            </div>
            <div className="h-px w-24 bg-gradient-to-r from-amber-500 via-purple-500 to-purple-500 animate-[width_2s_ease-in-out_infinite]" />
            <div className="w-20 h-20 bg-purple-500 rounded-xl flex items-center justify-center shadow-[0_0_30px_rgba(124,58,237,0.5)]">
              <Sparkles className="text-black w-10 h-10" />
            </div>
          </div>
        </div>
      </section>

      {/* BLOCK 11: Tripwire Offer Content */}
      <section className="py-32 px-6 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-header font-bold text-center mb-20 uppercase tracking-widest">
            Воркшоп + Набор из 4-х Мастер-Промптов.
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {[
              {
                id: 1,
                title: "«Цифровой слепок»",
                desc: "выгружаем твой опыт в память ИИ.",
              },
              {
                id: 2,
                title: "«Голос бренда»",
                desc: "учим ИИ писать без канцелярита и клише.",
              },
              {
                id: 3,
                title: "«Генератор смыслов»",
                desc: "создание контента, который бьет в боли.",
              },
              {
                id: 4,
                title: "«Авто-продажник»",
                desc: "перевод читателя на твой основной продукт.",
              },
            ].map((p) => (
              <div
                key={p.id}
                className="glass-card p-8 rounded-2xl flex flex-col items-center text-center border-t-2 border-t-amber-500 group hover:-translate-y-2 transition-transform"
              >
                <div className="w-12 h-12 bg-purple-500/10 text-purple-500 rounded-full flex items-center justify-center mb-6 font-bold">
                  0{p.id}
                </div>
                <h4 className="text-xl font-header font-bold gold-text mb-3 uppercase tracking-tighter leading-tight">
                  {p.title}
                </h4>
                <p className="text-gray-400 font-body text-sm leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto bg-purple-900/20 border border-purple-500/30 p-8 rounded-3xl text-center shadow-2xl">
            <span className="text-purple-400 font-bold uppercase tracking-[0.3em] block mb-2">
              Результат:
            </span>
            <p className="text-2xl md:text-3xl font-header font-medium italic text-white uppercase">
              За 15 минут ты создаешь свою рабочую копию, которая генерирует
              контент 24/7.
            </p>
          </div>
        </div>
      </section>

      {/* BLOCK 12: CTA Impulse */}
      <section className="py-32 px-6 bg-[#050505] border-t border-white/5 relative overflow-hidden">
        {/* Background visual: Hourglass */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <Clock className="w-[500px] h-[500px]" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative">
          <h2 className="text-3xl md:text-6xl font-header font-bold mb-10 uppercase tracking-tighter">
            Твой вход в автоматизацию по цене двух чашек кофе.
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 font-body mb-12">
            Полная стоимость системы — 5 000 руб. Но для тех, кто прошел
            «Хирургическое удаление лишнего»...
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-16">
            <div className="relative">
              <span className="text-3xl text-gray-600 font-bold line-through absolute -top-8 left-1/2 -translate-x-1/2 decoration-purple-500">
                5 000 руб.
              </span>
              <span className="text-7xl md:text-9xl font-header font-black gold-text drop-shadow-[0_0_30px_rgba(217,119,6,0.4)]">
                990 р.
              </span>
            </div>
          </div>

          <div className="inline-flex items-center gap-4 bg-purple-900/30 border border-purple-500 px-8 py-3 rounded-full mb-12 animate-pulse">
            <div className="w-3 h-3 bg-purple-500 rounded-full" />
            <span className="text-lg font-bold uppercase tracking-widest text-purple-400">
              Скидка сгорит через {String(timeLeft.hours).padStart(2, "0")}:
              {String(timeLeft.minutes).padStart(2, "0")}:
              {String(timeLeft.seconds).padStart(2, "0")}
            </span>
          </div>

          <p className="text-xl italic text-gray-400 mb-8 max-w-2xl mx-auto">
            Это тест на твою решимость: ты идешь в систему или возвращаешься в
            хаос?
          </p>
        </div>
      </section>

      {/* BLOCK 13: Footer Buttons */}
      <footer className="py-20 px-6 bg-black border-t border-white/5">
        <div className="max-w-md mx-auto flex flex-col gap-4">
          <button 
            onClick={() => handleLinkClick(LINKS.activateClone)}
            className="w-full py-6 rounded-2xl font-header font-black text-2xl uppercase tracking-[0.2em] gold-button text-black flex items-center justify-center gap-3 active:scale-95 transition-all"
          >
            АКТИВИРОВАТЬ КЛОНА <ChevronRight className="w-8 h-8" />
          </button>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button 
              onClick={() => handleLinkClick(LINKS.telegramChannel)}
              className="py-4 border border-purple-500 text-purple-400 font-bold uppercase tracking-widest rounded-xl hover:bg-purple-500 hover:text-white transition-all text-sm active:scale-95"
            >
              Перейти в ТГ - канал
            </button>
            <button 
              onClick={() => handleLinkClick(LINKS.personalMessage)}
              className="py-4 border border-purple-500 text-purple-400 font-bold uppercase tracking-widest rounded-xl hover:bg-purple-500 hover:text-white transition-all text-sm active:scale-95"
            >
              Написать сообщение
            </button>
          </div>
        </div>
        <div className="mt-20 text-center opacity-20 text-xs font-mono tracking-[0.5em] uppercase">
          Designed for Elite AI Strategists • 2024
        </div>
      </footer>
    </div>
  );
};

export default App;
