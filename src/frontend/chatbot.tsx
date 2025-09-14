import React, { createContext, useContext, useReducer, useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Plus, Sparkles } from 'lucide-react';

// Types
interface Message {
  id: string;
  content: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
}

interface ChatState {
  messages: Message[];
  isNewChat: boolean;
}

type ChatAction =
  | { type: 'SEND_MESSAGE'; payload: { content: string } }
  | { type: 'ADD_ASSISTANT_REPLY'; payload: { content: string } }
  | { type: 'START_NEW_CHAT' };

// Chat Reducer
const chatReducer = (state: ChatState, action: ChatAction): ChatState => {
  switch (action.type) {
    case 'SEND_MESSAGE':
      return {
        ...state,
        isNewChat: false,
        messages: [
          ...state.messages,
          {
            id: Date.now().toString(),
            content: action.payload.content,
            sender: 'user',
            timestamp: new Date(),
          },
        ],
      };
    case 'ADD_ASSISTANT_REPLY':
      return {
        ...state,
        messages: [
          ...state.messages,
          {
            id: Date.now().toString() + '_assistant',
            content: action.payload.content,
            sender: 'assistant',
            timestamp: new Date(),
          },
        ],
      };
    case 'START_NEW_CHAT':
      return {
        messages: [],
        isNewChat: true,
      };
    default:
      return state;
  }
};

// Context
const ChatContext = createContext<{
  state: ChatState;
  dispatch: React.Dispatch<ChatAction>;
} | null>(null);

const useChatContext = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChatContext must be used within ChatProvider');
  }
  return context;
};

// Assistant responses (mock data)
const assistantResponses = [
  "Hello! I'm here to help you. What would you like to know?",
  "That's an interesting question! Let me think about that...",
  "I understand what you're asking. Here's what I think:",
  "Thanks for sharing that with me. How can I assist you further?",
  "That's a great point! Let me provide some insights on that.",
  "I'm glad you asked! Here's my perspective:",
  "Interesting! I'd be happy to help you with that.",
  "I see what you mean. Let me break that down for you:",
  "Great question! Here's what I can tell you about that:",
  "I'd be happy to help explain that concept for you."
];

// Components
const NewChatScreen: React.FC = () => {
  const { dispatch } = useChatContext();
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const suggestedPrompts = [
    "How can I improve my productivity?",
    "Explain quantum computing simply",
    "What are the latest web development trends?",
    "Help me plan a vacation itinerary"
  ];

  const handleSendMessage = async (content: string = message) => {
    if (content.trim()) {
      setIsLoading(true);
      dispatch({ type: 'SEND_MESSAGE', payload: { content: content.trim() } });
      setMessage('');
      
      // Simulate assistant response with delay
      setTimeout(() => {
        const randomResponse = assistantResponses[Math.floor(Math.random() * assistantResponses.length)];
        dispatch({ type: 'ADD_ASSISTANT_REPLY', payload: { content: randomResponse } });
        setIsLoading(false);
      }, 800 + Math.random() * 1200);
    }
  };

  const handlePromptClick = (prompt: string) => {
    handleSendMessage(prompt);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
        const scrollHeight = textareaRef.current.scrollHeight;
        const maxHeight = 128; 
        textareaRef.current.style.height = `${Math.min(scrollHeight, maxHeight)}px`;
    }
  }, [message]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full mb-6 border border-white/20">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            How can I help you today?
          </h1>
          
          <p className="text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            Start a conversation or try one of the suggestions below to get started
          </p>
        </div>

        {/* Suggested Prompts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8 max-w-2xl mx-auto">
          {suggestedPrompts.map((prompt, index) => (
            <button
              key={index}
              onClick={() => handlePromptClick(prompt)}
              className="text-left p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-200 text-white hover:scale-105 transform"
              disabled={isLoading}
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-white/60 rounded-full"></div>
                <span className="text-sm font-medium">{prompt}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Input Section */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden">
            <div className="flex items-end gap-3 p-4">
              <div className="flex-1">
                <textarea
                  ref={textareaRef}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message here..."
                  className="w-full resize-none bg-transparent placeholder-gray-500 text-gray-900 text-base leading-6 focus:outline-none min-h-[20px] max-h-32"
                  rows={1}
                  disabled={isLoading}
                />
              </div>
              
              <button
                onClick={() => handleSendMessage()}
                disabled={!message.trim() || isLoading}
                className={`p-3 rounded-xl transition-all duration-200 ${
                  !message.trim() || isLoading
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                    : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95'
                }`}
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ChatScreen: React.FC = () => {
  const { state, dispatch } = useChatContext();
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [state.messages]);
  
  useEffect(() => {
    if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
        const scrollHeight = textareaRef.current.scrollHeight;
        const maxHeight = 128;
        textareaRef.current.style.height = `${Math.min(scrollHeight, maxHeight)}px`;
    }
  }, [message]);

  const handleSendMessage = async () => {
    if (message.trim()) {
      setIsLoading(true);
      dispatch({ type: 'SEND_MESSAGE', payload: { content: message.trim() } });
      setMessage('');
      
      // Simulate assistant response
      setTimeout(() => {
        const randomResponse = assistantResponses[Math.floor(Math.random() * assistantResponses.length)];
        dispatch({ type: 'ADD_ASSISTANT_REPLY', payload: { content: randomResponse } });
        setIsLoading(false);
      }, 800 + Math.random() * 1200);
    }
  };

  const handleNewChat = () => {
    dispatch({ type: 'START_NEW_CHAT' });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 shadow-sm">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-gray-900">AI Assistant</h1>
              <p className="text-sm text-gray-500">Always here to help</p>
            </div>
          </div>
          
          <button
            onClick={handleNewChat}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New Chat</span>
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="space-y-6">
            {state.messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                {/* Avatar */}
                <div className="flex-shrink-0">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    msg.sender === 'user' 
                      ? 'bg-gray-600' 
                      : 'bg-blue-600'
                  }`}>
                    {msg.sender === 'user' ? (
                      <User className="w-5 h-5 text-white" />
                    ) : (
                      <Bot className="w-5 h-5 text-white" />
                    )}
                  </div>
                </div>

                {/* Message */}
                <div className={`max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl ${
                  msg.sender === 'user' ? 'text-right' : 'text-left'
                }`}>
                  <div className={`inline-block p-3 rounded-2xl shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-tr-sm'
                      : 'bg-white text-gray-900 rounded-tl-sm border border-gray-200'
                  }`}>
                    <p className="text-sm leading-6 whitespace-pre-wrap break-words">
                      {msg.content}
                    </p>
                  </div>
                  <p className={`text-xs text-gray-500 mt-1 ${
                    msg.sender === 'user' ? 'text-right' : 'text-left'
                  }`}>
                    {formatTime(msg.timestamp)}
                  </p>
                </div>
              </div>
            ))}
            
            {/* Loading indicator */}
            {isLoading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="bg-white rounded-2xl rounded-tl-sm p-3 border border-gray-200">
                  <div className="flex gap-1.5 items-center">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200 bg-white">
        <div className="max-w-4xl mx-auto p-4">
          <div className="flex items-end gap-3 bg-gray-50 rounded-2xl p-3 border border-gray-200 focus-within:border-blue-300 focus-within:ring-1 focus-within:ring-blue-300">
            <div className="flex-1">
              <textarea
                ref={textareaRef}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="w-full resize-none bg-transparent placeholder-gray-500 text-gray-900 text-sm leading-6 focus:outline-none min-h-[20px] max-h-32"
                rows={1}
                disabled={isLoading}
              />
            </div>
            
            <button
              onClick={handleSendMessage}
              disabled={!message.trim() || isLoading}
              className={`p-2 rounded-xl transition-all duration-200 ${
                !message.trim() || isLoading
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                  : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95'
              }`}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <Send className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App Component
const App: React.FC = () => {
  const initialState: ChatState = {
    messages: [],
    isNewChat: true,
  };

  const [state, dispatch] = useReducer(chatReducer, initialState);

  return (
    <ChatContext.Provider value={{ state, dispatch }}>
      {state.isNewChat ? <NewChatScreen /> : <ChatScreen />}
    </ChatContext.Provider>
  );
};

export default App;
