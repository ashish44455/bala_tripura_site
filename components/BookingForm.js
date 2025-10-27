import { useForm } from 'react-hook-form';
import axios from 'axios';

export default function BookingForm() {
  const { register, handleSubmit, reset } = useForm();
  const onSubmit = async (data) => {
    await axios.post('/api/book', data);
    alert('Booking received — check email for confirmation (test).');
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-btCream/5 p-6 rounded">
      <input {...register('name')} required placeholder="Full name" className="w-full p-3 rounded bg-white/5" />
      <input {...register('email')} required placeholder="Email" className="w-full p-3 rounded bg-white/5" />
      <input {...register('phone')} placeholder="Phone" className="w-full p-3 rounded bg-white/5" />
      <select {...register('service')} className="w-full p-3 rounded bg-white/5">
        <option>Astrology</option><option>Vastu</option><option>Numerology</option><option>Spiritual Journey</option>
      </select>
      <input type="date" {...register('date')} className="w-full p-3 rounded bg-white/5" />
      <button type="submit" className="px-6 py-3 bg-btGold rounded text-btMaroon font-medium">Book Consultation</button>
    </form>
  )
}
