import React, { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  CalendarDays,
  Clock3,
  MapPin,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Phone,
  Users,
  Sparkles,
  Flower2,
  Car,
  Shirt,
  MessageCircleHeart,
  ChevronUp,
  Music4,
  Camera,
  Stars,
  Volume2,
  VolumeX,
  Send,
  Image as ImageIcon,
  Play,
} from "lucide-react";
import coupleImage from "./assets/couple.jpg";
import photo1 from "./assets/photo1.jpg";
import photo2 from "./assets/photo2.jpg";
import photo3 from "./assets/photo3.jpg";
import photo4 from "./assets/photo4.jpg";
import songFile from "./assets/song.mp3";

const galleryImages = [photo1, photo2, photo3, photo4];
const eventDate = new Date("2026-04-18T19:00:00");

const timeline = [
  {
    title: "أول لقاء",
    text: "كان فيه شعور مختلف من أول مرة، كأن القلب عرف قبل الكلام، وابتدت أول صفحة في حكاية عمرها ما كانت عادية.",
  },
  {
    title: "أول كلام",
    text: "كلام بسيط جدًا… لكن كان كفاية يسيب أثر كبير، ويبدأ يخلق بينا قرب وراحة واهتمام.",
  },
  {
    title: "أول ضحكة",
    text: "ومن وقتها، بقت الضحكة أسهل، واليوم أهدى، والحياة أخف، بمجرد وجود الطرف التاني فيها.",
  },
  {
    title: "بداية الارتباط",
    text: "ولما بدأنا رسميًا، بدأ معانا شعور أجمل، إن اللي بينا بقى أوضح، وأقرب، وأصدق من أي وقت فات.",
  },
  {
    title: "واليوم المنتظر",
    text: "والنهارده، وصلنا لليوم اللي حبينا نشاركه معاكم، يوم مهم في حياتنا، ويوم وجودكم فيه هو أجمل هدية لينا.",
  },
];

const quotes = [
  "بعض الأشخاص لا يدخلون حياتنا فقط… بل يغيّرون شكلها كله.",
  "الحب الحقيقي هو أن تجد في شخصٍ واحد، الراحة والونس والأمان.",
  "اليوم لا نحتفل بمناسبة فقط، بل نحتفل ببداية عمرٍ جديد.",
  "أجمل الأيام هي التي تبدأ بحب، وتكتمل بوجود من نحب.",
];

const words = ["مودة", "راحة", "قبول", "طمأنينة", "امتنان", "حب"];

const romanticMessages = {
  hero:
    "بكل الحب والامتنان، يسعدنا أن نشارككم بداية فصل جديد من حكايتنا، ونتمنى أن تكونوا معنا في هذه اللحظة التي ستبقى عزيزة على قلوبنا دائمًا.",
  fromHeart:
    "من أجمل النعم في الحياة أن يجد الإنسان الشخص الذي يشعر معه بالطمأنينة، وكأن قلبه قد وصل أخيرًا إلى المكان الذي يشبهه. وفي وسط الأيام، وجدنا في بعضنا الراحة، والونس، والصدق، والحب الذي يجعل القادم أجمل. واليوم نحتفل ببداية جديدة، ونسعد أكثر لأنكم ستكونون جزءًا منها.",
  betweenUs:
    "لم تكن الحكاية مجرد لقاء، ولم يكن القرب مجرد صدفة، بل كانت بداية طريق جميل كُتب له أن يمتلئ بالمودة، والرحمة، والسكينة. واليوم، نشارككم فرحتنا، لأن وجودكم يجعلها أدفأ، وأجمل، وأقرب إلى القلب.",
  guests:
    "حضوركم لا يضيف إلى فرحتنا عددًا، بل يضيف لها معنى. فأنتم أهل المحبة، ورفقاء اللحظات الجميلة، ووجودكم بيننا هو من أجمل الهدايا التي ننتظرها في هذا اليوم.",
  footer:
    "شكرًا لكم على محبتكم، وشكرًا لكل دعوة طيبة، وشكرًا لأنكم ستجعلون يومنا أجمل بحضوركم.",
};

const wishes = [
  {
    title: "أن يكون يومًا خفيفًا وجميلًا",
    text: "يبدأ بابتسامة، ويكتمل بمحبة كل من حولنا.",
    icon: Sparkles,
  },
  {
    title: "أن يبقى ذكرى لا تُنسى",
    text: "كل صورة فيه، وكل ضحكة، وكل لحظة تكون محفورة في القلب.",
    icon: Camera,
  },
  {
    title: "أن تبدأ رحلة عمر مليانة خير",
    text: "نتمناها بداية بركة وسعادة ورضا وونس دائم.",
    icon: Stars,
  },
  {
    title: "أن نشاركها مع من نحب",
    text: "لأن أجمل اللحظات هي التي يشاركنا فيها الأحباب.",
    icon: Heart,
  },
];

const faqs = [
  {
    q: "هل المكان به موقف سيارات؟",
    a: "نعم، يوجد موقف قريب من القاعة لراحة الضيوف.",
  },
  {
    q: "هل يمكن اصطحاب الأطفال؟",
    a: "نرحب بالجميع، ويسعدنا حضوركم مع الأسرة.",
  },
  {
    q: "متى يبدأ استقبال الضيوف؟",
    a: "يبدأ استقبال الضيوف من الساعة 6:30 مساءً.",
  },
];

function SectionTitle({ eyebrow, title, text, dark = false }) {
  return (
    <div className={`section-title-wrap ${dark ? "dark-section-title" : ""}`}>
      {eyebrow && (
        <div className="eyebrow-badge">
          <Sparkles size={16} />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="section-title">{title}</h2>
      {text && <p className="section-subtitle">{text}</p>}
    </div>
  );
}

function CountdownBox({ value, label }) {
  return (
    <motion.div whileHover={{ y: -6 }} className="countdown-box glass-card">
      <div className="countdown-value">{value}</div>
      <div className="countdown-label">{label}</div>
    </motion.div>
  );
}

function FaqItem({ item, open, onToggle }) {
  return (
    <div className="faq-accordion-item">
      <button className="faq-accordion-btn" onClick={onToggle} type="button">
        <span>{item.q}</span>
        {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="faq-accordion-content"
          >
            <p>{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  const audioRef = useRef(null);

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [form, setForm] = useState({
    name: "",
    guests: "",
    phone: "",
    note: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [musicOn, setMusicOn] = useState(false);
  const [introOpen, setIntroOpen] = useState(true);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const tick = () => {
      const now = new Date().getTime();
      const distance = eventDate.getTime() - now;

      if (distance <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((distance / (1000 * 60)) % 60),
        seconds: Math.floor((distance / 1000) % 60),
      });
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % galleryImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const mapUrl = useMemo(
    () => "https://maps.google.com/?q=قاعة+لوران+التجمع+الخامس+القاهرة",
    []
  );

  const whatsappUrl = useMemo(() => {
    const message = `مرحبًا، أؤكد حضوري لمناسبة أحمد وسارة.%0Aالاسم: ${
      form.name || ""
    }%0Aعدد الأفراد: ${form.guests || ""}%0Aرقم الهاتف: ${
      form.phone || ""
    }%0Aملاحظة: ${form.note || ""}`;

    return `https://wa.me/201000000000?text=${message}`;
  }, [form]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleEnterSite = async () => {
    setIntroOpen(false);

    if (!audioRef.current) return;

    try {
      audioRef.current.currentTime = 0;
      await audioRef.current.play();
      setMusicOn(true);
    } catch (error) {
      console.log("Audio play failed:", error);
    }
  };

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    try {
      if (musicOn) {
        audioRef.current.pause();
        setMusicOn(false);
      } else {
        await audioRef.current.play();
        setMusicOn(true);
      }
    } catch (err) {
      console.error("Audio play failed:", err);
    }
  };

  const nextSlide = () =>
    setSlideIndex((prev) => (prev + 1) % galleryImages.length);

  const prevSlide = () =>
    setSlideIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);

  return (
    <div dir="rtl" className="royal-app-shell">
      <audio ref={audioRef} src={songFile} loop preload="auto" />

      <AnimatePresence>
        {introOpen && (
          <motion.div
            className="intro-overlay"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="intro-card"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.45 }}
            >
              <div className="intro-small">SAVE THE DATE</div>
              <div className="intro-title">
                أحمد <span className="accent">&</span> سارة
              </div>
              <p className="intro-text">
                يسعدنا ويشرّفنا دعوتكم لمشاركتنا يومًا ننتظره بكل الحب، ونرجو أن تكونوا جزءًا من هذه الذكرى الجميلة.
              </p>
              <button className="intro-btn" onClick={handleEnterSite}>
                <Play size={16} />
                ادخل إلى الدعوة
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="rose-petal petal-1">❀</div>
      <div className="rose-petal petal-2">❀</div>
      <div className="rose-petal petal-3">❀</div>
      <div className="rose-petal petal-4">❀</div>
      <div className="rose-petal petal-5">❀</div>

      <section className="hero">
        <div className="hero-overlay-pattern" />

        <div className="container">
          <nav className="navbar glass-card sticky-navbar">
            <div className="brand">
              <Heart size={16} />
              <span>دعوتنا الرقمية</span>
            </div>

            <div className="navbar-links">
              <a href="#story">حكايتنا</a>
              <a href="#details">التفاصيل</a>
              <a href="#gallery">الصور</a>
              <a href="#countdown">العداد</a>
              <a href="#location">المكان</a>
              <a href="#rsvp">تأكيد الحضور</a>
            </div>
          </nav>

          <div className="hero-grid">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="hero-top-row">
                <div className="hero-badge">
                  <Flower2 size={16} />
                  <span>أهلاً بيكم في يوم من أجمل أيام عمرنا 🤍</span>
                </div>

                <button type="button" className="music-toggle" onClick={toggleMusic}>
                  {musicOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
                  <span>{musicOn ? "إيقاف الأغنية" : "تشغيل الأغنية"}</span>
                </button>
              </div>

              <h1 className="hero-title">
                أحمد <span className="accent">&</span> سارة
              </h1>

              <p className="hero-text-lg">
                بكل الحب والسعادة، يسعدنا دعوتكم لمشاركتنا فرحتنا في يوم خطوبتنا / كتب كتابنا.
              </p>

              <p className="hero-text">
                وجودكم معانا مش مجرد حضور، وجودكم هو اللي هيكمل الفرحة، ويخلي اليوم ده أجمل بكتير من ما حلمنا بيه.
              </p>

              <div className="hero-love-message glass-card">
                <Heart size={16} />
                <p>{romanticMessages.hero}</p>
              </div>

              <div className="info-grid">
                <div className="info-card glass-card">
                  <CalendarDays size={22} />
                  <div className="card-label">التاريخ</div>
                  <div className="card-value">الجمعة 18 يوليو 2026</div>
                </div>

                <div className="info-card glass-card">
                  <Clock3 size={22} />
                  <div className="card-label">الوقت</div>
                  <div className="card-value">الساعة 7:00 مساءً</div>
                </div>

                <div className="info-card glass-card">
                  <MapPin size={22} />
                  <div className="card-label">المكان</div>
                  <div className="card-value">قاعة لوران - القاهرة</div>
                </div>
              </div>

              <div className="hero-actions">
                <a className="btn btn-primary" href={mapUrl} target="_blank" rel="noreferrer">
                  عرض اللوكيشن
                </a>
                <a className="btn btn-outline" href="#rsvp">
                  تأكيد الحضور
                </a>
                <a className="btn btn-gold" href="#countdown">
                  باقي على الفرحة
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="hero-visual-wrap"
            >
              <div className="couple-photo-card glass-card">
                <div className="couple-photo-frame">
                  <img src={coupleImage} alt="العريس والعروسة" className="couple-photo" />
                  <div className="photo-badge">
                    <ImageIcon size={16} />
                    <span>صورتنا</span>
                  </div>
                </div>
              </div>

              <div className="invite-card glass-card">
                <div className="invite-inner">
                  <div className="invite-top">INVITATION</div>
                  <h2>بكل الحب</h2>
                  <div className="invite-names">أحمد & سارة</div>
                  <p>
                    يسرّنا ويشرّفنا دعوتكم لمشاركتنا فرحتنا في مناسبة خطوبتنا / كتب كتابنا، سائلين الله أن يجعل هذا اليوم بداية خير وبركة ومحبة دائمة.
                  </p>
                  <p>
                    حضوركم بيننا يزيد المناسبة بهجة، ويمنحها دفئًا خاصًا لا يكتمل إلا بالأهل والأحبة.
                  </p>
                  <div className="invite-footer">
                    <Heart size={16} />
                    <span>بانتظاركم بكل الحب 🤍</span>
                    <Heart size={16} />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="from-heart" className="section section-soft">
        <div className="container">
          <SectionTitle
            eyebrow="كلمة من القلب"
            title="بداية تشبهنا"
            text="مش مجرد دعوة، لكنها مساحة صغيرة نحط فيها مشاعرنا وامتناننا لكل حد هيشاركنا اليوم ده."
          />

          <div className="big-card glass-card luxury-panel royal-message-card">
            <p className="text-block">{romanticMessages.fromHeart}</p>
          </div>
        </div>
      </section>

      <section id="gallery" className="section section-soft">
        <div className="container">
          <SectionTitle
            eyebrow="الصور والذكريات"
            title="سلايدر الصور"
            text="ممكن تستبدلوا الصور الأربع بأي صور مختلفة، والسلايدر هيتحرك تلقائيًا."
          />

          <div className="slider-shell glass-card">
            <div className="slider-frame">
              <AnimatePresence mode="wait">
                <motion.img
                  key={slideIndex}
                  src={galleryImages[slideIndex]}
                  alt={`slide-${slideIndex + 1}`}
                  className="slider-image"
                  initial={{ opacity: 0.25, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2, scale: 0.98 }}
                  transition={{ duration: 0.45 }}
                />
              </AnimatePresence>

              <div className="slider-overlay">
                <h3>لحظات من حكايتنا</h3>
                <p>كل صورة تحمل ذكرى، وكل ذكرى تحمل فرحة أكبر بوجودكم معنا.</p>
              </div>

              <div className="slider-nav">
                <button className="slider-btn" onClick={nextSlide}>
                  <ChevronLeft size={20} />
                </button>
                <button className="slider-btn" onClick={prevSlide}>
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div className="slider-dots">
              {galleryImages.map((_, idx) => (
                <button
                  key={idx}
                  className={`slider-dot ${slideIndex === idx ? "active" : ""}`}
                  onClick={() => setSlideIndex(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="between-us" className="section">
        <div className="container">
          <SectionTitle
            eyebrow="رسالة بيننا"
            title="رسالة بين قلبين"
            text="بعض الحكايات لا تحتاج إلى ضجيج… يكفيها الصدق، لتكبر يومًا بعد يوم حتى تصبح حياة كاملة."
          />

          <div className="two-col">
            <div className="dark-card royal-message-box">
              <MessageCircleHeart size={28} />
              <h3>كلمة من العريس إلى العروس</h3>
              <p>{romanticMessages.betweenUs}</p>
            </div>

            <div className="dark-card royal-message-box">
              <Heart size={28} />
              <h3>كلمة من العروس إلى العريس</h3>
              <p>
                وفي كل خطوة اقتربنا فيها من هذا اليوم، كبر الامتنان في قلوبنا، لأننا وجدنا في هذه الحكاية راحة تشبه الدعاء المستجاب، وفرحة ناعمة تشبه الطمأنينة.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="story" className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Timeline"
            title="حكايتنا من البداية"
            text="لحظات صغيرة صنعت حكاية كبيرة، وخلّت الطريق بين قلبين يبقى أوضح وأجمل مع الوقت."
          />

          <div className="timeline-grid">
            {timeline.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="story-card glass-card"
              >
                <div className="story-icon">
                  <Heart size={16} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="details" className="section section-dark">
        <div className="container">
          <SectionTitle
            eyebrow="تفاصيل المناسبة"
            title="تفاصيل اليوم المميز"
            text="يرجى التكرم بالحضور قبل الموعد بوقت كافٍ لنبدأ فرحتنا سويًا بكل حب وهدوء."
            dark
          />

          <div className="details-grid">
            {[
              ["اليوم", "الجمعة", CalendarDays],
              ["التاريخ", "18 / 7 / 2026", CalendarDays],
              ["الوقت", "7:00 مساءً", Clock3],
              ["استقبال الضيوف", "من الساعة 6:30 مساءً", Users],
              ["المكان", "قاعة لوران - القاهرة الجديدة", MapPin],
              ["ملاحظة", "يرجى الحضور قبل الموعد بوقت كافٍ", Sparkles],
            ].map(([label, value, Icon]) => (
              <motion.div whileHover={{ y: -6 }} className="details-card" key={label}>
                <Icon size={22} />
                <div className="card-label">{label}</div>
                <div className="card-value">{value}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionTitle
            eyebrow="اقتباسات"
            title="اقتباسات رومانسية أنيقة"
            text="كلمات بسيطة، لكن معناها كبير في يوم يبدأ بحب، ويكتمل بمن نحب."
          />

          <div className="quotes-grid">
            {quotes.map((quote, index) => (
              <motion.div
                key={quote}
                className="quote-card glass-card"
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
              >
                <p>“{quote}”</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="countdown" className="section">
        <div className="container">
          <SectionTitle
            eyebrow="العداد"
            title="باقي على فرحتنا"
            text="كل يوم بيقربنا أكثر من اللحظة اللي نستناها، اللحظة اللي هنبدأ فيها ذكرى جديدة، وسط أهلنا وأصحابنا وأحب الناس لقلوبنا."
          />

          <div className="countdown-grid">
            <CountdownBox value={timeLeft.days} label="يوم" />
            <CountdownBox value={timeLeft.hours} label="ساعة" />
            <CountdownBox value={timeLeft.minutes} label="دقيقة" />
            <CountdownBox value={timeLeft.seconds} label="ثانية" />
          </div>
        </div>
      </section>

      <section id="guests-message" className="section section-soft">
        <div className="container">
          <SectionTitle
            eyebrow="إلى أهلنا وأصحابنا"
            title="وجودكم يكمّل المعنى"
            text="كل لحظة حلوة تصبح أبهى حين يشاركنا فيها من نحبهم بصدق."
          />

          <div className="big-card glass-card luxury-panel royal-message-card">
            <p className="text-block">{romanticMessages.guests}</p>
          </div>
        </div>
      </section>

      <section id="location" className="section section-soft">
        <div className="container">
          <SectionTitle
            eyebrow="مكان المناسبة"
            title="عنوان القاعة"
            text="تم اختيار المكان بعناية عشان يكون مريح، راقٍ، ومناسب ليوم نحلم يكون جميل في كل تفاصيله."
          />

          <div className="location-grid">
            <div className="location-card glass-card">
              <MapPin size={28} />
              <h3>قاعة لوران</h3>
              <p>التجمع الخامس - القاهرة</p>
              <p>بالقرب من [اسم معلم معروف]</p>
              <a className="btn btn-primary location-btn" href={mapUrl} target="_blank" rel="noreferrer">
                افتح اللوكيشن على الخريطة
              </a>
            </div>

            <div className="dark-card">
              <Music4 size={28} />
              <h3>بانتظاركم في يومنا بكل الحب 🤍</h3>
              <p>احفظوا التاريخ، وشاركونا أجمل لحظة في بداية حكايتنا الجديدة.</p>
              <a className="btn btn-gold full-btn" href="#rsvp">
                أكد حضورك الآن
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="rsvp" className="section">
        <div className="container">
          <SectionTitle
            eyebrow="RSVP"
            title="تأكيد الحضور"
            text="يسعدنا جدًا تأكيد حضوركم حتى نستعد لاستقبالكم بالشكل الذي يليق بكم."
          />

          <div className="rsvp-grid">
            <div className="big-card glass-card luxury-panel">
              <form className="custom-form" onSubmit={handleSubmit}>
                <input
                  className="custom-input"
                  placeholder="الاسم"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <input
                  className="custom-input"
                  placeholder="عدد الأفراد"
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: e.target.value })}
                />
                <input
                  className="custom-input"
                  placeholder="رقم الهاتف"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
                <textarea
                  className="custom-textarea"
                  placeholder="رسالة لطيفة أو ملاحظة إضافية"
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                />
                <button type="submit" className="btn btn-primary full-btn">
                  تأكيد الحضور
                </button>

                <a className="btn btn-whatsapp full-btn" href={whatsappUrl} target="_blank" rel="noreferrer">
                  <Send size={16} />
                  إرسال على واتساب
                </a>

                {submitted && (
                  <div className="success-message">
                    شكرًا لكم مقدمًا، ونتطلع لرؤيتكم ومشاركتكم فرحتنا.
                  </div>
                )}
              </form>
            </div>

            <div className="rsvp-side">
              <div className="side-card glass-card soft-amber">
                <Phone size={28} />
                <h3>سهولة وأناقة في دعوة واحدة</h3>
                <p>
                  اعمل دعوتك الرقمية باسمك واسمها، مع تفاصيل المناسبة واللوكيشن وRSVP في لينك واحد 🤍
                </p>
              </div>

              <div className="side-card glass-card soft-rose">
                <Send size={28} />
                <h3>مشاركة أجمل</h3>
                <p>
                  ينفع تستخدموا الصفحة كدعوة رقمية فخمة جدًا وتبعتوها على واتساب أو إنستجرام أو أي لينك خاص بالمناسبة.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <SectionTitle
            eyebrow="حكايتنا في كلمات"
            title="حكايتنا في 6 كلمات"
            text="دي مش مجرد كلمات، دي المشاعر اللي كبرت يوم بعد يوم، وخلّت اللي بينا أقوى، وأهدى، وأصدق."
            dark
          />

          <div className="words-grid">
            {words.map((word) => (
              <motion.div whileHover={{ scale: 1.03 }} className="word-card glass-card" key={word}>
                <div className="word-value">{word}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionTitle eyebrow="أمنياتنا" title="أمنياتنا في اليوم ده" />

          <div className="wishes-grid">
            {wishes.map((wish) => {
              const Icon = wish.icon;
              return (
                <motion.div whileHover={{ y: -6 }} className="wish-card glass-card" key={wish.title}>
                  <Icon size={22} className="wish-heart" />
                  <h3>{wish.title}</h3>
                  <p>{wish.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section names-section section-dark">
        <div className="container center-text">
          <div className="eyebrow-badge center-badge">
            <Heart size={16} />
            <span>بكل الحب</span>
          </div>

          <h2 className="big-names">
            أحمد <span className="accent">&</span> سارة
          </h2>

          <p className="section-subtitle">
            في يومٍ ننتظره بقلوب ممتنة وسعيدة، ندعوكم لتشاركونا بداية فصل جديد من حياتنا.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="three-col">
            <div className="faq-card glass-card">
              <Car size={28} />
              <h3>أسئلة شائعة</h3>

              <div className="faq-accordion">
                {faqs.map((item, index) => (
                  <FaqItem
                    key={item.q}
                    item={item}
                    open={openFaq === index}
                    onToggle={() => setOpenFaq(openFaq === index ? -1 : index)}
                  />
                ))}
              </div>
            </div>

            <div className="faq-card glass-card">
              <Shirt size={28} />
              <h3>الزي المقترح</h3>
              <p>نقترح ألوانًا هادئة وكلاسيكية لتكون أجواء المناسبة أكثر تناغمًا وأناقة.</p>
            </div>

            <div className="faq-card glass-card">
              <Sparkles size={28} />
              <h3>دعاؤنا</h3>
              <p>نسأل الله أن يبارك لنا، ويجمع بيننا في خير، ويجعل هذه المناسبة بداية سعادة لا تنقطع.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-title">شكرًا لكم على محبتكم</div>
          <p className="footer-text">{romanticMessages.footer}</p>
          <p className="footer-text">بانتظاركم بكل الحب 🤍</p>
          <div className="footer-sign">أحمد & سارة</div>
          <p className="footer-text">بكل الامتنان والمحبة، ننتظر مشاركتكم لنا هذه اللحظة السعيدة.</p>
        </div>
      </footer>
    </div>
  );
}