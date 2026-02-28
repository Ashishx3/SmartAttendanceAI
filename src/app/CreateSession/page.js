"use client";

import { useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";
import * as cocoSsd from "@tensorflow-models/coco-ssd";
import "@tensorflow/tfjs";
import axios from "axios";

export default function ClassroomPage() {

  const webcamRef = useRef(null);
  const [model, setModel] = useState(null);

  const [students, setStudents] = useState(0);
  const [mobiles, setMobiles] = useState(0);
  const [teacherPresent, setTeacherPresent] = useState(false);

  const [isRunning, setIsRunning] = useState(false);
  const [duration, setDuration] = useState(0);

  // Load model once
  useEffect(() => {
    loadModel();
  }, []);

  const loadModel = async () => {
    const loadedModel = await cocoSsd.load();
    setModel(loadedModel);
  };

  // Timer
  useEffect(() => {
    let timer;
    if (isRunning) {
      timer = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRunning]);

  // Detection loop
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      detect();
    }, 1000);

    return () => clearInterval(interval);
  }, [model, isRunning]);

  const detect = async () => {
    if (
      model &&
      webcamRef.current &&
      webcamRef.current.video.readyState === 4
    ) {
      const predictions = await model.detect(webcamRef.current.video);

      let studentCount = 0;
      let mobileCount = 0;

      predictions.forEach(pred => {
        if (pred.class === "person") studentCount++;
        if (pred.class === "cell phone") mobileCount++;
      });

      setStudents(studentCount);
      setMobiles(mobileCount);

      // Basic teacher logic:
      // If more than 1 person detected, assume teacher present
      if (studentCount > 0) {
        setTeacherPresent(true);
      }
    }
  };

  const startSession = () => {
    setIsRunning(true);
  };

  const finishSession = async () => {
    setIsRunning(false);

    try {
      await axios.post("/api/classroom/session/create", {
        totalStudents: students,
        emptySeats: 60 - students, // assume 60 seat class
        mobileDetected: mobiles,
        teacherPresent,
        duration,
      });

      alert("Session Saved Successfully 🔥");

      setDuration(0);
      setStudents(0);
      setMobiles(0);

    } catch (err) {
      alert("Error saving session");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-4xl font-bold mb-6">
        Classroom AI Detection 🎓
      </h1>

      <Webcam
        ref={webcamRef}
        className="rounded-xl w-full max-w-3xl"
      />

      <div className="mt-6 space-y-2 text-lg">
        <p>Students Detected: {students}</p>
        <p>Mobile Phones Detected: {mobiles}</p>
        <p>Teacher Present: {teacherPresent ? "Yes" : "No"}</p>
        <p>Duration: {duration} seconds</p>
      </div>

      <div className="mt-6 flex gap-4">
        <button
          onClick={startSession}
          className="bg-green-500 px-6 py-3 rounded-xl"
        >
          Start Session
        </button>

        <button
          onClick={finishSession}
          className="bg-red-500 px-6 py-3 rounded-xl"
        >
          Finish Session
        </button>
      </div>

    </div>
  );
}