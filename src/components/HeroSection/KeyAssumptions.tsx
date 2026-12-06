import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useApp } from "../../contexts";
import { formatCurrency, formatPercentage } from "../../lib/inputUtils";
import { getInvestmentReturnRate } from "../../contexts/AppContext";

// Locale labels end with a colon ("Home value:" / "首付比例："); the label/value layout doesn't need it
const stripColon = (label: string) => label.replace(/[:：]\s*$/, "");

function Item({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-1">
      <dt className="flex items-baseline gap-2 text-dark-500">
        <i className={`fas ${icon} w-4 text-center text-xs`} aria-hidden="true"></i>
        {stripColon(label)}
      </dt>
      <dd className="font-medium text-dark-800 tabular-nums">{value}</dd>
    </div>
  );
}

export default function KeyAssumptions() {
  const { t } = useTranslation();
  const { state } = useApp();
  const { buyInputs, rentInputs } = state;
  const [isExpanded, setIsExpanded] = useState(false);

  const investmentReturn = getInvestmentReturnRate(rentInputs);

  // Set initial expanded state based on screen size
  useEffect(() => {
    const checkScreenSize = () => {
      setIsExpanded(window.innerWidth >= 1024); // lg breakpoint
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  return (
    <div className="text-sm rounded-xl bg-dark-50 px-4 py-3">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        aria-expanded={isExpanded}
        className={`flex items-center justify-between w-full text-xs font-semibold uppercase tracking-wider text-dark-500 text-left hover:text-dark-700 transition-colors ${
          isExpanded ? "mb-2" : ""
        }`}
      >
        <span>{t("hero.assumptions.title")}</span>
        <i className={`fas fa-chevron-down text-[10px] transform transition-transform ${isExpanded ? "rotate-180" : ""}`}></i>
      </button>
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 gap-x-8 overflow-hidden transition-all duration-300 ${
          isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <dl>
          <Item icon="fa-home text-primary-500" label={t("hero.assumptions.homeValue")} value={formatCurrency(buyInputs.propertyPrice)} />
          <Item icon="fa-coins text-primary-500" label={t("hero.assumptions.downPayment")} value={formatPercentage(buyInputs.downPaymentPercentage)} />
          <Item
            icon="fa-arrow-trend-up text-primary-500"
            label={t("hero.assumptions.homeAppreciation")}
            value={`${formatPercentage(buyInputs.homeAppreciationCagr)}/yr`}
          />
        </dl>
        <dl>
          <Item
            icon="fa-building text-secondary-500"
            label={t("hero.assumptions.currentRent")}
            value={`${formatCurrency(rentInputs.currentMonthlyRentAmount)}/mo`}
          />
          <Item icon="fa-chart-line text-secondary-500" label={t("hero.assumptions.investmentReturns")} value={`${formatPercentage(investmentReturn)}/yr`} />
          <Item
            icon="fa-arrow-trend-up text-secondary-500"
            label={t("hero.assumptions.rentIncrease")}
            value={`${formatPercentage(rentInputs.rentGrowthRateAnnual)}/yr`}
          />
        </dl>
      </div>
    </div>
  );
}
