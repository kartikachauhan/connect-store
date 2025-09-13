import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { Item } from '../../types';

export const fetchItems = createAsyncThunk('items/fetch', async () => {
    const res = await fetch('https://closet-recruiting-api.azurewebsites.net/api/data');
    return (await res.json()) as Item[];
});

type ItemsState = {
    data: Item[];
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
};

const initialState: ItemsState = { data: [], status: 'idle' };

const itemsSlice = createSlice({
    name: 'items',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchItems.pending, (s) => { s.status = 'loading'; })
            .addCase(fetchItems.fulfilled, (s, a) => {
                s.status = 'succeeded';
                s.data = a.payload;
            })
            .addCase(fetchItems.rejected, (s) => { s.status = 'failed'; });
    },
});

export default itemsSlice.reducer;
