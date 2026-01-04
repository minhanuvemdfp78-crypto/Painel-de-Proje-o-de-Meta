import React, { useState, useMemo } from 'react';
import { InputControl } from './components/InputControl';
import { StatCard } from './components/StatCard';
import { ProgressBar } from './components/ProgressBar';
import { DiagnosticPanel } from './components/DiagnosticPanel';
import { formatCurrency, formatPercentage } from './utils/formatters';
import { DisplayField } from './components/DisplayField';

const App: React.FC = () => {
  const [goal, setGoal] = useState<number>(50000);
  const [totalBusinessDays, setTotalBusinessDays] = useState<number>(22);
  const [daysPassed, setDaysPassed] = useState<number>(10);
  const [salesAchieved, setSalesAchieved] = useState<number>(20000);

  const calculations = useMemo(() => {
    const safeGoal = goal > 0 ? goal : 1;
    const safeDaysPassed = daysPassed > 0 ? daysPassed : 1;

    const remainingBusinessDays = Math.max(0, totalBusinessDays - daysPassed);
    const safeRemainingBusinessDays = remainingBusinessDays > 0 ? remainingBusinessDays : 1;
    
    const goalAchievedPercent = (salesAchieved / safeGoal) * 100;
    const remainingAmount = Math.max(0, goal - salesAchieved);
    const requiredDailyAverage = remainingAmount / safeRemainingBusinessDays;
    const actualDailyAverage = salesAchieved / safeDaysPassed;
    const projectedRevenue = actualDailyAverage * totalBusinessDays;
    const projectedGoalPercent = (projectedRevenue / safeGoal) * 100;
    const projectedDifference = projectedRevenue - goal;

    return {
      remainingBusinessDays,
      goalAchievedPercent,
      remainingAmount,
      requiredDailyAverage: daysPassed >= totalBusinessDays ? 0 : requiredDailyAverage,
      actualDailyAverage,
      projectedRevenue,
      projectedGoalPercent,
      projectedDifference,
    };
  }, [goal, totalBusinessDays, daysPassed, salesAchieved]);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-slate-900">
            Painel de Projeção de Meta <span className="text-red-600">DIBACENTER</span>
          </h1>
          <p className="text-lg text-slate-600 mt-2">
            Acompanhe e projete suas vendas para garantir o sucesso do mês.
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Coluna de Entradas */}
          <div className="lg:col-span-1 bg-white rounded-xl shadow-lg p-6 space-y-6 h-fit">
            <h2 className="text-2xl font-semibold border-b pb-3 text-slate-800">
              <i className="fas fa-keyboard mr-2 text-indigo-500"></i>
              Insira os Dados
            </h2>
            <InputControl
              label="Meta Mensal de Vendas"
              value={goal}
              onChange={(e) => setGoal(Number(e.target.value))}
              prefix="R$"
              id="goal"
            />
            <InputControl
              label="Total de Dias Úteis no Mês"
              value={totalBusinessDays}
              onChange={(e) => setTotalBusinessDays(Number(e.target.value))}
              id="total-days"
            />
            <InputControl
              label="Dias Úteis Decorridos"
              value={daysPassed}
              onChange={(e) => setDaysPassed(Number(e.target.value))}
              id="days-passed"
            />
            <DisplayField
              label="Dias Úteis Faltantes"
              value={calculations.remainingBusinessDays}
            />
            <InputControl
              label="Valor Total Vendido"
              value={salesAchieved}
              onChange={(e) => setSalesAchieved(Number(e.target.value))}
              prefix="R$"
              id="sales-achieved"
            />
          </div>

          {/* Coluna de Resultados */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold mb-4 text-slate-800">
                <i className="fas fa-chart-line mr-2 text-indigo-500"></i>
                Projeção de Resultado
              </h2>
              <DiagnosticPanel
                projectedPercentage={calculations.projectedGoalPercent}
                projectedDifference={calculations.projectedDifference}
                remainingAmount={calculations.remainingAmount}
              />
              <ProgressBar percentage={calculations.projectedGoalPercent} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              <StatCard 
                title="Projeção de Faturamento" 
                value={formatCurrency(calculations.projectedRevenue)} 
                icon="fa-solid fa-bullseye"
                color="text-indigo-500"
              />
              <StatCard 
                title="Venda Média Diária (Atual)" 
                value={formatCurrency(calculations.actualDailyAverage)} 
                icon="fa-solid fa-chart-simple"
                color="text-blue-500"
              />
              <StatCard 
                title="Venda Média Diária (Necessária)" 
                value={formatCurrency(calculations.requiredDailyAverage)} 
                icon="fa-solid fa-crosshairs"
                color="text-orange-500"
              />
               <StatCard 
                title="% Meta Atingida (Atual)" 
                value={formatPercentage(calculations.goalAchievedPercent)} 
                icon="fa-solid fa-percent"
                color="text-cyan-500"
              />
              <StatCard 
                title="Faltam para a Meta" 
                value={formatCurrency(calculations.remainingAmount)} 
                icon="fa-solid fa-sack-dollar"
                color="text-red-500"
              />
              <StatCard 
                title="Dias Úteis Restantes" 
                value={String(calculations.remainingBusinessDays)} 
                icon="fa-solid fa-calendar-days"
                color="text-green-500"
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;