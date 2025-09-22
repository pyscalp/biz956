import React from 'react';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';
import { SERVICE_DATA } from '../utils/constants';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

/**
 * Services page component.
 */
const Services = () => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="py-16 bg-lightgray">
      <div className="container">
        <motion.h1
          className="text-4xl font-bold text-center text-dark mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={sectionVariants}
        >
          Layanan Kami
        </motion.h1>

        {/* Service Cards */}
        <section className="mb-16">
          <motion.h2
            className="text-3xl font-semibold text-center text-primary mb-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={sectionVariants}
          >
            Solusi Komprehensif untuk Bisnis Anda
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICE_DATA.map((service, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={itemVariants}
              >
                <ServiceCard service={service} />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Pricing Section */}
        <section className="mb-16">
          <motion.h2
            className="text-3xl font-semibold text-center text-primary mb-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={sectionVariants}
          >
            Pilihan Paket Fleksibel
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Basic Plan */}
            <motion.div
              className="bg-white rounded-lg shadow-lg p-8 text-center flex flex-col"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={itemVariants}
            >
              <h3 className="text-2xl font-bold text-dark mb-4">Paket Dasar</h3>
              <p className="text-5xl font-extrabold text-primary mb-4">Rp 5 Juta<span className="text-lg text-gray">/bulan</span></p>
              <ul className="text-gray text-left space-y-2 mb-8 flex-grow">
                <li className="flex items-center"><Check size={20} className="text-secondary mr-2" /> Konsultasi Awal</li>
                <li className="flex items-center"><Check size={20} className="text-secondary mr-2" /> Analisis Kebutuhan</li>
                <li className="flex items-center"><Check size={20} className="text-secondary mr-2" /> Laporan Bulanan</li>
                <li className="flex items-center"><Check size={20} className="text-secondary mr-2" /> Dukungan Email</li>
              </ul>
              <Button variant="primary" size="lg">Pilih Paket</Button>
            </motion.div>

            {/* Pro Plan */}
            <motion.div
              className="bg-primary text-white rounded-lg shadow-lg p-8 text-center flex flex-col scale-[1.03]"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={itemVariants}
            >
              <h3 className="text-2xl font-bold mb-4">Paket Pro</h3>
              <p className="text-5xl font-extrabold mb-4">Rp 15 Juta<span className="text-lg text-gray-200">/bulan</span></p>
              <ul className="text-gray-200 text-left space-y-2 mb-8 flex-grow">
                <li className="flex items-center"><Check size={20} className="text-secondary mr-2" /> Semua dari Paket Dasar</li>
                <li className="flex items-center"><Check size={20} className="text-secondary mr-2" /> Strategi Kustom</li>
                <li className="flex items-center"><Check size={20} className="text-secondary mr-2" /> Pengembangan Solusi</li>
                <li className="flex items-center"><Check size={20} className="text-secondary mr-2" /> Dukungan Prioritas</li>
                <li className="flex items-center"><Check size={20} className="text-secondary mr-2" /> Pertemuan Mingguan</li>
              </ul>
              <Button variant="secondary" size="lg">Pilih Paket</Button>
            </motion.div>

            {/* Enterprise Plan */}
            <motion.div
              className="bg-white rounded-lg shadow-lg p-8 text-center flex flex-col"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={itemVariants}
            >
              <h3 className="text-2xl font-bold text-dark mb-4">Paket Enterprise</h3>
              <p className="text-5xl font-extrabold text-primary mb-4">Hubungi Kami</p>
              <ul className="text-gray text-left space-y-2 mb-8 flex-grow">
                <li className="flex items-center"><Check size={20} className="text-secondary mr-2" /> Solusi Skala Besar</li>
                <li className="flex items-center"><Check size={20} className="text-secondary mr-2" /> Tim Khusus</li>
                <li className="flex items-center"><Check size={20} className="text-secondary mr-2" /> SLA Kustom</li>
                <li className="flex items-center"><Check size={20} className="text-secondary mr-2" /> Integrasi Penuh</li>
              </ul>
              <Button variant="outline" size="lg">Hubungi Kami</Button>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section>
          <motion.h2
            className="text-3xl font-semibold text-center text-primary mb-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={sectionVariants}
          >
            Mengapa Memilih Kami?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { title: "Keahlian Mendalam", description: "Tim ahli dengan pengalaman bertahun-tahun di berbagai industri." },
              { title: "Pendekatan Kustom", description: "Solusi yang dirancang khusus untuk memenuhi kebutuhan unik bisnis Anda." },
              { title: "Dukungan Penuh", description: "Kami selalu siap membantu Anda di setiap langkah perjalanan bisnis Anda." },
              { title: "Hasil Terukur", description: "Fokus pada metrik yang jelas untuk memastikan ROI yang optimal." },
              { title: "Inovasi Berkelanjutan", description: "Selalu mengikuti tren terbaru untuk memberikan keunggulan kompetitif." },
              { title: "Kemitraan Jangka Panjang", description: "Membangun hubungan yang kuat dan saling menguntungkan dengan klien." },
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md flex items-start"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={itemVariants}
              >
                <Check size={24} className="text-secondary mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold text-dark mb-2">{feature.title}</h3>
                  <p className="text-gray">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Services;