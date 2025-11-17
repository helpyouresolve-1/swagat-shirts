import React, { useState, useMemo } from 'react';
import { CartItem } from '../types.ts';
import { IconTrash } from './Icons.tsx';

interface CartPageProps {
    bag: CartItem[];
    onUpdateQuantity: (itemId: number, selectedSize: string, selectedColor: string, newQuantity: number) => void;
    onRemoveItem: (itemId: number, selectedSize: string, selectedColor: string) => void;
    onNavigate: (page: 'grid' | 'checkout') => void;
}

const CartPage: React.FC<CartPageProps> = ({ bag, onUpdateQuantity, onRemoveItem, onNavigate }) => {
    const [couponCode, setCouponCode] = useState('');
    const [shippingCost, setShippingCost] = useState(5.00);

    const subtotal = useMemo(() => {
        return bag.reduce((total, item) => total + item.price * item.quantity, 0);
    }, [bag]);
    
    const total = subtotal + shippingCost;

    const handleApplyCoupon = (e: React.FormEvent) => {
        e.preventDefault();
        if (couponCode.toUpperCase() === 'SWAGAT10') {
            alert('10% coupon applied!');
        } else {
            alert('Invalid coupon code.');
        }
    };
    
    return (
        <div className="bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="text-3xl font-normal tracking-tight text-gray-900">Shopping Bag</h1>

                <div className="mt-8 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-12">
                    <section aria-labelledby="cart-heading" className="lg:col-span-7">
                        <h2 id="cart-heading" className="sr-only">Items in your shopping cart</h2>
                        {bag.length === 0 ? (
                            <div className="bg-white p-8 text-center rounded-lg shadow-sm">
                                <p className="text-lg text-gray-500">Your bag is empty.</p>
                                <button onClick={() => onNavigate('grid')} className="mt-4 px-6 py-2 bg-gray-800 text-white font-medium rounded-md hover:bg-gray-700">Continue Shopping</button>
                            </div>
                        ) : (
                             <ul role="list" className="divide-y divide-gray-200 border-t border-b border-gray-200">
                                {bag.map((item) => (
                                    <li key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex py-6">
                                        <div className="flex-shrink-0">
                                            <img src={item.images[0]} alt={item.name} className="h-24 w-24 rounded-md object-cover object-center sm:h-32 sm:w-32" />
                                        </div>
                                        <div className="ml-4 flex flex-1 flex-col justify-between sm:ml-6">
                                            <div>
                                                <div className="flex justify-between">
                                                    <h3 className="text-base">
                                                        <a href="#" className="font-medium text-gray-700 hover:text-gray-800">{item.name}</a>
                                                    </h3>
                                                    <p className="ml-4 text-base font-medium text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                                                </div>
                                                <p className="mt-1 text-sm text-gray-500">{item.selectedColor}</p>
                                                <p className="mt-1 text-sm text-gray-500">{item.selectedSize}</p>
                                            </div>
                                            <div className="mt-4 flex flex-1 items-end justify-between">
                                                <div className="flex items-center border border-gray-300 rounded-md">
                                                    <button onClick={() => onUpdateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)} className="px-3 py-1 text-gray-500 hover:text-gray-700">-</button>
                                                    <span className="px-3 py-1 text-gray-700">{item.quantity}</span>
                                                    <button onClick={() => onUpdateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)} className="px-3 py-1 text-gray-500 hover:text-gray-700">+</button>
                                                </div>
                                                <button onClick={() => onRemoveItem(item.id, item.selectedSize, item.selectedColor)} type="button" className="ml-4 text-sm font-medium text-gray-500 hover:text-gray-700">
                                                    <IconTrash className="h-5 w-5" />
                                                </button>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>
                    
                    {/* Order summary */}
                    <section aria-labelledby="summary-heading" className="mt-16 rounded-lg bg-white shadow-sm lg:col-span-5 lg:mt-0 p-6">
                        <h2 id="summary-heading" className="text-lg font-medium text-gray-900">Order summary</h2>
                        <dl className="mt-6 space-y-4">
                            <div className="flex items-center justify-between">
                                <dt className="text-sm text-gray-600">Subtotal</dt>
                                <dd className="text-sm font-medium text-gray-900">${subtotal.toFixed(2)}</dd>
                            </div>
                            <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                                <dt className="flex items-center text-sm text-gray-600">
                                    <span>Shipping estimate</span>
                                </dt>
                                <dd className="text-sm font-medium text-gray-900">${shippingCost.toFixed(2)}</dd>
                            </div>
                            <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                                <dt className="text-base font-medium text-gray-900">Order total</dt>
                                <dd className="text-base font-medium text-gray-900">${total.toFixed(2)}</dd>
                            </div>
                        </dl>
                        
                        <div className="mt-6">
                             <form onSubmit={handleApplyCoupon} className="flex space-x-2">
                                <input type="text" value={couponCode} onChange={(e) => setCouponCode(e.target.value)} placeholder="Coupon Code" className="block w-full rounded-md border-gray-300 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm"/>
                                <button type="submit" className="rounded-md bg-gray-200 px-4 text-sm font-medium text-gray-600 hover:bg-gray-300">Apply</button>
                             </form>
                        </div>

                         <div className="mt-6">
                            <button
                                onClick={() => onNavigate('checkout')}
                                disabled={bag.length === 0}
                                className="w-full rounded-md border border-transparent bg-gray-800 py-3 px-4 text-base font-medium text-white shadow-sm hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
                            >
                                Secure Checkout
                            </button>
                        </div>
                        
                        <div className="mt-6 text-center text-sm text-gray-500">
                            <p>Easy Returns | Secure Payments</p>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
