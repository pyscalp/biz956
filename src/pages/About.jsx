import React from 'react';
import TeamCard from '../components/TeamCard';
import { TEAM_MEMBERS, BUSINESS_NAME } from '../utils/constants';
import { motion } from 'framer-motion';
import { Lightbulb, Users, Globe } from 'lucide-react'; // Using valid Lucide icons

/**
 * About page component.
 */
const About = () => {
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
          Tentang {BUSINESS_NAME}
        </motion.h1>

        {/* Company Story */}
        <section className="mb-16">
          <motion.h2
            className="text-3xl font-semibold text-center text-primary mb-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={sectionVariants}
          >
            Kisah Kami
          </motion.h2>
          <motion.p
            className="text-lg text-gray text-center max-w-3xl mx-auto leading-relaxed"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={sectionVariants}
          >
            Didirikan dengan visi untuk memberdayakan bisnis lokal dan global, {BUSINESS_NAME} telah berkembang menjadi penyedia solusi terkemuka. Kami percaya bahwa setiap bisnis memiliki potensi unik, dan misi kami adalah membantu Anda mengungkap dan memaksimalkan potensi tersebut melalui inovasi, strategi, dan dedikasi. Sejak awal, kami telah berkomitmen untuk memberikan layanan terbaik dan membangun hubungan jangka panjang dengan klien kami.
          </motion.p>
        </section>

        {/* Our Values */}
        <section className="mb-16">
          <motion.h2
            className="text-3xl font-semibold text-center text-primary mb-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={sectionVariants}
          >
            Nilai-Nilai Kami
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <motion.div
              className="text-center p-6 bg-white rounded-lg shadow-md"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={itemVariants}
            >
              <Lightbulb size={48} className="text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-dark mb-2">Inovasi</h3>
              <p className="text-gray">Mendorong batas dan menemukan solusi kreatif untuk tantangan bisnis.</p>
            </motion.div>
            <motion.div
              className="text-center p-6 bg-white rounded-lg shadow-md"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={itemVariants}
            >
              <Users size={48} className="text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-dark mb-2">Kolaborasi</h3>
              <p className="text-gray">Bekerja sama dengan klien sebagai mitra sejati untuk mencapai tujuan bersama.</p>
            </motion.div>
            <motion.div
              className="text-center p-6 bg-white rounded-lg shadow-md"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={itemVariants}
            >
              <Globe size={48} className="text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-dark mb-2">Integritas</h3>
              <p className="text-gray">Beroperasi dengan transparansi, etika, dan kepercayaan yang tinggi.</p>
            </motion.div>
          </div>
        </section>

        {/* Our Mission */}
        <section className="mb-16">
          <motion.h2
            className="text-3xl font-semibold text-center text-primary mb-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={sectionVariants}
          >
            Misi Kami
          </motion.h2>
          <motion.p
            className="text-lg text-gray text-center max-w-3xl mx-auto leading-relaxed"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={sectionVariants}
          >
            Misi kami adalah menjadi katalisator pertumbuhan bagi setiap bisnis yang kami layani. Kami berkomitmen untuk menyediakan layanan konsultasi dan pengembangan yang unggul, didukung oleh riset mendalam dan teknologi terkini, untuk membantu klien kami beradaptasi, berinovasi, dan unggul di pasar yang kompetitif.
          </motion.p>
        </section>

        {/* Our Team */}
        <section>
          <motion.h2
            className="text-3xl font-semibold text-center text-primary mb-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={sectionVariants}
          >
            Tim Kami
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={itemVariants}
              >
                <TeamCard member={member} />
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;