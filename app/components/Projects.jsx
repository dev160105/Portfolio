'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'Cull',
    description: 'Cull is a Windows desktop app that lets you triage every screenshot the moment you take it. Pressing Ctrl+PrtScn pops up a preview card where you can save, copy, crop, or delete in one click, and if you ignore it, the card shrinks to a slim strip and fades out. Built the full product with Rust and Tauri v2 on a React and TypeScript frontend: a theme system with Mica, light, dark and 9 color presets, crop and annotation, configurable shortcuts, and a ~1.9 MB installer. Shipped it publicly with a freemium model and a one-time Pro tier, plus a landing page with email integration via Resend.',
    tags: ['Rust', 'Tauri', 'TypeScript', 'React', 'Vercel'],
    link: 'https://cull.live',
    images: ['/screenshots/Cull1.jpg', '/screenshots/Cull2.jpg', '/screenshots/Cull3.jpg', '/screenshots/Cull4.jpg'],
  },
  {
    title: 'Flâneur',
    description: 'Flâneur is a full stack travel discovery platform that helps users find hidden gem activities globally using interactive maps and advanced filtering. Built the backend with FastAPI deployed on AWS EC2, handling complex geospatial queries for real-time location-based data. Designed a responsive UI with React and Tailwind CSS, and implemented secure API endpoints with proper validation against SQL injection.',
    tags: ['React', 'FastAPI', 'AWS', 'Python', 'Tailwind CSS'],
    link: 'https://dmac1n1fgj3td.cloudfront.net/',
    images: ['/screenshots/flaneur-1.jpg', '/screenshots/flaneur-2.jpg', '/screenshots/flaneur-3.jpg'],
  },
  {
    title: 'MovieFinds',
    description: 'MovieFinds is a full stack movie discovery platform that allows users to search, explore, and manage movies. Built the backend API, handled user-related functionality, and connected the system to a frontend interface. This project focused on backend development, API communication, and building applications where backend logic drives the user experience.',
    tags: ['Next.js', 'Tailwind CSS', 'Python'],
    link: 'https://movie-finds.vercel.app/',
    images: ['/screenshots/MovieFind1.jpg', '/screenshots/MovieFind2.jpg', '/screenshots/MovieFind3.jpg', '/screenshots/MovieFind4.jpg', '/screenshots/MovieFind5.jpg'],
  },
  {
    title: 'Parler',
    description: 'French language learning app with spaced repetition and AI-driven feedback. Covers A1–A2 vocabulary, verb conjugation, and listening exercises. Full auth via Supabase with progress sync across sessions.',
    tags: ['React', 'Supabase', 'AI'],
    link: 'https://parler-ten.vercel.app',
    images: ['/screenshots/Parler1.png', '/screenshots/Parler2.png', '/screenshots/Parler3.png', '/screenshots/Parler4.png', '/screenshots/Parler5.png'],
  },
  {
    title: 'Spatial GATv2 - Airbnb Demand Prediction',
    description: 'Graph neural network to classify high-demand Airbnb listings in Montreal. Built a three-layer Spatial GATv2 network (GATv2Conv, Brody et al. 2022) representing listings as nodes with spatial edges weighted by geographic proximity. Benchmarked against Logistic Regression and Gradient Boosting across accuracy, F1, and ROC-AUC, framing Gradient Boosting\'s outperformance as a publishable finding on GNN limits in feature-dominant regimes. Produced interactive Folium map visualizations of the listing graph.',
    tags: ['PyTorch Geometric', 'scikit-learn', 'NetworkX', 'pandas', 'folium'],
    link: null,
    images: [],
  },
  {
    title: 'Deep Learning for Dermatological Diagnosis',
    description: 'Group project (5 members) applying ResNet-50, VGG-16, and MobileNetV2 to skin lesion classification across HAM10000 and ISIC 2019 datasets. Owned the data pipeline: cleaning, 4-class selection, and stratified 70/15/15 train/val/test splitting across ~7,500 images. Built shared evaluation scripts (accuracy, F1, ROC-AUC, confusion matrices), Grad-CAM interpretability figures, and a hyperparameter grid-search runner over learning rate and batch size.',
    tags: ['PyTorch', 'ResNet-50', 'VGG-16', 'MobileNetV2', 'Grad-CAM', 'CUDA'],
    link: null,
    images: [],
  },
];

export default function Projects() {
  const [imageIndices, setImageIndices] = useState({});

  const handlePrevImage = (projectIndex) => {
    const currentIndex = imageIndices[projectIndex] || 0;
    const maxIndex = projects[projectIndex].images.length - 1;
    setImageIndices({ ...imageIndices, [projectIndex]: currentIndex === 0 ? maxIndex : currentIndex - 1 });
  };

  const handleNextImage = (projectIndex) => {
    const currentIndex = imageIndices[projectIndex] || 0;
    const maxIndex = projects[projectIndex].images.length - 1;
    setImageIndices({ ...imageIndices, [projectIndex]: currentIndex === maxIndex ? 0 : currentIndex + 1 });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="projects" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.h2 
          className="pixel-title text-2xl sm:text-3xl md:text-4xl text-center mb-12"
          style={{ color: '#f3e691', textShadow: '2px 2px 0px rgba(0, 0, 0, 0.9)' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          ▶ FEATURED PROJECTS ◀
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-6"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="p-6 border-t-4 border-x-0 border-b-0 backdrop-blur-lg overflow-hidden transition-all duration-200 ease-out"
              style={{
                backgroundColor: 'rgba(23, 26, 33, 0.25)',
                boxShadow: '4px 4px 0px rgba(0, 0, 0, 0.3)',
                borderTopColor: '#66c0f4',
              }}
              whileHover={{
                scale: 1.02,
                boxShadow: '6px 6px 0px rgba(0, 0, 0, 0.5)',
              }}
            >
              <div className="flex flex-col sm:flex-row gap-6">
                {/* Image Carousel */}
                {project.images && project.images.length > 0 && (
                  <div className="w-full sm:w-2/5 flex-shrink-0">
                    <div className="relative">
                      <img
                        src={project.images[imageIndices[index] || 0]}
                        alt={`${project.title} ${(imageIndices[index] || 0) + 1}`}
                        className="w-full h-40 object-cover border-2 border-slate-600"
                      />
                      {project.images.length > 1 && (
                        <>
                          <button
                            onClick={() => handlePrevImage(index)}
                            className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 p-2 border-2 border-[#f3e691] transition-all hover:bg-[#f3e691] hover:text-black"
                            style={{ backgroundColor: 'rgba(23, 26, 33, 0.9)', color: '#f3e691' }}
                          >
                            <span className="text-xl font-bold">◀</span>
                          </button>
                          <button
                            onClick={() => handleNextImage(index)}
                            className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 p-2 border-2 border-[#f3e691] transition-all hover:bg-[#f3e691] hover:text-black"
                            style={{ backgroundColor: 'rgba(23, 26, 33, 0.9)', color: '#f3e691' }}
                          >
                            <span className="text-xl font-bold">▶</span>
                          </button>
                          <div
                            className="absolute bottom-2 right-2 px-2 py-1 text-xs font-pixel border border-[#f3e691]"
                            style={{ backgroundColor: 'rgba(23, 26, 33, 0.9)', color: '#f3e691' }}
                          >
                            {(imageIndices[index] || 0) + 1} / {project.images.length}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="pixel-subtitle text-lg sm:text-xl font-bold mb-2" style={{ color: '#f3e691' }}>
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#c7d5e0] mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="text-xs px-3 py-1 border-2 border-[#f3e691] font-pixel"
                          style={{
                            backgroundColor: '#111821',
                            color: '#f3e691',
                            boxShadow: '2px 2px 0px rgba(0, 0, 0, 0.3)',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {project.link && (
                    <motion.a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-fit px-6 py-2 text-sm font-pixel border-2 border-[#a4d007] transition-all duration-200 cursor-pointer"
                      style={{
                        backgroundColor: '#a4d007',
                        color: '#000',
                        textShadow: '1px 1px 0px rgba(0, 0, 0, 0.2)',
                      }}
                      whileHover={{ scale: 1.05, boxShadow: '4px 4px 0px rgba(0, 0, 0, 0.4)' }}
                      whileTap={{ scale: 0.95 }}
                    >
                      → VIEW PROJECT
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
