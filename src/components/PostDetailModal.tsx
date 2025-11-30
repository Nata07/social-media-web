import { useState, useEffect } from 'react';
import { XCircle, Facebook, Instagram, X, Check, AlertCircle, Heart, MessageCircle, Send, Bookmark } from 'lucide-react';

interface Post {
  id: string;
  data: string;
  hora: string;
  diaSemana: string;
  redeSocial: 'facebook' | 'instagram' | 'tiktok' | 'linkedin';
  status: 'em_aprovacao' | 'reprovados' | 'em_ajuste' | 'aprovado';
  imagem: string;
  legenda: string;
  tipo: 'Reels' | 'Post' | 'Story';
  tags: string[];
  acaoData?: string;
  acaoHora?: string;
}

interface PostDetailModalProps {
  posts: Post[];
  initialIndex?: number;
  isOpen: boolean;
  onClose: () => void;
}

const statusConfig = {
  em_aprovacao: { label: 'aguardando aprovação', color: '#5E5FF6', bgColor: '#5E5FF6' },
  reprovados: { label: 'reprovado', color: '#E43434', bgColor: '#E43434' },
  em_ajuste: { label: 'em ajuste', color: '#F0AC28', bgColor: '#F0AC28' },
  aprovado: { label: 'aprovado', color: '#50B421', bgColor: '#50B421' },
};

const socialIcons = {
  facebook: Facebook,
  instagram: Instagram,
  tiktok: Instagram, // Placeholder
  linkedin: Facebook, // Placeholder
};

export const PostDetailModal: React.FC<PostDetailModalProps> = ({
  posts,
  initialIndex = 0,
  isOpen,
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex, isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const handleArrowKeys = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrevious();
      if (e.key === 'ArrowRight') handleNext();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.addEventListener('keydown', handleArrowKeys);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('keydown', handleArrowKeys);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % posts.length);
  };

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + posts.length) % posts.length);
  };

  if (!isOpen || posts.length === 0) return null;

  const currentPost = posts[currentIndex];
  const SocialIcon = socialIcons[currentPost.redeSocial];
  const statusInfo = statusConfig[currentPost.status];

  return (
    <div 
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="flex items-center justify-center gap-[15px] px-4 py-3 hover:opacity-80 transition-opacity mb-8"
        style={{
          width: '131px',
          height: '56px'
        }}
      >
        <XCircle 
          className="flex-shrink-0 text-white" 
          style={{ width: '32px', height: '32px' }}
          strokeWidth={1.5}
        />
        <span 
          className="text-white"
          style={{
            fontFamily: 'Inter',
            fontWeight: 600,
            fontSize: '16px',
            lineHeight: '22px',
            letterSpacing: '-0.01em'
          }}
        >
          Fechar
        </span>
      </button>

      {/* Modal Content */}
      <div 
        className="relative w-full max-w-4xl mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-white rounded-xl overflow-hidden shadow-2xl max-h-[80vh] flex flex-col">
          <div className="grid md:grid-cols-2 gap-0 flex-1 overflow-hidden">
            {/* Left Side - Image Preview */}
            <div className="relative bg-gray-50 flex items-center justify-center min-h-[300px] md:min-h-[500px]">
              <img
                src={currentPost.imagem}
                alt="Post"
                className="w-full h-full object-cover"
              />
              
              {/* Instagram-like overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/50 to-transparent">
                <div className="flex items-center justify-between text-white">
                  <div className="flex items-center gap-4">
                    <button className="hover:opacity-70 transition-opacity">
                      <Heart className="w-6 h-6" />
                    </button>
                    <button className="hover:opacity-70 transition-opacity">
                      <MessageCircle className="w-6 h-6" />
                    </button>
                    <button className="hover:opacity-70 transition-opacity">
                      <Send className="w-6 h-6" />
                    </button>
                  </div>
                  <button className="hover:opacity-70 transition-opacity">
                    <Bookmark className="w-6 h-6" />
                  </button>
                </div>
                {posts.length > 1 && (
                  <div className="flex items-center justify-center gap-1 mt-3">
                    {posts.map((_, index) => (
                      <div
                        key={index}
                        className={`h-1 rounded-full transition-all ${
                          index === currentIndex ? 'w-6 bg-white' : 'w-1 bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right Side - Post Details */}
            <div className="p-4 md:p-6 flex flex-col overflow-y-auto">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span 
                      className="px-3 py-1 rounded-full text-white text-xs font-semibold"
                      style={{ backgroundColor: statusInfo.bgColor }}
                    >
                      {statusInfo.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <span className="font-semibold">{currentPost.data} • {currentPost.diaSemana} - {currentPost.hora}</span>
                    <SocialIcon className="w-5 h-5 text-indigo-600" />
                  </div>
                </div>
              </div>

              {/* Caption */}
              <div className="flex-1 mb-4">
                <div className="flex items-start gap-2 mb-3">
                  <div className="w-5 h-5 flex-shrink-0 mt-0.5">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                      <polyline points="14 2 14 8 20 8"></polyline>
                      <line x1="16" y1="13" x2="8" y2="13"></line>
                      <line x1="16" y1="17" x2="8" y2="17"></line>
                      <polyline points="10 9 9 9 8 9"></polyline>
                    </svg>
                  </div>
                  <h3 className="font-bold text-gray-900">Legenda da publicação:</h3>
                </div>
                <p className="text-sm text-gray-600 whitespace-pre-wrap leading-relaxed">
                  {currentPost.legenda}
                </p>
              </div>

              {/* Type and Tags */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-gray-900">Tipo:</span>
                  <span className="px-3 py-1 bg-gray-100 rounded-lg text-sm font-medium">
                    {currentPost.tipo}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-gray-900">Editorial:</span>
                  <span className="px-3 py-1 bg-gray-100 rounded-lg text-sm font-medium flex items-center gap-1">
                    <span className="w-4 h-4 bg-purple-600 rounded-full flex items-center justify-center text-white text-xs">📢</span>
                    Promocional
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-4 border-t-2 border-gray-100">
                <button className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg text-sm font-medium transition-colors">
                  <X className="w-4 h-4" />
                  Reprovar
                </button>
                <button className="flex items-center gap-2 px-4 py-2 text-yellow-600 hover:bg-yellow-50 rounded-lg text-sm font-medium transition-colors">
                  <AlertCircle className="w-4 h-4" />
                  Solicitar ajustes
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white hover:bg-green-700 rounded-lg text-sm font-medium ml-auto transition-colors">
                  <Check className="w-4 h-4" />
                  Aprovar
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        {posts.length > 1 && (
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={handlePrevious}
              className="px-6 py-3 bg-white hover:bg-gray-50 text-gray-900 rounded-full font-semibold transition-colors"
            >
              Anterior
            </button>
            <div 
              className="px-6 py-3 rounded-full text-white font-bold"
              style={{ backgroundColor: '#5E5FF6' }}
            >
              {currentIndex + 1} de {posts.length}
            </div>
            <button
              onClick={handleNext}
              className="px-6 py-3 bg-white hover:bg-gray-50 text-gray-900 rounded-full font-semibold transition-colors"
            >
              Próximo
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
