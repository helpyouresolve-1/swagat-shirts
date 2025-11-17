import React, { useState, useMemo } from 'react';
import { CartItem } from '../types.ts';
import { IconLock } from './Icons.tsx';

interface CheckoutPageProps {
    bag: CartItem[];
    onNavigate: (page: 'cart') => void;
}

const CheckoutPage: React.FC<CheckoutPageProps> = ({ bag, onNavigate }) => {
    const [paymentMethod, setPaymentMethod] = useState('card');

    const subtotal = useMemo(() => bag.reduce((total, item) => total + item.price * item.quantity, 0), [bag]);
    const shippingCost = 5.00;
    const total = subtotal + shippingCost;

    const handlePlaceOrder = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Thank you for your order! (This is a demo)');
    };
    
    return (
        <div className="bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                 <button onClick={() => onNavigate('cart')} className="text-sm text-gray-600 hover:text-gray-800 mb-6">
                    &larr; Back to Cart
                </button>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                    {/* Shipping and Payment */}
                    <div>
                        <h2 className="text-lg font-medium text-gray-900">Contact Information</h2>
                        <div className="mt-4">
                            <input type="email" name="email" id="email" className="block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm" placeholder="Email address" />
                        </div>
                        
                        <h2 className="text-lg font-medium text-gray-900 mt-8">Shipping Address</h2>
                        <div className="mt-4 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4">
                            <div><input type="text" placeholder="First name" className="block w-full rounded-md border-gray-300 shadow-sm sm:text-sm" /></div>
                            <div><input type="text" placeholder="Last name" className="block w-full rounded-md border-gray-300 shadow-sm sm:text-sm" /></div>
                            <div className="sm:col-span-2"><input type="text" placeholder="Address" className="block w-full rounded-md border-gray-300 shadow-sm sm:text-sm" /></div>
                            <div className="sm:col-span-2"><input type="text" placeholder="Apartment, suite, etc." className="block w-full rounded-md border-gray-300 shadow-sm sm:text-sm" /></div>
                            <div><input type="text" placeholder="City" className="block w-full rounded-md border-gray-300 shadow-sm sm:text-sm" /></div>
                            <div><input type="text" placeholder="Country" className="block w-full rounded-md border-gray-300 shadow-sm sm:text-sm" /></div>
                            <div><input type="text" placeholder="State / Province" className="block w-full rounded-md border-gray-300 shadow-sm sm:text-sm" /></div>
                            <div><input type="text" placeholder="Postal code" className="block w-full rounded-md border-gray-300 shadow-sm sm:text-sm" /></div>
                        </div>

                        <h2 className="text-lg font-medium text-gray-900 mt-8">Payment</h2>
                        <div className="mt-4 border border-gray-200 rounded-lg bg-white">
                            <div className="p-4 border-b border-gray-200"><label className="flex items-center"><input type="radio" name="payment-method" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="h-4 w-4 text-gray-800" /> <span className="ml-3 text-sm font-medium">Credit / Debit Card</span></label></div>
                            <div className="p-4 border-b border-gray-200"><label className="flex items-center"><input type="radio" name="payment-method" value="upi" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} className="h-4 w-4 text-gray-800" /> <span className="ml-3 text-sm font-medium">UPI</span></label></div>
                            <div className="p-4 border-b border-gray-200"><label className="flex items-center"><input type="radio" name="payment-method" value="wallets" checked={paymentMethod === 'wallets'} onChange={() => setPaymentMethod('wallets')} className="h-4 w-4 text-gray-800" /> <span className="ml-3 text-sm font-medium">Wallets</span></label></div>
                             <div className="p-4 border-b border-gray-200"><label className="flex items-center"><input type="radio" name="payment-method" value="netbanking" checked={paymentMethod === 'netbanking'} onChange={() => setPaymentMethod('netbanking')} className="h-4 w-4 text-gray-800" /> <span className="ml-3 text-sm font-medium">Net Banking</span></label></div>
                            <div className="p-4"><label className="flex items-center"><input type="radio" name="payment-method" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="h-4 w-4 text-gray-800" /> <span className="ml-3 text-sm font-medium">Cash on Delivery</span></label></div>
                        </div>
                    </div>
                    
                    {/* Order Summary */}
                    <div className="mt-10 md:mt-0">
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h2 className="text-lg font-medium text-gray-900">Order Summary</h2>
                            <div className="mt-4">
                                <ul className="divide-y divide-gray-200">
                                    {bag.map(item => (
                                        <li key={item.id} className="py-4 flex">
                                            <img src={item.images[0]} alt={item.name} className="h-16 w-16 rounded-md object-cover" />
                                            <div className="ml-3 flex-1">
                                                <h3 className="text-sm text-gray-700">{item.name} <span className="text-gray-500">x{item.quantity}</span></h3>
                                                <p className="text-sm text-gray-500">{item.selectedSize}, {item.selectedColor}</p>
                                            </div>
                                            <p className="text-sm font-medium text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <dl className="mt-6 space-y-4 border-t border-gray-200 pt-6">
                                <div className="flex items-center justify-between"><dt className="text-sm text-gray-600">Subtotal</dt><dd className="text-sm font-medium text-gray-900">${subtotal.toFixed(2)}</dd></div>
                                <div className="flex items-center justify-between"><dt className="text-sm text-gray-600">Shipping</dt><dd className="text-sm font-medium text-gray-900">${shippingCost.toFixed(2)}</dd></div>
                                <div className="flex items-center justify-between border-t border-gray-200 pt-4"><dt className="text-base font-medium text-gray-900">Total</dt><dd className="text-base font-medium text-gray-900">${total.toFixed(2)}</dd></div>
                            </dl>
                            <div className="mt-6">
                                <button onClick={handlePlaceOrder} className="w-full flex items-center justify-center rounded-md border border-transparent bg-gray-800 py-3 px-4 text-base font-medium text-white shadow-sm hover:bg-gray-700">
                                    <IconLock className="h-5 w-5 mr-2" /> Place Order
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;
