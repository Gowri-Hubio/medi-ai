import React, { useState } from 'react';
import { saveFeedback } from '../services/db';

const Feedback: React.FC = () => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);

  const handleFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    saveFeedback(rating, comment);
    setFeedbackSent(true);
    setTimeout(() => setFeedbackSent(false), 3000);
    setComment('');
  };

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <div className="glass-panel p-8 rounded-3xl">
        <h2 className="text-3xl font-bold text-white mb-6 text-center">We Value Your Feedback</h2>
        <p className="text-center text-purple-200 mb-8">Tell us about your experience with MediGuide AI.</p>
        
        {feedbackSent ? (
          <div className="bg-green-500/20 text-green-200 p-6 rounded-xl border border-green-500/30 text-center animate-pulse">
            <h3 className="text-xl font-bold mb-2">Thank You!</h3>
            <p>Your feedback has been submitted successfully.</p>
          </div>
        ) : (
          <form onSubmit={handleFeedback} className="space-y-6">
            <div>
              <label className="block text-purple-200 mb-3 text-lg font-medium">Rating</label>
              <div className="flex gap-4 justify-center bg-white/5 p-4 rounded-xl">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className={`text-4xl transition-transform hover:scale-125 focus:outline-none ${star <= rating ? 'text-yellow-400' : 'text-gray-600'}`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-purple-200 mb-2 text-lg font-medium">Comments</label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-purple-500 h-40 resize-none text-lg placeholder-purple-300/30"
                placeholder="Share your thoughts..."
              />
            </div>

            <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-pink-600 py-4 rounded-xl text-white font-bold text-lg hover:shadow-lg hover:shadow-purple-500/30 transition transform hover:-translate-y-1">
              Submit Feedback
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Feedback;