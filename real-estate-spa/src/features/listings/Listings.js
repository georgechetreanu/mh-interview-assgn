import React from 'react';
import { useSelector } from 'react-redux';
import Controls from '../../components/controls/Controls';
import './Listing.css';

import { selectProcessed } from './listingsSlice';

export default function Listings() {
	const items = useSelector(selectProcessed);

	return (
		<div className="list-container">
			<Controls />

			<div role="list">
				{items.map((item, i) => (
					<div key={item._id} className="list-item" role="listitem">
						<a href="#" className="flex flex-col border border-gray-200 rounded-lg shadow-md md:flex-row hover:bg-gray-100">
							<img className="w-full rounded-t-lg h-96 md:h-auto md:w-48 md:rounded-none md:rounded-s-lg" src="https://placehold.co/600x400/EEE/31343C" alt="placeholder here" />
							<div className="flex flex-col justify-between leading-normal">
								<h5 className="mb-1 p-1 text-2xl font-bold tracking-tight text-black">{item.userData?.askingPrice ? `$${item.userData.askingPrice.toLocaleString()}` : ''}</h5>
								<div className="mb-1 p-1 font-normal text-gray-300">{item.zillowData ? ` ${item.zillowData?.bedrooms || '?'}bd ${item.zillowData?.bathrooms || '?'}bd ${item.zillowData?.livingAreaValue || '?'} ft²` : null}
									<br />{item.address?.formattedAddress || 'Unknown address'}
								</div>
							</div>
						</a>
						{i == 1 ? <div className="bg-yellow-400 mt-4 p-2 rounded">Make your strongest offer when you buy with Opendoor</div> : ''}
					</div>
				))}

				{items.length === 0 && (
					<div className="list-item meta">No listings found.</div>
				)}
			</div>
		</div>
	);
}