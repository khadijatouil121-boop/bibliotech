// Slice Redux des adhérents : même modèle CRUD que booksSlice.
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

// READ (GET)
export const fetchMembers = createAsyncThunk('members/fetch', async () => {
  const response = await api.get('/members');
  return response.data;
});

// CREATE (POST)
export const addMember = createAsyncThunk('members/add', async (member) => {
  const response = await api.post('/members', member);
  return response.data;
});

// UPDATE (PUT)
export const updateMember = createAsyncThunk('members/update', async (member) => {
  const response = await api.put(`/members/${member.id}`, member);
  return response.data;
});

// DELETE
export const deleteMember = createAsyncThunk('members/delete', async (id) => {
  await api.delete(`/members/${id}`);
  return id;
});

const membersSlice = createSlice({
  name: 'members',
  initialState: {
    list: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMembers.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchMembers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload;
      })
      .addCase(fetchMembers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addMember.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(updateMember.fulfilled, (state, action) => {
        state.list = state.list.map((m) =>
          m.id === action.payload.id ? action.payload : m
        );
      })
      .addCase(deleteMember.fulfilled, (state, action) => {
        state.list = state.list.filter((m) => m.id !== action.payload);
      });
  },
});

export default membersSlice.reducer;
