import { useState } from 'react';
import { Calculator } from 'lucide-react';

const LAND_GRADES = [
  { grade: '1/1', price: 60688.53 },
  { grade: '1/2', price: 58080.69 },
  { grade: '1/3', price: 55472.85 },
  { grade: '1/4', price: 52865.01 },
  { grade: '1/5', price: 50257.17 },
  { grade: '2/1', price: 47649.33 },
  { grade: '2/2', price: 45041.49 },
  { grade: '2/3', price: 42433.65 },
  { grade: '2/4', price: 39825.81 },
  { grade: '2/5', price: 37217.97 },
  { grade: '3/1', price: 34610.13 },
  { grade: '3/2', price: 32002.29 },
  { grade: '3/3', price: 29394.45 },
  { grade: '3/4', price: 26786.61 },
  { grade: '3/5', price: 24178.77 },
  { grade: '4/1', price: 21570.93 },
  { grade: '4/2', price: 18963.09 },
  { grade: '4/3', price: 16355.25 },
];

function App() {
  const [plotArea, setPlotArea] = useState<string>('');
  const [selectedGrade, setSelectedGrade] = useState<string>('');
  const [result, setResult] = useState<number | null>(null);

  const handleCalculate = () => {
    const area = parseFloat(plotArea);
    if (isNaN(area) || area <= 0) {
      alert('Please enter a valid plot area');
      return;
    }

    if (!selectedGrade) {
      alert('Please select a grade');
      return;
    }

    const gradeData = LAND_GRADES.find(g => g.grade === selectedGrade);
    if (gradeData) {
      const calculation = (area * 0.01) * gradeData.price;
      setResult(calculation);
    }
  };

  const handleReset = () => {
    setPlotArea('');
    setSelectedGrade('');
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-slate-700 to-slate-900 px-8 py-6">
            <div className="flex items-center gap-3">
              <Calculator className="w-8 h-8 text-white" />
              <h1 className="text-2xl font-bold text-white">የአገልግሎት ለውጥ 1% ቅድመ ክፍያ</h1>
            </div>
            <p className="text-slate-200 mt-2 text-sm">Calculate land price based on plot area and grade</p>
          </div>

          <div className="p-8 space-y-6">
            <div>
              <label htmlFor="plotArea" className="block text-sm font-semibold text-slate-700 mb-2">
                Plot Area (sq. units)
              </label>
              <input
                id="plotArea"
                type="number"
                value={plotArea}
                onChange={(e) => setPlotArea(e.target.value)}
                placeholder="Enter plot area"
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition-all"
                min="0"
                step="0.01"
              />
            </div>

            <div>
              <label htmlFor="grade" className="block text-sm font-semibold text-slate-700 mb-2">
                Land Grade /የቦታ ደረጃ/
              </label>
              <select
                id="grade"
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value)}
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-slate-500 outline-none transition-all bg-white"
              >
                <option value="">Select a grade</option>
                {LAND_GRADES.map((item) => (
                  <option key={item.grade} value={item.grade}>
                    Grade {item.grade} - Birr {item.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={handleCalculate}
                className="flex-1 bg-slate-700 hover:bg-slate-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
              >
                Calculate /አስላ/
              </button>
              <button
                onClick={handleReset}
                className="px-6 py-3 border-2 border-slate-300 hover:border-slate-400 text-slate-700 font-semibold rounded-lg transition-colors duration-200"
              >
                Reset
              </button>
            </div>

            {result !== null && (
              <div className="mt-6 p-6 bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-200 rounded-lg">
                <h2 className="text-sm font-semibold text-emerald-800 mb-2">Calculation Result</h2>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Plot Area:</span>
                    <span className="font-semibold text-slate-900">{parseFloat(plotArea).toLocaleString()} sq. units</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Selected Grade:</span>
                    <span className="font-semibold text-slate-900">{selectedGrade}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Grade Price:</span>
                    <span className="font-semibold text-slate-900">
                      Birr {LAND_GRADES.find(g => g.grade === selectedGrade)?.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Formula:</span>
                    <span className="font-medium text-slate-700">1% × Plot Area × Price</span>
                  </div>
                  <div className="pt-3 mt-3 border-t-2 border-emerald-200">
                    <div className="flex justify-between items-center">
                      <span className="text-base font-bold text-emerald-900">Total Price:</span>
                      <span className="text-2xl font-bold text-emerald-700">
                        Birr {result.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Grade Price List</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {LAND_GRADES.map((item) => (
              <div
                key={item.grade}
                className="p-3 bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors"
              >
                <div className="text-sm font-bold text-slate-700">Grade {item.grade}</div>
                <div className="text-xs text-slate-600 mt-1">
                  Birr {item.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
