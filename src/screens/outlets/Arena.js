import React from 'react';
import outletsBanner from '../../assets/banners/outlets-banner.webp';
// import { Helmet } from 'react-helmet';
import Header from '../../components/header/Header';
import { showrooms } from '../../constants';
import SeoMeta from '../../components/SEo/SeoMeta';
import { MdLocationOn } from 'react-icons/md';

function Arena() {
  return (
    <>
      <Header />
      <SeoMeta
  title="Maruti Suzuki Arena Showrooms in Hyderabad | Popular RKS"
  description="Find Maruti Suzuki Arena showrooms near you in Hyderabad. Get addresses, contact numbers & directions to Popular RKS and book a test drive today."
  keywords="Maruti Arena showroom Hyderabad, Maruti showroom near me, Maruti Suzuki showroom address Hyderabad, Popular RKS showroom, Saboo RKS Maruti showroom"
  canonicalUrl="https://www.saboomaruti.in/showrooms"
  ogImage="/img/og-tags/default.webp"
/>

      {/* <Banner /> */}
      {/* <div className='my-8'>
        <p className='text-3xl font-semibold text-center'>Arena</p>
        <div className='container pt-16 mx-auto'>
          <div className='grid grid-cols-1 gap-5 px-5 lg:grid-cols-3 md:grid-cols-2 md:px-0'>
            {showrooms.map((item, index) => (
              <div className='mt-10 mb-10 bg-gray-200 rounded shadow-lg lg:mt-0'>
                <div className='px-3 mb-5 -mt-8 space-y-6' key={index}>
                  <div className='p-4 text-sm text-white rounded shadow-md bg-gradient-to-r from-blue-800 to-cyan-500'>
                    <p className='font-light'>{item.address}</p>
                  </div>
                  <iframe
                    title='map'
                    className='w-full shadow-lg'
                    src={item.map}
                  ></iframe>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div> */}
      <div className='my-28' id='showrooms'>
        <p className='text-3xl font-semibold text-center'>Showrooms</p>
        <div className='container pt-16 mx-auto'>
          <div className='grid grid-cols-1 gap-5 px-3 lg:grid-cols-4 md:grid-cols-2 md:px-0'>
            {showrooms.map((item, index) => (
              <div className='w-full h-60 pt-1 px-4 text-left py-3 hover:text-white shadow-xl shadow-[#B0B0B0] group duration-500 border-t rounded-3xl relative overflow-hidden'>
                <div className='bg-blue-800  h-16 w-20 duration-500 group-hover:h-[130%] group-hover:w-[170%] group-hover:-top-11 group-hover:-right-20 rounded-full absolute -top-20 -right-20 -z-10'></div>
                <div className='mt-2 mb-2 text-base font-medium uppercase'>
                  {item.address}
                </div>
                {/* <div className="mb-2">Adarsh Nagar, Hyderabad - 500063</div> */}
                <a
                  href={item.map}
                  target='_blank'
                  rel='noreferrer'
                  aria-label={`${item.address} showroom on Google Maps`}
                >
                  {item.image ? (
                    <div
                      className='flex justify-center h-32 my-5 duration-500 bg-center lg:h-40 group-hover:saturate-200 rounded-3xl grayscale group-hover:grayscale-0'
                      style={{
                        backgroundImage: `url(${item.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }}
                    ></div>
                  ) : (
                    <div className='flex flex-col items-center justify-center h-32 gap-1 my-5 text-blue-800 duration-500 bg-blue-50 lg:h-40 rounded-3xl group-hover:bg-white/15 group-hover:text-white'>
                      <MdLocationOn size={36} aria-hidden />
                      <span className='text-sm font-semibold'>
                        View on Google Maps
                      </span>
                    </div>
                  )}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

const Banner = () => {
  return (
    <div className='bg-[#40a7e4]'>
      <div className='container grid grid-cols-1 px-5 mx-auto text-white md:grid-cols-2 md:px-0 lg:mt-16'>
        <div className='py-6 my-auto text-2xl text-center sm:text-left sm:text-5xl'>
          Wherever you are <br />{' '}
          <span className='font-bold uppercase'>
            Popular <span className='text-red-600'>rks</span>
          </span>{' '}
          <br /> is by your side.
        </div>
        <div>
          <img
            src={outletsBanner}
            alt='Saboo-Maruti-Suzuki-Outlet'
          />
        </div>
      </div>
    </div>
  );
};

export default Arena;
