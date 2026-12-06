import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { useApp } from "../../contexts";
import { useCalculations } from "../../hooks/useCalculations";
import { formatCurrency } from "../../lib/inputUtils";

interface ScenarioCardProps {
  title: string;
  netWorth: string;
  caption: string;
  children: ReactNode;
  iconClass: string;
  isWinner: boolean;
  aheadLabel: string;
  winnerClass: string;
}

function ScenarioCard({ title, netWorth, caption, children, iconClass, isWinner, aheadLabel, winnerClass }: ScenarioCardProps) {
  return (
    <div
      className={`rounded-xl bg-white p-5 ring-1 transition-shadow ${
        isWinner ? `${winnerClass} shadow-sm` : "ring-dark-200/70"
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold text-dark-700">
          <i className={`fas ${iconClass}`} aria-hidden="true"></i>
          {title}
        </div>
        {isWinner && (
          <span className="rounded-full bg-dark-900 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
            {aheadLabel}
          </span>
        )}
      </div>

      <div className="mt-3 text-3xl font-bold tracking-tight text-dark-900 tabular-nums">{netWorth}</div>
      <div className="mt-0.5 text-xs text-dark-500">{caption}</div>

      <div className="mt-4 space-y-1.5 border-t border-dark-100 pt-3 text-sm leading-relaxed text-dark-600">
        {children}
      </div>
    </div>
  );
}

export default function NetAssetValueCards() {
  const { t, i18n } = useTranslation();
  const { state } = useApp();
  const { appSettings } = state;
  const calculations = useCalculations();

  const targetResult = calculations.getResultsForYear(appSettings.projectionYears);
  const comparison = calculations.getNetWorthComparison(appSettings.projectionYears, state.appSettings.showCashOut);
  const buyWins = comparison.buy > comparison.rent;

  // Chinese uses 万 (10,000) as the unit
  const fmt = (amount: number) => (i18n.language === "zh" ? `${(amount / 10000).toFixed(0)}万` : formatCurrency(amount));

  const caption = `${t("hero.netWorth.netWorthIn")} ${appSettings.projectionYears} ${t("hero.netWorth.years")}`;

  const sidePortfolio = targetResult?.buy.additionalInvestmentPortfolio ?? 0;
  const num = (amount: number, color: string) => (
    <span className={`font-semibold tabular-nums ${color}`}>{fmt(amount)}</span>
  );

  return (
    <>
      <ScenarioCard
        title={t("hero.netWorth.buyTitle")}
        netWorth={fmt(comparison.buy)}
        caption={caption}
        iconClass="fa-home text-primary-500"
        isWinner={buyWins}
        winnerClass="ring-primary-300"
        aheadLabel={t("hero.netWorth.ahead")}
      >
        <p>
          {t("hero.netWorth.buyExplanation.youOwn")} {num(targetResult?.buy.propertyValue ?? 0, "text-primary-700")}{" "}
          {t("hero.netWorth.buyExplanation.homeAndOwe")}{" "}
          {num(targetResult?.buy.remainingMortgageBalance ?? 0, "text-red-600")}{" "}
          {t("hero.netWorth.buyExplanation.onMortgage")}
        </p>
        {sidePortfolio > 0 && (
          <p>
            {t("hero.netWorth.buyExplanation.alsoInvested")}{" "}
            {num(targetResult?.buy.additionalInvestmentCostBasis ?? 0, "text-primary-700")}{" "}
            {t("hero.netWorth.buyExplanation.nowWorth")} {num(sidePortfolio, "text-primary-700")}
          </p>
        )}
      </ScenarioCard>
      <ScenarioCard
        title={t("hero.netWorth.rentTitle")}
        netWorth={fmt(comparison.rent)}
        caption={caption}
        iconClass="fa-chart-line text-secondary-500"
        isWinner={!buyWins}
        winnerClass="ring-secondary-300"
        aheadLabel={t("hero.netWorth.ahead")}
      >
        <p>
          {t("hero.netWorth.rentExplanation.youInvested")}{" "}
          {num(targetResult?.rent.totalCashInvestedSoFar ?? 0, "text-secondary-700")}{" "}
          {t("hero.netWorth.rentExplanation.nowWorth")}{" "}
          {num(targetResult?.rent.portfolioValueEndOfYear ?? 0, "text-secondary-700")}
        </p>
      </ScenarioCard>
    </>
  );
}
