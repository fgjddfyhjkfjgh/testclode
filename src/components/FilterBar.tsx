'use client';

interface FilterBarProps {
  province: string;
  sort: string;
  onProvinceChange: (province: string) => void;
  onSortChange: (sort: string) => void;
}

const PROVINCES = [
  'Toutes',
  'Brabant wallon',
  'Hainaut',
  'Liège',
  'Luxembourg',
  'Namur',
];

export default function FilterBar({
  province,
  sort,
  onProvinceChange,
  onSortChange,
}: FilterBarProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="province" className="block text-sm font-medium text-slate-700 mb-2">
            Province
          </label>
          <select
            id="province"
            value={province}
            onChange={(e) => onProvinceChange(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {PROVINCES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sort" className="block text-sm font-medium text-slate-700 mb-2">
            Trier par
          </label>
          <div className="flex space-x-2">
            <button
              onClick={() => onSortChange('potentiel')}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                sort === 'potentiel'
                  ? 'bg-primary text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Potentiel
            </button>
            <button
              onClick={() => onSortChange('nom')}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                sort === 'nom'
                  ? 'bg-primary text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Nom
            </button>
            <button
              onClick={() => onSortChange('volume')}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                sort === 'volume'
                  ? 'bg-primary text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Volume
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
