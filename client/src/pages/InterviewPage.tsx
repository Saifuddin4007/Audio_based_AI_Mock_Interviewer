import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { startInterview } from "../services/interviewService";
import { createSession } from "../services/sessionService";
import type { Difficulty, InterviewType } from "../types/session";
import { checkAIReadiness } from "../services/aiService";
import { wakeAIService } from "../services/aiWakeService";
import Navbar from "../components/Navbar";

const InterviewPage: React.FC = () => {
  const [role, setRole] = useState<string>("");
  const [experienceYears, setExperienceYears] = useState<number>(0);
  const [focusSkills, setFocusSkills] = useState<string>("");
  const [difficulty, setDifficulty] = useState<Difficulty | "">("");
  const [interviewType, setInterviewType] = useState<InterviewType | "">("");
  const [isStarting, setIsStarting] = useState<boolean>(false);
  const [checkingAI, setCheckingAI] = useState<boolean>(false);

  const navigate = useNavigate();

  const waitForAI = async (): Promise<boolean> => {
    const timeout = 120000;
    const retryDelay = 5000;
    const startTime = Date.now();

    while (Date.now() - startTime < timeout) {
      const ready = await checkAIReadiness();

      if (ready) {
        console.log("AI is ready");
        return true;
      }

      console.log("AI isn't ready. Retrying in 5 secs...");

      await new Promise((resolve) => {
        setTimeout(resolve, retryDelay);
      });
    }
    console.log("AI service readiness timeout");
    return false;
  };


  // placeholder for your logic later
  const handleInterview = async (): Promise<void> => {

    const cleanedSkills = focusSkills.split(",").map((skill) => skill.trim()).filter((skill) => skill !== "");

    if (!difficulty) {
      alert("Please select a difficulty level");
      return;
    }
    if (!interviewType) {
      alert("Please select an interview type");
      return;
    }
    if (!role) {
      alert("Please enter a role");
      return;
    }
    if (experienceYears < 0) {
      alert("Please enter your experience years");
      return;
    }
    if (cleanedSkills.length === 0) {
      alert("Please select at least one focus skill");
      return;
    }


    try {

      setIsStarting(true);
      setCheckingAI(true);

      await wakeAIService();

      const ready = await waitForAI();
      if (!ready) {
        alert("AI Interviewer could not be started. Please try again.");
        return;
      }

      setCheckingAI(false);


      const res = await createSession({ role, experienceYears, focusSkills: cleanedSkills, difficulty, interviewType });

      const sessionId = res.sessionId;

      if (sessionId) {
        const interviewRes = await startInterview(sessionId);
        if (interviewRes?.question) {
          navigate(`/interview/start/${sessionId}`, {
            state: {
              question: interviewRes.question,
              questionNumber: interviewRes.questionNumber,
              audio: interviewRes.audio,
              audioMimeType: interviewRes.audioMimeType,
            },
            replace: true,
          });
        }
      }
    } catch {
      alert("Something went wrong, please try again later");
    } finally {
      setIsStarting(false);
      setCheckingAI(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-start p-10">
        
        {/* Navbar */}
        <Navbar />

        <h1 className="text-4xl font-bold text-gray-800 mb-2 text-center">
          Mock Interview
        </h1>
        <p className="text-gray-600 mb-6 italic text-center">
          Take a deep breath, it's just a conversation
        </p>

        <button
          className="mb-10 py-3 px-8 bg-green-500 text-white font-semibold rounded-lg shadow hover:bg-green-600 transition cursor-pointer"
          onClick={handleInterview}
          disabled={isStarting}
        >
          {isStarting ? "Preparing Interview..." : "Start Interview"}
        </button>

        {checkingAI && isStarting && (
          <p className="mb-6 text-gray-600">
            Preparing AI interviewer... This may take a little longer the first time.
          </p>
        )}


        {["DSA", "Coding", "System-Design"].includes(interviewType) ? <p className="w-full bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-md shadow-sm">{`  📌 NOTE: You have chosen ${interviewType} Interview, so you have to use text-based interview format`}</p> : null}
        {/* Form Section */}
        <div className="w-full max-w-2xl bg-white shadow-md rounded-lg p-8 space-y-6">
          {/* Role */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Role
            </label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Backend Developer"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
          </div>

          {/* Experience */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Experience
            </label>
            <input
              type="number"
              value={experienceYears}
              onChange={(e) => setExperienceYears(Number(e.target.value))}
              placeholder="0"
              min={0}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
          </div>

          {/* Focus Skills */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Focus Skills
            </label>
            <textarea
              placeholder="JS, CSS, C++, TS"
              value={focusSkills}
              onChange={(e) => setFocusSkills(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              rows={3}
            ></textarea>
          </div>

          {/* Difficulty */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Difficulty
            </label>
            <select
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as Difficulty)}
            >
              <option value="" >Select difficulty</option>
              <option value="Beginner">Beginner</option>
              <option value="Early-Intermediate">Early-Intermediate</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Early-Advanced">Early-Advanced</option>
              <option value="Advanced">Advanced</option>
              <option value="Masters">Masters</option>
            </select>
          </div>

          {/* Interview Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Interview Type
            </label>
            <select
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              value={interviewType}
              onChange={(e) => setInterviewType(e.target.value as InterviewType)}
            >
              <option value="">Select interview type</option>
              <option value="Technical">Technical</option>
              <option value="HR">HR</option>
              <option value="Behavioral">Behavioral</option>
              <option value="System-Design">System-Design</option>
              <option value="Coding">Coding</option>
              <option value="DSA">DSA</option>
            </select>
          </div>
        </div>
      </main>
    </div>
  );
};

export default InterviewPage;
