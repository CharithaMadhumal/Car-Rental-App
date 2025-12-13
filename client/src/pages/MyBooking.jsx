import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets';
import Title from '../components/Title';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

const MyBooking = () => {

  const { axios, user, currency } = useAppContext();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchMyBookings = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get('/api/bookings/user');
      if (data.success) {
        // Ensure it's always an array
        setBookings(Array.isArray(data.bookings) ? data.bookings : []);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    user && fetchMyBookings();
  }, [user]);

  if (loading) return <p className="text-center mt-10">Loading bookings...</p>;
  if (!bookings.length) return <p className="text-center mt-10">No bookings found.</p>;

  return (
    <div className="px-6 md:px-15 lg:px-20 xl:px-32 2xl:px-48 mt-15 text-sm max-w-7xl">
      <Title title="My Bookings" subTitle="View and manage all your car bookings" align="left" />

      <div>
        {bookings.map((booking, index) => {
          const car = booking.car || {};
          return (
            <div
              key={booking._id || index}
              className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6 border border-borderColor rounded-lg mt-5 first:mt-12"
            >
              {/* Car Image + Info */}
              <div className="md:col-span-1">
                <div className="rounded-md overflow-hidden mb-3">
                  <img
                    src={car.image || assets.placeholder_car}
                    alt={car.brand || 'Car'}
                    className="w-full h-auto aspect-video object-cover"
                  />
                </div>
                <p className="text-lg font-medium mt-2">{car.brand || 'Unknown Brand'} {car.model || ''}</p>
                <p className="text-gray-500">
                  {car.year || 'Year N/A'} {car.category || ''} . {car.location || 'Location N/A'}
                </p>
              </div>

              {/* Booking Info */}
              <div className="md:col-span-2">
                <div className="flex items-center gap-2">
                  <p className="px-3 py-1.5 bg-light rounded">Booking #{index + 1}</p>
                  <p
                    className={`px-3 py-1 text-xs rounded-full ${
                      booking.status === 'confirmed'
                        ? 'bg-green-500/15 text-green-600'
                        : 'bg-red-400/15 text-red-600'
                    }`}
                  >
                    {booking.status || 'Pending'}
                  </p>
                </div>

                <div className="flex items-start gap-5 mt-3">
                  <img src={assets.calendar_icon_colored} alt="" className="w-4 h-4 mt-1" />
                  <div>
                    <p className="text-gray-600 text-base font-bold">Rental Period</p>
                    <p>
                      {booking.pickupDate ? booking.pickupDate.split('T')[0] : 'N/A'} To{' '}
                      {booking.returnDate ? booking.returnDate.split('T')[0] : 'N/A'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-5 mt-3">
                  <img src={assets.location_icon_colored} alt="" className="w-4 h-4 mt-1" />
                  <div>
                    <p className="text-gray-600 text-base font-bold">Pick-up Location</p>
                    <p>{car.location || 'N/A'}</p>
                  </div>
                </div>
              </div>

              {/* Price */}
              <div className="md:col-span-1 flex flex-col justify-between gap-6">
                <div className="text-sm text-gray-400 text-right">
                  <p className="text-gray-600">Total Price</p>
                  <h1 className="text-2xl font-semibold text-primary">{currency}{booking.price || 0}</h1>
                  <p className="text-gray-600">
                    Booked on {booking.createdAt ? booking.createdAt.split('T')[0] : 'N/A'}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyBooking;
