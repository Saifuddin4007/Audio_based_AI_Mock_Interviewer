interface GeneratingOverlayProps {
  show: boolean;
  end?: boolean;
  questionNo: number;
  totalQuestions?: number;
}

const GeneratingOverlay = ({
  show,
  end = false,
  questionNo,
  totalQuestions = 5,
}: GeneratingOverlayProps) => {
  if (!show && !end) return null;

  const isLastQuestion = questionNo >= totalQuestions;

  let title = "Preparing your next question";
  let subtitle = "The AI interviewer is reviewing your answer...";

  if (end) {
    title = "Ending your interview";
    subtitle = "Saving your answers and preparing your result...";
  } else if (isLastQuestion) {
    title = "Preparing your interview evaluation";
    subtitle = "The AI is evaluating all of your answers...";
  }
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm"
    >
      <div className="mx-4 flex w-full max-w-sm flex-col items-center rounded-2xl bg-white px-8 py-10 text-center shadow-2xl">
        {/* Spinner */}
        <div className="relative mb-6 h-20 w-20">
          {/* Soft pulsing glow */}
          <span className="absolute inset-0 animate-ping rounded-full bg-indigo-400/30" />

          {/* Track */}
          <span className="absolute inset-0 rounded-full border-4 border-indigo-100" />

          {/* Outer spinning arc */}
          <span className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-indigo-600 border-r-purple-500" />

          {/* Inner counter-spinning arc */}
          <span
            className="absolute inset-3 animate-spin rounded-full border-4 border-transparent border-b-pink-500"
            style={{ animationDirection: "reverse", animationDuration: "1.2s" }}
          />

          {/* Center dot */}
          <span className="absolute inset-0 m-auto h-3 w-3 animate-pulse rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
        </div>

        <h3 className="mb-1 text-lg font-semibold text-gray-800">{title}</h3>
        <p className="mb-4 text-sm text-gray-500">{subtitle}</p>

        {/* Bouncing dots */}
        <div className="flex items-center space-x-1.5" aria-hidden="true">
          <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-500 [animation-delay:-0.3s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-purple-500 [animation-delay:-0.15s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-pink-500" />
        </div>
      </div>
    </div>
  );
};

export default GeneratingOverlay;