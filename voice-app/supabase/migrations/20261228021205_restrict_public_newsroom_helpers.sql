-- Role checks are used by newsroom RLS policies, but do not need a public
-- PostgREST RPC surface. Keep them available to signed-in staff and the
-- trusted server role only.
revoke all on function public.is_newsroom_staff() from public, anon;
revoke all on function public.is_newsroom_manager() from public, anon;
revoke all on function public.is_newsroom_owner() from public, anon;

grant execute on function public.is_newsroom_staff() to authenticated, service_role;
grant execute on function public.is_newsroom_manager() to authenticated, service_role;
grant execute on function public.is_newsroom_owner() to authenticated, service_role;
