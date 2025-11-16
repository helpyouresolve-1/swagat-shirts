import React from 'react';

interface SizeChartModalProps {
    onClose: () => void;
}

const SizeChartModal: React.FC<SizeChartModalProps> = ({ onClose }) => {
    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center"
            onClick={onClose}
        >
            <div 
                className="bg-white rounded-lg shadow-xl p-6 md:p-8 w-11/12 max-w-2xl relative"
                onClick={(e) => e.stopPropagation()}
            >
                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
                <h2 className="text-2xl font-normal text-gray-800 mb-4">Men's Shirt Size Chart</h2>
                <p className="text-sm text-gray-600 mb-6">Measurements are in inches. Measure your body for the best fit.</p>
                
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3">Size</th>
                                <th scope="col" className="px-6 py-3">Chest</th>
                                <th scope="col" className="px-6 py-3">Waist</th>
                                <th scope="col" className="px-6 py-3">Sleeve Length</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="bg-white border-b">
                                <td className="px-6 py-4 font-medium text-gray-900">XS</td>
                                <td className="px-6 py-4">34 - 36</td>
                                <td className="px-6 py-4">28 - 30</td>
                                <td className="px-6 py-4">32.5</td>
                            </tr>
                            <tr className="bg-gray-50 border-b">
                                <td className="px-6 py-4 font-medium text-gray-900">S</td>
                                <td className="px-6 py-4">36 - 38</td>
                                <td className="px-6 py-4">30 - 32</td>
                                <td className="px-6 py-4">33.5</td>
                            </tr>
                            <tr className="bg-white border-b">
                                <td className="px-6 py-4 font-medium text-gray-900">M</td>
                                <td className="px-6 py-4">38 - 40</td>
                                <td className="px-6 py-4">32 - 34</td>
                                <td className="px-6 py-4">34.5</td>
                            </tr>
                            <tr className="bg-gray-50 border-b">
                                <td className="px-6 py-4 font-medium text-gray-900">L</td>
                                <td className="px-6 py-4">40 - 42</td>
                                <td className="px-6 py-4">34 - 36</td>
                                <td className="px-6 py-4">35.5</td>
                            </tr>
                            <tr className="bg-white border-b">
                                <td className="px-6 py-4 font-medium text-gray-900">XL</td>
                                <td className="px-6 py-4">42 - 45</td>
                                <td className="px-6 py-4">36 - 39</td>
                                <td className="px-6 py-4">36.5</td>
                            </tr>
                             <tr className="bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900">XXL</td>
                                <td className="px-6 py-4">45 - 48</td>
                                <td className="px-6 py-4">39 - 42</td>
                                <td className="px-6 py-4">37.5</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default SizeChartModal;