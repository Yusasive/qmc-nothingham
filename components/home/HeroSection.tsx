"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Award,
  Users,
  Globe,
  Play,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";

export default function HeroSection() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-earthy-olive via-earthy-moss to-earthy-bark text-earthy-sand overflow-hidden">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'#ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')",
        }}
      ></div>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="inline-flex items-center px-4 py-2 bg-earthy-bark/30 backdrop-blur-sm border border-earthy-olive/20 rounded-full text-earthy-sand text-sm font-medium mb-6"
        >
          <Award className="w-4 h-4 mr-2" />
          In Partnership with University of Nottingham (UK)
        </motion.div>
      </div>
      <div className="w-full flex flex-col items-center justify-center z-10">
        <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold text-earthy-sand mb-6 leading-tight text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="block"
          >
            Queen&apos;s Medical
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="block bg-gradient-to-r from-earthy-sand to-earthy-clay bg-clip-text text-transparent"
          >
            Centre
          </motion.span>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-xl md:text-2xl text-earthy-clay mb-12 max-w-4xl mx-auto leading-relaxed text-center"
        >
          Advancing healthcare education and professional development in Nigeria
          through world-class training programs and international partnerships
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16"
        >
          <Button
            asChild
            size="lg"
            className="bg-earthy-sand text-earthy-bark hover:bg-earthy-clay shadow-2xl hover:shadow-earthy-olive/20 transition-all duration-300 transform hover:scale-105 px-8 py-4 text-lg font-semibold"
          >
            <Link href="/study">
              Explore Programs <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
          <div className="flex items-center gap-4">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-earthy-sand/30 text-earthy-sand hover:bg-earthy-sand/10 backdrop-blur-sm transition-all duration-300 px-8 py-4 text-lg font-semibold"
            >
              <Link href="/about">Learn More</Link>
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="text-earthy-sand hover:bg-earthy-sand/10 backdrop-blur-sm transition-all duration-300 group"
              onClick={() => setIsVideoPlaying(true)}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-earthy-sand/20 rounded-full flex items-center justify-center group-hover:bg-earthy-sand/30 transition-colors">
                  <Play className="w-5 h-5 ml-1" />
                </div>
                <span className="text-lg">Watch Video</span>
              </div>
            </Button>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
        >
          {/* Card 1 */}
          <motion.div
            whileHover={{ y: -10, scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="text-center group cursor-pointer"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-earthy-sand/20 to-earthy-olive/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:from-earthy-sand/30 group-hover:to-earthy-olive/30 transition-all duration-300 border border-earthy-sand/20">
              <Award className="w-10 h-10 text-earthy-sand group-hover:text-earthy-olive transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-earthy-sand mb-3 group-hover:text-earthy-olive transition-colors">
              World-Class Education
            </h3>
            <p className="text-earthy-clay text-base leading-relaxed group-hover:text-earthy-olive transition-colors">
              Internationally recognized programs in partnership with University
              of Nottingham
            </p>
          </motion.div>
          {/* Card 2 */}
          <motion.div
            whileHover={{ y: -10, scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="text-center group cursor-pointer"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-earthy-moss/20 to-earthy-bark/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:from-earthy-moss/30 group-hover:to-earthy-bark/30 transition-all duration-300 border border-earthy-moss/20">
              <Users className="w-10 h-10 text-earthy-moss group-hover:text-earthy-bark transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-earthy-sand mb-3 group-hover:text-earthy-moss transition-colors">
              Expert Faculty
            </h3>
            <p className="text-earthy-clay text-base leading-relaxed group-hover:text-earthy-moss transition-colors">
              Learn from leading healthcare professionals and academic experts
            </p>
          </motion.div>
          {/* Card 3 */}
          <motion.div
            whileHover={{ y: -10, scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="text-center group cursor-pointer"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-earthy-clay/20 to-earthy-dusk/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:from-earthy-clay/30 group-hover:to-earthy-dusk/30 transition-all duration-300 border border-earthy-clay/20">
              <Globe className="w-10 h-10 text-earthy-clay group-hover:text-earthy-dusk transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-earthy-sand mb-3 group-hover:text-earthy-dusk transition-colors">
              Global Impact
            </h3>
            <p className="text-earthy-clay text-base leading-relaxed group-hover:text-earthy-dusk transition-colors">
              Contributing to healthcare excellence across Nigeria and beyond
            </p>
          </motion.div>
        </motion.div>
        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center text-earthy-sand"
          >
            <span className="text-sm mb-2">Scroll to explore</span>
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </motion.div>
        {/* Video Modal */}
        {isVideoPlaying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-earthy-bark/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setIsVideoPlaying(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative w-full max-w-4xl aspect-video bg-earthy-bark rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsVideoPlaying(false)}
                className="absolute top-4 right-4 w-10 h-10 bg-earthy-sand/20 hover:bg-earthy-sand/30 rounded-full flex items-center justify-center text-earthy-sand z-10 transition-colors"
              >
                ×
              </button>
              <div className="w-full h-full bg-gradient-to-br from-earthy-bark to-earthy-dusk flex items-center justify-center">
                <div className="text-center text-earthy-sand">
                  <Play className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">
                    Video content would be embedded here
                  </p>
                  <p className="text-sm opacity-75 mt-2">
                    Integration with YouTube, Vimeo, or custom video player
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
