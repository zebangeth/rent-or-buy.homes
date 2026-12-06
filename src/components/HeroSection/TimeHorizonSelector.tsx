import { useTranslation } from "react-i18next";
import { useApp } from "../../contexts";

interface TimeHorizonOption {
  years: number;
  key: string;
}

export default function TimeHorizonSelector() {
  const { t } = useTranslation();
  const { state, dispatch } = useApp();
  const currentYears = state.appSettings.projectionYears;

  const TIME_HORIZON_OPTIONS: TimeHorizonOption[] = [
    { years: 10, key: "10" },
    { years: 15, key: "15" },
    { years: 20, key: "20" },
    { years: 30, key: "30" }
  ];

  const handleYearChange = (years: number) => {
    dispatch({ type: "SET_PROJECTION_YEARS", years });
  };

  return (
    <div className="mb-6">
      <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3">
        <span className="text-sm font-medium text-dark-500">{t('hero.timeHorizon.label')}</span>
        <div className="flex bg-dark-100 rounded-lg p-1" role="group" aria-label={t('hero.timeHorizon.label')}>
          {TIME_HORIZON_OPTIONS.map(({ years, key }) => (
            <button
              key={years}
              onClick={() => handleYearChange(years)}
              aria-pressed={currentYears === years}
              className={`px-2.5 sm:px-3 py-1 text-sm font-medium whitespace-nowrap rounded-md transition focus:outline-none ${
                currentYears === years
                  ? "bg-dark-900 text-white shadow-sm"
                  : "text-dark-600 hover:bg-dark-200 active:bg-dark-300"
              }`}
            >
              {t(`hero.timeHorizon.options.${key}`)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}