"use client";

import { useState, useRef } from "react";

interface ResumeUploaderProps {
  onUpload: (content: string) => void;
  onStartFromScratch: () => void;
}

export default function ResumeUploader({
  onUpload,
  onStartFromScratch,
}: ResumeUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFile = async (file: File) => {
    const fileType = file.type;

    if (fileType === "text/plain") {
      const text = await file.text();
      onUpload(text);
    } else if (fileType === "application/pdf") {
      // For PDF, we'll just notify the user to paste the content
      alert("PDF upload detected. Please copy and paste your resume text instead.");
    } else {
      alert("Please upload a .txt file or paste your resume text.");
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div
        className={`border-4 border-dashed rounded-lg p-12 text-center transition-all ${
          isDragging
            ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
            : "border-gray-300 dark:border-gray-600 hover:border-blue-400"
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".txt,.pdf"
          onChange={handleFileInput}
          className="hidden"
        />

        <div className="mb-8">
          <svg
            className="mx-auto h-24 w-24 text-gray-400"
            stroke="currentColor"
            fill="none"
            viewBox="0 0 48 48"
            aria-hidden="true"
          >
            <path
              d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          Upload Your Resume
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Drag and drop your resume file here, or click to browse
        </p>

        <button
          onClick={handleClick}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors mb-4"
        >
          Choose File
        </button>

        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
          Supported formats: .txt files
        </p>
      </div>

      <div className="mt-8 text-center">
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-px bg-gray-300 dark:bg-gray-600 flex-1"></div>
          <span className="text-gray-500 dark:text-gray-400">OR</span>
          <div className="h-px bg-gray-300 dark:bg-gray-600 flex-1"></div>
        </div>

        <button
          onClick={onStartFromScratch}
          className="bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-500 text-gray-900 dark:text-white font-semibold py-3 px-8 rounded-lg transition-colors"
        >
          Start from Scratch
        </button>
      </div>
    </div>
  );
}
