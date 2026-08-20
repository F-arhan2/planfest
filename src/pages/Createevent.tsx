import React, { useState } from 'react';
import {
    Calendar, MapPin, Users, Award, ShieldCheck,
    Upload, CheckCircle, ArrowRight, ArrowLeft,
    Send, Save, Plus, Trash2, AlertCircle
} from 'lucide-react';

// --- TYPES ---
export type EventType = 'Hackathon' | 'Coding Competition' | 'Workshop' | 'Conference' | 'College Fest' | 'Tech Event' | 'Other';
export type ParticipationType = 'Individual' | 'Teams' | 'Both';

export interface EventFormData {
    // Step 1: Basic Info
    eventName: string;
    eventType: EventType;
    shortDescription: string;
    organizerName: string;
    eventBannerUrl: string;
    websiteLink: string;

    // Step 2: Date, Location & Registration
    startDate: string;
    endDate: string;
    venue: string;
    isOnline: boolean;
    regOpenDate: string;
    regCloseDate: string;
    participationType: ParticipationType;
    maxParticipants?: number | "";
    minTeamSize: number;
    maxTeamSize: number;
    eligibility: string;

    // Step 3: Event Configuration
    theme: string;
    problemStatement: string;
    tracks: string[];
    rules: string;
    submissionRequirements: string;
    totalPrizePool: string;
    firstPrize: string;
    secondPrize: string;
    thirdPrize: string;
    specialAwards: string;
    judges: string;
    evaluationCriteria: string;
    feeType: "free" | "paid";
    entryFeeAmount: number;
    registrationType: "individual" | "team";

    // Step 4: Schedule & Operations
    scheduleItems: { time: string; title: string; description: string }[];
    enableQrCheckin: boolean;
    enableMealTracking: boolean;
    enableSwagTracking: boolean;
    enableAnnouncements: boolean;
    communityLink: string;
}

const initialFormData: EventFormData = {
    startDate: "",
    endDate: "",
    venue: "",
    isOnline: false,
    regOpenDate: "",
    regCloseDate: "",
    participationType: "Individual",
    maxParticipants: "",
    minTeamSize: 1,
    maxTeamSize: 4,
    eligibility: "",
    registrationType: "team",
    feeType: "free",
    entryFeeAmount: 0,
    eventName: '',
    eventType: 'Hackathon',
    shortDescription: '',
    organizerName: '',
    eventBannerUrl: '',
    websiteLink: '',
    theme: '',
    problemStatement: '',
    tracks: ['AI/ML', 'Web3', 'Open Innovation'],
    rules: '',
    submissionRequirements: 'GitHub repository link, video demo, and presentation slide.',
    totalPrizePool: '',
    firstPrize: '',
    secondPrize: '',
    thirdPrize: '',
    specialAwards: '',
    judges: '',
    evaluationCriteria: '',
    scheduleItems: [
        { time: '09:00 AM', title: 'Opening Ceremony', description: 'Keynote & problem statement release' },
        { time: '12:00 PM', title: 'Hacking Begins', description: 'Start working on your projects' }
    ],
    enableQrCheckin: true,
    enableMealTracking: false,
    enableSwagTracking: false,
    enableAnnouncements: true,
    communityLink: ''
};

const TOTAL_STEPS = 5;

export const CreateEventWizard: React.FC = () => {
    const [currentStep, setCurrentStep] = useState<number>(1);
    const [formData, setFormData] = useState<EventFormData>(initialFormData);
    const [newTrackInput, setNewTrackInput] = useState<string>('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isPublished, setIsPublished] = useState<boolean>(false);

    const updateFields = (fields: Partial<EventFormData>) => {
        setFormData((prev) => ({ ...prev, ...fields }));
        // Clear errors for modified fields
        setErrors((prev) => {
            const copy = { ...prev };
            Object.keys(fields).forEach((key) => delete copy[key]);
            return copy;
        });
    };

    // A date string is "valid" when it parses to a real calendar date (guards
    // against malformed/garbage values slipping through, even though the
    // native <input type="date"> mostly prevents this).
    const isValidDate = (value: string): boolean => {
        if (!value) return false;
        const parsed = new Date(value);
        return !isNaN(parsed.getTime());
    };

    // Single source of truth for step validation. Steps 4 & 5 have no required
    // fields of their own, so they always pass.
    const validateStep = (step: number): boolean => {
        const newErrors: Record<string, string> = {};
        const today = new Date().toISOString().split('T')[0];

        if (step === 1) {
            if (!formData.eventName.trim()) newErrors.eventName = 'Event Name is required';
            if (!formData.shortDescription.trim()) newErrors.shortDescription = 'Short Description is required';
            if (!formData.organizerName.trim()) newErrors.organizerName = 'Organizer Name is required';
        }

        if (step === 2) {
            // --- Event Start Date ---
            if (!formData.startDate) {
                newErrors.startDate = 'Start Date is required';
            } else if (!isValidDate(formData.startDate)) {
                newErrors.startDate = 'Start Date is not a valid date';
            } else if (formData.startDate < today) {
                newErrors.startDate = 'Start date cannot be in the past';
            }

            // --- Event End Date ---
            if (!formData.endDate) {
                newErrors.endDate = 'End Date is required';
            } else if (!isValidDate(formData.endDate)) {
                newErrors.endDate = 'End Date is not a valid date';
            } else if (!newErrors.startDate && formData.startDate && formData.endDate < formData.startDate) {
                newErrors.endDate = 'End date must be on or after start date';
            }

            // --- Venue ---
            if (!formData.isOnline && !formData.venue.trim()) {
                newErrors.venue = 'Venue is required for in-person events';
            }

            // --- Registration Open Date (optional, but must be logically valid if given) ---
            if (formData.regOpenDate) {
                if (!isValidDate(formData.regOpenDate)) {
                    newErrors.regOpenDate = 'Registration Open Date is not a valid date';
                } else if (formData.regOpenDate < today) {
                    newErrors.regOpenDate = 'Registration open date cannot be in the past';
                } else if (!newErrors.startDate && formData.startDate && formData.regOpenDate > formData.startDate) {
                    newErrors.regOpenDate = 'Registration must open on or before the event starts';
                }
            }

            // --- Registration Close Date ---
            if (!formData.regCloseDate) {
                newErrors.regCloseDate = 'Registration Close Date is required';
            } else if (!isValidDate(formData.regCloseDate)) {
                newErrors.regCloseDate = 'Registration Close Date is not a valid date';
            } else if (formData.regCloseDate < today) {
                newErrors.regCloseDate = 'Registration close date cannot be in the past';
            } else if (
                !newErrors.regOpenDate &&
                formData.regOpenDate &&
                formData.regCloseDate < formData.regOpenDate
            ) {
                newErrors.regCloseDate = 'Close date must be on or after the open date';
            } else if (!newErrors.startDate && formData.startDate && formData.regCloseDate > formData.startDate) {
                newErrors.regCloseDate = 'Registration must close on or before the event starts';
            } else if (!newErrors.endDate && formData.endDate && formData.regCloseDate > formData.endDate) {
                newErrors.regCloseDate = 'Registration must close on or before the event ends';
            }

            // --- Max Participants ---
            if (formData.maxParticipants !== '' && formData.maxParticipants !== undefined) {
                if (Number(formData.maxParticipants) <= 0) {
                    newErrors.maxParticipants = 'Max participants must be a positive number';
                }
            }

            // --- Team Size (only relevant when teams are allowed) ---
            if (formData.participationType !== 'Individual') {
                if (!formData.minTeamSize || formData.minTeamSize < 1) {
                    newErrors.minTeamSize = 'Min team size must be at least 1';
                }
                if (!formData.maxTeamSize || formData.maxTeamSize < 1) {
                    newErrors.maxTeamSize = 'Max team size must be at least 1';
                } else if (formData.minTeamSize && formData.maxTeamSize < formData.minTeamSize) {
                    newErrors.maxTeamSize = 'Max team size cannot be less than min team size';
                }
            }
        }

        if (step === 3) {
            if (formData.feeType === 'paid' && (!formData.entryFeeAmount || formData.entryFeeAmount <= 0)) {
                newErrors.entryFeeAmount = 'Enter a valid fee amount greater than 0';
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = () => {
        if (validateStep(currentStep)) {
            setErrors({});
            setCurrentStep((prev) => Math.min(prev + 1, TOTAL_STEPS));
        }
    };

    const handleBack = () => {
        setErrors({});
        setCurrentStep((prev) => Math.max(prev - 1, 1));
    };

    // Track Management
    const handleAddTrack = () => {
        if (newTrackInput.trim() && !formData.tracks.includes(newTrackInput.trim())) {
            updateFields({ tracks: [...formData.tracks, newTrackInput.trim()] });
            setNewTrackInput('');
        }
    };

    const handleRemoveTrack = (trackToRemove: string) => {
        updateFields({ tracks: formData.tracks.filter((t) => t !== trackToRemove) });
    };

    // Schedule Management
    const handleAddScheduleItem = () => {
        updateFields({
            scheduleItems: [...formData.scheduleItems, { time: '', title: '', description: '' }]
        });
    };

    const handleUpdateScheduleItem = (index: number, field: string, value: string) => {
        const updated = [...formData.scheduleItems];
        updated[index] = { ...updated[index], [field]: value };
        updateFields({ scheduleItems: updated });
    };

    const handleRemoveScheduleItem = (index: number) => {
        updateFields({ scheduleItems: formData.scheduleItems.filter((_, i) => i !== index) });
    };

    const handleSubmit = async () => {
        console.log('Submitting final form data:', formData);
        // API Call here...
    };

    const handlePublish = () => {
        setIsPublished(true);
        handleSubmit();
    };

    return (
        <div className="min-h-screen bg-[#030304] text-white p-4 md:p-8 font-sans">
            <div className="max-w-5xl mx-auto">

                {/* Header Title */}
                <div className="mb-8 text-center md:text-left">
                    <span className="text-[#ff3c00] font-semibold text-xs tracking-widest uppercase">Host Your Event</span>
                    <h1 className="text-3xl md:text-4xl font-extrabold mt-1 text-white">Create Your Event</h1>
                    <p className="text-gray-400 text-sm mt-1">Set up your hackathon, competition, or workshop in 5 simple steps.</p>
                </div>

                {/* Wizard Stepper Progress Bar */}
                <div className="bg-[#0d0e12] border border-white/10 rounded-2xl p-4 md:p-6 mb-8 shadow-2xl">
                    <div className="grid grid-cols-5 gap-2 relative">
                        {[
                            { step: 1, title: 'Basic Info' },
                            { step: 2, title: 'Date & Venue' },
                            { step: 3, title: 'Config & Prizes' },
                            { step: 4, title: 'Schedule & Ops' },
                            { step: 5, title: 'Review & Publish' }
                        ].map((item) => {
                            const isActive = currentStep === item.step;
                            const isCompleted = currentStep > item.step;

                            return (
                                <div
                                    key={item.step}
                                    onClick={() => isCompleted && setCurrentStep(item.step)}
                                    className={`flex flex-col items-center cursor-pointer transition-all ${isCompleted ? 'hover:opacity-80' : ''
                                        }`}
                                >
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm mb-2 transition-all ${isActive
                                        ? 'bg-[#ff3c00] text-white shadow-[0_0_15px_rgba(255,60,0,0.5)]'
                                        : isCompleted
                                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                                            : 'bg-[#14161f] text-gray-500 border border-white/10'
                                        }`}>
                                        {isCompleted ? <CheckCircle className="w-5 h-5" /> : item.step}
                                    </div>
                                    <span className={`text-xs font-medium text-center hidden md:block ${isActive ? 'text-white' : isCompleted ? 'text-gray-300' : 'text-gray-500'
                                        }`}>
                                        {item.title}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Form Container Card */}
                <div className="bg-[#0d0e12] border border-white/10 rounded-2xl p-6 md:p-10 shadow-2xl relative">

                    {/* STEP 1: BASIC INFORMATION */}
                    {currentStep === 1 && (
                        <div className="space-y-6">
                            <h2 className="text-xl font-bold border-b border-white/10 pb-3 text-white flex items-center gap-2">
                                <span>Step 1 — Basic Information</span>
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="md:col-span-2">
                                    <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                                        Event Name *
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.eventName}
                                        onChange={(e) => updateFields({ eventName: e.target.value })}
                                        placeholder="e.g. TECHFEST 2026 National AI Hackathon"
                                        className="w-full bg-[#14161f] border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ff3c00] transition"
                                    />
                                    {errors.eventName && <p className="text-[#ff3c00] text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.eventName}</p>}
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                                        Event Type *
                                    </label>
                                    <select
                                        value={formData.eventType}
                                        onChange={(e) => updateFields({ eventType: e.target.value as EventType })}
                                        className="w-full bg-[#14161f] border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ff3c00] transition"
                                    >
                                        {['Hackathon', 'Coding Competition', 'Workshop', 'Conference', 'College Fest', 'Tech Event', 'Other'].map((type) => (
                                            <option key={type} value={type} className="bg-[#0d0e12]">{type}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                                        Organizer / Organization *
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.organizerName}
                                        onChange={(e) => updateFields({ organizerName: e.target.value })}
                                        placeholder="e.g. Planfest Tech Community"
                                        className="w-full bg-[#14161f] border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ff3c00] transition"
                                    />
                                    {errors.organizerName && <p className="text-[#ff3c00] text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.organizerName}</p>}
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                                        Short Description *
                                    </label>
                                    <textarea
                                        rows={3}
                                        value={formData.shortDescription}
                                        onChange={(e) => updateFields({ shortDescription: e.target.value })}
                                        placeholder="Briefly describe what this event is about..."
                                        className="w-full bg-[#14161f] border border-white/15 rounded-xl p-4 text-white focus:outline-none focus:border-[#ff3c00] transition"
                                    />
                                    {errors.shortDescription && <p className="text-[#ff3c00] text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.shortDescription}</p>}
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                                        Event Banner URL
                                    </label>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={formData.eventBannerUrl}
                                            onChange={(e) => updateFields({ eventBannerUrl: e.target.value })}
                                            placeholder="https://images.unsplash.com/..."
                                            className="w-full bg-[#14161f] border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ff3c00] transition"
                                        />
                                        <button type="button" className="bg-[#14161f] border border-white/15 px-4 rounded-xl hover:border-white/30 text-gray-300 flex items-center gap-1 text-xs">
                                            <Upload className="w-4 h-4" /> Upload
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                                        Website / Social Link (Optional)
                                    </label>
                                    <input
                                        type="url"
                                        value={formData.websiteLink}
                                        onChange={(e) => updateFields({ websiteLink: e.target.value })}
                                        placeholder="https://eventwebsite.com"
                                        className="w-full bg-[#14161f] border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ff3c00] transition"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* STEP 2: DATE, LOCATION & REGISTRATION */}
                    {currentStep === 2 && (
                        <div className="space-y-6">
                            <h2 className="text-xl font-bold border-b border-white/10 pb-3 text-white">
                                Step 2 — Date, Location & Registration
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Start Date *</label>
                                    <input
                                        type="date"
                                        value={formData.startDate}
                                        onChange={(e) => updateFields({ startDate: e.target.value })}
                                        className="w-full bg-[#14161f] border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ff3c00] transition"
                                    />
                                    {errors.startDate && <p className="text-[#ff3c00] text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.startDate}</p>}
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">End Date *</label>
                                    <input
                                        type="date"
                                        value={formData.endDate}
                                        onChange={(e) => updateFields({ endDate: e.target.value })}
                                        className="w-full bg-[#14161f] border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ff3c00] transition"
                                    />
                                    {errors.endDate && <p className="text-[#ff3c00] text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.endDate}</p>}
                                </div>

                                <div className="md:col-span-2">
                                    <div className="flex items-center justify-between mb-2">
                                        <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider">Venue Location *</label>
                                        <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-400">
                                            <input
                                                type="checkbox"
                                                checked={formData.isOnline}
                                                onChange={(e) => updateFields({ isOnline: e.target.checked })}
                                                className="accent-[#ff3c00] rounded"
                                            />
                                            Online / Virtual Event
                                        </label>
                                    </div>
                                    <input
                                        type="text"
                                        disabled={formData.isOnline}
                                        value={formData.isOnline ? 'Online / Remote' : formData.venue}
                                        onChange={(e) => updateFields({ venue: e.target.value })}
                                        placeholder={formData.isOnline ? 'Virtual Event Link / Discord' : 'e.g. Auditorium Hall, IIT Campus, Mumbai'}
                                        className="w-full bg-[#14161f] border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ff3c00] disabled:opacity-50 transition"
                                    />
                                    {errors.venue && <p className="text-[#ff3c00] text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.venue}</p>}
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Registration Open Date</label>
                                    <input
                                        type="date"
                                        value={formData.regOpenDate}
                                        onChange={(e) => updateFields({ regOpenDate: e.target.value })}
                                        className="w-full bg-[#14161f] border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ff3c00] transition"
                                    />
                                    {errors.regOpenDate && <p className="text-[#ff3c00] text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.regOpenDate}</p>}
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Registration Close Date *</label>
                                    <input
                                        type="date"
                                        value={formData.regCloseDate}
                                        onChange={(e) => updateFields({ regCloseDate: e.target.value })}
                                        className="w-full bg-[#14161f] border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ff3c00] transition"
                                    />
                                    {errors.regCloseDate && <p className="text-[#ff3c00] text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.regCloseDate}</p>}
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Participation Type</label>
                                    <select
                                        value={formData.participationType}
                                        onChange={(e) => updateFields({ participationType: e.target.value as ParticipationType })}
                                        className="w-full bg-[#14161f] border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ff3c00] transition"
                                    >
                                        <option value="Individual" className="bg-[#0d0e12]">Individual Only</option>
                                        <option value="Teams" className="bg-[#0d0e12]">Teams Only</option>
                                        <option value="Both" className="bg-[#0d0e12]">Individual or Teams</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Max Participants (Optional)</label>
                                    <input
                                        type="number"
                                        value={formData.maxParticipants}
                                        onChange={(e) => updateFields({ maxParticipants: e.target.value ? Number(e.target.value) : '' })}
                                        placeholder="e.g. 500"
                                        className="w-full bg-[#14161f] border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ff3c00] transition"
                                    />
                                    {errors.maxParticipants && <p className="text-[#ff3c00] text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.maxParticipants}</p>}
                                </div>

                                {formData.participationType !== 'Individual' && (
                                    <>
                                        <div>
                                            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Min Team Size</label>
                                            <input
                                                type="number"
                                                min={1}
                                                value={formData.minTeamSize}
                                                onChange={(e) => updateFields({ minTeamSize: Number(e.target.value) })}
                                                className="w-full bg-[#14161f] border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ff3c00] transition"
                                            />
                                            {errors.minTeamSize && <p className="text-[#ff3c00] text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.minTeamSize}</p>}
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Max Team Size</label>
                                            <input
                                                type="number"
                                                min={1}
                                                value={formData.maxTeamSize}
                                                onChange={(e) => updateFields({ maxTeamSize: Number(e.target.value) })}
                                                className="w-full bg-[#14161f] border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ff3c00] transition"
                                            />
                                            {errors.maxTeamSize && <p className="text-[#ff3c00] text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.maxTeamSize}</p>}
                                        </div>
                                    </>
                                )}

                                <div className="md:col-span-2">
                                    <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Eligibility</label>
                                    <input
                                        type="text"
                                        value={formData.eligibility}
                                        onChange={(e) => updateFields({ eligibility: e.target.value })}
                                        placeholder="e.g. Open for all college students & beginners"
                                        className="w-full bg-[#14161f] border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ff3c00] transition"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* STEP 3: EVENT CONFIGURATION */}
                    {currentStep === 3 && (
                        <div className="space-y-6">
                            <h2 className="text-xl font-bold border-b border-white/10 pb-3 text-white">
                                Step 3 — Event Configuration & Prizes
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Theme</label>
                                    <input
                                        type="text"
                                        value={formData.theme}
                                        onChange={(e) => updateFields({ theme: e.target.value })}
                                        placeholder="e.g. AI for Social Good, Decentralized Web"
                                        className="w-full bg-[#14161f] border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ff3c00] transition"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Total Prize Pool</label>
                                    <input
                                        type="text"
                                        value={formData.totalPrizePool}
                                        onChange={(e) => updateFields({ totalPrizePool: e.target.value })}
                                        placeholder="e.g. ₹1,00,000 or $5,000"
                                        className="w-full bg-[#14161f] border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ff3c00] transition"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Problem Statement</label>
                                    <textarea
                                        rows={3}
                                        value={formData.problemStatement}
                                        onChange={(e) => updateFields({ problemStatement: e.target.value })}
                                        placeholder="Detail the core challenge for participants..."
                                        className="w-full bg-[#14161f] border border-white/15 rounded-xl p-4 text-white focus:outline-none focus:border-[#ff3c00] transition"
                                    />
                                </div>

                                {/* Tracks */}
                                <div className="md:col-span-2">
                                    <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Tracks / Technologies</label>
                                    <div className="flex gap-2 mb-3">
                                        <input
                                            type="text"
                                            value={newTrackInput}
                                            onChange={(e) => setNewTrackInput(e.target.value)}
                                            placeholder="e.g. Cybersecurity"
                                            className="flex-1 bg-[#14161f] border border-white/15 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-[#ff3c00]"
                                        />
                                        <button
                                            type="button"
                                            onClick={handleAddTrack}
                                            className="bg-[#ff3c00] text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#ff5500] transition flex items-center gap-1"
                                        >
                                            <Plus className="w-4 h-4" /> Add Track
                                        </button>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {formData.tracks.map((track) => (
                                            <span key={track} className="bg-[#14161f] border border-white/15 px-3 py-1 rounded-full text-xs text-white flex items-center gap-2">
                                                {track}
                                                <button type="button" onClick={() => handleRemoveTrack(track)} className="text-gray-400 hover:text-red-400">×</button>
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Prizes */}
                                <div className="grid gap-4 md:grid-cols-2 md:col-span-2">
                                    {/* 1st Prize */}
                                    <div>
                                        <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-300">
                                            1st Prize
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.firstPrize}
                                            onChange={(e) => updateFields({ firstPrize: e.target.value })}
                                            placeholder="e.g. ₹50,000 + Internship Offer"
                                            className="w-full rounded-xl border border-white/15 bg-[#14161f] px-4 py-3 text-white transition focus:border-[#ff3c00] focus:outline-none"
                                        />
                                    </div>

                                    {/* 2nd & 3rd Prize */}
                                    <div>
                                        <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-300">
                                            2nd & 3rd Prize
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.secondPrize}
                                            onChange={(e) => updateFields({ secondPrize: e.target.value })}
                                            placeholder="e.g. 2nd: ₹30,000 | 3rd: ₹20,000"
                                            className="w-full rounded-xl border border-white/15 bg-[#14161f] px-4 py-3 text-white transition focus:border-[#ff3c00] focus:outline-none"
                                        />
                                    </div>

                                    {/* Dynamic Entry Fee Structure */}
                                    <div className="space-y-4 rounded-xl border border-white/10 bg-[#14161f]/50 p-4 md:col-span-2">
                                        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                                            <div>
                                                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300">
                                                    Entry Fee Structure
                                                </label>
                                                <p className="mt-0.5 text-xs text-gray-400">
                                                    {formData.registrationType === "individual"
                                                        ? "Set pricing model per participant (Per Head)"
                                                        : "Set pricing model per registered team"}
                                                </p>
                                            </div>

                                            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#0d0e12] p-1.5">
                                                <button
                                                    type="button"
                                                    onClick={() => updateFields({ feeType: "free", entryFeeAmount: 0 })}
                                                    className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${formData.feeType === "free"
                                                        ? "bg-[#ff3c00] text-white"
                                                        : "text-gray-400 hover:text-white"
                                                        }`}
                                                >
                                                    Free Event
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => updateFields({ feeType: "paid" })}
                                                    className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${formData.feeType === "paid"
                                                        ? "bg-[#ff3c00] text-white"
                                                        : "text-gray-400 hover:text-white"
                                                        }`}
                                                >
                                                    {formData.registrationType === "individual" ? "Paid (Per Head)" : "Paid (Per Team)"}
                                                </button>
                                            </div>
                                        </div>

                                        {/* Conditionally Rendered Amount Input */}
                                        {formData.feeType === "paid" && (
                                            <div className="border-t border-white/10 pt-3">
                                                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-300">
                                                    Fee Amount ({formData.registrationType === "individual" ? "Per Head" : "Per Team"}){" "}
                                                    <span className="text-[#ff3c00]">*</span>
                                                </label>
                                                <div className="relative">
                                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-400">
                                                        ₹
                                                    </span>
                                                    <input
                                                        type="number"
                                                        min="0"
                                                        value={formData.entryFeeAmount || ""}
                                                        onChange={(e) => updateFields({ entryFeeAmount: Number(e.target.value) })}
                                                        placeholder={
                                                            formData.registrationType === "individual"
                                                                ? "e.g. 250 per participant"
                                                                : "e.g. 1000 per team"
                                                        }
                                                        className="w-full rounded-xl border border-white/15 bg-[#0d0e12] pl-8 pr-4 py-3 text-white transition focus:border-[#ff3c00] focus:outline-none"
                                                    />
                                                </div>
                                                {errors.entryFeeAmount && <p className="text-[#ff3c00] text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.entryFeeAmount}</p>}
                                            </div>
                                        )}
                                    </div>

                                    {/* Rules & Guidelines */}
                                    <div className="md:col-span-2">
                                        <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-300">
                                            Rules & Guidelines
                                        </label>
                                        <textarea
                                            rows={3}
                                            value={formData.rules}
                                            onChange={(e) => updateFields({ rules: e.target.value })}
                                            placeholder="Code of conduct, plagiarism policies, hackathon rules..."
                                            className="w-full rounded-xl border border-white/15 bg-[#14161f] p-4 text-white transition focus:border-[#ff3c00] focus:outline-none"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* STEP 4: SCHEDULE & OPERATIONS */}
                    {currentStep === 4 && (
                        <div className="space-y-6">
                            <h2 className="text-xl font-bold border-b border-white/10 pb-3 text-white">
                                Step 4 — Schedule & Operations
                            </h2>

                            {/* Schedule Item Builder */}
                            <div>
                                <div className="flex justify-between items-center mb-4">
                                    <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider">Event Schedule Timeline</label>
                                    <button
                                        type="button"
                                        onClick={handleAddScheduleItem}
                                        className="bg-[#14161f] border border-white/15 hover:border-[#ff3c00] text-xs px-3 py-1.5 rounded-lg flex items-center gap-1 transition"
                                    >
                                        <Plus className="w-3.5 h-3.5" /> Add Timeline Slot
                                    </button>
                                </div>

                                <div className="space-y-3">
                                    {formData.scheduleItems.map((item, idx) => (
                                        <div key={idx} className="bg-[#14161f] border border-white/10 p-4 rounded-xl flex flex-col md:flex-row gap-3 items-center">
                                            <input
                                                type="text"
                                                value={item.time}
                                                placeholder="Time (e.g. 10:00 AM)"
                                                onChange={(e) => handleUpdateScheduleItem(idx, 'time', e.target.value)}
                                                className="bg-[#0d0e12] border border-white/10 rounded-lg px-3 py-2 text-xs text-white w-full md:w-36"
                                            />
                                            <input
                                                type="text"
                                                value={item.title}
                                                placeholder="Session Title"
                                                onChange={(e) => handleUpdateScheduleItem(idx, 'title', e.target.value)}
                                                className="bg-[#0d0e12] border border-white/10 rounded-lg px-3 py-2 text-xs text-white flex-1 w-full"
                                            />
                                            <input
                                                type="text"
                                                value={item.description}
                                                placeholder="Details"
                                                onChange={(e) => handleUpdateScheduleItem(idx, 'description', e.target.value)}
                                                className="bg-[#0d0e12] border border-white/10 rounded-lg px-3 py-2 text-xs text-white flex-1 w-full"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveScheduleItem(idx)}
                                                className="text-gray-400 hover:text-red-400 p-2"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Operations Toggle Matrix */}
                            <div className="pt-4 border-t border-white/10">
                                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-4">Event Operations & Management Tools</label>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {([
                                        { label: 'QR Check-in System', desc: 'Scan attendee QR codes at entrance', key: 'enableQrCheckin' },
                                        { label: 'Meal Tracking', desc: 'Track breakfast/lunch voucher redemptions', key: 'enableMealTracking' },
                                        { label: 'Swag Tracking', desc: 'Manage distribution of t-shirts and kits', key: 'enableSwagTracking' },
                                        { label: 'Instant Announcements', desc: 'Send direct alerts to participant dashboards', key: 'enableAnnouncements' }
                                    ] as { label: string; desc: string; key: keyof EventFormData }[]).map((op) => (
                                        <div key={op.key} className="bg-[#14161f] border border-white/10 p-4 rounded-xl flex items-center justify-between">
                                            <div>
                                                <p className="text-sm font-semibold text-white">{op.label}</p>
                                                <p className="text-xs text-gray-400">{op.desc}</p>
                                            </div>
                                            <input
                                                type="checkbox"
                                                checked={formData[op.key] as boolean}
                                                onChange={(e) => updateFields({ [op.key]: e.target.checked } as Partial<EventFormData>)}
                                                className="accent-[#ff3c00] w-5 h-5 rounded cursor-pointer"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Community Link (Discord / WhatsApp)</label>
                                <input
                                    type="url"
                                    value={formData.communityLink}
                                    onChange={(e) => updateFields({ communityLink: e.target.value })}
                                    placeholder="https://discord.gg/yourserver"
                                    className="w-full bg-[#14161f] border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ff3c00] transition"
                                />
                            </div>
                        </div>
                    )}

                    {/* STEP 5: REVIEW & PUBLISH */}
                    {currentStep === 5 && (
                        <div className="space-y-6">
                            <div className="flex justify-between items-center border-b border-white/10 pb-4">
                                <div>
                                    <h2 className="text-xl font-bold text-white">Step 5 — Review & Publish</h2>
                                    <p className="text-xs text-gray-400 mt-0.5">Preview your complete event card & page before making it live.</p>
                                </div>
                                <span className="bg-[#ff3c00]/20 border border-[#ff3c00]/40 text-[#ff3c00] text-xs font-bold px-3 py-1 rounded-full">
                                    Draft Mode
                                </span>
                            </div>

                            {/* Event Card Preview */}
                            <div className="bg-[#14161f] border border-white/15 rounded-2xl p-6 shadow-xl relative overflow-hidden">
                                <div className="flex justify-between items-start mb-3">
                                    <span className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold px-2.5 py-1 rounded-md">
                                        Registration Open
                                    </span>
                                    <span className="text-xs text-gray-400 font-semibold">{formData.eventType}</span>
                                </div>

                                <h3 className="text-2xl font-black text-white mb-1">{formData.eventName || 'Untitled Event'}</h3>
                                <p className="text-xs text-[#ff3c00] font-semibold mb-3">Organized by {formData.organizerName || 'Planfest Organizer'}</p>
                                <p className="text-sm text-gray-300 mb-4 line-clamp-2">{formData.shortDescription || 'No description provided.'}</p>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 bg-[#0d0e12] border border-white/10 rounded-xl p-3 text-xs mb-4">
                                    <div className="flex items-center gap-2 text-gray-300">
                                        <MapPin className="w-4 h-4 text-[#ff3c00]" />
                                        <span>{formData.isOnline ? 'Online / Virtual' : formData.venue || 'TBA'}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-300">
                                        <Calendar className="w-4 h-4 text-[#ff3c00]" />
                                        <span>{formData.startDate || 'TBA'}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-300">
                                        <Users className="w-4 h-4 text-[#ff3c00]" />
                                        <span>{formData.participationType} ({formData.minTeamSize}-{formData.maxTeamSize} per team)</span>
                                    </div>
                                </div>

                                {formData.totalPrizePool && (
                                    <div className="text-sm font-bold text-white mb-4 flex items-center gap-1.5">
                                        <Award className="w-4 h-4 text-[#ff3c00]" />
                                        Total Prize Pool: <span className="text-[#ff3c00]">{formData.totalPrizePool}</span>
                                    </div>
                                )}

                                <div className="flex flex-wrap gap-1.5">
                                    {formData.tracks.map((t) => (
                                        <span key={t} className="bg-[#0d0e12] border border-white/10 px-2.5 py-1 rounded-md text-[11px] text-gray-400">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Action Choices */}
                            <div className="bg-[#14161f] border border-white/10 rounded-xl p-4 flex flex-col md:flex-row justify-between items-center gap-4">
                                <div className="flex items-center gap-2 text-xs text-gray-400">
                                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                                    <span>All key fields validated. Ready for public indexing.</span>
                                </div>
                                <div className="flex gap-3 w-full md:w-auto">
                                    <button
                                        type="button"
                                        onClick={() => alert('Draft saved successfully!')}
                                        className="flex-1 md:flex-none border border-white/20 bg-white/5 hover:bg-white/10 px-5 py-2.5 rounded-xl text-xs font-bold text-white transition flex items-center justify-center gap-2"
                                    >
                                        <Save className="w-4 h-4" /> Save as Draft
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handlePublish}
                                        className="flex-1 md:flex-none bg-gradient-to-r from-[#ff3c00] to-[#ff6a00] hover:shadow-[0_0_25px_rgba(255,60,0,0.5)] px-6 py-2.5 rounded-xl text-xs font-bold text-white transition flex items-center justify-center gap-2"
                                    >
                                        <Send className="w-4 h-4" /> Publish Event
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Navigation Controls */}
                    <div className="flex justify-between items-center pt-8 mt-8 border-t border-white/10">
                        <button
                            type="button"
                            disabled={currentStep === 1}
                            onClick={handleBack}
                            className="border border-white/15 bg-[#14161f] hover:border-white/30 disabled:opacity-30 disabled:hover:border-white/15 px-5 py-2.5 rounded-xl text-xs font-bold text-white transition flex items-center gap-2"
                        >
                            <ArrowLeft className="w-4 h-4" /> Back
                        </button>

                        {currentStep < TOTAL_STEPS && (
                            <button
                                type="button"
                                onClick={handleNext}
                                className="bg-[#ff3c00] hover:bg-[#ff5500] hover:shadow-[0_0_20px_rgba(255,60,0,0.4)] px-6 py-2.5 rounded-xl text-xs font-bold text-white transition flex items-center gap-2"
                            >
                                Next Step <ArrowRight className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                </div>

                {/* PUBLISHED SUCCESS MODAL */}
                {isPublished && (
                    <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
                        <div className="bg-[#0d0e12] border border-white/15 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl">
                            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">Event Created Successfully!</h3>
                            <p className="text-xs text-gray-400 mb-6">Your event is live on Planfest and ready to receive registrations.</p>

                            <div className="bg-[#14161f] border border-white/10 rounded-xl p-3 mb-6 flex items-center justify-between text-xs text-gray-300">
                                <span className="truncate pr-2">planfest.com/events/{formData.eventName.toLowerCase().replace(/\s+/g, '-')}</span>
                                <button
                                    type="button"
                                    onClick={() => alert('Link copied to clipboard!')}
                                    className="bg-[#ff3c00] text-white font-bold px-3 py-1 rounded-md text-[10px]"
                                >
                                    Copy
                                </button>
                            </div>

                            <button
                                type="button"
                                onClick={() => setIsPublished(false)}
                                className="w-full bg-white/10 border border-white/20 hover:bg-white/20 text-white font-bold py-2.5 rounded-xl text-xs transition"
                            >
                                Close & Return to Dashboard
                            </button>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default CreateEventWizard;