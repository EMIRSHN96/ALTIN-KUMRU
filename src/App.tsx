/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  MapPin, 
  Phone, 
  Clock, 
  ChevronRight, 
  Menu as MenuIcon, 
  X, 
  ShoppingBasket, 
  ExternalLink,
  UtensilsCrossed,
  Info,
  Map as MapIcon,
  Home,
  Star
} from "lucide-react";
import { useState, useEffect } from "react";

const YEMEKSEPETI_URL = "https://www.yemeksepeti.com/restaurant/hhd1/altin-kumru-hhd1?srsltid=AfmBOooXNE0enBoK9ztC2GcIOs4MCr-kXl6ur5MyukwHznCHDZxNd-mw";
const GETIR_URL = "https://getir.com/yemek/restoran/altin-kumru-yildirim-mah-bayrampasa-istanbul/";

const MENU_CATEGORIES = [
  {
    title: "Kumru Çeşitleri",
    items: ["Kumru", "Dürüm Kumru", "Standart Kumru", "Karışık Kumru", "Sayas Kumru", "Özel Altın Kumru"],
    icon: <ShoppingBasket className="w-6 h-6 text-primary-gold" />
  },
  {
    title: "Kumpir Çeşitleri",
    items: ["Tavuklu Kumpir", "Dana Etli Kumpir", "Ton Balıklı Kumpir", "Karışık Kumpir"],
    icon: <UtensilsCrossed className="w-6 h-6 text-primary-gold" />
  },
  {
    title: "Tantuni Çeşitleri",
    items: ["Tantuni Et Dürüm", "Tantuni Et Yarım", "Tantuni Porsiyon", "Özel Soslu Et", "Tantuni Tavuk Dürüm", "Tantuni Tavuk Yarım", "Tantuni Tavuk Porsiyon", "Özel Soslu Tavuk"],
    icon: <UtensilsCrossed className="w-6 h-6 text-primary-gold" />
  },
  {
    title: "Tost Çeşitleri",
    items: ["Kaşarlı Tost", "Beyaz Peynirli Tost", "Ayvalık Tostu", "Ayvalık Amerikanlı", "Kaşarlı Sucuklu Tost", "Kaşarlı Pastırmalı Tost", "Kaşarlı Kavurmalı Tost"],
    icon: <ShoppingBasket className="w-6 h-6 text-primary-gold" />
  },
  {
    title: "Kebap / Porsiyonlar",
    items: ["Dana Biftek Izgara", "Tavuk Pirzola", "Karışık Izgara", "Domatesli Kebap", "Urfa Kebap", "Adana Kebap", "Köfte", "Patlıcanlı Kebap", "Kanat", "Tavuk Şiş", "Tavuk Biftek", "Sucuk Izgara", "Kuzu Şiş"],
    icon: <UtensilsCrossed className="w-6 h-6 text-primary-gold" />
  },
  {
    title: "Kahvaltılar",
    items: ["Kahvaltı Tabağı", "Günün Çorbası", "Sahanda Yumurta", "Sade Omlet", "Kaşarlı Omlet", "Sucuklu Omlet", "Pastırmalı Omlet", "Kavurmalı Omlet", "Sade Menemen", "Kaşarlı Menemen", "Sucuklu Menemen", "Kavurmalı Menemen", "Pastırmalı Menemen", "Kaşarlı Sucuklu Menemen"],
    icon: <Star className="w-6 h-6 text-primary-gold" />
  },
  {
    title: "Salatalar & Mezeler",
    items: ["Dana Etli Salata", "Cacık", "Ton Balıklı Salata", "Çoban Salata", "Kısır", "Tavuklu Salata", "Beyaz Peynirli Salata", "Amerikan Salata", "Mevsim Salata", "Gavurdağ Salata", "Göbek Salata", "Ezme", "Çiğ Köfte Porsiyon"],
    icon: <UtensilsCrossed className="w-6 h-6 text-primary-gold" />
  },
  {
    title: "Kızartmalar",
    items: ["Parmak Patates", "Elma Dilim", "Patso", "Soğan Halkası", "Schnitzel Porsiyon", "Nugget Porsiyon", "Sosisli Patso"],
    icon: <UtensilsCrossed className="w-6 h-6 text-primary-gold" />
  },
  {
    title: "Tatlı Çeşitleri",
    items: ["Cevizli İncir Tatlısı", "Hatay Usulü Kabak", "Supangle", "Fırın Sütlaç", "Trileçe", "Tiramisu", "Kazandibi"],
    icon: <Star className="w-6 h-6 text-primary-gold" />
  },
  {
    title: "Soğuk İçecekler",
    items: ["Meyveli Soda", "Sade Soda", "Kayısı - Vişne - Şeftali", "Limonata", "Meyve Suyu", "Şalgam", "Kutu Kola", "Kutu Fanta", "Ayran", "Susurluk Ayranı", "Su"],
    icon: <ShoppingBasket className="w-6 h-6 text-primary-gold" />
  }
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img 
              src="https://lh3.googleusercontent.com/aida/ADBb0uj69phYy1Bnk2HOwhrTa9UeK_lBl0XWFIhFZZsnu7ZcMYa_6DNI2_TLcFUU1BxxKqeKRm83CGJoQB-SuD_ViAwW373hEXm7CtVap_BsvIwN8WL19cZqBpR6bkKryEGw6GOArBPRGi1TuuF06nnW2SvnaMPtdhCoiz6XJPo8isqChkP82mN_5jffGMS3sewy8_pH6czX4Xz-8ppzsKKDATVl0_oZRXsSwQqwNHfYfLtAEtqAXpaIMSJl6hU3iP1MDpdlgsJqB9ZVr1c" 
              alt="Altın Kumru Logo" 
              className="h-10 w-auto"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="hidden md:flex gap-8 items-center font-headline font-bold">
            <a href="#home" className="text-on-surface hover:text-primary-gold transition-colors">Ana Sayfa</a>
            <a href="#menu" className="text-on-surface hover:text-primary-gold transition-colors">Menü</a>
            <a href="#about" className="text-on-surface hover:text-primary-gold transition-colors">Hakkımızda</a>
            <a href="#contact" className="text-on-surface hover:text-primary-gold transition-colors">İletişim</a>
            <a 
              href={YEMEKSEPETI_URL}
              target="_blank"
              rel="noreferrer"
              className="bg-primary-gold text-on-surface py-2 px-6 rounded-full hover:bg-primary-gold-dark transition-all transform hover:scale-105 active:scale-95"
            >
              Sipariş Ver
            </a>
          </div>

          <button className="md:hidden text-on-surface" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1tg4zIHjZ3Ozzwbf6Oh9D2T6OAProhYHoOREtMevM4WBZqmyTJjSnnLA_H8v4tXCpZWvUvlgxBZjQA-L5pupGZl0XJXkd1UvAo_x1BTonhQYY3KKLH6MexLruu1I1hSTlyIKvCo_dQQuD7gZmejLpGDMzX7WwgmYADVp1gqHQ_6pODvSaJBeDn5KW7eZHTnGf3gdEpt121B7R0f5b_xMU5BfSikIZ8SOFi1exLH6Wwx_gVod4sQ5tJzIPmX9yIKDNOTnoiBw5yXoX" 
            alt="Kumru Sandwich Hero"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/50 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 text-white">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 bg-secondary-red text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider animate-pulse">
              <Clock className="w-4 h-4" />
              04:00'e Kadar Açığız
            </div>
            
            <h1 className="text-5xl md:text-7xl font-headline font-extrabold leading-tight">
              Altın Kumru – <span className="text-primary-gold">Bayrampaşa'nın</span> En Lezzetli Durağı
            </h1>
            
            <p className="text-xl md:text-2xl font-sans text-neutral-300 max-w-lg">
              İzmir'in meşhur lezzeti şimdi en taze malzemeler ve özel tarifimizle Bayrampaşa'da.
            </p>

            <div className="flex flex-wrap gap-4 pt-6">
              <a 
                href={YEMEKSEPETI_URL}
                target="_blank"
                rel="noreferrer"
                className="bg-primary-gold text-on-surface px-8 py-4 rounded-2xl font-headline font-bold flex items-center gap-2 hover:scale-105 transition-all shadow-xl shadow-primary-gold/20"
              >
                <ShoppingBasket /> Yemeksepeti
              </a>
              <a 
                href={GETIR_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-getir px-8 py-4 rounded-2xl font-headline font-bold flex items-center gap-2 hover:scale-105 transition-all shadow-xl shadow-black/20"
              >
                <ChevronRight /> GetirYemek
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Signature Dish Section */}
      <section className="py-24 relative overflow-hidden bg-white">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary-gold/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-secondary-red/5 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary-gold rounded-[3rem] rotate-3 -z-10 opacity-20 blur-xl"></div>
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1tg4zIHjZ3Ozzwbf6Oh9D2T6OAProhYHoOREtMevM4WBZqmyTJjSnnLA_H8v4tXCpZWvUvlgxBZjQA-L5pupGZl0XJXkd1UvAo_x1BTonhQYY3KKLH6MexLruu1I1hSTlyIKvCo_dQQuD7gZmejLpGDMzX7WwgmYADVp1gqHQ_6pODvSaJBeDn5KW7eZHTnGf3gdEpt121B7R0f5b_xMU5BfSikIZ8SOFi1exLH6Wwx_gVod4sQ5tJzIPmX9yIKDNOTnoiBw5yXoX" 
                alt="Altın Kumru Özel"
                className="w-full h-[500px] object-cover rounded-[3rem] shadow-2xl border-8 border-white ring-1 ring-neutral-200"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary-gold p-6 rounded-3xl shadow-xl border-4 border-white transform rotate-3">
                <span className="text-3xl font-black italic text-on-surface">İzmir'den Sevgilerle</span>
              </div>
            </motion.div>

            <div className="space-y-6">
              <span className="text-primary-gold font-bold tracking-widest uppercase text-sm">Günün Yıldızı</span>
              <h2 className="text-5xl font-headline font-extrabold leading-tight">
                Özel <span className="text-primary-gold">Altın Kumru</span>
              </h2>
              <p className="text-xl text-on-surface-variant leading-relaxed">
                Adını verdiğimiz bu özel kumru, İzmir tulumu, fermente sucuk, salam ve fırınlanmış sosisin mükemmel uyumuyla hazırlanır. Özel susamlı ekmeğimizin altın rengi çıtırlığıyla buluşan bu lezzet, restoranımızın imza yemeğidir.
              </p>
              <div className="flex items-center gap-4 py-4">
                <div className="flex -space-x-4">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-neutral-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?u=${i}`} alt="user" />
                    </div>
                  ))}
                </div>
                <p className="text-sm font-bold text-on-surface-variant">Binlerce kişi tarafından denendi ve sevildi!</p>
              </div>
              <a 
                href={YEMEKSEPETI_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 bg-on-surface text-white px-10 py-5 rounded-2xl font-headline font-bold text-lg hover:bg-primary-gold hover:text-on-surface transition-all transform hover:scale-105"
              >
                Şimdi Tadına Bak <ChevronRight />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Categories */}
      <section id="menu" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-secondary-red font-bold tracking-widest uppercase text-sm">Zengin Seçenekler</span>
            <h2 className="text-4xl md:text-5xl font-headline font-extrabold mt-2 italic">Lezzet Dolu Menümüz</h2>
            <div className="h-2 w-24 bg-primary-gold mx-auto mt-6 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MENU_CATEGORIES.map((cat, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="p-8 bg-surface-container-low rounded-3xl border border-neutral-100 group transition-all"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-white rounded-2xl shadow-sm">
                    {cat.icon}
                  </div>
                  <h3 className="text-2xl font-headline font-bold text-on-surface">{cat.title}</h3>
                </div>
                <ul className="space-y-3">
                  {cat.items.map((item, i) => (
                    <li key={i} className="flex justify-between items-center text-on-surface-variant border-b border-neutral-200 pb-2 hover:text-primary-gold transition-colors">
                      {item}
                      <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-[#f0eded]">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-secondary-red font-bold tracking-widest uppercase text-sm">Biz Kimiz?</span>
              <h2 className="text-4xl md:text-5xl font-headline font-extrabold leading-tight">Geleneksel Lezzet, <br/>Modern Sunum</h2>
              <p className="text-lg text-on-surface-variant leading-relaxed">
                İzmir'in meşhur sokak lezzetini Bayrampaşa'ya taşıdık. Her ısırıkta kaliteyi hissetmeniz için malzemelerimizi özenle seçiyor, orijinal tariflerimize sadık kalarak hazırlıyoruz.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="p-8 bg-white rounded-3xl shadow-sm border border-neutral-100">
                <span className="text-4xl font-headline font-black text-primary-gold">20+</span>
                <p className="font-bold text-sm text-on-surface-variant mt-2 uppercase tracking-wide">Yıllık Tecrübe</p>
              </div>
              <div className="p-8 bg-white rounded-3xl shadow-sm border border-neutral-100">
                <span className="text-4xl font-headline font-black text-secondary-red">100%</span>
                <p className="font-bold text-sm text-on-surface-variant mt-2 uppercase tracking-wide">Taze Malzeme</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 h-[500px]">
            <div className="col-span-1 row-span-2">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCM1KrhfRXHKf3En5UNaPKcQmmP2rH31cUJ0xMmDMZxQZLWzHsYyYrcYc0wezXKBjan65xupXzayZhj1-ogHUskROpjThMmWGqUI4lrprQ1ttlBHEyckOSK4T86S6pIQi33aC2DXrFuams54B5ElLFyraIeCkWCeDrz-qPd47zlmqAhZbiqISz7cIFPP5V0qYCwnnwiUKNmi7CW6osgJNlgvU5EaqRdm_gd7NzXeMPMz9C3iPXYeUMJZLkJufPlr5PdJff0nhudW-st" 
                alt="Gourmet Food"
                className="w-full h-full object-cover rounded-3xl"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="col-span-1">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCa0ITMy_fboeT9vpcjUPXjTwkgqAzu4CVsFQ9pbrC1Yh7fvITIArAV7QpHGYldRWgz1Aty9kglV2hql_-a8nI29f_lSaP8sUARZXTSAJbTxqvjEBsN0LwuhnR-P8DJ_0cFpW6c2mgm7qvG5pzi4CJ5zsyIAGMiZdmr82pRNdidUCIB5Jh-GcLi9cQ2KTQB5Av7E03bqq93FSvsvcn7ii4hiwU2wJ8zpaphRZPx79IB7fsACbOnF_T5EPlPA89doelIz53Dme5d0nAg" 
                alt="Fresh Ingredients"
                className="w-full h-full object-cover rounded-3xl"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="col-span-1">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtY_LRI2oPuuTC0beBswCrA2EKcIV2RnBSxZGkph04IznveELx6HG43f0VqMVd6VO3niC3Hz4jh2XsfPM1_juBgDZKvf5tsTqQZTrqGWgjke0OSBUCduUx9bIzJjTqXPDQuA7uWQn_VzdjO70zR3plC7cgulz6718n-Ciib6EaTOQms8tt3WWp3kFJttgJRIUcoNO6UDHyEBQd8cF01Jamw3nObOiMbAloQlWL_5WxvoUWfcd6O6l6Esy9NlGnJcIpisxn-xW93dGZ" 
                alt="Chef Preparing Food"
                className="w-full h-full object-cover rounded-3xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Exterior View */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="text-secondary-red font-bold tracking-widest uppercase text-sm">Mekanımız</span>
          <h2 className="text-4xl font-headline font-extrabold mt-2 italic mb-12">Restoranımızdan Kareler</h2>
          <div className="relative max-w-5xl mx-auto group">
            <img 
              src="https://lh3.googleusercontent.com/aida/ADBb0uiDGKKKdPuVC5D6kLL8cyt7qtMI-pYrC5slYa90YMSftUxGMwYCytycFo0Fo8bEcbOS5rzea2CZPRDyYtSJdu0MQRdtv-tEab4O8-5ZQ_U75q4gbP6uMFMzLmqlRnp652nhrFe8XFfs51ju4MQChBZEZMDcJ7f7Rx4jvoJCQbVMTQaSbcZXAiKI2cDoEP37yo0IQirMgsEjuHvx3IlKxC-H7Zmgdo57wYodllBPjFo6qZnTfMDNYH7nlNcI51o1xfuDfdiAn1bYDOU" 
              alt="Store Exterior"
              className="w-full h-auto rounded-[3rem] shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-neutral-900 rounded-[3.5rem] overflow-hidden text-white shadow-2xl">
            <div className="grid lg:grid-cols-2">
              <div className="p-12 md:p-16 space-y-12">
                <div className="space-y-4">
                  <h2 className="text-5xl font-headline font-black">Bize Ulaşın</h2>
                  <p className="text-neutral-400 text-lg">Lezzet yolculuğumuza ortak olmak veya sipariş vermek için yanınızdayız.</p>
                </div>

                <div className="space-y-8">
                  {[
                    { icon: <MapPin />, label: "Adres", text: "Yıldırım, Avasköy Yolu Cd. No:2, 34045 Bayrampaşa/İstanbul" },
                    { icon: <Clock />, label: "Çalışma Saatleri", text: "Her Gün: 08:00 - 04:00" },
                    { icon: <Phone />, label: "Telefon", text: "+90 212 417 32 32" }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-6 items-start">
                      <div className="w-14 h-14 bg-primary-gold/10 rounded-2xl flex items-center justify-center text-primary-gold shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-neutral-400 uppercase tracking-widest text-xs mb-1">{item.label}</h4>
                        <p className="text-xl font-medium">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4 pt-6">
                  <a 
                    href={YEMEKSEPETI_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-primary-gold text-on-surface px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all flex-1"
                  >
                    Yemeksepeti
                  </a>
                  <a 
                    href={GETIR_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-getir px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all flex-1"
                  >
                    GetirYemek
                  </a>
                  <a 
                    href="https://maps.app.goo.gl/kXUTey6YvaKK6coz7" 
                    target="_blank"
                    rel="noreferrer"
                    className="bg-white/10 text-white border border-white/20 px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-white/20 transition-all flex-1"
                  >
                    <MapIcon /> Yol Tarifi Al
                  </a>
                </div>
              </div>

              <div className="h-[400px] lg:h-full min-h-[400px]">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3009.2818981604924!2d28.88941747665261!3d41.06282891605333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab0024443588f%3A0xc66579207080a911!2sAlt%C4%B1n%20Kumru!5e0!3m2!1str!2str!4v1715425621435!5m2!1str!2str" 
                  className="w-full h-full grayscale opacity-80 contrast-125"
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-[#fcf9f8] text-center border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-neutral-400 text-sm font-bold uppercase tracking-widest mb-1 italic">Geliştirici & Tasarım</p>
          <p className="text-on-surface font-headline font-black text-xl">Emir Şahin</p>
        </div>
      </footer>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-100 flex justify-evenly items-center py-4 px-2 z-50 shadow-[0_-8px_30px_rgb(0,0,0,0.05)]">
        <a href="#home" className="flex flex-col items-center gap-1 text-primary-gold">
          <Home className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Giriş</span>
        </a>
        <a href="#menu" className="flex flex-col items-center gap-1 text-neutral-400 hover:text-primary-gold transition-colors">
          <MenuIcon className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Menü</span>
        </a>
        <div className="flex gap-2 -mt-12 bg-white p-2 rounded-full shadow-2xl">
          <a href={YEMEKSEPETI_URL} target="_blank" rel="noreferrer" className="p-4 bg-primary-gold rounded-full text-white shadow-lg">
            <ShoppingBasket className="w-6 h-6" />
          </a>
          <a href={GETIR_URL} target="_blank" rel="noreferrer" className="p-4 btn-getir rounded-full shadow-lg">
            <ShoppingBasket className="w-6 h-6" />
          </a>
        </div>
        <a href="#about" className="flex flex-col items-center gap-1 text-neutral-400 hover:text-primary-gold transition-colors">
          <Info className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Biz</span>
        </a>
        <a href="#contact" className="flex flex-col items-center gap-1 text-neutral-400 hover:text-primary-gold transition-colors">
          <MapPin className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Konum</span>
        </a>
      </div>
    </div>
  );
}
