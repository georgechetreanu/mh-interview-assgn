import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectControls, setFilterBy, setSortDir } from '../../features/listings/listingsSlice';
import './Controls.css';

export default function Controls() {
	const dispatch = useDispatch();
	const { filterBy, sortDir, status, error } = useSelector(selectControls);

	return (
		<div className="controls">
			<div className="controls-row">
				<select
					value={sortDir}
					onChange={e => dispatch(setSortDir(e.target.value))}
				>
					<option value="desc">Newest</option>
					<option value="asc">Oldest</option>
				</select>

				<select
					value={filterBy}
					onChange={e => dispatch(setFilterBy(e.target.value))}
				>
					<option value="">All</option>
					<option value="active">Active</option>
					<option value="sold">Sold</option>
				</select>

			</div>
			<div>
				{status === 'loading' ? 'Loading listings…' : error ? `Error: ${error}` : null}
			</div>
		</div>
	);
}