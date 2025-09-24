import { createAsyncThunk, createSlice, createSelector } from '@reduxjs/toolkit';
import dayjs from 'dayjs';

const API_URL = 'https://u2oyhiwlmc.execute-api.us-east-1.amazonaws.com/production/get-listings';

export const fetchListings = createAsyncThunk('listings/fetch', async () => {
	const res = await fetch(API_URL);
	if (!res.ok) throw new Error('Failed to fetch listings');
	const data = await res.json();

	return Array.isArray(data.deals) ? data.deals : []
});

const initialState = {
	items: [],
	status: 'idle',
	error: null,
	query: '',
	sortBy: 'date',
	sortDir: 'desc', // 'asc' | 'desc'
	filterBy: null
};

const listingsSlice = createSlice({
	name: 'listings',
	initialState,
	reducers: {
		setQuery(state, action) { state.query = action.payload; },
		setFilterBy(state, action) { state.filterBy = action.payload; },
		setSortDir(state, action) { state.sortDir = action.payload; }
	},
	extraReducers: builder => {
		builder
			.addCase(fetchListings.pending, state => { state.status = 'loading'; state.error = null; })
			.addCase(fetchListings.fulfilled, (state, action) => {
				state.status = 'succeeded';
				state.items = action.payload;
			})
			.addCase(fetchListings.rejected, (state, action) => {
				state.status = 'failed';
				state.error = action.error?.message || 'Error';
			});
	}
});

export const { setQuery, setFilterBy, setSortDir } = listingsSlice.actions;

const selectDomain = s => s.listings;
export const selectControls = createSelector([selectDomain], s => ({
	query: s.query, filterBy: s.filterBy, sortDir: s.sortDir, status: s.status, error: s.error
}));

export const selectProcessed = createSelector(
	[selectDomain],
	s => {
		let arr = s.items;
		// search
		if (s.query.trim()) {
			const q = s.query.toLowerCase();
			arr = arr.filter(x => (x.address?.formattedAddress || '').toLowerCase().includes(q));
		}
		//filter
		if (s.filterBy === 'active') {
			arr = [...arr].filter((item) => (item.zillowData?.dateSold === null));
		}
		if (s.filterBy === 'sold') {
			arr = [...arr].filter((item) => (item.zillowData?.dateSold !== null));
		}
		// sort
		const dir = s.sortDir === 'asc' ? 1 : -1;
		arr = [...arr].sort((a, b) => {
			const ad = dayjs(a.zillowData?.yearBuilt || 0).valueOf();
			const bd = dayjs(b.zillowData?.yearBuilt || 0).valueOf();
			return (ad - bd) * dir;
		});

		return arr;
	}
);

export default listingsSlice.reducer;