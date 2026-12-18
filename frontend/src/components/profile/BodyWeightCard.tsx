import { useEffect, useState } from 'react';
import { Scale } from 'lucide-react';
import { useAppSelector } from '@/store/hooks';
import { getSettings, updateWeight } from '@/services/userSettingsService';

const BodyWeightCard = () => {
  const token = useAppSelector((state) => state.auth.token);

  const [weightSet, setWeightSet] = useState(false);
  const [input, setInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;

    let cancelled = false;

    async function load() {
      try {
        const settings = await getSettings();
        if (cancelled) return;
        setWeightSet(settings.weightSet);
        setInput(settings.weightSet ? String(settings.weightKg) : '');
      } catch {
        if (!cancelled) setError('Could not load your weight.');
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [token]);

  const handleSave = async () => {
    const value = Number(input);
    if (!(value >= 20 && value <= 300)) {
      setError('Enter a weight between 20 and 300 kg.');
      return;
    }

    setSaving(true);
    setError(null);
    setSaved(false);
    try {
      await updateWeight(value);
      setWeightSet(true);
      setSaved(true);
    } catch {
      setError('Could not save your weight.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="glass-card rounded-3xl p-5">
      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#89C2D9]/20">
          <Scale size={20} className="text-[#89C2D9]" strokeWidth={1.5} />
        </div>
        <div>
          <h2 className="text-base font-semibold text-[#2B2D42]">Body weight</h2>
          <p className="text-xs text-[#6C757D]">
            {weightSet
              ? 'Used to estimate the calories you burn.'
              : 'Using a default of 70 kg until you set yours.'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="number"
          inputMode="decimal"
          step="0.1"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setSaved(false);
          }}
          placeholder="e.g. 72"
          className="w-full rounded-2xl border border-white/60 bg-white/50 px-4 py-3 text-base text-[#2B2D42] outline-none"
        />
        <span className="text-sm text-[#6C757D]">kg</span>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving || !input}
          className="rounded-2xl bg-gradient-to-br from-[#A0E8AF] to-[#89C2D9] px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save'}
        </button>
      </div>

      {error && <p role="alert" className="mt-2 text-xs text-red-500">{error}</p>}
      {saved && <p className="mt-2 text-xs text-[#52B788]">Weight updated.</p>}
    </section>
  );
};

export default BodyWeightCard;