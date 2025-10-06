"use client";

import { useState } from "react";
import ResumeUploader from "@/components/ResumeUploader";
import ResumeEditor from "@/components/ResumeEditor";

export default function Home() {
  const [resumeContent, setResumeContent] = useState<string>("");
  const [isEditing, setIsEditing] = useState(false);

  const handleResumeUpload = (content: string) => {
    setResumeContent(content);
    setIsEditing(true);
  };

  const handleStartFromScratch = () => {
    setResumeContent("");
    setIsEditing(true);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            AI Resume Builder
          </h1>
          <p className="text-xl text-gray-700 dark:text-gray-300">
            Upload your resume and let AI help you polish it to perfection
          </p>
        </header>

        {!isEditing ? (
          <ResumeUploader
            onUpload={handleResumeUpload}
            onStartFromScratch={handleStartFromScratch}
          />
        ) : (
          <ResumeEditor
            initialContent={resumeContent}
            onBack={() => setIsEditing(false)}
          />
        )}
      </div>
    </main>
  );
}
