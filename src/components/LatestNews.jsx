import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = ({news}) => {
     const colors = ["text-red-600", "text-green-600", "text-blue-600", "text-yellow-600"];
    return (
        <div className='flex items-center gap-5 bg-base-200 p-3'>
            <p className='text-base-100 bg-secondary px-3 py-2'>Latest</p>

            <Marquee className='flex gap-5 space-x-6' pauseOnHover={true} speed={100}>
                 {news.map((item, index) => (
          <span
            key={item.id}
            className={`${colors[index % colors.length]} mr-4 font-medium`}
          >
            {item.title}
          </span>
        ))}
            </Marquee>
            
        </div>
    );
};

export default LatestNews;