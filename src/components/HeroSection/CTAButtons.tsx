import { useTranslation } from "react-i18next";
import { ShareButton } from '../ShareButton';

export default function CTAButtons() {
  const { t } = useTranslation();

  const scrollToInputs = () => {
    // Scroll to the input panel smoothly
    const inputPanel = document.querySelector('[data-testid="input-panel"]') ||
      document.querySelector('.w-full.md\\:w-1\\/3'); // Fallback selector
    if (inputPanel) {
      inputPanel.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3 mt-8 pt-6 border-t border-dark-100">
      <button
        onClick={scrollToInputs}
        className="flex-1 py-3 px-4 bg-dark-900 hover:bg-dark-800 active:bg-dark-950 text-white font-medium rounded-xl transition flex items-center justify-center focus:outline-none"
      >
        <i className="fas fa-sliders-h mr-2"></i> {t('hero.cta.editInputs')}
      </button>
      <ShareButton
        variant="primary"
        size="lg"
        className="flex-1 py-3 px-4 bg-white hover:bg-dark-50 text-dark-800 font-medium rounded-xl ring-1 ring-inset ring-dark-200 transition"
      />
    </div>
  );
}