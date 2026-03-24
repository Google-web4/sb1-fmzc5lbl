import { useState, useEffect } from 'react';
import { Plus, MessageCircle, Clock } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Question } from '../types';
import { useAuth } from '../contexts/AuthContext';

export default function QA() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [showNewQuestion, setShowNewQuestion] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    try {
      const { data, error } = await supabase
        .from('questions')
        .select('*, user:profiles(*), device:devices(*)')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setQuestions(data || []);
    } catch (error) {
      console.error('Error loading questions:', error);
    } finally {
      setLoading(false);
    }
  };

  const submitQuestion = async () => {
    if (!user || !newTitle.trim() || !newContent.trim()) return;

    try {
      const { error } = await supabase.from('questions').insert({
        user_id: user.id,
        title: newTitle,
        content: newContent,
      });

      if (error) throw error;

      setNewTitle('');
      setNewContent('');
      setShowNewQuestion(false);
      loadQuestions();
    } catch (error) {
      console.error('Error submitting question:', error);
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInHours / 24);

    if (diffInDays > 0) return `${diffInDays}d ago`;
    if (diffInHours > 0) return `${diffInHours}h ago`;
    return 'Just now';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-[#000000] to-[#1C1C1E]">
      <div className="bg-gradient-to-br from-[#0A1F44] to-[#1C1C1E] p-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-white">Q&A</h1>
          <button
            onClick={() => setShowNewQuestion(true)}
            className="bg-gradient-to-r from-blue-500 to-purple-600 p-3 rounded-xl hover:scale-105 transition-transform"
          >
            <Plus className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-20">
        {showNewQuestion && (
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10 mb-4">
            <h2 className="text-white font-bold text-lg mb-4">Ask a Question</h2>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Question title..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 mb-3"
            />
            <textarea
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder="Describe your question in detail..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 min-h-[120px] mb-3"
            />
            <div className="flex gap-2">
              <button
                onClick={submitQuestion}
                className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold py-3 rounded-xl hover:scale-105 transition-transform"
              >
                Submit
              </button>
              <button
                onClick={() => setShowNewQuestion(false)}
                className="px-6 bg-white/5 text-gray-300 font-semibold py-3 rounded-xl hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {questions.length === 0 ? (
            <div className="text-center py-12">
              <MessageCircle className="w-16 h-16 text-gray-500 mx-auto mb-4" />
              <p className="text-gray-400">No questions yet</p>
              <p className="text-gray-500 text-sm mt-2">Be the first to ask!</p>
            </div>
          ) : (
            questions.map((question) => (
              <div
                key={question.id}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10 hover:border-blue-500/50 transition-all cursor-pointer"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">
                      {question.user?.full_name?.[0] || 'U'}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-semibold mb-1">
                      {question.title}
                    </h3>
                    <p className="text-gray-300 text-sm line-clamp-2">
                      {question.content}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-gray-400">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <MessageCircle className="w-4 h-4" />
                      <span>{question.answers_count} answers</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{formatTimeAgo(question.created_at)}</span>
                    </div>
                  </div>
                  {question.device && (
                    <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded-lg">
                      {question.device.name}
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
