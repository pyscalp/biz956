import React from 'react';
import { useForm } from 'react-hook-form';
import FormField from '../components/FormField';
import Button from '../components/Button';
import MapPlaceholder from '../components/MapPlaceholder';
import SocialLinks from '../components/SocialLinks';
import { CONTACT_INFO } from '../utils/constants';
import { Mail, Phone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Contact page component.
 */
const Contact = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();

  const onSubmit = async (data) => {
    // Simulate API call
    console.log("Form submitted:", data);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset();
  };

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
          Hubungi Kami
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            className="bg-white p-8 rounded-lg shadow-md"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionVariants}
          >
            <h2 className="text-2xl font-semibold text-primary mb-6">Kirim Pesan</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
              <FormField
                label="Nama Lengkap"
                id="name"
                type="text"
                register={register}
                error={errors.name}
                placeholder="Masukkan nama lengkap Anda"
                inputProps={{
                  required: true,
                  pattern: {
                    value: /^[A-Za-z\s]+$/,
                    message: "Nama hanya boleh mengandung huruf dan spasi"
                  },
                  minLength: {
                    value: 3,
                    message: "Nama minimal 3 karakter"
                  }
                }}
              />
              <FormField
                label="Email"
                id="email"
                type="email"
                register={register}
                error={errors.email}
                placeholder="Masukkan alamat email Anda"
                inputProps={{
                  required: true,
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                    message: "Alamat email tidak valid"
                  }
                }}
              />
              <FormField
                label="Subjek"
                id="subject"
                type="text"
                register={register}
                error={errors.subject}
                placeholder="Subjek pesan Anda"
                inputProps={{
                  required: true,
                  minLength: {
                    value: 5,
                    message: "Subjek minimal 5 karakter"
                  }
                }}
              />
              <FormField
                label="Pesan Anda"
                id="message"
                type="textarea"
                register={register}
                error={errors.message}
                placeholder="Tulis pesan Anda di sini..."
                inputProps={{
                  required: true,
                  minLength: {
                    value: 10,
                    message: "Pesan minimal 10 karakter"
                  }
                }}
              />
              <Button type="submit" variant="primary" size="lg" disabled={isSubmitting} className="w-full">
                {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
              </Button>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <div className="flex flex-col space-y-8">
            <motion.div
              className="bg-white p-8 rounded-lg shadow-md"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={sectionVariants}
            >
              <h2 className="text-2xl font-semibold text-primary mb-6">Informasi Kontak</h2>
              <div className="space-y-4">
                <motion.div className="flex items-center" variants={itemVariants}>
                  <Phone size={24} className="text-secondary mr-4" />
                  <p className="text-dark text-lg">{CONTACT_INFO.phone}</p>
                </motion.div>
                <motion.div className="flex items-center" variants={itemVariants}>
                  <Mail size={24} className="text-secondary mr-4" />
                  <p className="text-dark text-lg">{CONTACT_INFO.email}</p>
                </motion.div>
                <motion.div className="flex items-start" variants={itemVariants}>
                  <MapPin size={24} className="text-secondary mr-4 mt-1 flex-shrink-0" />
                  <p className="text-dark text-lg">{CONTACT_INFO.address}</p>
                </motion.div>
              </div>
              <h3 className="text-xl font-semibold text-primary mt-8 mb-4">Ikuti Kami</h3>
              <SocialLinks iconClassName="text-dark hover:text-primary" />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={sectionVariants}
            >
              <MapPlaceholder />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;