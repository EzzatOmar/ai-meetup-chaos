import { useState } from "react";

export default function App() {
  const [clickCount, setClickCount] = useState(0);
  const [hideReasons, setHideReasons] = useState(false);

  const reasons = [
    {
      emoji: "🐌",
      title: "Performance",
      description: "This page loads slower than a snail in a DMV",
    },
    {
      emoji: "🎨",
      title: "Design",
      description: "Tailwind's color palette decided to stop cooperating",
    },
    {
      emoji: "🐛",
      title: "Bugs",
      description: "They're not features... probably",
    },
    {
      emoji: "😴",
      title: "Entertainment Value",
      description: "This page is less exciting than watching paint dry",
    },
    {
      emoji: "💀",
      title: "SEO",
      description: "Google indexed this once and never came back",
    },
    {
      emoji: "🎭",
      title: "User Experience",
      description: "The only experience you'll have is disappointment",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-black mb-2 text-gray-900">
            👋 Leave This Page!
          </h1>
          <p className="text-xl text-gray-600 italic">
            We're actually begging you...
          </p>
        </div>

        {/* Main Message */}
        <div className="bg-yellow-100 border-4 border-yellow-400 rounded-lg p-6 mb-8 text-center">
          <p className="text-lg font-bold text-yellow-900 mb-2">
            ⚠️ SERIOUS WARNING ⚠️
          </p>
          <p className="text-gray-800">
            Continuing to view this page may result in mild disappointment,
            questionable life choices, and an inexplicable urge to refresh.
          </p>
        </div>

        {/* Reasons to Leave */}
        <div className="mb-8">
          <button
            onClick={() => setHideReasons(!hideReasons)}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-lg mb-6 transition duration-300 transform hover:scale-105"
          >
            {hideReasons
              ? "😱 Show Me Why I Should Leave"
              : "✨ Hide The Truth"}
          </button>

          {!hideReasons && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reasons.map((reason, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-100 to-gray-200 p-4 rounded-lg hover:shadow-lg transition duration-300 transform hover:-translate-y-1"
                >
                  <div className="text-4xl mb-2">{reason.emoji}</div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">
                    {reason.title}
                  </h3>
                  <p className="text-gray-700 text-sm">{reason.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* CTA Buttons */}
        <div className="space-y-3 mb-8">
          <a
            href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
            className="block w-full bg-red-500 hover:bg-red-600 text-white font-bold py-4 px-6 rounded-lg text-center transition duration-300 transform hover:scale-105"
          >
            🚪 LEAVE NOW (We Really Mean It)
          </a>
          <button
            onClick={() => setClickCount(clickCount + 1)}
            className="w-full bg-gray-300 hover:bg-gray-400 text-gray-900 font-bold py-4 px-6 rounded-lg transition duration-300"
          >
            😈 Stay Anyway {clickCount > 0 && `(${clickCount})`}
          </button>
        </div>

        {/* Insult Based on Click Count */}
        {clickCount > 0 && (
          <div className="text-center">
            {clickCount === 1 && (
              <p className="text-gray-600 animate-bounce">So stubborn! 😤</p>
            )}
            {clickCount === 2 && (
              <p className="text-gray-600 animate-bounce">
                Okay, you're committed to this disaster...
              </p>
            )}
            {clickCount === 3 && (
              <p className="text-gray-600 animate-bounce">
                At this point, you're just doing it to spite me.
              </p>
            )}
            {clickCount === 4 && (
              <p className="text-gray-600 animate-bounce">
                I admire the chaotic energy, not gonna lie.
              </p>
            )}
            {clickCount >= 5 && (
              <p className="text-gray-600 animate-bounce font-bold">
                Fine. You win. But don't say I didn't warn you! 🤪
              </p>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-8 pt-6 border-t border-gray-300">
          <p className="text-sm text-gray-500 mb-2">
            Made with ❌ love (we didn't want to make this)
          </p>
          <p className="text-xs text-gray-400">
            React + Tailwind + Pure Vibes ✨
          </p>
        </div>
      </div>
    </div>
  );
}
