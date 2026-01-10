-- Allow users to UPDATE their own notes
create policy "Users can update their own notes"
on notes for update
using (auth.uid() = user_id);