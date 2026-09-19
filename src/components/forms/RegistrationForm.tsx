import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'motion/react';
import { AlertCircle, Ticket, Coins, Check } from 'lucide-react';
import { Input } from '../ui/Input';
import { cn } from '../../lib/utils';
import { PASS_TIERS } from '../../lib/constants';
import type { RegistrationFormData } from '../../types';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(80, 'Name too long'),
  contact: z
    .string()
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  college: z.string().min(2, 'College name is required'),
  passCategory: z.enum(
    ['Solo Dancer Pass', 'Dandiya Couple Pass', 'Group Raas Pass'] as const,
    { message: 'Please select a pass category' }
  ),
  paymentMethod: z.literal('cash'),
});

interface RegistrationFormProps {
  onSuccess: (data: RegistrationFormData) => void;
  isLoading: boolean;
  isDuplicate: boolean;
}

const TIER_STYLES: Record<string, { border: string; bg: string; shadow: string; badge: string; pill: string }> = {
  saffron: {
    border: 'border-[#FF7A00]',
    bg: 'bg-[#FFF9F2]',
    shadow: 'shadow-[0_4px_20px_rgba(255,122,0,0.18)]',
    badge: 'text-[#CC5500]',
    pill: 'bg-[#FFE8D4] text-[#B34700]',
  },
  rani: {
    border: 'border-[#E11D48]',
    bg: 'bg-[#FFF1F5]',
    shadow: 'shadow-[0_4px_20px_rgba(225,29,72,0.18)]',
    badge: 'text-[#BE123C]',
    pill: 'bg-[#FFE2EC] text-[#9F1239]',
  },
  teal: {
    border: 'border-[#0E7490]',
    bg: 'bg-[#F0F9FF]',
    shadow: 'shadow-[0_4px_20px_rgba(14,116,144,0.18)]',
    badge: 'text-[#0E7490]',
    pill: 'bg-[#E0F2FE] text-[#0369A1]',
  },
};

export const RegistrationForm: React.FC<RegistrationFormProps> = ({
  onSuccess,
  isLoading,
  isDuplicate,
}) => {
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      paymentMethod: 'cash',
    },
  });

  return (
    <form
      onSubmit={handleSubmit(onSuccess)}
      className="space-y-6"
      noValidate
      aria-label="Event registration form"
    >
      {/* Duplicate contact message */}
      {isDuplicate && (
        <motion.div
          className="flex items-start gap-3 p-4 rounded-xl border border-amber-300 bg-amber-50/90 text-amber-900"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <AlertCircle size={18} className="text-[#FF7A00] flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-body font-bold text-amber-900 text-sm">
              Contact number already registered!
            </p>
            <p className="font-body text-amber-800/80 text-xs mt-1 leading-relaxed">
              This mobile number has already claimed a pass. Check your saved tickets or contact support.
            </p>
          </div>
        </motion.div>
      )}

      {/* Name */}
      <div>
        <Input
          id="reg-name"
          label="Full Name / Group Leader"
          type="text"
          autoComplete="name"
          error={errors.name?.message}
          value={watch('name') ?? ''}
          {...register('name')}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Contact */}
        <div>
          <Input
            id="reg-contact"
            label="WhatsApp Number"
            type="tel"
            autoComplete="tel"
            maxLength={10}
            inputMode="numeric"
            hint="For instant e-pass delivery"
            error={errors.contact?.message}
            value={watch('contact') ?? ''}
            {...register('contact')}
          />
        </div>

        {/* College */}
        <div>
          <Input
            id="reg-college"
            label="College / Organization"
            type="text"
            hint="e.g. Garba Fest 2026"
            error={errors.college?.message}
            value={watch('college') ?? ''}
            {...register('college')}
          />
        </div>
      </div>

      {/* Pass Selection */}
      <div>
        <label className="block font-mono text-[#6B4226] text-xs font-semibold tracking-wider uppercase mb-3 flex items-center gap-2">
          <Ticket size={14} className="text-garba-rani" />
          Select Pass Category
        </label>
        <Controller
          name="passCategory"
          control={control}
          render={({ field }) => (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {PASS_TIERS.map((tier) => {
                const isSelected = field.value === tier.id;
                const tierStyle = TIER_STYLES[tier.color] || TIER_STYLES.saffron;

                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => field.onChange(tier.id)}
                    className={cn(
                      'p-4 rounded-xl border text-left transition-all duration-200 relative overflow-hidden',
                      isSelected
                        ? cn(tierStyle.border, tierStyle.bg, tierStyle.shadow, 'border-2 ring-2 ring-garba-saffron/10')
                        : 'border-[#EADCC8] bg-white hover:border-[#DFCAAF] hover:bg-[#FFFDF9] shadow-sm'
                    )}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={cn('text-[11px] font-bold px-2 py-0.5 rounded-full font-mono', tierStyle.pill)}>
                        {tier.badge || 'Entry Pass'}
                      </span>
                      {isSelected && (
                        <div className="w-5 h-5 rounded-full bg-garba-saffron text-white flex items-center justify-center">
                          <Check size={12} strokeWidth={3} />
                        </div>
                      )}
                    </div>
                    <span className="block font-display text-base font-bold text-[#1A0A00] mb-1">
                      {tier.name}
                    </span>
                    <span className={cn('block font-mono font-bold text-lg', tierStyle.badge)}>
                      {tier.priceLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        />
        {errors.passCategory && (
          <p className="mt-2 text-xs text-red-600 flex items-center gap-1 font-medium">
            <AlertCircle size={12} />
            {errors.passCategory.message}
          </p>
        )}
      </div>

      {/* Payment Information */}
      <div className="p-4 rounded-xl border border-[#EADCC8] bg-[#FFFBF5] flex items-start gap-4">
        <div className="w-10 h-10 rounded-full bg-[#FFEED9] border border-[#FFD2A0] flex items-center justify-center flex-shrink-0 text-[#CC5500]">
          <Coins size={20} />
        </div>
        <div>
          <h4 className="font-body text-[#1A0A00] font-bold text-sm mb-1">Cash Payment at Desk</h4>
          <p className="text-[#6B4226] text-xs leading-relaxed">
            Upon submitting registration, you will receive a unique <strong>Cash Token</strong>. Present this token at Counter A on the event day to complete payment and collect your physical badge.
          </p>
        </div>
      </div>

      {/* Submit */}
      <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
        <button
          type="submit"
          disabled={isLoading}
          className={cn(
            'relative w-full py-4 rounded-xl font-body font-bold text-base overflow-hidden',
            'transition-all duration-300 group',
            'text-white shadow-lg shadow-orange-500/25',
            isLoading
              ? 'opacity-60 cursor-wait'
              : 'hover:shadow-orange-500/40 hover:brightness-105 active:scale-[0.99]'
          )}
          style={{
            background: 'linear-gradient(135deg, #FF7A00 0%, #E11D48 100%)',
          }}
          aria-label="Confirm Registration"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin w-5 h-5 text-white" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Processing Registration...
            </span>
          ) : (
            <span className="relative flex items-center justify-center gap-2">
              <Ticket size={18} />
              Confirm Registration & Get Cash Token
            </span>
          )}
        </button>
      </motion.div>
    </form>
  );
};
