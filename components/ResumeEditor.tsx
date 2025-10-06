"use client";

import { useState } from "react";

interface ResumeEditorProps {
  initialContent: string;
  onBack: () => void;
}

export default function ResumeEditor({
  initialContent,
  onBack,
}: ResumeEditorProps) {
  const [content, setContent] = useState(initialContent);
  const [isImproving, setIsImproving] = useState(false);
  const [suggestions, setSuggestions] = useState<string>("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleImprove = async () => {
    setIsImproving(true);
    setSuggestions("");
    setShowSuggestions(true);

    try {
      const response = await fetch("/api/improve-resume", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ resume: content }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to improve resume");
      }

      const data = await response.json();
      setSuggestions(data.improved);
    } catch (error) {
      console.error("Error improving resume:", error);
      const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
      setSuggestions(`Error: ${errorMessage}`);
    } finally {
      setIsImproving(false);
    }
  };

  const handleApplySuggestions = () => {
    setContent(suggestions);
    setShowSuggestions(false);
    setSuggestions("");
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "improved-resume.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back
        </button>

        <div className="flex gap-3">
          <button
            onClick={handleImprove}
            disabled={isImproving || !content.trim()}
            className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white font-semibold py-2 px-6 rounded-lg transition-colors flex items-center gap-2"
          >
            {isImproving ? (
              <>
                <svg
                  className="animate-spin h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Improving...
              </>
            ) : (
              <>
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                AI Improve
              </>
            )}
          </button>

          <button
            onClick={handleDownload}
            disabled={!content.trim()}
            className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold py-2 px-6 rounded-lg transition-colors flex items-center gap-2"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            Download
          </button>
        </div>
      </div>

      <div className={`grid ${showSuggestions ? "grid-cols-2" : "grid-cols-1"} gap-6`}>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Your Resume
          </h2>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full h-[600px] p-6 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:border-blue-500 focus:outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-mono text-sm resize-none"
            placeholder="Paste or type your resume here..."
          />
        </div>

        {showSuggestions && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                AI Suggestions
              </h2>
              {suggestions && !isImproving && (
                <button
                  onClick={handleApplySuggestions}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm"
                >
                  Apply Changes
                </button>
              )}
            </div>
            <div className="w-full h-[600px] p-6 border-2 border-purple-300 dark:border-purple-600 rounded-lg bg-purple-50 dark:bg-gray-800 overflow-y-auto">
              {isImproving ? (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <svg
                      className="animate-spin h-12 w-12 mx-auto mb-4 text-purple-600"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    <p className="text-gray-700 dark:text-gray-300">
                      AI is analyzing and improving your resume...
                    </p>
                  </div>
                </div>
              ) : suggestions ? (
                <pre className="whitespace-pre-wrap font-mono text-sm text-gray-900 dark:text-white">
                  {suggestions}
                </pre>
              ) : (
                <p className="text-gray-500 dark:text-gray-400">
                  Click &quot;AI Improve&quot; to get suggestions
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 p-6 bg-blue-50 dark:bg-gray-800 rounded-lg border border-blue-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          Tips for a Great Resume:
        </h3>
        <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
          <li>Use action verbs to describe your accomplishments</li>
          <li>Quantify your achievements with numbers and metrics</li>
          <li>Keep it concise - ideally 1-2 pages</li>
          <li>Tailor your resume to the job you&apos;re applying for</li>
          <li>Proofread carefully for spelling and grammar errors</li>
        </ul>
      </div>
    </div>
  );
}
