-- Policy: Allow users to VIEW their own notes
create policy "Users can view their own notes"
on notes for select
using (auth.uid() = user_id);

-- Policy: Allow users to CREATE notes
-- "with check" ensures they can't insert a note belonging to someone else
create policy "Users can create their own notes"
on notes for insert
with check (auth.uid() = user_id);

-- Policy: Allow users to DELETE their own notes
create policy "Users can delete their own notes"
on notes for delete
using (auth.uid() = user_id);