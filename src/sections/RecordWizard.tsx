import { useEffect, useRef, useState, useMemo, Fragment } from 'react';
import { Check, ChevronRight, ChevronLeft } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

// ─── Types ───────────────────────────────────────────────
interface FormData {
  childName: string;
  birthDate: string;
  gender: 'male' | 'female' | '';
  parentName: string;
  phone: string;
  email: string;
}

interface Group {
  id: number;
  name: string;
  ageRange: string;
  level: string;
  trainer: string;
  schedule: string;
  spots: number;
  totalSpots: number;
}

interface TimeSlot {
  time: string;
  mon: 'free' | 'limited' | 'closed';
  tue: 'free' | 'limited' | 'closed';
  wed: 'free' | 'limited' | 'closed';
  thu: 'free' | 'limited' | 'closed';
  fri: 'free' | 'limited' | 'closed';
}

// ─── Data ────────────────────────────────────────────────
const groupsData: Group[] = [
  { id: 1, name: 'Обучение плаванию', ageRange: '3-5', level: 'Начальный', trainer: 'Ковалева А.С.', schedule: 'Пн/Ср/Пт 10:00', spots: 8, totalSpots: 12 },
  { id: 2, name: 'Спортивное плавание', ageRange: '6-8', level: 'Начальный', trainer: 'Иванов П.П.', schedule: 'Пн/Ср/Пт 16:00', spots: 5, totalSpots: 15 },
  { id: 3, name: 'Спортивное плавание', ageRange: '9-12', level: 'Средний', trainer: 'Петрова М.А.', schedule: 'Вт/Чт/Сб 17:00', spots: 2, totalSpots: 12 },
  { id: 4, name: 'Спортивное плавание', ageRange: '13-16', level: 'Продвинутый', trainer: 'Сидоров В.Н.', schedule: 'Пн-Сб 7:00', spots: 10, totalSpots: 20 },
  { id: 5, name: 'Водное поло', ageRange: '6-10', level: 'Начальный', trainer: 'Кузнецов Д.И.', schedule: 'Вт/Чт 18:00', spots: 6, totalSpots: 10 },
  { id: 6, name: 'Гребля', ageRange: '9-14', level: 'Начальный', trainer: 'Морозов А.Р.', schedule: 'Пн/Ср/Пт 15:00', spots: 4, totalSpots: 8 },
];

const timeSlotsData: TimeSlot[] = [
  { time: '10:00', mon: 'free', tue: 'closed', wed: 'free', thu: 'closed', fri: 'free' },
  { time: '11:00', mon: 'free', tue: 'free', wed: 'free', thu: 'free', fri: 'closed' },
  { time: '12:00', mon: 'free', tue: 'free', wed: 'closed', thu: 'free', fri: 'free' },
  { time: '16:00', mon: 'limited', tue: 'closed', wed: 'limited', thu: 'closed', fri: 'limited' },
  { time: '17:00', mon: 'closed', tue: 'limited', wed: 'closed', thu: 'limited', fri: 'closed' },
  { time: '18:00', mon: 'closed', tue: 'limited', wed: 'closed', thu: 'limited', fri: 'closed' },
];

const dayLabels: Record<string, string> = {
  mon: 'Понедельник',
  tue: 'Вторник',
  wed: 'Среда',
  thu: 'Четверг',
  fri: 'Пятница',
};

const dayShortLabels = ['', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт'];

// ─── Helpers ─────────────────────────────────────────────
function getSpotColor(spots: number, total: number): string {
  const ratio = spots / total;
  if (ratio <= 0.2) return '#E84C3D';
  if (ratio <= 0.5) return '#FF9800';
  return '#27AE60';
}

function getSpotBgColor(spots: number, total: number): string {
  const ratio = spots / total;
  if (ratio <= 0.2) return '#FFEBEE';
  if (ratio <= 0.5) return '#FFF3E0';
  return '#E8F5E9';
}

function getSlotStyle(status: 'free' | 'limited' | 'closed') {
  if (status === 'free') return { bg: 'bg-[#E8F5E9]', text: 'text-[#27AE60]', label: 'Свободно' };
  if (status === 'limited') return { bg: 'bg-[#FFF3E0]', text: 'text-[#FF9800]', label: 'Ограниченно' };
  return { bg: 'bg-[#F5F5F5]', text: 'text-[#94A3B8]', label: '—' };
}

// ─── Stepper Component ───────────────────────────────────
function Stepper({ currentStep }: { currentStep: number }) {
  const steps = [
    { num: 1, label: 'Данные' },
    { num: 2, label: 'Группа' },
    { num: 3, label: 'Время' },
    { num: 4, label: 'Подтверждение' },
  ];

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-4 mb-10">
      {steps.map((step, i) => {
        const isCompleted = currentStep > step.num;
        const isCurrent = currentStep === step.num;
        const isPending = currentStep < step.num;

        return (
          <div key={step.num} className="flex items-center gap-2 sm:gap-4">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300',
                  isCompleted && 'bg-[#005F8C] text-white',
                  isCurrent && 'border-[3px] border-[#005F8C] text-[#005F8C] bg-white',
                  isPending && 'bg-[#E2E8F0] text-[#64748B]'
                )}
              >
                {isCompleted ? <Check size={16} strokeWidth={3} /> : step.num}
              </div>
              <span
                className={cn(
                  'text-[10px] sm:text-xs font-semibold transition-colors',
                  isCompleted || isCurrent ? 'text-[#005F8C]' : 'text-[#64748B]'
                )}
              >
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={cn(
                  'w-6 sm:w-12 h-[2px] rounded-full transition-colors duration-300 mb-5',
                  isCompleted ? 'bg-[#005F8C]' : 'bg-[#E2E8F0]'
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────
export default function RecordWizard() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  // Wizard state
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    childName: '',
    birthDate: '',
    gender: '',
    parentName: '',
    phone: '',
    email: '',
  });
  const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<{ day: string; time: string } | null>(null);
  const [ageFilter, setAgeFilter] = useState('all');
  const [levelFilter, setLevelFilter] = useState('all');
  const [agreePersonal, setAgreePersonal] = useState(false);
  const [agreeRules, setAgreeRules] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [requestNumber, setRequestNumber] = useState('');

  // Validation
  const isStep1Valid = useMemo(() => {
    return (
      formData.childName.trim().length > 0 &&
      formData.birthDate.length > 0 &&
      formData.gender !== '' &&
      formData.parentName.trim().length > 0 &&
      formData.phone.trim().length > 0
    );
  }, [formData]);

  const isStep2Valid = selectedGroupId !== null;
  const isStep3Valid = selectedSlot !== null;
  const isStep4Valid = agreePersonal;

  // Intersection observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Filtered groups
  const filteredGroups = useMemo(() => {
    return groupsData.filter((g) => {
      const ageMatch = ageFilter === 'all' || g.ageRange === ageFilter;
      const levelMatch = levelFilter === 'all' || g.level === levelFilter;
      return ageMatch && levelMatch;
    });
  }, [ageFilter, levelFilter]);

  // Handlers
  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step === 1 && !isStep1Valid) return;
    if (step === 2 && !isStep2Valid) return;
    if (step === 3 && !isStep3Valid) return;
    if (step < 4) setStep((s) => s + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep((s) => s - 1);
  };

  const handleSubmit = () => {
    if (!isStep4Valid) return;
    setRequestNumber(String(Math.floor(10000 + Math.random() * 90000)));
    setSubmitted(true);
  };

  const handleReset = () => {
    setStep(1);
    setFormData({ childName: '', birthDate: '', gender: '', parentName: '', phone: '', email: '' });
    setSelectedGroupId(null);
    setSelectedSlot(null);
    setAgeFilter('all');
    setLevelFilter('all');
    setAgreePersonal(false);
    setAgreeRules(false);
    setSubmitted(false);
    setRequestNumber('');
  };

  const selectedGroup = groupsData.find((g) => g.id === selectedGroupId);

  // ─── Render ────────────────────────────────────────────
  return (
    <section
      id="zapis"
      ref={sectionRef}
      className="relative py-20 lg:py-28 overflow-hidden"
    >
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[rgba(0,188,212,0.06)] via-[rgba(255,217,61,0.06)] to-[rgba(78,205,196,0.06)]" />

      <div className="relative max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <h2
            className="font-display font-extrabold mb-4"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', lineHeight: 1.2 }}
          >
            <span className="text-[#005F8C]">Запишитесь</span>{' '}
            <span className="text-[#1E293B]">онлайн</span>
          </h2>
          <p className="font-body text-lg text-[#64748B] max-w-[520px] mx-auto">
            Заполните форму за 4 шага и мы свяжемся с вами в течение часа
          </p>
        </div>

        {/* Wizard Card */}
        <div
          className={`bg-white rounded-[20px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 sm:p-10 transition-all duration-700 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {submitted ? (
            /* ─── Success Screen ─── */
            <div className="text-center py-10">
              <div className="w-20 h-20 rounded-full bg-[#E8F5E9] flex items-center justify-center mx-auto mb-6">
                <Check size={40} className="text-[#27AE60]" strokeWidth={3} />
              </div>
              <h3 className="font-display font-bold text-2xl text-[#1E293B] mb-3">
                Заявка №{requestNumber} успешно создана!
              </h3>
              <p className="font-body text-[#64748B] text-base max-w-[420px] mx-auto mb-8">
                Администратор свяжется с вами в течение 1 часа для подтверждения записи.
              </p>
              <button
                onClick={handleReset}
                className="font-display font-bold text-sm bg-gradient-to-r from-[#F39C12] to-[#E87E25] text-[#1E293B] px-8 py-3.5 rounded-[16px] hover:scale-105 transition-all duration-250 shadow-[0_4px_12px_rgba(255,217,61,0.3)]"
              >
                Записать еще одного ребенка
              </button>
            </div>
          ) : (
            <>
              <Stepper currentStep={step} />

              {/* ═══════════════════════════════════════════
                  STEP 1: Child Data
              ═══════════════════════════════════════════ */}
              {step === 1 && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                  <h3 className="font-display font-bold text-xl text-[#1E293B] mb-6">
                    Данные ребенка
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Child Name */}
                    <div className="space-y-2">
                      <Label className="font-body text-sm text-[#1E293B]">
                        ФИО ребенка <span className="text-[#E84C3D]">*</span>
                      </Label>
                      <Input
                        type="text"
                        placeholder="Иванов Иван Иванович"
                        value={formData.childName}
                        onChange={(e) => handleInputChange('childName', e.target.value)}
                        className="rounded-[12px] border-[#E2E8F0] focus:border-[#005F8C] focus:ring-[#005F8C]/20 h-11 font-body"
                      />
                    </div>

                    {/* Birth Date */}
                    <div className="space-y-2">
                      <Label className="font-body text-sm text-[#1E293B]">
                        Дата рождения <span className="text-[#E84C3D]">*</span>
                      </Label>
                      <Input
                        type="date"
                        min="2010-01-01"
                        max="2023-12-31"
                        value={formData.birthDate}
                        onChange={(e) => handleInputChange('birthDate', e.target.value)}
                        className="rounded-[12px] border-[#E2E8F0] focus:border-[#005F8C] focus:ring-[#005F8C]/20 h-11 font-body"
                      />
                    </div>

                    {/* Gender */}
                    <div className="space-y-2">
                      <Label className="font-body text-sm text-[#1E293B]">
                        Пол <span className="text-[#E84C3D]">*</span>
                      </Label>
                      <div className="flex gap-4 h-11 items-center">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <div
                            onClick={() => handleInputChange('gender', 'male')}
                            className={cn(
                              'w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors',
                              formData.gender === 'male'
                                ? 'border-[#005F8C]'
                                : 'border-[#E2E8F0]'
                            )}
                          >
                            {formData.gender === 'male' && (
                              <div className="w-2.5 h-2.5 rounded-full bg-[#005F8C]" />
                            )}
                          </div>
                          <span className="font-body text-sm text-[#1E293B]">М</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <div
                            onClick={() => handleInputChange('gender', 'female')}
                            className={cn(
                              'w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors',
                              formData.gender === 'female'
                                ? 'border-[#005F8C]'
                                : 'border-[#E2E8F0]'
                            )}
                          >
                            {formData.gender === 'female' && (
                              <div className="w-2.5 h-2.5 rounded-full bg-[#005F8C]" />
                            )}
                          </div>
                          <span className="font-body text-sm text-[#1E293B]">Ж</span>
                        </label>
                      </div>
                    </div>

                    {/* Parent Name */}
                    <div className="space-y-2">
                      <Label className="font-body text-sm text-[#1E293B]">
                        ФИО родителя <span className="text-[#E84C3D]">*</span>
                      </Label>
                      <Input
                        type="text"
                        placeholder="Иванова Мария Сергеевна"
                        value={formData.parentName}
                        onChange={(e) => handleInputChange('parentName', e.target.value)}
                        className="rounded-[12px] border-[#E2E8F0] focus:border-[#005F8C] focus:ring-[#005F8C]/20 h-11 font-body"
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                      <Label className="font-body text-sm text-[#1E293B]">
                        Телефон <span className="text-[#E84C3D]">*</span>
                      </Label>
                      <Input
                        type="tel"
                        placeholder="+7 (___) ___-__-__"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="rounded-[12px] border-[#E2E8F0] focus:border-[#005F8C] focus:ring-[#005F8C]/20 h-11 font-body"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <Label className="font-body text-sm text-[#1E293B]">Email</Label>
                      <Input
                        type="email"
                        placeholder="parent@email.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="rounded-[12px] border-[#E2E8F0] focus:border-[#005F8C] focus:ring-[#005F8C]/20 h-11 font-body"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ═══════════════════════════════════════════
                  STEP 2: Group Selection
              ═══════════════════════════════════════════ */}
              {step === 2 && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                  <h3 className="font-display font-bold text-xl text-[#1E293B] mb-5">
                    Выбор группы
                  </h3>

                  {/* Filters */}
                  <div className="flex flex-wrap gap-4 mb-6">
                    <div className="space-y-2">
                      <Label className="font-body text-xs text-[#64748B]">Возраст</Label>
                      <Select value={ageFilter} onValueChange={setAgeFilter}>
                        <SelectTrigger className="rounded-[12px] border-[#E2E8F0] h-10 w-[140px] font-body text-sm">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Все</SelectItem>
                          <SelectItem value="3-5">3-5 лет</SelectItem>
                          <SelectItem value="6-8">6-8 лет</SelectItem>
                          <SelectItem value="6-10">6-10 лет</SelectItem>
                          <SelectItem value="9-12">9-12 лет</SelectItem>
                          <SelectItem value="9-14">9-14 лет</SelectItem>
                          <SelectItem value="13-16">13-16 лет</SelectItem>
                          <SelectItem value="16+">16+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="font-body text-xs text-[#64748B]">Уровень</Label>
                      <Select value={levelFilter} onValueChange={setLevelFilter}>
                        <SelectTrigger className="rounded-[12px] border-[#E2E8F0] h-10 w-[160px] font-body text-sm">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Все</SelectItem>
                          <SelectItem value="Начальный">Начальный</SelectItem>
                          <SelectItem value="Средний">Средний</SelectItem>
                          <SelectItem value="Продвинутый">Продвинутый</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Group Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredGroups.map((group) => {
                      const isSelected = selectedGroupId === group.id;
                      const spotColor = getSpotColor(group.spots, group.totalSpots);
                      const spotBg = getSpotBgColor(group.spots, group.totalSpots);
                      const progressPct = ((group.totalSpots - group.spots) / group.totalSpots) * 100;

                      return (
                        <div
                          key={group.id}
                          onClick={() => setSelectedGroupId(group.id)}
                          className={cn(
                            'border-2 rounded-[8px] p-5 cursor-pointer transition-all duration-250',
                            'hover:border-[#005F8C] hover:-translate-y-0.5',
                            isSelected
                              ? 'border-[#005F8C] shadow-[0_0_0_3px_rgba(0,188,212,0.15)]'
                              : 'border-[#E2E8F0]'
                          )}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <span className="text-[10px] uppercase text-[#005F8C] font-bold tracking-wide">
                              {group.ageRange} лет
                            </span>
                            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#E3F2FD] text-[#005F8C]">
                              {group.level}
                            </span>
                          </div>
                          <h4 className="font-display font-bold text-base text-[#1E293B] mb-2">
                            {group.name}
                          </h4>
                          <p className="font-body text-sm text-[#64748B] mb-1">
                            <span className="font-medium">Тренер:</span> {group.trainer}
                          </p>
                          <p className="font-body text-sm text-[#64748B] mb-3">
                            <span className="font-medium">Расписание:</span> {group.schedule}
                          </p>
                          <div className="flex items-center gap-3">
                            <span
                              className="text-xs font-bold px-2.5 py-1 rounded-full"
                              style={{ background: spotBg, color: spotColor }}
                            >
                              Мест: {group.spots}/{group.totalSpots}
                            </span>
                            <div className="flex-1 h-[6px] bg-[#F0F4F8] rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all"
                                style={{
                                  width: `${progressPct}%`,
                                  background: spotColor,
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {filteredGroups.length === 0 && (
                    <p className="text-center text-[#64748B] font-body py-8">
                      Нет групп, соответствующих выбранным фильтрам
                    </p>
                  )}
                </div>
              )}

              {/* ═══════════════════════════════════════════
                  STEP 3: Time Selection
              ═══════════════════════════════════════════ */}
              {step === 3 && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                  <h3 className="font-display font-bold text-xl text-[#1E293B] mb-5">
                    Выбор времени
                  </h3>

                  {/* Schedule Grid */}
                  <div className="overflow-x-auto">
                    <div
                      className="min-w-[500px] grid gap-1"
                      style={{ gridTemplateColumns: '100px repeat(5, 1fr)' }}
                    >
                      {/* Header */}
                      <div className="font-display font-bold text-xs text-[#64748B] uppercase py-3 text-center">
                        Время
                      </div>
                      {dayShortLabels.slice(1).map((d) => (
                        <div
                          key={d}
                          className="font-display font-bold text-xs text-[#64748B] uppercase py-3 text-center"
                        >
                          {d}
                        </div>
                      ))}

                      {/* Time Slots */}
                      {timeSlotsData.map((slot) => (
                        <Fragment key={slot.time}>
                          <div className="font-body text-sm text-[#1E293B] font-semibold py-3 text-center self-center">
                            {slot.time}
                          </div>
                          {(['mon', 'tue', 'wed', 'thu', 'fri'] as const).map((day) => {
                            const status = slot[day];
                            const style = getSlotStyle(status);
                            const isSelected =
                              selectedSlot?.day === day && selectedSlot?.time === slot.time;

                            if (status === 'closed') {
                              return (
                                <div
                                  key={day}
                                  className="py-3 text-center text-[#94A3B8] text-xs font-body line-through bg-[#F5F5F5] rounded-[6px]"
                                >
                                  —
                                </div>
                              );
                            }

                            return (
                              <button
                                key={day}
                                onClick={() => setSelectedSlot({ day, time: slot.time })}
                                className={cn(
                                  'py-3 text-center text-xs font-body font-semibold rounded-[6px] transition-all duration-200 cursor-pointer',
                                  style.bg,
                                  style.text,
                                  isSelected && 'border-2 border-[#005F8C] scale-105 shadow-[0_0_0_2px_rgba(0,188,212,0.15)]'
                                )}
                              >
                                {style.label}
                              </button>
                            );
                          })}
                        </Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Selected info */}
                  {selectedSlot && (
                    <div className="mt-6 p-4 bg-[#F7FBFC] rounded-[8px] flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-[#005F8C]" />
                      <p className="font-body text-sm text-[#1E293B]">
                        <span className="font-semibold">Выбрано:</span>{' '}
                        {dayLabels[selectedSlot.day]} {selectedSlot.time},{' '}
                        <span className="text-[#27AE60] font-semibold">8 мест</span>
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* ═══════════════════════════════════════════
                  STEP 4: Confirmation
              ═══════════════════════════════════════════ */}
              {step === 4 && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                  <h3 className="font-display font-bold text-xl text-[#1E293B] mb-6">
                    Подтверждение записи
                  </h3>

                  {/* Summary */}
                  <div className="bg-[#F7FBFC] rounded-[8px] p-6 mb-6 space-y-3">
                    <div className="flex justify-between items-center py-1.5 border-b border-[#E2E8F0] last:border-0">
                      <span className="font-body text-sm text-[#64748B]">Ребенок</span>
                      <span className="font-body text-sm font-semibold text-[#1E293B]">
                        {formData.childName}
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-1.5 border-b border-[#E2E8F0] last:border-0">
                      <span className="font-body text-sm text-[#64748B]">Группа</span>
                      <span className="font-body text-sm font-semibold text-[#1E293B]">
                        {selectedGroup?.name}
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-1.5 border-b border-[#E2E8F0] last:border-0">
                      <span className="font-body text-sm text-[#64748B]">Тренер</span>
                      <span className="font-body text-sm font-semibold text-[#1E293B]">
                        {selectedGroup?.trainer}
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-1.5 border-b border-[#E2E8F0] last:border-0">
                      <span className="font-body text-sm text-[#64748B]">Время</span>
                      <span className="font-body text-sm font-semibold text-[#1E293B]">
                        {selectedSlot && dayLabels[selectedSlot.day]} {selectedSlot?.time}
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-1.5">
                      <span className="font-body text-sm text-[#64748B]">Контакт</span>
                      <span className="font-body text-sm font-semibold text-[#1E293B]">
                        {formData.phone}
                      </span>
                    </div>
                  </div>

                  {/* Checkboxes */}
                  <div className="space-y-4 mb-8">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <Checkbox
                        checked={agreePersonal}
                        onCheckedChange={(checked) => setAgreePersonal(checked === true)}
                        className="mt-0.5 border-[#E2E8F0] data-[state=checked]:bg-[#005F8C] data-[state=checked]:border-[#005F8C]"
                      />
                      <span className="font-body text-sm text-[#1E293B]">
                        Согласие на обработку персональных данных{' '}
                        <span className="text-[#E84C3D]">*</span>
                      </span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <Checkbox
                        checked={agreeRules}
                        onCheckedChange={(checked) => setAgreeRules(checked === true)}
                        className="mt-0.5 border-[#E2E8F0] data-[state=checked]:bg-[#005F8C] data-[state=checked]:border-[#005F8C]"
                      />
                      <span className="font-body text-sm text-[#1E293B]">
                        Ознакомлен с правилами посещения
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {/* ─── Navigation ─── */}
              <div className="flex items-center justify-between mt-10 pt-6 border-t border-[#E2E8F0]">
                {step > 1 ? (
                  <button
                    onClick={handleBack}
                    className="flex items-center gap-2 font-body font-semibold text-sm text-[#64748B] hover:text-[#1E293B] transition-colors px-4 py-2.5 rounded-[12px] hover:bg-[#F7FBFC]"
                  >
                    <ChevronLeft size={18} />
                    Назад
                  </button>
                ) : (
                  <div />
                )}

                {step < 4 ? (
                  <button
                    onClick={handleNext}
                    disabled={
                      (step === 1 && !isStep1Valid) ||
                      (step === 2 && !isStep2Valid) ||
                      (step === 3 && !isStep3Valid)
                    }
                    className={cn(
                      'flex items-center gap-2 font-display font-bold text-sm px-8 py-3.5 rounded-[16px] transition-all duration-250',
                      'bg-[#005F8C] text-white hover:scale-105 hover:shadow-[0_4px_16px_rgba(0,188,212,0.35)]',
                      'disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none'
                    )}
                  >
                    Далее
                    <ChevronRight size={18} />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    disabled={!isStep4Valid}
                    className={cn(
                      'flex items-center gap-2 font-display font-bold text-sm px-8 py-3.5 rounded-[16px] transition-all duration-250',
                      'bg-gradient-to-r from-[#F39C12] to-[#E87E25] text-[#1E293B]',
                      'hover:scale-105 hover:shadow-[0_4px_16px_rgba(255,217,61,0.35)]',
                      'disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none'
                    )}
                  >
                    Подтвердить запись
                    <Check size={18} />
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
