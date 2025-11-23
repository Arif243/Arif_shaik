"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import './globals.css';

import FirstScreen from './FirstScreen';
import QuestionScreen from './QuestionScreen';
import BalloonsScreen from './BalloonsScreen';
import FinalScreen from './FinalScreen';
import PhotoScreen from './PhotoScreen';
import CuteLoader from './CuteLoader';


export default function ProposalSite() {
  const [currentScreen, setCurrentScreen] = useState("loader");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      setCurrentScreen("first");
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const nextScreen = (screen) => {
    setCurrentScreen(screen);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-fuchsia-950/30 via-black/70 to-rose-950/40 relative overflow-hidden">
      <AnimatePresence mode="wait">
        {isLoading && (
          <CuteLoader
            key="loader"
            onComplete={() => setCurrentScreen("first")}
          />
        )}

        {currentScreen === "first" && (
          <FirstScreen key="first" onNext={() => nextScreen("question1")} />
        )}

        {currentScreen === "question1" && (
          <QuestionScreen
            key="question1"
            question="Do you like surprises?"
            onYes={() => nextScreen("question2")}
            isFirst={true}
          />
        )}

        {currentScreen === "question2" && (
          <QuestionScreen
            key="question2"
            question="Do you like me?"
            onYes={() => nextScreen("balloons")}
            isFirst={false}
          />
        )}

        {currentScreen === "balloons" && (
          <BalloonsScreen key="balloons" onNext={() => nextScreen("photos")} />
        )}

        {currentScreen === "photos" && (
          <PhotoScreen key="photos" onNext={() => nextScreen("final")} />
        )}

        {currentScreen === "final" && <FinalScreen key="final" />}
      </AnimatePresence>

      {/* Watermark */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{
          duration: 1,
          delay: 1,
        }}
        className="fixed bottom-4 right-4 text-[13px] text-white/40 pointer-events-none z-50 font-light"
      >
        @ArifShaik
      </motion.div>
    </div>
  );
}
