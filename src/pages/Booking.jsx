import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useMutation } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { format, addDays, startOfWeek, isSameDay } from 'date-fns';
import { Calendar, Clock, ChevronLeft, ChevronRight, Loader2, CheckCircle2, Gift, CalendarDays, Building2, Shirt } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import GlassCard from '@/components/ui/GlassCard';
import { toast } from 'sonner';

const services = [
  { id: 'corporate-gifts', label: 'Corporate Gifts', icon: Gift, color: 'from-violet-500 to-blue-600' },
  { id: 'events', label: 'Event Management', icon: CalendarDays, color: 'from-orange-500 to-red-500' },
  { id: 'interior', label: 'Interior & Exterior', icon: Building2, color: 'from-emerald-500 to-teal-600' },
  { id: 'apparel', label: 'Apparel Manufacturing', icon: Shirt, color: 'from-indigo-500 to-cyan-500' }
];

const timeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
];

export default function Booking() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [currentWeekStart, setCurrentWeekStart] = useState(startOfWeek(new Date(), { weekStartsOn: 1 }));
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    notes: ''
  });

  const mutation = useMutation({
    mutationFn: async (data) => {
      return base44.entities.Booking.create({
        ...data,
        service: selectedService,
        date: format(selectedDate, 'yyyy-MM-dd'),
        time: selectedTime
      });
    },
    onSuccess: () => {
      setSubmitted(true);
      toast.success('Your consultation has been booked successfully!');
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(currentWeekStart, i));

  const isDateAvailable = (date) => {
    const day = date.getDay();
    return day !== 0 && day !== 6 && date >= new Date();
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed!</h2>
          <p className="text-gray-600 mb-2">
            Your consultation has been scheduled for:
          </p>
          <div className="bg-gray-50 rounded-2xl p-4 mb-6">
            <p className="font-semibold text-gray-900">{format(selectedDate, 'EEEE, MMMM d, yyyy')}</p>
            <p className="text-gray-600">{selectedTime}</p>
          </div>
          <p className="text-gray-500 text-sm mb-8">
            A confirmation email has been sent to your inbox with meeting details.
          </p>
          <Button
            onClick={() => {
              setSubmitted(false);
              setStep(1);
              setSelectedService(null);
              setSelectedDate(null);
              setSelectedTime(null);
            }}
            className="bg-gradient-to-r from-violet-600 to-blue-600 text-white rounded-2xl px-8"
          >
            Book Another Consultation
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600 to-blue-600" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
          >
            Book a Consultation
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/80 max-w-2xl mx-auto"
          >
            Schedule a call with our team to discuss your enterprise requirements.
          </motion.p>
        </div>
      </section>

      {/* Booking Steps */}
      <section className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress */}
        <div className="flex items-center justify-center mb-12">
          {[1, 2, 3].map((s) => (
            <React.Fragment key={s}>
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-all ${
                  step >= s
                    ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white'
                    : 'bg-gray-100 text-gray-400'
                }`}
              >
                {s}
              </div>
              {s < 3 && (
                <div className={`w-20 h-1 mx-2 rounded ${step > s ? 'bg-violet-600' : 'bg-gray-100'}`} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Step 1: Select Service */}
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Select a Service</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {services.map((service) => (
                <GlassCard
                  key={service.id}
                  className={`p-6 cursor-pointer transition-all ${
                    selectedService === service.id
                      ? 'ring-2 ring-violet-600 bg-violet-50/50'
                      : ''
                  }`}
                  onClick={() => setSelectedService(service.id)}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center`}>
                      <service.icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{service.label}</h3>
                      <p className="text-sm text-gray-500">30 min consultation</p>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Button
                onClick={() => setStep(2)}
                disabled={!selectedService}
                className="bg-gradient-to-r from-violet-600 to-blue-600 text-white rounded-2xl px-8"
              >
                Continue
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 2: Select Date & Time */}
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Select Date & Time</h2>
            
            <GlassCard className="p-6 mb-6">
              {/* Calendar Header */}
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={() => setCurrentWeekStart(addDays(currentWeekStart, -7))}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <h3 className="font-semibold text-gray-900">
                  {format(currentWeekStart, 'MMMM yyyy')}
                </h3>
                <button
                  onClick={() => setCurrentWeekStart(addDays(currentWeekStart, 7))}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Days */}
              <div className="grid grid-cols-7 gap-2 mb-6">
                {weekDays.map((day) => {
                  const available = isDateAvailable(day);
                  const selected = selectedDate && isSameDay(day, selectedDate);
                  return (
                    <button
                      key={day.toISOString()}
                      onClick={() => available && setSelectedDate(day)}
                      disabled={!available}
                      className={`p-3 rounded-xl text-center transition-all ${
                        selected
                          ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white'
                          : available
                          ? 'hover:bg-gray-100'
                          : 'opacity-30 cursor-not-allowed'
                      }`}
                    >
                      <span className="block text-xs text-gray-500">{format(day, 'EEE')}</span>
                      <span className="block text-lg font-medium">{format(day, 'd')}</span>
                    </button>
                  );
                })}
              </div>

              {/* Time Slots */}
              {selectedDate && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-4 flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    Available Times
                  </h4>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`py-2 px-3 rounded-xl text-sm font-medium transition-all ${
                          selectedTime === time
                            ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white'
                            : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </GlassCard>

            <div className="flex items-center justify-between">
              <Button variant="outline" onClick={() => setStep(1)} className="rounded-xl">
                Back
              </Button>
              <Button
                onClick={() => setStep(3)}
                disabled={!selectedDate || !selectedTime}
                className="bg-gradient-to-r from-violet-600 to-blue-600 text-white rounded-2xl px-8"
              >
                Continue
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Contact Details */}
        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Your Details</h2>
            
            <GlassCard className="p-6 mb-6">
              {/* Booking Summary */}
              <div className="bg-violet-50 rounded-2xl p-4 mb-6">
                <div className="flex items-center space-x-4">
                  <Calendar className="w-5 h-5 text-violet-600" />
                  <div>
                    <p className="font-medium text-gray-900">
                      {selectedDate && format(selectedDate, 'EEEE, MMMM d, yyyy')}
                    </p>
                    <p className="text-gray-600">{selectedTime}</p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Smith"
                      className="rounded-xl h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Company Name</Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Acme Corporation"
                      className="rounded-xl h-12"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@acme.com"
                      className="rounded-xl h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 123-4567"
                      className="rounded-xl h-12"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Tell us about your project or requirements..."
                    className="rounded-xl min-h-[100px]"
                  />
                </div>

                <div className="flex items-center justify-between pt-4">
                  <Button type="button" variant="outline" onClick={() => setStep(2)} className="rounded-xl">
                    Back
                  </Button>
                  <Button
                    type="submit"
                    disabled={mutation.isPending}
                    className="bg-gradient-to-r from-violet-600 to-blue-600 text-white rounded-2xl px-8"
                  >
                    {mutation.isPending ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Booking...
                      </>
                    ) : (
                      'Confirm Booking'
                    )}
                  </Button>
                </div>
              </form>
            </GlassCard>
          </motion.div>
        )}
      </section>
    </div>
  );
}