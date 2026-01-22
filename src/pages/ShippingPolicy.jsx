import React from 'react';

const ShippingPolicy = () => {
  return (
    <div className="min-h-screen bg-white text-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">
          Shipping & Delivery Policy
        </h1>
        
        <div className="bg-gray-50 rounded-xl border border-gray-200 shadow-sm p-8 space-y-6">
          <p className="text-gray-700 leading-relaxed">
            We are a service-based company and do not sell or ship any physical products.
          </p>
          <p className="text-gray-700 leading-relaxed">
            All services are delivered digitally or through online communication.
          </p>
          <p className="text-gray-700 leading-relaxed font-medium">
            No physical shipping is involved.
          </p>
          
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-gray-800 font-semibold">
              Billing Name: <span className="font-normal text-gray-700">Abhay Mukund Lagad</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingPolicy;
